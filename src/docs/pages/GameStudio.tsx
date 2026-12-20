import { useEffect, useState, type CSSProperties } from "react";
import { Button, DamageNumber, Inventory, Inline, InputMapper, Stack, defaultGameKeys, KeyHint, ControllerHint } from "@/index";
import { NavIcon } from "../site/nav-icons";
import { CodeBlock } from "../site/CodeBlock";
import { GameStarter, games, type GamePreset } from "../examples/game-starter";
import source from "../examples/game-starter.tsx?raw";
import { Link } from "../site/router";

const instructions:Record<GamePreset["game"],string>={
  "Cozy Farm":"Plant and harvest, then sell your bag at market. Each six points increases your yield.",
  "Fantasy RPG":"Strike to collect gems. Spend two on a blade upgrade or turn in three to heal and score.",
  "Dungeon Crawler":"Explore for potions. Cast spells for points and drink potions to refill mana.",
  "Card Battler":"Each card costs two mana. Play bolts to score or guard to soften the next hit. End your turn to draw a fresh hand.",
  "Team Arena":"Pick your team before scoring. Capture a flag and assist to spend it. Defend to heal and reduce the opposing score.",
  Racing:"Accelerate and take a corner at 100 km/h or below. Brake before the turn to avoid a crash.",
  Survival:"Gather supplies and spend three to build a camp. Eat to recover hunger. Repair the tool after four uses.",
  "Idle Tycoon":"Earn coins each second. Spend three to raise income or collect your balance for points.",
};
const skins=["cozy","fantasy","arcade","sci-fi","dark","pixel","minimal"];
const anchors=["top-left","top-center","top-right","center-left","center","center-right","bottom-left","bottom-center","bottom-right"];
const defaults:GamePreset={game:"Cozy Farm",skin:"cozy",anchor:"top-left",scale:1,color:"#449858",font:"var(--gz-font-family)",keys:defaultGameKeys,sound:false,haptics:false,reduced:false,lowPower:false};

export function GameStudio(){
  const [preset,set]=useState(defaults);
  const [width,size]=useState("100%");
  const [seed,reset]=useState(0);
  const [kind,moduleName]=useState("game-combat");
  const change=(part:Partial<GamePreset>)=>set({...preset,...part});
  const code=`"use client";
import "@goozz-ui/ui/styles.css";
import "@goozz-ui/ui/fonts.css";
${source.replace('from "@/index"', 'from "@goozz-ui/ui"')}
export default function App(){
  return <GameStarter preset={${JSON.stringify(preset)}}/>;
}`;
  const css=`.gz-game-demo { --gz-game-health: ${preset.color}; --gz-rarity-epic: ${preset.color}; font-family: ${preset.font}; }
.gz-game-demo .gz-gameshell { --gz-hud-scale: ${preset.scale}; }`;
  return <section id="game-studio" aria-label="Game Studio">
    <div className="home-section__head">
      <p className="home-kit__eyebrow">Interactive HUD builder</p>
      <h2 className="home-h2 game-studio__title"><NavIcon name="Gamepad2" size={28}/>Game Studio</h2>
      <p className="home-p">Reach 15 points before your health runs out. Click the scene or actions to play, switch starters, and drag the health panel to snap it to any anchor.</p>
    </div>
    <Stack>
      <Inline>{(Object.keys(games) as GamePreset["game"][]).map((game,i)=>
        <Button key={game} size="sm" variant={preset.game===game?"default":"outline"} aria-pressed={preset.game===game} onClick={()=>change({game,skin:skins[i%skins.length] as GamePreset["skin"]})}>{game}</Button>)}</Inline>
      <p className="game-studio__note" aria-live="polite">{instructions[preset.game]}</p>

      <div className="studio-stage-card__bar">
        <h3 className="studio-panel__title">Playable starter · {preset.game}</h3>
        <div className="studio-meta-pills">
          <span>{preset.skin}</span>
          <span>{preset.anchor}</span>
          <span>{width==="100%"?"Desktop":width==="360px"?"Phone":"Landscape"}</span>
        </div>
      </div>
      <div style={{width,maxWidth:"100%",marginInline:"auto","--gz-preview-height":width==="740px"?"290px":width==="360px"?"465px":"360px"} as CSSProperties}>
        <GameStarter key={preset.game+seed} preset={preset} onAnchor={anchor=>change({anchor})}/>
      </div>

      <div className="studio-panel">
        <h3 className="studio-panel__title">HUD &amp; stage controls</h3>
        <div className="studio-controls-grid">
          <label className="studio-field">Skin<select value={preset.skin} onChange={e=>change({skin:e.target.value as GamePreset["skin"]})}>{skins.map(s=><option key={s}>{s}</option>)}</select></label>
          <label className="studio-field">HUD anchor<select value={preset.anchor} onChange={e=>change({anchor:e.target.value})}>{anchors.map(s=><option key={s}>{s}</option>)}</select></label>
          <label className="studio-field">Viewport<select value={width} onChange={e=>size(e.target.value)}><option value="100%">Desktop</option><option value="360px">Phone</option><option value="740px">Landscape</option></select></label>
          <label className="studio-field">Typeface<select value={preset.font} onChange={e=>change({font:e.target.value})}><option value="var(--gz-font-family)">Default</option><option value="monospace">Mono</option><option value="serif">Serif</option></select></label>
          <label className="studio-field">Health and epic color<span className="studio-color-wrap"><input type="color" value={preset.color} onChange={e=>change({color:e.target.value})}/><span className="studio-color-hex">{preset.color}</span></span></label>
          <label className="studio-field">HUD scale · {preset.scale}<input type="range" min=".75" max="1.25" step=".05" value={preset.scale} onChange={e=>change({scale:+e.target.value})}/></label>
        </div>
        <div className="game-studio__toolbar">
          <div className="studio-toggles">
            {(["sound","haptics","reduced","lowPower"] as const).map((key,i)=>
              <label key={key} className="studio-toggle" data-checked={preset[key]||undefined}><input type="checkbox" checked={preset[key]} onChange={e=>change({[key]:e.target.checked})}/>{["Sound","Haptics","Reduce motion","Low power"][i]}</label>)}
          </div>
          <Button size="sm" variant="outline" onClick={()=>reset(seed+1)}>Restart</Button>
        </div>
      </div>

      <details><summary>Keyboard and controller</summary>
        <p>Focus the play area. Use left, up and right for the three actions, or <KeyHint code={preset.keys.primary}/>, <KeyHint code={preset.keys.confirm}/> and <KeyHint code={preset.keys.secondary}/>. On Xbox use <ControllerHint layout="xbox" action="primary"/>, A and RT. Back pauses. Focus a mapping and press a new key to rebind it.</p>
        <InputMapper keys={preset.keys} onKeysChange={keys=>change({keys})}/>
      </details>

      <div className="studio-panel">
        <h3 className="studio-panel__title">Export &amp; install</h3>
        <div className="studio-downloads">{[["App.tsx",code],["game.css",css],["game.json",JSON.stringify(preset,null,2)]].map(([file,text])=>
          <Button asChild size="sm" variant="outline" key={file}><a download={file} href={"data:text/plain;charset=utf-8,"+encodeURIComponent(text)}><NavIcon name="Download"/>{file}</a></Button>)}</div>
        <p className="business-studio__hint">Install @goozz-ui/ui in a React TypeScript project and use App.tsx as your entry component. Replace the sample actions with your game state. Downloads include the preset, not round progress.</p>
        <details><summary>Integrate {preset.game}</summary>
          <p>Pause to save or load one slot per game in this browser. Pass a storage adapter with getItem and setItem to GameStarter for custom persistence. Saves include the round, team and cooldown.</p>
          <p>Save App.tsx in src. Run the install command and mount the default App, or use the named GameStarter with the downloaded game.json. The callback receives the initial round and each update. Keep purchases and rewards on your server.</p>
          <CodeBlock title="Terminal" code="npm install @goozz-ui/ui"/>
          <CodeBlock title="Game.tsx" code={`import { GameStarter, type GamePreset } from "./App"
import preset from "./game.json"

export function Game() {
  return <GameStarter preset={preset as GamePreset}
    onRoundChange={round => console.log("${preset.game}", round.score, round.hp)} />
}`}/>
        </details>
        <details><summary>Starter source</summary><CodeBlock code={code} title="App.tsx" maxHeight={360}/></details>
        <label className="studio-field">Registry module<select value={kind} onChange={e=>moduleName(e.target.value)}>{["game-input","game-combat","game-flow","game-economy","game-shell"].map(k=><option key={k}>{k}</option>)}</select></label>
        <CodeBlock code={"npx shadcn@latest add https://www.goozz.io/r/"+kind+".json"} title="Terminal"/>
      </div>

      <GameLab/>
      <details><summary>Physical device checks</summary>
        <ol>
          <li>Connect a controller, focus the play area and release each control between presses. Check the stick, D-pad, triggers and confirm. Back should pause and resume once. Disconnect and continue with the keyboard.</li>
          <li>On a phone with vibration support enable Haptics and tap Damage. Check one short pulse, then repeat with Low power and Reduce motion separately. Both should silence the pulse. Rotate the phone and check HUD edges.</li>
          <li>Open <Link to="/demos/pump-station">Pump Station</Link> on a compatible headset. Enter the supported immersive mode, select a control, exit and verify that the 2D controls still respond.</li>
        </ol>
        <p>Record device, browser version, input method and observed result for each run. Browser emulation cannot confirm physical feedback.</p>
      </details>
      <div className="home-use__links"><Link to="/docs/game-ui">Game Kit reference →</Link></div>
    </Stack>
  </section>;
}

function heap(){
  return (performance as Performance & {memory?:{usedJSHeapSize:number}}).memory?.usedJSHeapSize;
}

function GameLab(){
  const [run,start]=useState<{before?:number}|null>(null);
  const [report,show]=useState("");
  useEffect(()=>{
    if(!run)return;
    let first=performance.now(),frames=0,id=0;
    function sample(now:number){
      if(!frames)first=now;
      if(frames++<60){id=requestAnimationFrame(sample);return}
      const ms=(now-first)/60,after=heap();
      const memory=after!==undefined&&run?.before!==undefined
        ? ((after-run.before)/1048576).toFixed(2)+" MiB heap change"
        : "Heap measurement unavailable";
      show(ms.toFixed(2)+" ms/frame · "+(1000/ms).toFixed(1)+" FPS · "+memory);
      start(null);
    }
    id=requestAnimationFrame(sample);
    return ()=>cancelAnimationFrame(id);
  },[run]);
  return <section className="studio-panel" aria-label="Game Quality Lab">
    <h3 className="studio-panel__title">Game Quality Lab</h3>
    <p className="business-studio__hint">Mount 1,000 inventory slots and 100 damage numbers for 60 frames. Keep this tab visible. Timing excludes initial mount. Heap change is approximate and includes other page activity.</p>
    <div className="studio-downloads">
      <Button size="sm" disabled={!!run} onClick={()=>{show("Sampling…");start({before:heap()})}}>Run game benchmark</Button>
      <output className="studio-output">{report||"Idle — click to sample 60 frames"}</output>
    </div>
    {run&&<div inert>
      <div style={{display:"grid",gridTemplateColumns:"repeat(10,1fr)",fontSize:12}}>
        {Array.from({length:100},(_,i)=><span key={i} className="gz-game-fx" data-effect="damage"><DamageNumber amount={-i-1}/></span>)}
      </div>
      <div style={{maxHeight:240,overflow:"auto"}}>
        <Inventory tooltip={false} movable={false} items={Array.from({length:1000},(_,i)=>({id:String(i),name:"Gem "+i,quantity:i+1}))}/>
      </div>
    </div>}
  </section>
}
