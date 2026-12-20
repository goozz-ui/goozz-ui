import {chromium} from "playwright";
import {preview} from "vite";
import assert from "node:assert/strict";
import {writeFileSync,mkdirSync} from "node:fs";
import {execFileSync} from "node:child_process";
const server=await preview({preview:{host:"127.0.0.1",port:4698,strictPort:false}});
const browser=await chromium.launch({args:["--enable-unsafe-swiftshader"]});
try{
  const page=await browser.newPage({viewport:{width:390,height:844}});
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.goto(new URL("/3d-kit/",server.resolvedUrls.local[0]).href,{waitUntil:"networkidle"});
  const studio=page.locator("#spatial-studio");
  const press=name=>studio.getByRole("button",{name,exact:true}).click();
  assert.equal(await studio.locator("canvas").count(),0);
  await press("Open Spatial Studio");
  await studio.locator("canvas").first().scrollIntoViewIfNeeded();
  await studio.locator("[data-stats]").filter({hasText:"triangles"}).waitFor({timeout:90000});
  console.log(await studio.locator("[data-stats]").innerText());
  const folder="quality-output/spatial";
  mkdirSync(folder,{recursive:true});
  for(const width of [390,1280]){
    await page.setViewportSize({width,height:844});
    const overflow=await studio.evaluate(el=>el.scrollWidth-el.clientWidth);
    assert.ok(overflow<=1,"Overflow "+overflow+" at "+width);
    await studio.locator("canvas").first().screenshot({path:folder+"/"+width+".png"});
  }
  for(const [i,name] of ["Spatial Desktop","AR Product Viewer","VR Control Room","Spatial Game HUD","Virtual Gallery","Spatial Business","AR Tabletop","Immersive Media"].entries()){
    await press(name);
    const download=file=>studio.locator('a[download="'+file+'"]').evaluate(a=>decodeURIComponent(a.href.split(",")[1]));
    assert.equal(JSON.parse(await download("scene.json")).scene,name);
    const code=await download("App.tsx");
    assert.ok(code.includes('"scene":"'+name+'"'));
    writeFileSync(folder+"/Scene"+i+".tsx",code);
  }
  await press("Add Badge");
  await studio.getByLabel("Label",{exact:true}).fill("Ready");
  const settings=await studio.locator('a[download="scene.json"]').evaluate(a=>JSON.parse(decodeURIComponent(a.href.split(",")[1])));
  assert.equal(settings.widgets[0].label,"Ready");
  await press("Remove");
  const loads={};
  for(const count of [10,50,100,500]){
    await studio.getByLabel("Geometry load").selectOption(String(count));
    const output=studio.locator("[data-stats]").filter({hasText:"triangles"});
    await output.waitFor({timeout:90000});
    loads[count]=await output.innerText();
    assert.ok(loads[count].includes(" "+count*12+" triangles"),loads[count]);
  }
  writeFileSync(folder+"/instances.json",JSON.stringify(loads,null,2));
  const controls={};
  for(const count of process.env.SPATIAL_STRESS==="1"?[10,50,100,500]:[10]){
    await studio.getByLabel("Geometry load").selectOption(String(-count));
    const output=studio.locator("[data-stats]").filter({hasText:"triangles"});
    await output.waitFor({timeout:300000});
    const target=studio.locator("button[data-spatial-mirror]").filter({hasText:"B1"}).first();
    const start=Date.now();
    await target.evaluate(el=>el.click());
    await studio.getByText(/Last press · 1$/).waitFor();
    controls[count]={stats:await output.innerText(),mirrorRoundTripMs:Date.now()-start};
    console.log(count,controls[count]);
    writeFileSync(folder+"/controls.json",JSON.stringify(controls,null,2));
  }
  await press("Close studio");
  await studio.locator("canvas").first().waitFor({state:"detached"});
  assert.deepEqual(errors,[]);
  writeFileSync(folder+"/styles.d.ts",'declare module "*.css";');
  writeFileSync(folder+"/tsconfig.json",JSON.stringify({compilerOptions:{target:"ES2022",module:"ESNext",moduleResolution:"bundler",jsx:"react-jsx",noEmit:true,strict:true,skipLibCheck:true,paths:{"@goozz-ui/ui/spatial":["../../packages/goozz-ui/dist/types/spatial/index.d.ts"]}}}));
  execFileSync("pnpm",["exec","tsc","-p",folder],{stdio:"inherit"});
}finally{await browser.close();await server.close()}
