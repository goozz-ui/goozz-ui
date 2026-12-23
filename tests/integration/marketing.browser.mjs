import pkg from "../../packages/goozz-ui/package.json" with {type:"json"};
import { preview } from "vite";
import assert from "node:assert/strict";
import { chromium, firefox, webkit } from "playwright";
import { existsSync } from "node:fs";

const server = await preview({preview:{host:"127.0.0.1",port:4569,strictPort:true},logLevel:"error"});
const engine = process.env.GOOZZ_BROWSER ?? "chromium";
const browser = await ({ chromium, firefox, webkit })[engine].launch();
try {
  const page = await browser.newPage({ reducedMotion:"reduce" });
  const toggle=page.locator(".kit-toggle");
  const errors = [];
  page.on("pageerror",error=>errors.push(page.url()+" "+error.message));
  await page.route("https://**/*",route=>route.abort());
  const base="http://127.0.0.1:4569";
  for(const width of [390,1280,768,320]) {
    await page.setViewportSize({width,height:900});
    for(const path of ["/","/core-ui/","/game-kit/","/3d-kit/","/business/","/showcase/"]) {
      await page.goto(base+path,{waitUntil:"networkidle"});
      await page.locator(".kit-header").waitFor({timeout:4000});
      await page.evaluate(()=>document.fonts.ready);
      if (process.env.GOOZZ_SHOTS && [320,1280].includes(width)) {
        await page.screenshot({ path: `quality-output/${engine}/${width}-${path.split("/")[1] || "home"}.png`, animations:"disabled" });
      }
      assert.equal(await page.locator("main h1").count(),1,path);
      assert.equal(await page.locator(".kit-header a").count(),9,path);
      assert.equal(await page.locator(".kit-header .site-version").textContent(),"v"+pkg.version);
      if(width<1081){
        assert.ok(await page.locator(".kit-header").evaluate(el=>el.clientHeight<=70));
        assert.equal(await page.locator("#kit-links").isVisible(),false);
      }
      assert.equal(await page.locator("#kit-links .site-nav-icon").count(),6);
      if(path==="/"){
        assert.ok(await page.locator(".home-video video").isVisible());
        assert.ok(await page.locator(".ph-fallback").isVisible());
        if(width===390) assert.ok(await page.locator(".ph-fallback").evaluate(el=>el.getBoundingClientRect().bottom<innerHeight));
      }
      const overflow=await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth ? [] : Array.from(document.querySelectorAll("body *")).filter(el=>el.getBoundingClientRect().right>innerWidth).slice(0,4).map(el=>el.className));
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),path+width+JSON.stringify(overflow));
      for(const href of await page.locator(".kit-header a,.kit-shelf a,.home-hero a,.kit-page .home-cta a").evaluateAll(links=>links.filter(a=>a.origin===location.origin).map(a=>a.pathname).filter(p=>p.startsWith("/")))){
        assert.ok(existsSync("dist"+href+"/index.html"),href);
      }
      if(path==="/business/"){
        const revenue=page.getByRole("group",{name:"Sample revenue"});
        await revenue.getByRole("radio",{name:"Q1",exact:true}).click();
        assert.equal(await revenue.locator("output").textContent(),"$57,000");
        await page.getByRole("button",{name:"Add account"}).click();
        const sheet=page.getByRole("dialog");
        await sheet.getByLabel("Company").fill("Atlas");
        await sheet.getByLabel("Owner").fill("Minh");
        await sheet.getByRole("button",{name:"Add account"}).click();
        await sheet.waitFor({state:"detached"});
        assert.match(await page.locator("#try").innerText(),/Added Atlas/);
        assert.match(await page.locator("#try input").first().evaluate(el=>getComputedStyle(el).fontFamily),/Goozz Sans/);
        if(width<=390){
          const board=page.locator("#try .gz-dt__scroll");
          assert.ok(await board.evaluate(el=>el.scrollWidth<=el.clientWidth));
          assert.ok(await board.locator(".gz-table__sort").first().evaluate(el=>el.offsetHeight>=44));
          assert.match(await board.locator("tbody").innerText(),/Minh · 1 seat/);
        }
      }
      await page.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));
      if(width===390 || width===1280) await page.screenshot({path:"quality-output/marketing/"+(path.split("/")[1]||"home")+width+".png"});
    }
  }
  await toggle.click();
  await page.locator("#kit-links").waitFor({timeout:3000});
  assert.ok(await page.locator("#kit-links a").evaluateAll(links=>links.every(a=>a.clientHeight>=44)));
  await page.keyboard.press("Escape");
  assert.ok(await toggle.evaluate(el=>el===document.activeElement));
  await toggle.click();
  await page.mouse.click(2,500);
  assert.equal(await page.locator("#kit-links").isVisible(),false);
  await toggle.click();
  await page.locator('.kit-header a[href*="3d-kit"]').click();
  await page.locator("#try").waitFor({timeout:5000});
  await toggle.click();
  await page.locator(".kit-header").getByText("Docs",{exact:true}).first().click({timeout:3000});
  await page.locator(".doc-layout").waitFor({timeout:5000});
  await page.setViewportSize({width:1280,height:900});
  await page.locator('button[title="Material"][aria-haspopup="menu"]').click({timeout:5000});
  await page.locator(".site-mat-item").first().waitFor({timeout:4000});
  assert.equal(await page.locator('.site-mat-item[aria-label="Business"]').count(),0);
  // The Business starter wears the page's palette, whether it comes from the link, its own select or the docs header.
  const starter=palette=>page.locator(`html[data-palette="${palette}"] .business-studio [data-slot="goozz-provider"][data-palette="${palette}"]`).waitFor({timeout:5000});
  await page.goto(base+"/business/?palette=black");
  await starter("black");
  await page.getByRole("combobox",{name:"Palette"}).click();
  await page.getByRole("option",{name:"White"}).click();
  await starter("white");
  await page.goto(base+"/docs/palettes/");
  await page.locator('button[title="Palette"][aria-haspopup="menu"]').click();
  await page.getByRole("menuitemradio",{name:"Meadow"}).click();
  await page.goto(base+"/business/");
  await starter("meadow");
  assert.deepEqual(errors,[]);
} finally {
  await browser.close();
  await server.close();
}
