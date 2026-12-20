import { preview } from "vite";
import { chromium } from "playwright";
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const catalog = JSON.parse(readFileSync("packages/goozz-ui-mcp/data.json"));
const axe = createRequire(import.meta.url).resolve("axe-core/axe.min.js");
const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
const server = await preview({ preview: { host:"127.0.0.1", port:4568, strictPort:true }, logLevel:"error" });
const pending = catalog.components.map(c=>c.slug);
const results = {};
const rtl = process.argv.includes("--rtl");
async function worker() {
  while (pending.length) {
    const slug = pending.shift();
    const page = await browser.newPage({ reducedMotion:"reduce", forcedColors:rtl?"active":"none", viewport:{width:rtl?320:390,height:844} });
    const issues = results[slug] = [];
    page.on("pageerror", err=>issues.push({id:"pageerror", message:err.message}));
    await page.route("https://**/*", route=>route.abort());
    try {
      await page.goto("http://127.0.0.1:4568/docs/components/"+slug+"/", {waitUntil:"load",timeout:15000});
      const stage = page.locator(".doc-stage").first();
      await stage.waitFor({timeout:5000});
      if (rtl) await page.evaluate(()=>{ document.documentElement.dir = "rtl"; });
      await stage.scrollIntoViewIfNeeded();
      await page.addScriptTag({path:axe});
      issues.push(...await page.evaluate(async()=>{
        await document.fonts.ready;
        const violations = (await window.axe.run(".doc-stage")).violations;
        const items = violations.map(v=>({id:v.id,impact:v.impact,targets:v.nodes.map(n=>n.target),example:v.nodes[0].failureSummary}));
        if (document.documentElement.scrollWidth > innerWidth+1) items.push({id:"horizontal-overflow"});
        return items;
      }));
    } catch (error) {
      issues.push({id:"scan-error",message:error.message});
    } finally { await page.close(); }
  }
}
try {
  await Promise.all([worker(),worker(),worker()]);
  mkdirSync("quality-output",{recursive:true});
  writeFileSync(rtl?"quality-output/components-rtl.json":"quality-output/components.json",JSON.stringify(results,null,2)+"\n");
  const failed = Object.entries(results).filter(([,issues])=>issues.length);
  console.log(Object.keys(results).length,"pages,",failed.length,"with findings");
  for (const [slug,issues] of failed) console.log(slug, issues.map(i=>i.id).join(", "));
  if (failed.length) process.exitCode = 1;
} finally {
  await browser.close();
  await server.close();
}
