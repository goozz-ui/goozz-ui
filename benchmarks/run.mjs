import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { Button } from "../packages/goozz-ui/dist/components/ui/button.js";
import { build, preview } from "vite";
import { chromium } from "playwright";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { createRequire } from "node:module";
import { gzipSync, brotliCompressSync } from "node:zlib";
import { cpus, platform, arch } from "node:os";
import assert from "node:assert/strict";

const json = path => JSON.parse(readFileSync(path,"utf8"));
const version = json("packages/goozz-ui/package.json").version;
const sizes = {};
const controls = Array.from({length:100}, (_,key)=>createElement(Button,{key},"Order "+key));
const ssrSamples = [];
for (let i=0; i<8; i++) {
  const start = performance.now();
  const html = renderToString(controls);
  const elapsed = performance.now()-start;
  assert.equal(html.match(/<button\b/g)?.length,100);
  if (i) ssrSamples.push(elapsed);
}
const ssr100Ms = Number(ssrSamples.sort((a,b)=>a-b)[3].toFixed(2));
function record(name, bytes) {
  sizes[name] = [bytes.length, gzipSync(bytes).length, brotliCompressSync(bytes).length];
}
for (const name of ["Button","Card","Input","Knob","All"]) {
  const [bundle] = await build({
    configFile:false, logLevel:"error",
    resolve:{alias:{"@goozz-ui/icons":resolve("packages/goozz-ui-icons/dist/react/index.js")}},
    plugins:[{ name:"consumer",resolveId:id=>id===resolve("entry")?id:null,
      load:id=>id===resolve("entry") ? 'export '+(name==="All"?"*":"{"+name+"}")+' from "' + resolve("packages/goozz-ui/dist/index.js") + '";' : null }],
    build:{write:false,minify:true,lib:{entry:"entry",formats:["es"],fileName:"consumer"},
      rollupOptions:{external:/^react(?:-dom)?(?:\/|$)/,output:{codeSplitting:false}}}
  });
  record(name,Buffer.from(bundle.output.filter(o=>o.type==="chunk").map(o=>o.code).join("\n")));
}
record("Styles",readFileSync("packages/goozz-ui/dist/styles.css"));
console.log(sizes);
const server = await preview({preview:{host:"127.0.0.1",port:4497,strictPort:true},logLevel:"error"});
const base = "http://127.0.0.1:4497/docs/";
let browser;
try {
  browser = await chromium.launch({args:["--enable-unsafe-swiftshader"]});
  const page = await browser.newPage({viewport:{width:1280,height:900}});
  await page.route("**/*", r=>r.request().url().startsWith("http://127.0.0.1:4497/") ? r.continue():r.abort());
  await page.goto(base+"benchmarks/?palette=village&material=plastic&grids=1",{waitUntil:"networkidle"});
  const cdp = await page.context().newCDPSession(page);
  async function heap(){
    await cdp.send("HeapProfiler.collectGarbage");
    return (await cdp.send("Runtime.getHeapUsage")).usedSize;
  }
  async function run(){
    await page.locator("#bench-run").click();
    await page.waitForFunction(()=>document.querySelector("#bench-status").textContent==="Complete",null,{timeout:180000});
    return page.locator("#bench-local").evaluate(a=>JSON.parse(decodeURIComponent(a.href.split(",")[1])));
  }
  const passes = [await run()];
  const before = await heap();
  passes.push(await run());
  const heapDelta = await heap()-before;
  passes.push(await run());
  // The middle pass by total mount time: a busy machine can triple the numbers of a single pass.
  const total = t => t.rows.flatMap(r=>r.mounts).reduce((a,b)=>a+b,0);
  const timing = passes.sort((a,b)=>total(a)-total(b))[1];
  assert.equal(timing.rows.length,45);
  const controls = page.locator("#bench-controls");
  await controls.scrollIntoViewIfNeeded();
  const button = controls.locator("button").first(), input = controls.locator("input"), knob = controls.locator("[role=slider]");
  const latency = {};
  async function sample(name, target, event, action){
    const values=[];
    for(let i=0;i<5;i++){
      await target.evaluate((el,type)=>{
        window.elapsed = new Promise(done=>el.addEventListener(type,e=>requestAnimationFrame(()=>done(performance.now()-e.timeStamp)),{once:true}));
      },event);
      await action(i);
      values.push(await page.evaluate(()=>Promise.race([window.elapsed,new Promise((_,reject)=>setTimeout(()=>reject(Error("Event timeout")),3000))])));
    }
    latency[name]=Number(values.sort((a,b)=>a-b)[2].toFixed(2));
  }
  await sample("Hover",button,"pointerenter",async()=>{await page.mouse.move(0,0);await button.hover()});
  await sample("Click",button,"click",()=>button.click());
  await sample("Input",input,"input",()=>input.press("a"));
  const box=await knob.boundingBox();
  await page.mouse.move(box.x+20,box.y+40);
  await page.mouse.down();
  await sample("Drag",knob,"pointermove",i=>page.mouse.move(box.x+20,box.y+30-i*5));
  await page.mouse.up();
  await button.evaluate(el=>delete el.dataset.clicked);
  await button.focus();
  await page.keyboard.press("Enter");
  const keyboard=await button.getAttribute("data-clicked")==="yes";
  await page.addScriptTag({path:createRequire(import.meta.url).resolve("axe-core/axe.min.js")});
  const violations=await page.evaluate(async()=> (await axe.run("#bench-controls")).violations.map(v=>v.id));
  console.log({keyboard,violations,latency});
  await page.addInitScript(()=>{
    const stats={calls:0,triangles:0};
    window.draws=stats;
    for(const key of ["drawArrays","drawElements","drawArraysInstanced","drawElementsInstanced"]){
      const orig=WebGL2RenderingContext.prototype[key];
      WebGL2RenderingContext.prototype[key]=function(...a){
        stats.calls++;
        if(a[0]===this.TRIANGLES)stats.triangles+=Math.floor(a[key.includes("Elements")?1:2]/3)*(key.endsWith("Instanced")?a.at(-1):1);
        return orig.apply(this,a);
      };
    }
  });
  await page.goto(base+"components/spatial-button/",{waitUntil:"networkidle"});
  await page.locator(".doc-stage").first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(1800);
  const spatial=await page.evaluate(async()=>{
    const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
    const start=await frame();
    window.draws.calls=window.draws.triangles=0;
    let end;
    for(let i=0;i<30;i++)end=await frame();
    const {calls,triangles}=window.draws;
    return calls?{calls:Math.round(calls/30),triangles:Math.round(triangles/30),frameMs:+((end-start)/30).toFixed(2)}:null;
  });
  const environment=[process.env.BENCH_MACHINE || "Local",platform(),arch(),cpus()[0].model,"Chromium "+browser.version(),"1280×900 headless"].join(" · ");
  const result={version,date:new Date().toISOString(),environment,sizes,ssr100Ms,...timing,latency,heapDelta,keyboard,violations:violations.length,spatial};
  console.log({environment,spatial,heapDelta});
  const published="benchmarks/current.json";
  const previous=existsSync(published)&&json(published);
  writeFileSync("benchmarks/latest.json",JSON.stringify(result,null,2)+"\n");
  assert.deepEqual(timing.grids.map(g=>g.count), [1000,10000,100000]);
  for (const grid of timing.grids) assert.ok(grid.rendered <= 22, "Grid DOM window exceeded");
  assert.ok(keyboard && !violations.length,"Accessibility regression");
  assert.ok(sizes.Button[1]<sizes.All[1],"Tree shaking failed");
  for(const [name,limit] of Object.entries(json("benchmarks/budgets.json"))){
    assert.ok(sizes[name][1]<=limit,name+" over gzip budget");
    if(previous)assert.ok(sizes[name][1]<=previous.sizes[name][1]*1.15,name+" gzip grew over 15%");
  }
  // --publish (pnpm ship): this run becomes the one sample on the docs page and in the README.
  if(process.argv.includes("--publish")){
    writeFileSync(published,JSON.stringify(result,null,2)+"\n");
    const bytes=name=>sizes[name][1].toLocaleString("en-US");
    const readme=readFileSync("README.md","utf8");
    const line=/The v[\d.]+ production consumer build measured [\d,]+ bytes gzip for Button, [\d,]+ bytes for the full JS entry and [\d,]+ bytes/;
    assert.match(readme,line,"README benchmark line not found");
    writeFileSync("README.md",readme.replace(line,`The v${version} production consumer build measured ${bytes("Button")} bytes gzip for Button, ${bytes("All")} bytes for the full JS entry and ${bytes("Styles")} bytes`));
  }
} finally {
  await browser?.close();
  await server.close();
}
