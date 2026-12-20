import { checkGames } from "./game-quality.mjs";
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
  await page.goto("http://127.0.0.1:4597/business/",{waitUntil:"networkidle"});
  await page.addScriptTag({path:axe});
  const business=page.locator(".business-studio");
  const active=business.locator('[data-slot="goozz-provider"]:visible');
  const action=name=>business.getByRole("button",{name,exact:true});
  await page.locator(".business-report").getByRole("button",{name:"Apr"}).click();
  assert.match(await page.locator(".business-report").innerText(),/Subscriptions \$12k · Services \$6k/);
  const search=active.getByRole("textbox",{name:"Search Customer accounts"});
  await search.fill("Juniper");
  const company=active.locator('input[name="name"]');
  const owner=active.locator('input[name="owner"]');
  await company.fill("Atlas Works");
  await owner.fill("Mai");
  await action("Add account").click();
  assert.equal(await search.inputValue(),"");
  assert.match(await active.locator("tbody").innerText(),/Atlas Works/);
  await company.fill(" atlas   WORKS ");
  await owner.fill("An");
  await action("Add account").click();
  assert.match(await active.getByRole("alert").innerText(),/already exists/);
  assert.equal(await active.locator("tbody tr").count(),4);
  await active.locator("summary").filter({hasText:"Advanced filters"}).click();
  await active.getByLabel("Filter by Owner").selectOption("Mai");
  await active.getByLabel("Minimum Seats").fill("2");
  assert.match(await active.locator("tbody").innerText(),/No records/);
  await action("Save filters").click();
  await action("Clear filters").click();
  await action("Mai · All · ≥ 2").click();
  assert.match(await active.locator("tbody").innerText(),/No records/);
  await action("Clear filters").click();
  await action("Edit Atlas Works").click();
  await active.getByLabel("Seats for Atlas Works").fill("7");
  await action("Update Atlas Works").click();
  await action("Group by Owner").click();
  assert.match(await active.getByRole("list",{name:"Totals by Owner"}).innerText(),/Mai · 1 record · 7 seats/);
  await active.getByRole("checkbox",{name:"Select row",exact:true}).first().click();
  await action("Renew").click();
  assert.match(await active.locator("tbody").innerText(),/Renewed/);
  const state=active.getByLabel("Table state");
  await state.selectOption("loading");
  assert.equal(await active.locator("table").getAttribute("aria-busy"),"true");
  await state.selectOption("empty");
  assert.match(await active.locator("tbody").innerText(),/No records/);
  await state.selectOption("error");
  await action("Retry").click();
  await business.getByRole("combobox",{name:"Palette"}).selectOption("lantern");
  await business.getByRole("combobox",{name:"Page size"}).selectOption("5");
  for(const template of ["Analytics","Admin","Operations","CRM"]){
    await action(template).click();
    if(template==="Analytics"){
      for(const expected of [16,24]){
        await business.getByRole("checkbox",{name:"Compact rows"}).setChecked(expected===16);
        const gaps=await active.evaluate(el=>{
          const outer=el.getBoundingClientRect();
          const [first,second]=Array.from(el.querySelector(":scope > .gz-stack").children,child=>child.getBoundingClientRect());
          return [first.left-outer.left,outer.right-first.right,first.top-outer.top,second.top-first.bottom,outer.bottom-second.bottom].map(Math.round);
        });
        assert.deepEqual(gaps,Array(5).fill(expected));
      }
    }
    const download=business.locator("a[download='App.tsx']");
    const code=await download.evaluate(a=>decodeURIComponent(a.href.split(",")[1]));
    assert.ok(code.includes('"template":"'+template+'"') && code.includes('"pageSize":5'));
    assert.ok(!code.includes("Atlas Works") && !code.includes("@/index"));
    writeFileSync(resolve(folder,"Business"+template+".tsx"),code);
    await business.evaluate(el=>Promise.all(el.getAnimations({subtree:true}).filter(a=>a instanceof CSSTransition).map(a=>a.finished.catch(()=>{}))));
    const problems=await page.evaluate(async()=> (await axe.run(".business-studio")).violations.map(v=>[v.id,v.nodes[0].target]));
    assert.deepEqual(problems,[]);
  }
  assert.match(await active.locator("tbody").innerText(),/Atlas Works/);
  await active.getByText("Column widths",{exact:true}).click();
  const widthControl=active.getByRole("slider",{name:/Company/});
  const originalWidth=Number(await widthControl.inputValue());
  await widthControl.press("ArrowRight");
  assert.equal(Number(await widthControl.inputValue()),originalWidth+1);
  await action("Reset widths").click();
  assert.equal(Number(await widthControl.inputValue()),originalWidth);
  await page.reload({waitUntil:"networkidle"});
  await active.locator("summary").filter({hasText:"Advanced filters"}).click();
  await action("Mai · All · ≥ 2").click();
  assert.equal(await active.getByLabel("Minimum Seats").inputValue(),"2");
  assert.equal(await active.getByLabel("Filter by Owner").inputValue(),"Mai");
  page.once("dialog",dialog=>dialog.accept());
  await action("Reset sample").click();
  assert.equal(await active.locator("tbody tr").count(),3);
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.goto(base+"motion/",{waitUntil:"networkidle"});
  const motion=page.locator("#studio");
  const press=name=>motion.getByRole("button",{name,exact:true}).click();
  const preview=motion.locator("[data-motion-profile]");
  const entries=preview.locator(".gz-motion-stagger > *");
  const timings={};
  for (const profile of ["core","game","spatial","business"]){
    await press(profile);
    assert.equal(await preview.getAttribute("data-motion-profile"),profile);
    const preset=await motion.locator("a[download='motion.json']").evaluate(a=>JSON.parse(decodeURIComponent(a.href.split(",")[1])));
    assert.equal(preset.profile,profile);
    assert.equal(await entries.last().evaluate(el=>parseFloat(getComputedStyle(el).animationDelay)*1000),preset.values.stagger*2);
    await press("Measure frames");
    await page.waitForFunction(()=>document.querySelector("#studio output").textContent.includes("FPS"),null,{timeout:15000});
    timings[profile]=await motion.locator("output").innerText();
    assert.match(timings[profile],/^\d+ FPS/);
    await press("Hide");
    await entries.first().waitFor({state:"detached"});
    await press("Show");
    assert.equal(await entries.count(),3);
    await press("Reverse");
    assert.equal(await entries.first().innerText(),"Overview");
  }
  writeFileSync(folder+"/motion.json",JSON.stringify(timings,null,2));
  await motion.getByLabel("Reduce motion").check();
  await press("Order details");
  await motion.getByText("3 items · Ready for pickup").waitFor();
  await press("Order details");
  await motion.getByText("3 items · Ready for pickup").waitFor({state:"detached"});
  await press("Replay");
  assert.equal(await entries.last().evaluate(el=>getComputedStyle(el).animationDelay),"0s");
  await press("Reverse");
  assert.equal(await preview.locator('[role="img"]').innerText(),"128");
  await motion.getByLabel("Reduce motion").uncheck();
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.waitForFunction(()=>document.querySelector("#studio output").textContent.includes("Reduced"));
  await page.setViewportSize({width:320,height:800});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await checkGames(browser,base,folder,axe);
  assert.deepEqual(errors,[]);
  const config={compilerOptions:{target:"ES2022",module:"ESNext",moduleResolution:"bundler",jsx:"react-jsx",noEmit:true,skipLibCheck:true,strict:true,paths:{"@goozz-ui/ui":["../packages/goozz-ui/dist/types/index.d.ts"],"@goozz-ui/ui/spatial":["../packages/goozz-ui/dist/types/spatial/index.d.ts"],"@goozz-ui/ui/*":["../packages/goozz-ui/dist/*"]}},include:["*.tsx","styles.d.ts"]};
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
