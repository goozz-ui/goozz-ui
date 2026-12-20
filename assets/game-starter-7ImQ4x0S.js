import{n as e}from"./rolldown-runtime-BLXQ4ufn.js";var t=e({default:()=>n}),n=`import * as React from "react";
import {
  AbilityBar, BossBar, Button, Cooldown, GameFX, GameShell, GameShellHud,
  GameShellOverlay, GameShellStage, GoozzProvider, HealthBar, ResourceBar, ResultSummary,
  defaultGameKeys, useGameInput, type GameAction, type GameEffect, type GameShellProps,
} from "@/index";

export const games = {
  "Cozy Farm": ["Plant","Harvest","Sell crops"],
  "Fantasy RPG": ["Strike","Equip blade","Complete quest"],
  "Dungeon Crawler": ["Explore","Cast spell","Drink potion"],
  "Card Battler": ["Play bolt","Play shield","End turn"],
  "Team Arena": ["Capture","Defend","Assist"],
  "Racing": ["Accelerate","Brake","Take corner"],
  "Survival": ["Gather","Craft camp","Eat"],
  "Idle Tycoon": ["Earn","Upgrade","Collect"],
} as const;
export type GamePreset = {
  game:keyof typeof games; skin:NonNullable<GameShellProps["skin"]>; anchor:string;
  scale:number; color:string; font:string; sound:boolean; haptics:boolean; reduced:boolean;
  lowPower:boolean; keys:Record<GameAction,string>;
};
const initial={planted:false,bolts:2,guards:1,wear:4,rival:0,hp:100,score:0,items:0,level:1,energy:5,note:"Choose an action"};
export type Round=typeof initial;

export function play(game:GamePreset["game"],r:Round,i:number):Round {
  let {planted,bolts,guards,wear,rival,hp,score,items,level,energy}=r;
  let note:string=games[game][i];
  switch(game){
    case "Cozy Farm":
      if(i===0){note=planted?"Harvest before planting again":"Ready to harvest";planted=true}
      if(i===1){if(planted){items+=level;planted=false}else note="Plant a seed first"}
      if(i===2){
        if(!items)note="No crops to sell";
        else {score+=items*2;items=0;level=1+Math.floor(score/6);note="Sold at market"}
      }
      break;
    case "Fantasy RPG":
      if(i===0){items+=level;hp-=8}
      if(i===1){if(items>=2){items-=2;level++}else note="Collect two gems first"}
      if(i===2){if(items>=3){items-=3;score+=5;hp+=20}else note="Bring three gems"}
      break;
    case "Dungeon Crawler":
      if(i===0){items++;hp-=15;score++}
      if(i===1){if(energy>0){energy--;score+=3}else note="Drink a potion"}
      if(i===2){if(items){items--;hp+=20;energy++}else note="Find a potion first"}
      break;
    case "Card Battler":
      if(i===2){level++;energy=5;hp-=Math.max(0,20-10*items);items=0;bolts=2;guards=1}
      else if(i===0&&!bolts||i===1&&!guards)note="End turn to draw new cards";
      else if(energy>=2){energy-=2;if(i===0){bolts--;score+=3}else{guards--;items++}}
      else note="End turn to refill mana";
      break;
    case "Team Arena":
      if(i===0){score+=2;items++;hp-=16;rival+=2}
      if(i===1){hp+=12;rival=Math.max(0,rival-1)}
      if(i===2){if(items){items--;score+=3;rival++}else note="Capture a flag first"}
      if(rival>=15)hp=0;
      break;
    case "Racing":
      if(i===0)items=Math.min(200,items+40);
      if(i===1)items=Math.max(0,items-20);
      if(i===2){if(items>100){hp-=25;items=40;note="Too fast! Brake before turning"}
        else if(items>0){score+=Math.ceil(items/20);level++;items=0}else note="Accelerate first"}
      break;
    case "Survival":
      if(i===0){
        if(!wear){wear=4;note="Tool repaired"}
        else {items+=2;hp-=14;wear--}
      }
      if(i===1){if(items>=3){items-=3;level++;score+=5}else note="Gather three supplies"}
      if(i===2){if(items){items--;hp+=10}else note="Gather food first"}
      break;
    case "Idle Tycoon":
      if(i===0)items+=level;
      if(i===1){if(items>=3){items-=3;level++}else note="Earn three coins first"}
      if(i===2){score+=items;items=0}
      break;
  }
  return {planted,bolts,guards,wear,rival,hp:Math.max(0,Math.min(100,hp)),energy:Math.min(5,energy),score,level,items,note};
}

export type GameStorage = Pick<Storage, "getItem" | "setItem">;
export function GameStarter({preset,onAnchor,onRoundChange,storage}:{storage?:GameStorage;preset:GamePreset;onAnchor?:(anchor:string)=>void;onRoundChange?:(round:Readonly<Round>)=>void}){
  const {game}=preset;
  const [round,set]=React.useState(initial);
  const listener=React.useRef(onRoundChange);
  React.useEffect(()=>{listener.current=onRoundChange},[onRoundChange]);
  React.useEffect(()=>{listener.current?.(round)},[round]);
  const [team,choose]=React.useState("Blue");
  const [paused,pause]=React.useState(false);
  const [cinema,hide]=React.useState(false);
  const [cooldown,wait]=React.useState(0);
  const [fx,show]=React.useState<{id:number;effect:GameEffect;label:string}>();
  const root=React.useRef<HTMLDivElement>(null);
  const [message, announce] = React.useState("");
  const slot = "goozz:v1:" + game;
  function save() {
    try {
      (storage ?? window.localStorage).setItem(slot, JSON.stringify({ round, team, cooldown }));
      announce("Game saved");
    } catch { announce("Storage unavailable"); }
  }
  function load() {
    try {
      const raw = (storage ?? window.localStorage).getItem(slot);
      if (!raw) return announce("No saved game");
      const value = JSON.parse(raw);
      const valid = Object.entries(initial).every(([key, sample]) => {
        const field = value?.round?.[key];
        return typeof sample === "number" ? Number.isSafeInteger(field) && field >= 0 : typeof field === typeof sample;
      });
      if (!valid || value.round.hp > 100 || !["Red","Blue"].includes(value.team) ||
          !Number.isInteger(value.cooldown) || value.cooldown < 0 || value.cooldown > 3000) {
        return announce("Invalid saved game");
      }
      set(value.round); choose(value.team); wait(value.cooldown); show(undefined);
      announce("Game loaded");
    } catch { announce("Could not read saved game"); }
  }
  React.useEffect(()=>announce(""),[paused,game]);
  const finished=round.hp===0||round.score>=15;
  const running=!paused&&!finished;
  React.useEffect(()=>{
    if(!running || game!=="Idle Tycoon")return;
    const id=setInterval(()=>set(r=>({...r,items:r.items+r.level})),1000);
    return ()=>clearInterval(id);
  },[game,running]);
  React.useEffect(()=>{
    if(!running||!cooldown)return;
    const id=setTimeout(()=>wait(c=>Math.max(0,c-250)),250);
    return ()=>clearTimeout(id);
  },[running,cooldown]);
  function effect(effect:GameEffect,label:string){show(old=>({effect,label,id:(old?.id??0)+1}))}
  function act(index:number){
    if(!running||cooldown)return;
    const next=play(game,round,index);
    set(next);wait(500);
    effect(next.hp<round.hp?"health-loss":next.score>round.score?"coin":next.level>round.level?"level":"combo",next.note);
  }
  useGameInput(root,true,a=>{
    if(a==="back"){
      if(!paused&&!finished)pause(true);
      else if(paused)pause(false);
      return;
    }
    if(!running)return;
    act(a==="left"||a==="primary"?0:a==="right"||a==="secondary"?2:1);
  },preset.keys??defaultGameKeys);
  const stats={
    "Cozy Farm":(round.planted?"Ready":"Empty plot")+" · Bag "+round.items+" · Market 2 each",
    "Fantasy RPG":"Gems "+round.items+" · Blade +"+(round.level-1),
    "Dungeon Crawler":"Potions "+round.items,
    "Card Battler":"Turn "+round.level+" · Shields "+round.items,
    "Team Arena":team+" "+round.score+" · "+(team==="Blue"?"Red":"Blue")+" "+round.rival+" · Flags "+round.items,
    Racing:round.items+" km/h · Lap "+round.level+" · Rank "+Math.max(1,8-Math.floor(round.score/2)),
    Survival:"Supplies "+round.items+" · Tool "+round.wear+"/4",
    "Idle Tycoon":round.items+" coins · "+round.level+"/s",
  };
  return <GoozzProvider motionProfile="game" sound={preset.sound} motion={preset.reduced?"reduced":"system"}>
    <div ref={root} tabIndex={0} className="gz-game-demo" aria-label={game+" game"} role="group"
      style={{"--gz-game-health":preset.color,"--gz-rarity-epic":preset.color,fontFamily:preset.font} as React.CSSProperties}>
      <div className="gz-game-actions">
        <Button size="sm" disabled={finished} onClick={()=>pause(true)}>Pause</Button>
        <Button size="sm" aria-pressed={cinema} onClick={()=>hide(!cinema)}>Cinematic</Button>
        <Button size="sm" onClick={async()=>{
          try{if(document.fullscreenElement)await document.exitFullscreen();else await root.current?.requestFullscreen()}
          catch{effect("hit","Fullscreen unavailable")}
        }}>Fullscreen</Button>
      </div>
      <GameShell layout="fill" skin={preset.skin} hudScale={preset.scale} cinematic={cinema}>
        <GameShellStage className="gz-game-scene">
          <strong>{game}</strong>
          <div>{stats[game]}</div>
          {game==="Card Battler"&&<div aria-label="Hand" role="group" className="gz-game-actions">
            {Array.from({length:round.bolts+round.guards},(_,i)=><span className="gz-game-panel" key={i}>{i<round.bolts?"Bolt":"Guard"} · 2</span>)}
          </div>}
          <div>Score {round.score} / 15</div>
          {game==="Survival"&&<ResourceBar label="Hunger reserve" resource="stamina" value={round.hp} max={100}/>}
          {game==="Dungeon Crawler"&&<BossBar label="Guardian" value={Math.max(0,15-round.score)} max={15} phases={3}/>}
          {["Dungeon Crawler","Card Battler"].includes(game)&&<ResourceBar value={round.energy} max={5}/>}
          {cooldown>0&&<Cooldown remaining={cooldown} total={500}/>}
          <div role="status">{fx?<GameFX key={fx.id} effect={fx.effect} combo={round.level} haptics={preset.haptics} lowPower={preset.lowPower}>{fx.label}</GameFX>:round.note}</div>
        </GameShellStage>
        <GameShellHud position={preset.anchor as React.ComponentProps<typeof GameShellHud>["position"]}>
          <div className="gz-game-panel" style={{touchAction:onAnchor?"none":"auto",cursor:onAnchor?"grab":"auto"}}
            onPointerDown={e=>{if(onAnchor)e.currentTarget.setPointerCapture(e.pointerId)}}
            onPointerUp={e=>{
              const box=e.currentTarget.closest(".gz-gameshell")!.getBoundingClientRect();
              const index=(v:number)=>Math.min(2,Math.max(0,Math.floor(3*v)));
              const y=["top","center","bottom"][index((e.clientY-box.top)/box.height)];
              const x=["left","center","right"][index((e.clientX-box.left)/box.width)];
              onAnchor?.(x===y?"center":y+"-"+x);
            }}>
            <HealthBar value={round.hp} max={100}/>
          </div>
        </GameShellHud>
        <GameShellOverlay open={paused||finished} title={finished?"Result":"Paused"} onOpenChange={open=>{if(!open&&finished){set(initial);wait(0);show(undefined)}pause(open)}}>
          {finished?<ResultSummary title={round.hp?"Victory":"Game over"} stats={{Score:round.score}} onContinue={()=>{set(initial);wait(0);show(undefined)}}/>:
          <><div className="gz-game-actions">
            <Button onClick={()=>pause(false)}>Resume</Button>
            <Button variant="outline" onClick={save}>Save</Button>
            <Button variant="outline" onClick={load}>Load</Button>
          </div><output>{message}</output></>}
        </GameShellOverlay>
      </GameShell>
      {game==="Team Arena"&&!cinema&&<div role="group" aria-label="Choose team" className="gz-game-actions">
        {["Blue","Red"].map(name=><Button key={name} disabled={!running||round.score>0} aria-pressed={team===name} variant={team===name?"default":"outline"} onClick={()=>choose(name)}>{name}</Button>)}
      </div>}
      {!cinema&&<AbilityBar abilities={games[game].map((label,i)=>({label:game==="Survival"&&i===0&&!round.wear?"Repair tool":label,id:String(i),disabled:!running,remaining:cooldown}))} onUse={id=>act(+id)}/>}
      {onAnchor&&<div className="gz-game-actions">
        <Button disabled={!running} variant="outline" onClick={()=>{set(r=>({...r,hp:Math.max(0,r.hp-10)}));effect("critical","−10 HP")}}>Damage</Button>
        <Button disabled={!running} variant="outline" onClick={()=>wait(3000)}>Cooldown</Button>
        <Button disabled={!running} variant="reward" onClick={()=>{set(r=>({...r,score:r.score+1}));effect("loot","+1 reward")}}>Reward</Button>
      </div>}
    </div>
  </GoozzProvider>
}
`;export{t as n,n as t};