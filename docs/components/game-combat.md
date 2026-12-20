# Combat HUD

Health, shield, resources, boss phases, abilities, cooldowns, targets, ammo, respawn, combat history and one-shot GameFX.

Docs: https://www.goozz.io/docs/components/game-combat/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/game-combat`

### Usage

```tsx
import { HealthBar } from "@/components/ui/game-combat"

<HealthBar value={65} max={100} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| effect | `GameEffect` | – | Use damage, hit, health-loss, critical, flash, shake, xp, coin, loot, level, combo or rarity. Give each game event a unique React key. |
| combo | `number` | – | Combo text grows to a maximum of 1.5em. |
| lowPower | `boolean` | – | Suppress decorative animation and vibration but keep text and audio. |
| haptics | `boolean` | – | Opt into one short vibration on supported devices. |
| className | `string` | – | Added to the root element of every component (on HealthBar and ShieldBar it goes to the inner bar). |
| ...props | `ComponentProps of the root element` | – | Every component forwards its remaining props and ref to the root element. |
| labels | `Partial<XLabels>` | `English` | BossBar: phase. Cooldown: ready. AbilityBar: seconds. DamageNumber: critical. AmmoCounter: reload, reloading. RespawnTimer: respawn, respawnIn. |
| value | `number` | – | Pass remaining and total cooldown time in milliseconds. Key GameFX by event ID. Haptics are opt-in. Low power mode suppresses decorative motion. |

Pass remaining and total cooldown time in milliseconds. Key GameFX by event ID. Haptics are opt-in. Low power mode suppresses decorative motion.

### Example

```tsx
import { useState } from "react";
import { AbilityBar, BossBar, CombatLog, DamageNumber, GameFX, HealthBar, ShieldBar } from "@/components/ui/game-combat";
export default function Demo(){
  const [hp,set]=useState(100);
  const [log,record]=useState<string[]>([]);
  return <div className="gz-stack">
    <BossBar label="Forest guardian" value={hp} max={100} phases={3}/>
    <HealthBar value={80} max={100}/><ShieldBar value={25} max={50}/>
    <AbilityBar abilities={[{id:"hit",label:"Strike",disabled:hp===0},{id:"reset",label:"Reset"}]} onUse={action=>{
      set(action==="hit"?Math.max(0,hp-20):100);
      record(action==="hit"?[...log,"Strike −20"]:[]);
    }}/>
    {log.length>0&&<GameFX key={log.length} effect="critical"><DamageNumber amount={-20} critical/></GameFX>}
    <CombatLog events={log}/>
  </div>
}
```

### Source (components/ui/game-combat.tsx)

```tsx
import * as React from "react";
import { cn } from "@/lib/utils";
import { StatBar, formatDuration } from "./game-core";
import { Button } from "./button";
import { useOptionalGoozzSound } from "./sound";
import { useReducedMotion } from "./motion";

type Meter={value:number;max:number;label?:string};
export type ResourceBarProps=React.ComponentProps<"div"> & Meter & {resource?:"health"|"mana"|"stamina"|"shield"|"cooldown"};
export function ResourceBar({value,max,label="Mana",resource="mana",...props}:ResourceBarProps){
  return <StatBar {...props} value={Math.max(0,Math.min(max,value))} max={Math.max(1,max)} label={label} tone={"var(--gz-game-"+resource+")"}/>;
}
export type HealthBarProps=Omit<ResourceBarProps,"resource">;
export function HealthBar(props:HealthBarProps){
  return <div className="gz-health" style={{"--gz-damage-trail": Math.max(0,Math.min(100,100*props.value/Math.max(1,props.max)))+"%"} as React.CSSProperties}><ResourceBar {...props} label={props.label??"Health"} resource="health"/></div>
}
export function ShieldBar(props:HealthBarProps){return <ResourceBar label="Shield" {...props} resource="shield"/>}
export type BossBarLabels={phase:string};
export const DEFAULT_BOSS_BAR_LABELS:BossBarLabels={phase:"Phase"};
export type BossBarProps=HealthBarProps & {phases?:number;labels?:Partial<BossBarLabels>};
export function BossBar({phases=1,labels,...props}:BossBarProps){
  const L={...DEFAULT_BOSS_BAR_LABELS,...labels};
  const phase=Math.min(phases,Math.max(1,Math.floor((1-props.value/Math.max(1,props.max))*phases)+1));
  return <HealthBar {...props} label={(props.label??"Boss")+" · "+L.phase+" "+phase+"/"+phases}/>
}
export type TargetFrameProps=Omit<React.ComponentProps<"div">,"children"> & Meter & {name:string};
export function TargetFrame({name,value,max,label,className,...props}:TargetFrameProps){return <div {...props} className={cn("gz-card",className)}><strong>{name}</strong><HealthBar value={value} max={max} label={label}/></div>}
export type CooldownLabels={ready:string};
export const DEFAULT_COOLDOWN_LABELS:CooldownLabels={ready:"Ready"};
export type CooldownProps=React.ComponentProps<"div"> & {remaining:number;total:number;labels?:Partial<CooldownLabels>};
export function Cooldown({remaining,total,labels,...props}:CooldownProps){
  const L={...DEFAULT_COOLDOWN_LABELS,...labels};
  return <ResourceBar {...props} label={remaining>0?formatDuration(remaining):L.ready} value={total-remaining} max={total} resource="cooldown"/>
}
export type AbilityBarLabels={seconds:string};
export const DEFAULT_ABILITY_BAR_LABELS:AbilityBarLabels={seconds:"s"};
export type AbilityBarProps=React.ComponentProps<"div"> & {abilities:{id:string;label:string;remaining?:number;disabled?:boolean}[];onUse:(id:string)=>void;labels?:Partial<AbilityBarLabels>};
export function AbilityBar({abilities,onUse,labels,className,...props}:AbilityBarProps){
  const L={...DEFAULT_ABILITY_BAR_LABELS,...labels};
  return <div {...props} className={cn("gz-game-actions",className)}>{abilities.map(a=><Button key={a.id} disabled={a.disabled||(a.remaining??0)>0} onClick={()=>onUse(a.id)}>
    {a.label}{a.remaining && a.remaining>0?" "+Math.ceil(a.remaining/1000)+L.seconds:""}</Button>)}</div>
}
export type DamageNumberLabels={critical:string};
export const DEFAULT_DAMAGE_NUMBER_LABELS:DamageNumberLabels={critical:"Critical"};
export type DamageNumberProps=React.ComponentProps<"strong"> & {amount:number;critical?:boolean;labels?:Partial<DamageNumberLabels>};
export function DamageNumber({amount,critical=false,labels,className,...props}:DamageNumberProps){
  const L={...DEFAULT_DAMAGE_NUMBER_LABELS,...labels};
  return <strong {...props} className={cn("gz-damage",className)} data-critical={critical||undefined}>{critical?L.critical+" ":""}{amount>0?"+":""}{amount}</strong>
}
export type CombatLogProps=React.ComponentProps<"ol"> & {events:string[]};
export function CombatLog({events,className,"aria-label":ariaLabel="Combat log",...props}:CombatLogProps){return <ol {...props} className={cn(className)} aria-live="polite" aria-relevant="additions" aria-label={ariaLabel}>{events.map((e,i)=><li key={i}>{e}</li>)}</ol>}
export type CrosshairProps=React.ComponentProps<"svg"> & {size?:number};
export function Crosshair({size=32,className,...props}:CrosshairProps){return <svg {...props} className={cn(className)} width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2}><circle cx={16} cy={16} r={9}/><path d="M16 0v11m0 10v11M0 16h11m10 0h11"/></svg>}
export type AmmoCounterLabels={reload:string;reloading:string};
export const DEFAULT_AMMO_COUNTER_LABELS:AmmoCounterLabels={reload:"Reload",reloading:"Reloading"};
export type AmmoCounterProps=Omit<React.ComponentProps<"button">,"value"> & {value:number;max:number;reloading?:boolean;onReload:()=>void;labels?:Partial<AmmoCounterLabels>};
export function AmmoCounter({value,max,reloading,onReload,labels,className,...props}:AmmoCounterProps){
  const L={...DEFAULT_AMMO_COUNTER_LABELS,...labels};
  return <Button {...props} className={cn(className)} disabled={reloading||value>=max} onClick={onReload}>{value}/{max} · {reloading?L.reloading:L.reload}</Button>
}
export type RespawnTimerLabels={respawn:string;respawnIn:string};
export const DEFAULT_RESPAWN_TIMER_LABELS:RespawnTimerLabels={respawn:"Respawn",respawnIn:"Respawn in"};
export type RespawnTimerProps=React.ComponentProps<"button"> & {remaining:number;onRespawn:()=>void;labels?:Partial<RespawnTimerLabels>};
export function RespawnTimer({remaining,onRespawn,labels,className,...props}:RespawnTimerProps){
  const L={...DEFAULT_RESPAWN_TIMER_LABELS,...labels};
  return <Button {...props} className={cn(className)} disabled={remaining>0} onClick={onRespawn}>{remaining>0?L.respawnIn+" "+formatDuration(remaining):L.respawn}</Button>
}

export type GameEffect="damage"|"health-loss"|"hit"|"critical"|"flash"|"shake"|"xp"|"coin"|"loot"|"level"|"combo"|"rarity";
export type GameFXProps=React.ComponentProps<"span"> & {effect:GameEffect;children:React.ReactNode;combo?:number;haptics?:boolean;lowPower?:boolean};
export function GameFX({effect,children,haptics=false,lowPower=false,combo=1,className,style,...props}:GameFXProps){
  const sound=useOptionalGoozzSound();
  const reduced=useReducedMotion();
  const played=React.useRef<GameEffect|null>(null);
  React.useEffect(()=>{
    if(played.current===effect)return;
    played.current=effect;
    sound?.play(["damage","health-loss","hit","flash","critical","shake"].includes(effect)?"error":"success");
    if(haptics&&!reduced&&!lowPower)navigator.vibrate?.(effect==="critical"?30:12);
  },[effect,haptics,reduced,sound,lowPower]);
  return <span {...props} key={effect} style={effect==="combo"&&!lowPower&&!reduced?{...style,fontSize:Math.min(1.5,1+.05*Math.max(0,combo-1))+"em"}:style} className={cn("gz-game-fx",className)} data-effect={lowPower||reduced?"still":effect}>{children}</span>
}
```

npm: `import { ResourceBar, HealthBar, ShieldBar, DEFAULT_BOSS_BAR_LABELS, BossBar, TargetFrame, DEFAULT_COOLDOWN_LABELS, Cooldown, DEFAULT_ABILITY_BAR_LABELS, AbilityBar, DEFAULT_DAMAGE_NUMBER_LABELS, DamageNumber, CombatLog, Crosshair, DEFAULT_AMMO_COUNTER_LABELS, AmmoCounter, DEFAULT_RESPAWN_TIMER_LABELS, RespawnTimer, GameFX } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { GameEffect } from "@goozz-ui/ui"`
