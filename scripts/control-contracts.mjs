import { build, preview } from "vite";
import { chromium, firefox, webkit } from "playwright";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";

export async function controls(root) {
  writeFileSync(join(root,"index.html"), '<!doctype html><div id="root"></div><script type="module" src="/controls.jsx"></script>');
  writeFileSync(join(root,"controls.jsx"), `
    import React from "react";
    import {createRoot} from "react-dom/client";
    import {Button, Input, Textarea, GoozzProvider, Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription} from "@goozz-ui/ui";
    import "@goozz-ui/ui/styles.css";
    import "@goozz-ui/ui/paper.css";
    import "@goozz-ui/ui/pencil.css";
    function App(){
      const [value,set]=React.useState("");
      const field=React.useRef(null), note=React.useRef(null), button=React.useRef(null);
      React.useEffect(()=>{window.refs=[field,note,button].map(r=>r.current?.tagName)},[]);
      return <GoozzProvider material={location.search.slice(1)}>
        <Input aria-invalid={!value} aria-label="Name" value={value} ref={field} onChange={e=>set(e.target.value)} />
        <Textarea aria-label="Notes" defaultValue="Original" ref={note} />
        <Input aria-label="Locked" readOnly value="Fixed" />
        <Button ref={button} onClick={()=>field.current.focus()}>Edit</Button>
        <Button pending onClick={()=>set("blocked")}>Loading</Button>
        <Button asChild disabled><a href="#bad">Disabled</a></Button>
        <Dialog>
          <DialogTrigger asChild><Button>Details</Button></DialogTrigger>
          <DialogContent>
            <DialogTitle>Thông tin chi tiết của tài khoản doanh nghiệp</DialogTitle>
            <DialogDescription>Überprüfen Sie die Einstellungen für Ihre Benachrichtigungen.</DialogDescription>
          </DialogContent>
        </Dialog>
        <output>{value}</output>
      </GoozzProvider>
    }
    createRoot(document.getElementById("root")).render(<App/>);`);
  const spatial = process.argv[2] === "19";
  if (spatial) {
    writeFileSync(join(root,"stage.html"), '<!doctype html><div id="root"></div><script type="module" src="/stage.jsx"></script>');
    writeFileSync(join(root,"stage.jsx"), `
      import React from "react";
      import {createRoot} from "react-dom/client";
      import {SpatialStage} from "@goozz-ui/ui/spatial";
      const root=createRoot(document.getElementById("root"));
      window.disposeStage=()=>root.unmount();
      root.render(<SpatialStage mode="desktop" fallback="Renderer offline" onPerformance={s=>window.sample=s}>
        <mesh><boxGeometry/><meshBasicMaterial/></mesh>
      </SpatialStage>);`);
  }
  await build({build:{rollupOptions:{input:spatial?[join(root,"index.html"),join(root,"stage.html")]:join(root,"index.html")}},root,configFile:false,logLevel:"error"});
  const server=await preview({root,configFile:false,logLevel:"error",preview:{host:"127.0.0.1",port:0}});
  try {
    for (const engine of [chromium,firefox,webkit]) {
      const browser=await engine.launch(engine===chromium?{args:["--enable-unsafe-swiftshader"]}:{});
      try {
        const page=await browser.newPage({reducedMotion:"reduce"});
        const errors=[];
        page.on("pageerror",e=>errors.push(e.message));
        for (const material of ["plastic","business","paper","pencil","glass"]) {
          await page.setViewportSize({width:320,height:800});
          await page.goto(server.resolvedUrls.local[0]+"?"+material);
          await page.waitForFunction(()=>window.refs);
          assert.deepEqual(await page.evaluate(()=>window.refs),["INPUT","TEXTAREA","BUTTON"]);
          assert.equal(await page.getByLabel("Name").getAttribute("aria-invalid"),"true");
          await page.getByLabel("Name").fill("Đặng Minh Anh");
          await page.getByLabel("Notes").fill("Updated");
          await page.getByLabel("Locked").focus();
          await page.keyboard.type("x");
          assert.equal(await page.getByLabel("Locked").inputValue(),"Fixed");
          await page.getByText("Edit",{exact:true}).focus();
          await page.keyboard.press("Enter");
          assert.equal(await page.evaluate(()=>document.activeElement.getAttribute("aria-label")),"Name");
          assert.ok(await page.getByText("Loading").isDisabled());
          assert.equal(await page.getByText("Disabled").getAttribute("href"),null);
          assert.equal(await page.locator("output").innerText(),"Đặng Minh Anh");
          assert.equal(await page.getByLabel("Name").getAttribute("aria-invalid"),"false");
          const trigger=page.getByRole("button",{name:"Details"});
          await trigger.focus();
          await page.keyboard.press("Enter");
          const dialog=page.getByRole("dialog");
          await dialog.waitFor({timeout:4000});
          assert.ok(await dialog.evaluate(d=>d.scrollWidth<=d.clientWidth+1));
          await page.keyboard.press("Escape");
          await dialog.waitFor({state:"detached",timeout:4000});
          await page.waitForFunction(()=>document.activeElement.textContent==="Details",null,{timeout:4000});
          for(const width of [320,1280]){
            await page.setViewportSize({width,height:800});
            assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
          }
        }
        if (spatial && engine===chromium) {
          await page.goto(server.resolvedUrls.local[0]+"stage.html");
          await page.waitForFunction(()=>window.sample?.calls>0);
          await page.evaluate(()=>{
            const ctx=document.querySelector("canvas").getContext("webgl2");
            window.loss=ctx.getExtension("WEBGL_lose_context");
            if(!window.loss) throw Error("No WebGL context loss extension");
          });
          for (let i=0;i<3;i++) {
            await page.evaluate(()=>window.loss.loseContext());
            await page.getByRole("status").filter({hasText:"Renderer offline"}).waitFor({timeout:5000});
            await page.evaluate(()=>{window.sample=null;window.loss.restoreContext()});
            await page.getByRole("status").filter({hasText:"Renderer offline"}).waitFor({state:"detached",timeout:5000});
            await page.waitForFunction(()=>window.sample?.calls>0);
          }
          await page.evaluate(()=>window.disposeStage());
          assert.equal(await page.locator("canvas").count(),0);
          console.log("Three context restores and unmount passed");
        }
        assert.deepEqual(errors,[]);
        console.log(engine.name(),"control contracts passed");
      } finally {await browser.close()}
    }
  } finally {await server.close()}
}
