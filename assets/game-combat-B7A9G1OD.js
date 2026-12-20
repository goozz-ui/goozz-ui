var e=`import * as React from "react";
import { StatBar, formatDuration } from "./game-core";
import { Button } from "./button";
import { useOptionalGoozzSound } from "./sound";
import { useReducedMotion } from "./motion";

type Meter={value:number;max:number;label?:string};
export function ResourceBar({value,max,label="Mana",resource="mana"}:Meter & {resource?:"health"|"mana"|"stamina"|"shield"|"cooldown"}){
  return <StatBar value={Math.max(0,Math.min(max,value))} max={Math.max(1,max)} label={label} tone={"var(--gz-game-"+resource+")"}/>;
}
export function HealthBar(props:Meter){
  return <div className="gz-health" style={{"--gz-damage-trail": Math.max(0,Math.min(100,100*props.value/Math.max(1,props.max)))+"%"} as React.CSSProperties}><ResourceBar label="Health" {...props} resource="health"/></div>
}
export function ShieldBar(props:Meter){return <ResourceBar label="Shield" {...props} resource="shield"/>}
export function BossBar({phases=1,...props}:Meter & {phases?:number}){
  const phase=Math.min(phases,Math.max(1,Math.floor((1-props.value/Math.max(1,props.max))*phases)+1));
  return <HealthBar {...props} label={(props.label??"Boss")+" · Phase "+phase+"/"+phases}/>
}
export function TargetFrame({name,...health}:Meter & {name:string}){return <div className="gz-card"><strong>{name}</strong><HealthBar {...health}/></div>}
export function Cooldown({remaining,total}:{remaining:number;total:number}){
  return <ResourceBar label={remaining>0?formatDuration(remaining):"Ready"} value={total-remaining} max={total} resource="cooldown"/>
}
export function AbilityBar({abilities,onUse}:{abilities:{id:string;label:string;remaining?:number;disabled?:boolean}[];onUse:(id:string)=>void}){
  return <div className="gz-game-actions">{abilities.map(a=><Button key={a.id} disabled={a.disabled||(a.remaining??0)>0} onClick={()=>onUse(a.id)}>
    {a.label}{a.remaining && a.remaining>0?" "+Math.ceil(a.remaining/1000)+"s":""}</Button>)}</div>
}
export function DamageNumber({amount,critical=false}:{amount:number;critical?:boolean}){
  return <strong className="gz-damage" data-critical={critical||undefined}>{critical?"Critical ":""}{amount>0?"+":""}{amount}</strong>
}
export function CombatLog({events}:{events:string[]}){return <ol aria-live="polite" aria-relevant="additions" aria-label="Combat log">{events.map((e,i)=><li key={i}>{e}</li>)}</ol>}
export function Crosshair({size=32}:{size?:number}){return <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2}><circle cx={16} cy={16} r={9}/><path d="M16 0v11m0 10v11M0 16h11m10 0h11"/></svg>}
export function AmmoCounter({value,max,reloading,onReload}:Meter & {reloading?:boolean;onReload:()=>void}){
  return <Button disabled={reloading||value>=max} onClick={onReload}>{value}/{max} · {reloading?"Reloading":"Reload"}</Button>
}
export function RespawnTimer({remaining,onRespawn}:{remaining:number;onRespawn:()=>void}){
  return <Button disabled={remaining>0} onClick={onRespawn}>{remaining>0?"Respawn in "+formatDuration(remaining):"Respawn"}</Button>
}

export type GameEffect="damage"|"health-loss"|"hit"|"critical"|"flash"|"shake"|"xp"|"coin"|"loot"|"level"|"combo"|"rarity";
export function GameFX({effect,children,haptics=false,lowPower=false,combo=1}:{
  effect:GameEffect;children:React.ReactNode;combo?:number;haptics?:boolean;lowPower?:boolean;
}){
  const sound=useOptionalGoozzSound();
  const reduced=useReducedMotion();
  const played=React.useRef<GameEffect|null>(null);
  React.useEffect(()=>{
    if(played.current===effect)return;
    played.current=effect;
    sound?.play(["damage","health-loss","hit","flash","critical","shake"].includes(effect)?"error":"success");
    if(haptics&&!reduced&&!lowPower)navigator.vibrate?.(effect==="critical"?30:12);
  },[effect,haptics,reduced,sound,lowPower]);
  return <span key={effect} style={effect==="combo"&&!lowPower&&!reduced?{fontSize:Math.min(1.5,1+.05*Math.max(0,combo-1))+"em"}:undefined} className="gz-game-fx" data-effect={lowPower||reduced?"still":effect}>{children}</span>
}
`;export{e as default};