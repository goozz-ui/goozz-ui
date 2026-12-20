import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { platform, arch } from "node:os";
import { readFileSync } from "node:fs";
import { build } from "vite";
import { resolve } from "node:path";
import { writeFileSync, existsSync } from "node:fs";

export async function checkGames(browser,base,folder,axe){
  const hashes={};
  const page=await browser.newPage({hasTouch:true,reducedMotion:"reduce",viewport:{width:390,height:844}});
  page.setDefaultTimeout(4500);
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.addInitScript(()=>{
    window.pad={axes:[0,0],buttons:Array.from({length:16},()=>({pressed:false}))};
    navigator.getGamepads=()=>[window.pad];
  });
  const go=async path=>page.goto(new URL(path,base).href,{waitUntil:"networkidle"});
  const button=(scope,name)=>scope.getByRole("button",{name,exact:true});
  await go("../game-kit/");
  const studio=page.locator("#game-studio"),demo=studio.locator(".gz-game-demo");
  const choose=name=>button(studio,name).click();
  const action=name=>button(demo,name).click();
  const see=text=>demo.getByText(text,{exact:true}).waitFor();
  const paths=[
    ["Cozy Farm",["Harvest","Plant","Harvest","Sell crops"],2],
    ["Fantasy RPG",["Strike","Strike","Strike","Complete quest"],5],
    ["Dungeon Crawler",["Cast spell"],3],
    ["Card Battler",["Play bolt","Play bolt","Play bolt","End turn","Play bolt"],9],
    ["Team Arena",["Red","Capture","Assist"],5],
    ["Racing",["Accelerate","Take corner"],2],
    ["Survival",["Gather","Gather","Gather","Gather","Repair tool","Craft camp"],5],
    ["Idle Tycoon",["Earn","Collect"],null],
  ];
  const entry=[];
  for(const [name,actions,score] of paths){
    await choose(name);
    const code=await studio.locator('a[download="App.tsx"]').evaluate(a=>decodeURIComponent(a.href.split(",")[1]));
    const file=resolve(folder,"Game"+entry.length+".tsx");
    entry.push(file);
    writeFileSync(file,code);
    for(const key of actions){
      await action(key);
      if(name==="Cozy Farm"&&key==="Harvest"&&await demo.getByText("Empty plot · Bag 0 · Market 2 each").count())await see("Plant a seed first");
    }
    if(score===null)await demo.getByText(/^Score [1-9]/).waitFor();
    else await see("Score "+score+" / 15");
    if(name==="Team Arena")await see("Red 5 · Blue 3 · Flags 0");
  }
  await choose("Cozy Farm");
  await demo.focus();
  await page.keyboard.press("ArrowLeft");
  await see("Ready to harvest");
  assert.equal(await demo.locator(".gz-game-fx").getAttribute("data-effect"),"still");
  await page.keyboard.press("Escape");
  await button(demo,"Resume").waitFor();
  await action("Save");
  await see("Game saved");
  const slot="goozz:v1:Cozy Farm";
  const saved=await page.evaluate(key=>localStorage.getItem(key),slot);
  assert.ok(JSON.parse(saved).round.planted);
  await page.evaluate(key=>localStorage.setItem(key,"{}"),slot);
  await action("Load");
  await see("Invalid saved game");
  await page.evaluate(([key,value])=>localStorage.setItem(key,value),[slot,saved]);
  await action("Load");
  await see("Game loaded");
  await page.keyboard.press("Escape");
  await button(demo,"Resume").waitFor({state:"hidden"});
  await demo.focus();
  async function pad(input){
    await page.evaluate(async input=>{
      const frame=()=>new Promise(r=>requestAnimationFrame(r));
      if(input==="stick")window.pad.axes[0]=-1;
      else window.pad.buttons[input].pressed=true;
      await frame();await frame();
      window.pad.axes[0]=0;
      for(const b of window.pad.buttons)b.pressed=false;
      await frame();
    },input);
  }
  await button(demo,"Harvest").waitFor();
  await pad(0);
  await see("Empty plot · Bag 1 · Market 2 each");
  await button(demo,"Sell crops").waitFor();
  await pad(7);
  await see("Score 2 / 15");
  await button(demo,"Plant").waitFor();
  await pad("stick");
  await see("Ready to harvest");
  await pad(1);
  await button(demo,"Resume").waitFor();
  await pad(1);
  await button(demo,"Resume").waitFor({state:"hidden"});
  await choose("Restart");
  await studio.locator("summary").first().click();
  await studio.getByRole("button",{name:/^primary /i}).press("KeyZ");
  await demo.focus();
  await page.keyboard.press("KeyZ");
  await see("Ready to harvest");
  await choose("Restart");
  await page.addScriptTag({path:axe});
  const issues=await page.evaluate(async()=> (await axe.run(".gz-game-demo")).violations.map(v=>[v.id,v.nodes[0].target]));
  assert.deepEqual(issues,[]);
  const shell=demo.locator(".gz-gameshell"),panel=demo.locator(".gz-game-panel");
  await shell.evaluate(el=>{for(const side of ["left","top","bottom","right"])el.style.setProperty("--gz-safe-"+side,"22px")});
  for(const [width,height] of [[320,740],[390,844],[844,390],[1280,800]]){
    await page.setViewportSize({width,height});
    assert.ok(await demo.evaluate(el=>el.scrollWidth<=el.clientWidth+1),"HUD overflow at "+width);
    for(const y of ["top","center","bottom"])for(const x of ["left","center","right"]){
      const anchor=x===y?"center":y+"-"+x;
      await studio.getByLabel("HUD anchor").selectOption(anchor);
      const a=await shell.boundingBox(),b=await panel.boundingBox();
      const offset=(side,space)=>side==="center"?space/2:["top","left"].includes(side)?22:space-22;
      assert.ok(Math.abs(b.x-a.x-offset(x,a.width-b.width))<3&&Math.abs(b.y-a.y-offset(y,a.height-b.height))<3,width+" "+anchor+" "+JSON.stringify([a,b]));
    }
    await studio.getByLabel("HUD anchor").selectOption("top-left");
    await page.mouse.move(0,0);
    await page.evaluate(()=>document.fonts.ready);
    const rows=await demo.locator(":scope > .gz-game-actions").evaluateAll(groups=>groups.map(group=>{
      const starts=new Map();
      for(const el of group.children){
        const {top,left}=el.getBoundingClientRect();
        if(!starts.has(top))starts.set(top,left-group.getBoundingClientRect().left);
      }
      return [...starts.values()];
    }));
    assert.equal(rows.length,3);
    if(width<=390)for(const row of rows)assert.ok(row.every(x=>Math.abs(x)<1),JSON.stringify(rows));
    if(width===1280)assert.ok(rows.every(row=>row[0]>0));
    const png=await demo.screenshot({animations:"disabled",path:folder+"/game-"+width+".png"});
    hashes[width]=createHash("sha256").update(png).digest("hex");
  }
  const ref="benchmarks/visual/game-"+[platform(),arch(),browser.version()].join("-")+".json";
  writeFileSync(folder+"/game-hashes.json",JSON.stringify(hashes,null,2)+"\n");
  if(process.argv.includes("--record"))writeFileSync(ref,JSON.stringify(hashes,null,2)+"\n");
  else if(existsSync(ref))assert.deepEqual(hashes,JSON.parse(readFileSync(ref,"utf8")));
  await action("Cinematic");
  assert.equal(await panel.isVisible(),false);
  await action("Cinematic");
  await action("Fullscreen");
  await page.waitForFunction(()=>document.fullscreenElement);
  await action("Fullscreen");
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.evaluate(()=>{window.pulses=[];navigator.vibrate=value=>{window.pulses.push(value);return true}});
  await studio.getByLabel("Haptics",{exact:true}).check();
  await action("Damage");
  await page.waitForFunction(()=>window.pulses.length===1);
  await studio.getByLabel("Low power",{exact:true}).check();
  await action("Damage");
  assert.equal(await demo.locator(".gz-game-fx").getAttribute("data-effect"),"still");
  assert.deepEqual(await page.evaluate(()=>window.pulses),[30]);
  await choose("Run game benchmark");
  await studio.locator("output").filter({hasText:"FPS"}).waitFor();
  await page.setViewportSize({width:390,height:844});
  await go("components/game-input/");
  const touch=button(page,"Action").first();
  await touch.tap();
  await page.getByText("Tap",{exact:true}).first().waitFor();
  await touch.scrollIntoViewIfNeeded();
  const box=await touch.boundingBox(),cdp=await page.context().newCDPSession(page);
  const finger=(type,dx=0)=>cdp.send("Input.dispatchTouchEvent",{type,touchPoints:type==="touchEnd"?[]:[{x:box.x+box.width/2+dx,y:box.y+box.height/2}]});
  await finger("touchStart");await page.getByText("Hold",{exact:true}).first().waitFor();await finger("touchEnd");
  await finger("touchStart");await finger("touchMove",40);await finger("touchEnd");
  await page.getByText("Swipe right",{exact:true}).first().waitFor();
  await go("components/game-shell/");
  const menu=page.locator(".gz-gameshell__menu-trigger").first();
  await menu.press("Enter");
  await page.waitForFunction(()=>document.querySelector(".gz-gameshell__menu-trigger")?.ariaExpanded==="true");
  await page.keyboard.press("Escape");
  await page.waitForFunction(()=>document.activeElement.matches(".gz-gameshell__menu-trigger"));
  await button(page,"Open Inventory + Item Info").first().click();
  const overlay=page.locator('[data-slot="game-shell-overlay"]').first();
  await overlay.waitFor();
  await page.keyboard.press("Escape");
  await overlay.waitFor({state:"hidden"});
  await page.locator(".gz-gameshell__panel").first().waitFor();
  await page.keyboard.press("Escape");
  await page.locator(".gz-gameshell__panel").first().waitFor({state:"hidden"});
  await go("components/game-economy/");
  await button(page,"Bag 1 Mint M 8").first().click();
  await page.getByLabel("Quantity").first().fill("3");
  await button(page,"Chest 1 Empty").first().click();
  await page.getByText("Moved 3",{exact:true}).first().waitFor();
  await button(page,"Bag 1 Mint M 5").first().dragTo(button(page,"Chest 1 Mint M 3").first());
  await button(page,"Bag 1 Empty").first().waitFor();
  await go("game-ui/");
  const links=await page.locator("#kit + div tbody a").evaluateAll(nodes=>nodes.map(a=>a.pathname));
  assert.ok(links.length>30&&new Set(links).size===links.length);
  for(const link of links)assert.ok(existsSync(resolve("dist","."+link,"index.html")),link);
  const names=await page.locator("#install ~ *").evaluateAll(nodes=>[...new Set(nodes.flatMap(node=>[...node.textContent.matchAll(/goozz-ui\/goozz-ui\/([a-z0-9-]+)/g)].map(m=>m[1])))]);
  assert.ok(names.length>=links.length,JSON.stringify(names));
  for(const name of names)assert.ok(existsSync("public/r/"+name+".json"),name);
  assert.deepEqual(errors,[]);
  await page.close();
  const bridge=resolve(folder,"GameBridge.tsx");
  writeFileSync(bridge,`import { GameShell, GameShellStage, HealthBar, TradingPanel, PlayerLobby, GameFX } from "@goozz-ui/ui";
import { SpatialGameShell } from "@goozz-ui/ui/spatial";
import type { Round } from "./Game0";
import type {} from "@react-three/fiber";
export { TradingPanel, PlayerLobby, GameFX };
export function Hud({round,spatial}:{round:Round,spatial:boolean}){
  return spatial ? <SpatialGameShell hud={<mesh name={String(round.hp)}/>}/> :
    <GameShell><GameShellStage><HealthBar value={round.hp} max={100}/></GameShellStage></GameShell>;
}`);
  entry.push(bridge);
  await build({configFile:false,logLevel:"error",resolve:{alias:{
    "@goozz-ui/ui":resolve("packages/goozz-ui/dist"),
    "@goozz-ui/icons":resolve("packages/goozz-ui-icons/src/react/index.ts"),
  }},build:{write:false,lib:{entry,formats:["es"]},rollupOptions:{external:["react","react/jsx-runtime","react-dom"]}}});
}
