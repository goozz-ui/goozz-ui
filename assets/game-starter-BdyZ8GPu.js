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

function GameSceneArt({game,round,team,fx,onTap}:{game:GamePreset["game"];round:Round;team:string;fx?:{id:number;effect:GameEffect;label:string};onTap:()=>void}){
  const pct=Math.min(100,Math.round((round.score/15)*100));
  const hit=fx?.effect==="health-loss"||fx?.effect==="critical";
  const pop=fx?.effect==="coin"||fx?.effect==="loot"||fx?.effect==="level"||fx?.effect==="combo";
  const wrap:React.CSSProperties={position:"absolute",inset:0,width:"100%",height:"100%",cursor:"pointer"};
  const svgProps={viewBox:"0 0 640 320",preserveAspectRatio:"xMidYMid slice",style:{display:"block",width:"100%",height:"100%"},"aria-hidden":true as const};
  return <div style={wrap} onClick={onTap}>
    {game==="Cozy Farm"&&<svg {...svgProps}>
      <defs>
        <linearGradient id="gz-cf-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7cc8f5"/><stop offset="100%" stopColor="#dff5e1"/></linearGradient>
        <linearGradient id="gz-cf-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#85c86b"/><stop offset="100%" stopColor="#4f9443"/></linearGradient>
      </defs>
      <rect width="640" height="320" fill="url(#gz-cf-sky)"/>
      <circle cx="552" cy="48" r="28" fill="#ffd966" stroke="#c88a1e" strokeWidth="3"/>
      <g fill="#fff" opacity="0.88"><ellipse cx="220" cy="46" rx="42" ry="15"/><ellipse cx="250" cy="40" rx="28" ry="13"/><ellipse cx="425" cy="60" rx="34" ry="12"/></g>
      <path d="M0 132 Q170 86 350 128 T640 116 L640 320 L0 320 Z" fill="url(#gz-cf-hill)"/>
      <g transform="translate(476 62)">
        <polygon points="0,34 44,4 88,34" fill="#b43c2c" stroke="#4a2518" strokeWidth="3"/>
        <rect x="10" y="34" width="68" height="48" rx="4" fill="#d3543d" stroke="#4a2518" strokeWidth="3"/>
        <rect x="33" y="48" width="22" height="34" fill="#6f3b22" stroke="#4a2518" strokeWidth="2.5"/>
        <path d="M33 48 L55 82 M55 48 L33 82" stroke="#f7e7c8" strokeWidth="2"/>
      </g>
      {[0,1,2,3,4,5].map(i=>{
        const x=72+(i%3)*124,y=138+Math.floor(i/3)*48;
        return <g key={i} transform={\`translate(\${x} \${y})\`}>
          <rect width="104" height="34" rx="10" fill="#8b5a34" stroke="#4a2e18" strokeWidth="3"/>
          <rect x="8" y="7" width="88" height="20" rx="6" fill="#6d4323"/>
          {round.planted&&[20,46,72].map(cx=><g key={cx}>
            <path d={\`M\${cx} 22 Q\${cx-6} 6 \${cx-10} 0 M\${cx} 22 Q\${cx+6} 6 \${cx+10} 0 M\${cx} 22 L\${cx} -6\`} stroke="#e8b838" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
            <circle cx={cx} cy="-7" r="4" fill="#ffe173"/>
          </g>)}
        </g>;
      })}
      {Array.from({length:Math.min(5,round.items)},(_,i)=><g key={i} transform={\`translate(\${474+i*24} 166)\`}>
        <rect width="20" height="20" rx="4" fill="#e6b042" stroke="#5b3a17" strokeWidth="2.5"/>
        <circle cx="10" cy="6" r="5" fill="#ffd966"/>
      </g>)}
      <rect x="472" y="202" width="124" height="12" rx="6" fill="#4a2e18" opacity="0.35"/>
      <rect x="472" y="202" width={Math.max(8,pct*1.24)} height="12" rx="6" fill="#f3b72f"/>
    </svg>}

    {game==="Fantasy RPG"&&<svg {...svgProps}>
      <defs>
        <linearGradient id="gz-rpg-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1b1538"/><stop offset="60%" stopColor="#35245d"/><stop offset="100%" stopColor="#211834"/></linearGradient>
        <radialGradient id="gz-rpg-glow" cx="50%" cy="42%" r="48%"><stop offset="0%" stopColor="#a855f7" stopOpacity="0.48"/><stop offset="100%" stopColor="#a855f7" stopOpacity="0"/></radialGradient>
      </defs>
      <rect width="640" height="320" fill="url(#gz-rpg-bg)"/>
      <circle cx="320" cy="130" r="145" fill="url(#gz-rpg-glow)"/>
      <path d="M0 194 L640 194 L640 320 L0 320 Z" fill="#2a2142"/>
      <ellipse cx="185" cy="204" rx="64" ry="14" fill="#130d24" opacity="0.6"/>
      <ellipse cx="455" cy="204" rx="74" ry="16" fill="#130d24" opacity="0.6"/>
      <g transform="translate(140 94)">
        <rect x="26" y="42" width="38" height="54" rx="10" fill="#4f79c8" stroke="#15102a" strokeWidth="3"/>
        <circle cx="45" cy="26" r="20" fill="#d8e3f8" stroke="#15102a" strokeWidth="3"/>
        <rect x="33" y="20" width="24" height="8" rx="3" fill="#202a46"/>
        <path d={\`M66 62 L\${108+round.level*6} \${20-Math.min(14,round.level*2)}\`} stroke={round.level>=3?"#fbbf24":round.level===2?"#34d399":"#cbd5e1"} strokeWidth="8" strokeLinecap="round"/>
        <circle cx={108+round.level*6} cy={20-Math.min(14,round.level*2)} r={5+Math.min(5,round.level)} fill="#fef08a" opacity="0.85"/>
      </g>
      <g transform={\`translate(\${hit?398:408} 82)\`}>
        <path d="M12 114 Q6 36 52 24 Q98 36 92 114 Z" fill={pop?"#c084fc":"#7c3aed"} stroke="#180d2e" strokeWidth="3.5"/>
        <circle cx="36" cy="64" r="7" fill="#fef08a"/><circle cx="68" cy="64" r="7" fill="#fef08a"/>
        <path d="M36 86 Q52 78 68 86" stroke="#180d2e" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
        <polygon points="52,2 62,26 42,26" fill="#38bdf8" stroke="#180d2e" strokeWidth="2.5"/>
      </g>
      {pop&&<path d="M250 96 Q330 56 402 120" stroke="#fde047" strokeWidth="6" fill="none" strokeLinecap="round"/>}
      {Array.from({length:Math.min(6,round.items)},(_,i)=><polygon key={i} points="0,-10 8,0 0,10 -8,0" transform={\`translate(\${110+i*24} 222)\`} fill="#38bdf8" stroke="#0f172a" strokeWidth="2"/>)}
    </svg>}

    {game==="Dungeon Crawler"&&<svg {...svgProps}>
      <rect width="640" height="320" fill="#181622"/>
      {[0,1,2,3,4].map(i=><rect key={i} x={i*132} y="0" width="128" height="196" fill="#232030" stroke="#12101a" strokeWidth="3"/>)}
      <path d="M204 198 L204 82 A116 116 0 0 1 436 82 L436 198 Z" fill="#100e18" stroke="#3c3650" strokeWidth="6"/>
      <rect x="0" y="198" width="640" height="122" fill="#2b2739"/>
      {[120,520].map(tx=><g key={tx} transform={\`translate(\${tx} 86)\`}>
        <rect x="-5" y="12" width="10" height="34" rx="3" fill="#6b4423"/>
        <path d="M0 -14 Q14 2 0 18 Q-14 2 0 -14 Z" fill="#f97316"/>
        <circle cx="0" cy="4" r="6" fill="#fde047"/>
      </g>)}
      <g transform="translate(268 74)">
        <rect x="14" y="26" width="76" height="84" rx="14" fill="#475569" stroke="#0f172a" strokeWidth="3.5"/>
        <rect x="28" y="48" width="48" height="16" rx="6" fill="#0f172a"/>
        <circle cx="42" cy="56" r="5" fill="#ef4444"/><circle cx="62" cy="56" r="5" fill="#ef4444"/>
        <rect x="16" y="6" width="72" height="10" rx="5" fill="#0f172a"/>
        <rect x="16" y="6" width={Math.max(4,72*(Math.max(0,15-round.score)/15))} height="10" rx="5" fill="#ef4444"/>
      </g>
      {pop&&<path d="M135 178 Q220 100 308 124" stroke="#38bdf8" strokeWidth="6" fill="none" strokeLinecap="round"/>}
      {Array.from({length:Math.min(5,round.items)},(_,i)=><g key={i} transform={\`translate(\${90+i*26} 184)\`}>
        <rect x="5" y="0" width="8" height="6" fill="#cbd5e1"/><circle cx="9" cy="14" r="9" fill="#ec4899" stroke="#1e1b4b" strokeWidth="2"/>
      </g>)}
    </svg>}

    {game==="Card Battler"&&<svg {...svgProps}>
      <defs>
        <radialGradient id="gz-cb-felt" cx="50%" cy="42%" r="65%"><stop offset="0%" stopColor="#1e6f5c"/><stop offset="100%" stopColor="#103d34"/></radialGradient>
      </defs>
      <rect width="640" height="320" fill="#3b2416"/>
      <rect x="18" y="14" width="604" height="292" rx="22" fill="url(#gz-cb-felt)" stroke="#7c4d2b" strokeWidth="5"/>
      <ellipse cx="320" cy="130" rx="205" ry="76" fill="none" stroke="#34d399" strokeOpacity="0.22" strokeWidth="3" strokeDasharray="10 8"/>
      <g transform="translate(274 26)">
        <circle cx="46" cy="30" r="24" fill="#312e81" stroke="#c4b5fd" strokeWidth="3"/>
        <circle cx="38" cy="28" r="3.5" fill="#fde047"/><circle cx="54" cy="28" r="3.5" fill="#fde047"/>
      </g>
      <g transform="translate(476 120)">
        {Array.from({length:5},(_,i)=><circle key={i} cx={i*22} cy="0" r="8" fill={i<round.energy?"#38bdf8":"#1e293b"} stroke="#e0f2fe" strokeWidth="2"/>)}
      </g>
      {Array.from({length:Math.min(4,round.items)},(_,i)=><g key={i} transform={\`translate(\${74+i*28} 108)\`}>
        <path d="M10 0 L20 5 L18 18 L10 24 L2 18 L0 5 Z" fill="#60a5fa" stroke="#eff6ff" strokeWidth="2"/>
      </g>)}
    </svg>}

    {game==="Team Arena"&&<svg {...svgProps}>
      <rect width="640" height="320" fill="#1e4d35"/>
      <rect x="24" y="16" width="592" height="288" rx="18" fill="#256345" stroke="#bbf7d0" strokeOpacity="0.45" strokeWidth="3"/>
      <line x1="320" y1="16" x2="320" y2="304" stroke="#bbf7d0" strokeOpacity="0.4" strokeWidth="3"/>
      <circle cx="320" cy="126" r="52" fill="none" stroke="#bbf7d0" strokeOpacity="0.4" strokeWidth="3"/>
      <rect x="24" y="68" width="58" height="116" rx="10" fill="#2563eb" opacity="0.55"/>
      <rect x="558" y="68" width="58" height="116" rx="10" fill="#dc2626" opacity="0.55"/>
      <circle cx="165" cy="126" r="18" fill={team==="Blue"?"#3b82f6":"#ef4444"} stroke="#fff" strokeWidth="3"/>
      <circle cx="475" cy="126" r="18" fill={team==="Blue"?"#ef4444":"#3b82f6"} stroke="#fff" strokeWidth="3"/>
      {Array.from({length:Math.min(4,round.items)},(_,i)=><g key={i} transform={\`translate(\${280+i*24} 38)\`}>
        <line x1="0" y1="0" x2="0" y2="28" stroke="#fff" strokeWidth="3"/>
        <polygon points="0,2 18,9 0,16" fill="#fbbf24"/>
      </g>)}
      <rect x="160" y="196" width="320" height="12" rx="6" fill="#0f172a" opacity="0.55"/>
      <rect x="160" y="196" width={Math.max(12,320*(round.score+1)/(round.score+round.rival+2))} height="12" rx="6" fill={team==="Blue"?"#3b82f6":"#ef4444"}/>
    </svg>}

    {game==="Racing"&&<svg {...svgProps}>
      <defs>
        <linearGradient id="gz-rc-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1e3a8a"/><stop offset="100%" stopColor="#60a5fa"/></linearGradient>
      </defs>
      <rect width="640" height="110" fill="url(#gz-rc-sky)"/>
      <rect y="110" width="640" height="210" fill="#3a7d44"/>
      <polygon points="240,110 400,110 595,320 45,320" fill="#334155"/>
      <polygon points="240,110 254,110 78,320 45,320" fill="#ef4444"/>
      <polygon points="386,110 400,110 595,320 562,320" fill="#ef4444"/>
      <line x1="320" y1="116" x2="320" y2="316" stroke="#f8fafc" strokeWidth="5" strokeDasharray="22 18"/>
      {round.items>100&&<g transform="translate(476 36)">
        <polygon points="32,0 64,54 0,54" fill="#fbbf24" stroke="#7f1d1d" strokeWidth="4"/>
        <text x="32" y="42" textAnchor="middle" fontSize="22" fontWeight="800" fill="#7f1d1d">!</text>
      </g>}
      <g transform={\`translate(\${264+Math.min(24,round.items/8)} 106)\`}>
        <rect x="8" y="20" width="96" height="36" rx="14" fill="#dc2626" stroke="#1e293b" strokeWidth="3.5"/>
        <rect x="26" y="8" width="60" height="22" rx="10" fill="#93c5fd" stroke="#1e293b" strokeWidth="3"/>
        <rect x="0" y="24" width="14" height="28" rx="4" fill="#0f172a"/><rect x="98" y="24" width="14" height="28" rx="4" fill="#0f172a"/>
      </g>
    </svg>}

    {game==="Survival"&&<svg {...svgProps}>
      <rect width="640" height="320" fill="#172a2a"/>
      <circle cx="536" cy="48" r="22" fill="#fef3c7" opacity="0.9"/>
      {[44,112,482,548,602].map((x,i)=><polygon key={i} points={\`\${x},192 \${x+28},94 \${x+56},192\`} fill="#1f4d3f"/>)}
      <rect y="188" width="640" height="132" fill="#28463a"/>
      <g transform="translate(290 144)">
        <ellipse cx="30" cy="44" rx="54" ry="16" fill="#f97316" opacity="0.24"/>
        <path d="M30 0 Q52 24 30 46 Q8 24 30 0 Z" fill="#f97316"/>
        <path d="M30 14 Q42 28 30 42 Q18 28 30 14 Z" fill="#fde047"/>
        <rect x="6" y="40" width="48" height="8" rx="4" fill="#78350f"/>
      </g>
      {round.level>=2&&<polygon points="108,198 162,120 216,198" fill="#d97706" stroke="#451a03" strokeWidth="3"/>}
      {Array.from({length:4},(_,i)=><rect key={i} x={470+i*28} y="168" width="22" height="12" rx="4" fill={i<round.wear?"#34d399":"#475569"} stroke="#0f172a" strokeWidth="2"/>)}
    </svg>}

    {game==="Idle Tycoon"&&<svg {...svgProps}>
      <defs>
        <linearGradient id="gz-ty-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1e293b"/><stop offset="100%" stopColor="#334155"/></linearGradient>
      </defs>
      <rect width="640" height="320" fill="url(#gz-ty-sky)"/>
      <rect y="198" width="640" height="122" fill="#475569"/>
      {Array.from({length:Math.min(6,1+round.level)},(_,i)=>{
        const h=72+i*16,x=88+i*78;
        return <g key={i}>
          <rect x={x} y={202-h} width="58" height={h} rx="6" fill={i%2?"#0ea5e9":"#f59e0b"} stroke="#0f172a" strokeWidth="3"/>
          <rect x={x+12} y={216-h} width="12" height="12" rx="2" fill="#fef08a"/>
          <rect x={x+34} y={216-h} width="12" height="12" rx="2" fill="#fef08a"/>
        </g>;
      })}
      {Array.from({length:Math.min(6,round.items)},(_,i)=><circle key={i} cx={556-(i%3)*20} cy={188-Math.floor(i/3)*18} r="10" fill="#fbbf24" stroke="#78350f" strokeWidth="2.5"/>)}
    </svg>}
  </div>;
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
  const hudCard:React.CSSProperties={
    position:"relative",zIndex:1,display:"grid",gap:4,justifyItems:"center",
    padding:"8px 14px",maxWidth:"min(100%, 480px)",fontSize:13.5,
    background:"color-mix(in srgb, var(--gz-surface) 92%, transparent)",
    color:"var(--gz-text)",border:"2px solid var(--gz-outline)",
    borderRadius:"var(--gz-game-radius, 14px)",boxShadow:"0 8px 24px #0004",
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
        <GameShellStage className="gz-game-scene" style={{position:"relative",overflow:"hidden",alignContent:"end",padding:"10px 12px"}}>
          <GameSceneArt game={game} round={round} team={team} fx={fx} onTap={()=>act(game==="Cozy Farm"&&round.planted?1:0)}/>
          <div style={hudCard}>
            <div style={{display:"flex",flexWrap:"wrap",alignItems:"baseline",justifyContent:"center",gap:"4px 12px"}}>
              <strong style={{fontSize:"clamp(15px, 2.2cqw, 19px)"}}>{game}</strong>
              <div style={{fontWeight:700,fontVariantNumeric:"tabular-nums"}}>Score {round.score} / 15</div>
            </div>
            <div>{stats[game]}</div>
            {game==="Card Battler"&&<div aria-label="Hand" role="group" className="gz-game-actions">
              {Array.from({length:round.bolts+round.guards},(_,i)=><span className="gz-game-panel" key={i}>{i<round.bolts?"Bolt":"Guard"} · 2</span>)}
            </div>}
            {game==="Survival"&&<ResourceBar label="Hunger reserve" resource="stamina" value={round.hp} max={100}/>}
            {game==="Dungeon Crawler"&&<BossBar label="Guardian" value={Math.max(0,15-round.score)} max={15} phases={3}/>}
            {["Dungeon Crawler","Card Battler"].includes(game)&&<ResourceBar value={round.energy} max={5}/>}
            {cooldown>0&&<Cooldown remaining={cooldown} total={500}/>}
            <div role="status">{fx?<GameFX key={fx.id} effect={fx.effect} combo={round.level} haptics={preset.haptics} lowPower={preset.lowPower}>{fx.label}</GameFX>:round.note}</div>
          </div>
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