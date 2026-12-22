import assert from "node:assert/strict";
import { build } from "vite";
import { resolve } from "node:path";
import { writeFileSync, existsSync } from "node:fs";

export async function checkGames(browser,base,folder){
  const page=await browser.newPage({hasTouch:true,reducedMotion:"reduce",viewport:{width:390,height:844}});
  page.setDefaultTimeout(4500);
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  const go=async path=>page.goto(new URL(path,base).href,{waitUntil:"networkidle"});
  const button=(scope,name)=>scope.getByRole("button",{name,exact:true});
  const entry=[];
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
  // The systems must hold up without the docs' own styles, which people who install them do not have.
  for(const slug of ["game-combat","game-flow","game-economy"]){
    await go("components/"+slug+"/");
    const bare=await page.locator(".gsys-demo").first().evaluate(demo=>{
      demo.classList.remove("gsys-demo");
      const lists=[...demo.querySelectorAll("ul,ol")].filter(list=>list.className.includes("gz-"));
      return {lists:lists.length,marked:lists.filter(list=>getComputedStyle(list).listStyleType!=="none").length,wide:document.documentElement.scrollWidth-innerWidth};
    });
    assert.ok(bare.lists>0,slug);assert.equal(bare.marked,0,slug);assert.ok(bare.wide<=0,slug+" is wider than the phone");
    if(slug==="game-flow"){
      const teams=await page.locator(".gz-team").evaluateAll(all=>all.map(team=>getComputedStyle(team).outlineStyle));
      assert.deepEqual(teams.slice(0,2),["solid","none"]);
    }
  }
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
type Round = { hp: number };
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
