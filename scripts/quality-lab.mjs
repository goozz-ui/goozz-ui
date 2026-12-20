import { chromium } from "playwright";
import { preview } from "vite";
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { platform, arch } from "node:os";
import { createHash } from "node:crypto";
import pkg from "../packages/goozz-ui/package.json" with {type:"json"};

const server = await preview({preview:{host:"127.0.0.1",port:4597,strictPort:true},logLevel:"error"});
const base = "http://127.0.0.1:4597/docs/";
const browser = await chromium.launch();
const folder = "quality-output";
mkdirSync(folder,{recursive:true});
const screenshots = {};
try {
  const page = await browser.newPage({reducedMotion:"reduce"});
  const errors = [];
  page.setDefaultTimeout(5000);
  page.on("pageerror",e=>errors.push(e.message));
  await page.addInitScript(()=>{
    window.pad = Array.from({length:16},()=>({pressed:false}));
    navigator.getGamepads=()=>[{buttons:window.pad}];
  });
  const axe = createRequire(import.meta.url).resolve("axe-core/axe.min.js");
  for (const width of [390,1280]) {
    await page.setViewportSize({width,height:900});
    for(const palette of ["village","lantern"]) {
      await page.goto(base+"studio/?palette="+palette,{waitUntil:"networkidle"});
      await page.addScriptTag({path:axe});
      const issues=await page.evaluate(async()=> (await axe.run(".studio")).violations.map(v=>[v.id,v.nodes[0].target]));
      assert.deepEqual(issues,[]);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await page.locator(".studio select").first().selectOption(palette);
      for(const material of ["plastic","business","glass","paper"]){
        await page.locator(".studio select").nth(1).selectOption(material);
        await page.evaluate(()=>document.fonts.ready);
        const target=page.locator(".studio-preview");
        const name=width+"-"+palette+"-"+material;
        await target.scrollIntoViewIfNeeded();
        await page.mouse.move(0,0);
        const capture=()=>target.screenshot({animations:"disabled",path:folder+"/"+name+".png"});
        let png=await capture();
        for(let attempt=0;attempt<4;attempt++){
          const next=await capture();
          if(next.equals(png)) break;
          png=next;
          assert.ok(attempt<3, "Unstable preview "+name);
        }
        screenshots[name]=createHash("sha256").update(png).digest("hex");
      }
    }
  }
  const studio=page.locator(".studio");
  const button=name=>studio.getByRole("button",{name,exact:true});
  await button("+ Badge").dragTo(studio.locator(".studio-row").first());
  assert.equal(await studio.locator(".studio-row").count(),4);
  await button("Move down 1").click();
  await button("Remove 1").click();
  await button("Task list").click();
  await button("+ Input").click();
  await button("Farm shop").click();
  await button("Task list").click();
  const fields=studio.locator(".studio-preview input");
  await fields.first().fill("Plant");
  await fields.last().fill("mint");
  await fields.last().press("Enter");
  await page.waitForFunction(()=>document.querySelector(".studio-preview output").textContent==="Plant mint");
  assert.deepEqual(await fields.evaluateAll(inputs=>inputs.map(el=>el.value)),["",""]);
  await button("Reset blocks").click();
  assert.equal(await fields.count(),1);
  await fields.first().focus();
  await page.evaluate(()=>window.pad[13].pressed=true);
  await page.waitForFunction(()=>document.activeElement===document.querySelector(".studio-preview button"));
  await page.evaluate(()=>window.pad[13].pressed=false);
  for(const name of ["Farm shop","Task list","Score board"]){
    await button(name).click();
    if(name==="Task list") await studio.locator(".studio-preview input").fill("Mint");
    const action=studio.locator(".studio-preview button");
    await action.focus();
    await page.evaluate(()=>window.pad[0].pressed=true);
    await page.waitForFunction(()=>document.querySelector(".studio-preview output").textContent.match(/Mint|1/),null,{timeout:3000});
    await page.evaluate(()=>window.pad[0].pressed=false);
    const file=resolve(folder,name.replaceAll(" ","")+".tsx");
    const exportText=await studio.locator("a[download='App.tsx']").evaluate(a=>decodeURIComponent(a.href.split(",").slice(1).join(",")));
    writeFileSync(file,exportText);
  }
  assert.deepEqual(errors,[]);
  const config={compilerOptions:{target:"ES2022",module:"ESNext",moduleResolution:"bundler",jsx:"react-jsx",noEmit:true,skipLibCheck:true,strict:true,paths:{"@goozz-ui/ui":["../packages/goozz-ui/dist/types/index.d.ts"],"@goozz-ui/ui/*":["../packages/goozz-ui/dist/*"]}},include:["*.tsx","styles.d.ts"]};
  writeFileSync(folder+"/styles.d.ts",'declare module "*.css";');
  writeFileSync(folder+"/tsconfig.json",JSON.stringify(config));
  execFileSync("pnpm",["exec","tsc","-p",folder],{stdio:"inherit"});
  const key=[platform(),arch(),browser.version()].join("-");
  const ref="benchmarks/visual/"+key+".json";
  const report={version:pkg.version,key,screenshots};
  writeFileSync(folder+"/report.json",JSON.stringify(report,null,2));
  if(process.argv.includes("--record")){
    mkdirSync("benchmarks/visual",{recursive:true});
    writeFileSync(ref,JSON.stringify(screenshots,null,2)+"\n");
  } else if(existsSync(ref)) assert.deepEqual(screenshots,JSON.parse(readFileSync(ref,"utf8")));
  else if(process.env.GITHUB_ACTIONS==="true") assert.fail("Review and record a screenshot baseline for "+key);
  else console.warn("No matching screenshot baseline for "+key);
  console.log("Quality Lab passed on "+key);
} finally {
  await browser.close();
  await server.close();
}
