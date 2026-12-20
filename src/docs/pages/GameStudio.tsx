import { useEffect, useState, type CSSProperties } from "react";
import { Button, DamageNumber, Inventory, Inline, InputMapper, Stack, defaultGameKeys, KeyHint, ControllerHint } from "@/index";
import { NavIcon } from "../site/nav-icons";
import { CodeBlock } from "../site/CodeBlock";
import { GameStarter, games, type GamePreset } from "../examples/game-starter";
import source from "../examples/game-starter.tsx?raw";
import { Link } from "../site/router";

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
  const select:CSSProperties={display:"block",width:"100%",padding:8,minHeight:44,color:"var(--gz-text)",background:"var(--gz-surface)",borderRadius:10,border:"2px solid var(--gz-outline)"};
  return <section id="game-studio" aria-label="Game Studio">
    <h2 className="home-h2"><NavIcon name="Gamepad2" size={32}/> Game Studio</h2>
    <Stack>
      <p>Reach 15 points before your health runs out. Changing starter resets the round. Drag the health panel to snap it into place or pick an anchor.</p>
      <Inline>{(Object.keys(games) as GamePreset["game"][]).map((game,i)=>
        <Button key={game} variant={preset.game===game?"default":"outline"} aria-pressed={preset.game===game} onClick={()=>change({game,skin:skins[i%skins.length] as GamePreset["skin"]})}>{game}</Button>)}</Inline>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,160px),1fr))",gap:12}}>
        <label>Skin<select style={select} value={preset.skin} onChange={e=>change({skin:e.target.value as GamePreset["skin"]})}>{skins.map(s=><option key={s}>{s}</option>)}</select></label>
        <label>HUD anchor<select style={select} value={preset.anchor} onChange={e=>change({anchor:e.target.value})}>{anchors.map(s=><option key={s}>{s}</option>)}</select></label>
        <label>Viewport<select style={select} value={width} onChange={e=>size(e.target.value)}><option value="100%">Desktop</option><option value="360px">Phone</option><option value="740px">Landscape</option></select></label>
        <label>Typeface<select style={select} value={preset.font} onChange={e=>change({font:e.target.value})}><option value="var(--gz-font-family)">Default</option><option value="monospace">Mono</option><option value="serif">Serif</option></select></label>
        <label>Health and epic color<input type="color" style={select} value={preset.color} onChange={e=>change({color:e.target.value})}/></label>
        <label>HUD scale · {preset.scale}<input style={{width:"100%",minHeight:44}} type="range" min=".75" max="1.25" step=".05" value={preset.scale} onChange={e=>change({scale:+e.target.value})}/></label>
      </div>
      <Inline>{(["sound","haptics","reduced","lowPower"] as const).map((key,i)=>
        <label key={key}><input type="checkbox" checked={preset[key]} onChange={e=>change({[key]:e.target.checked})}/> {["Sound","Haptics","Reduce motion","Low power"][i]}</label>)}
        <Button variant="outline" onClick={()=>reset(seed+1)}>Restart</Button></Inline>
      <div style={{width,maxWidth:"100%",marginInline:"auto","--gz-preview-height":width==="740px"?"290px":width==="360px"?"465px":"360px"} as CSSProperties}>
        <GameStarter key={preset.game+seed} preset={preset} onAnchor={anchor=>change({anchor})}/>
      </div>
      <details><summary>Keyboard and controller</summary>
        <p>Focus the play area. Use left, up and right for the three actions, or <KeyHint code={preset.keys.primary}/>, <KeyHint code={preset.keys.confirm}/> and <KeyHint code={preset.keys.secondary}/>. On Xbox use <ControllerHint layout="xbox" action="primary"/>, A and RT. Back pauses. Focus a mapping and press a new key to rebind it.</p>
        <InputMapper keys={preset.keys} onChange={keys=>change({keys})}/>
      </details>
      <Inline>{[["App.tsx",code],["game.css",css],["game.json",JSON.stringify(preset,null,2)]].map(([file,text])=>
        <Button asChild variant="outline" key={file}><a download={file} href={"data:text/plain;charset=utf-8,"+encodeURIComponent(text)}><NavIcon name="Download"/>{file}</a></Button>)}</Inline>
      <p>Install @goozz-ui/ui in a React TypeScript project and use App.tsx as your entry component. Replace the sample actions with your game state. Downloads include the preset, not round progress.</p>
      <details><summary>Starter source</summary><CodeBlock code={code} title="App.tsx" maxHeight={360}/></details>
      <label>Registry module<select style={select} value={kind} onChange={e=>moduleName(e.target.value)}>{["game-input","game-combat","game-flow","game-economy","game-shell"].map(k=><option key={k}>{k}</option>)}</select></label>
      <CodeBlock code={"npx shadcn@latest add https://www.goozz.io/r/"+kind+".json"} title="Terminal"/>
      <GameLab/>
      <Link to="/docs/game-ui">Game Kit reference →</Link>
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
  return <section aria-label="Game Quality Lab">
    <h3>Game Quality Lab</h3>
    <p>Mount 1,000 inventory slots and 100 damage numbers for 60 frames. Keep this tab visible. Timing excludes initial mount. Heap change is approximate and includes other page activity.</p>
    <Button disabled={!!run} onClick={()=>{show("Sampling…");start({before:heap()})}}>Run game benchmark</Button>
    <output style={{display:"block"}}>{report}</output>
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
