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
| BossBar: icon | `ReactNode` | – | A portrait. It turns the bar into a boss plate with the name, phase marks and a notched bar. Without it BossBar stays a plain bar. |
| TargetFrame: icon / level / shield / side / children | `ReactNode / number / number / "enemy" \| "ally" / ReactNode` | – | side="ally" makes the player's own plate. Children are extra bars, such as a mana ResourceBar. |
| HealthBar: shield | `number` | – | Drawn as a striped length after the health. At a quarter or less the bar takes --gz-game-low. |
| AbilityBar: abilities | `{ id, label, icon?, hotkey?, cost?, charges?, color?, remaining?, total?, disabled? }[]` | – | With an icon each ability is a square tile. total draws the cooldown as a sweep. hotkey is only a label: bind the key yourself. Set --gz-ability-size to change the tile size (60px). |
| DamageNumber: floating | `boolean` | – | Rises and fades once. Give each hit its own React key and place it over the target. With reduced motion it stays still, so remove it yourself. |
| CombatLog: events | `(string \| { text, icon? })[]` | – | Newest first or last, in the order you pass them. |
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
import { useEffect, useState } from "react";
import { Droplets, FlaskRound, Flame, Heart, ShieldCheck, Sword } from "@goozz-ui/icons";
import { Button } from "@/components/ui/button";
import {
  AbilityBar,
  AmmoCounter,
  BossBar,
  CombatLog,
  Cooldown,
  DamageNumber,
  HealthBar,
  ResourceBar,
  RespawnTimer,
  ShieldBar,
  TargetFrame,
  type CombatEvent,
} from "@/components/ui/game-combat";
import { Scene } from "../art";
import { BuffaloFace, CatFace } from "../art/game";

type Hit = { id: number; amount: number; critical?: boolean };
const START = { boss: 100, hp: 60, shield: 35, mana: 60, potions: 3, ammo: 6 };
const FIREBALL = 3000;
const HEAL = 5000;

export default function Demo() {
  const [s, set] = useState(START);
  const [fireball, setFireball] = useState(0);
  const [heal, setHeal] = useState(0);
  const [respawn, setRespawn] = useState(0);
  const [reloading, setReloading] = useState(false);
  const [hits, setHits] = useState<Hit[]>([]);
  const [log, setLog] = useState<CombatEvent[]>([{ icon: <ShieldCheck />, text: "Shield +35" }]);

  const running = fireball > 0 || heal > 0 || respawn > 0;
  useEffect(() => {
    if (!running) return;
    const tick = (ms: number) => Math.max(0, ms - 250);
    const id = setInterval(() => { setFireball(tick); setHeal(tick); setRespawn(tick); }, 250);
    return () => clearInterval(id);
  }, [running]);

  const note = (event: CombatEvent) => setLog((prev) => [event, ...prev].slice(0, 4));
  const strike = (amount: number, critical = false) => {
    set((v) => ({ ...v, boss: Math.max(0, v.boss - amount) }));
    setHits((prev) => [...prev, { id: (prev.at(-1)?.id ?? 0) + 1, amount: -amount, critical }].slice(-2));
  };

  function use(id: string) {
    if (id === "strike") { strike(8); note({ icon: <Sword />, text: "Strike 8" }); }
    if (id === "fireball") { strike(25, true); set((v) => ({ ...v, mana: v.mana - 15 })); setFireball(FIREBALL); note({ icon: <Flame />, text: "Fireball 25" }); }
    if (id === "heal") { set((v) => ({ ...v, hp: Math.min(100, v.hp + 20), mana: v.mana - 10 })); setHeal(HEAL); note({ icon: <Heart />, text: "Heal +20" }); }
    if (id === "flood") { strike(40, true); set((v) => ({ ...v, mana: v.mana - 40 })); note({ icon: <Droplets />, text: "Flood 40" }); }
    if (id === "potion") { set((v) => ({ ...v, mana: Math.min(60, v.mana + 30), potions: v.potions - 1 })); note({ icon: <FlaskRound />, text: "Mana +30" }); }
  }
  function takeHit() {
    set((v) => { const past = Math.max(0, 30 - v.shield); return { ...v, shield: Math.max(0, v.shield - 30), hp: Math.max(0, v.hp - past) }; });
    note("You take 30");
  }
  function reset() { set(START); setFireball(0); setHeal(0); setRespawn(0); setHits([]); setLog([]); }

  const over = s.boss === 0 || s.hp === 0;
  const dead = s.hp === 0;
  return (
    <div className="gsys-demo grid w-full max-w-2xl gap-4">
      <div className="gsys-arena">
        <Scene className="gsys-arena__scene" />
        <BossBar className="gsys-arena__boss" icon={<BuffaloFace />} label="Forest Guardian" value={s.boss} max={100} phases={3} />
        <div className="gsys-arena__field">
          <div className="gsys-arena__enemy" data-down={s.boss === 0 || undefined}>
            <BuffaloFace />
            {hits.map((hit) => (
              <span key={hit.id} className="gsys-arena__hit" data-side={hit.id % 2 ? undefined : "left"}>
                <DamageNumber floating amount={hit.amount} critical={hit.critical} />
              </span>
            ))}
          </div>
          <CombatLog className="gsys-arena__log" events={log} />
        </div>
        <div className="gsys-arena__dock">
          <TargetFrame side="ally" icon={<CatFace />} name="Mai" level={12} value={s.hp} max={100} shield={s.shield}>
            <ResourceBar label="Mana" resource="mana" value={s.mana} max={60} />
          </TargetFrame>
          <AbilityBar
            onUse={use}
            abilities={[
              { id: "strike", label: "Strike", icon: <Sword />, hotkey: "1", disabled: over },
              { id: "fireball", label: "Fireball", icon: <Flame />, hotkey: "2", cost: 15, color: "var(--gz-game-fire)", remaining: fireball, total: FIREBALL, disabled: over || s.mana < 15 },
              { id: "heal", label: "Heal", icon: <Heart />, hotkey: "3", cost: 10, color: "var(--gz-game-buff)", remaining: heal, total: HEAL, disabled: over || s.mana < 10 },
              { id: "flood", label: "Flood", icon: <Droplets />, hotkey: "4", cost: 40, color: "var(--gz-game-water)", disabled: over || s.mana < 40 },
              { id: "potion", label: "Mana potion", icon: <FlaskRound />, hotkey: "Q", charges: s.potions, color: "var(--gz-rarity-epic)", disabled: over || s.potions === 0 },
            ]}
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="gz-card gsys-panel">
          <div className="gsys-subhead">
            <strong>Bars on their own</strong>
            <AmmoCounter value={s.ammo} max={6} reloading={reloading} onReload={() => { setReloading(true); setTimeout(() => { set((v) => ({ ...v, ammo: 6 })); setReloading(false); }, 600); }} />
          </div>
          <HealthBar value={s.hp} max={100} />
          <ShieldBar value={s.shield} max={50} />
          <Cooldown remaining={fireball} total={FIREBALL} />
        </div>
        <div className="grid content-start gap-3">
          <TargetFrame name="Briar wolf" level={8} value={42} max={60} />
          <div className="flex flex-wrap items-center gap-2">
            {dead
              ? <RespawnTimer remaining={respawn} onRespawn={reset} />
              : <Button variant="outline" onClick={() => { takeHit(); if (s.shield + s.hp <= 30) setRespawn(3000); }}>Take a hit</Button>}
            <Button variant="outline" onClick={() => set((v) => ({ ...v, ammo: Math.max(0, v.ammo - 1) }))}>Fire a shot</Button>
            <Button variant="ghost" onClick={reset}>Reset</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
```

### Source (components/ui/game-combat.tsx)

```tsx
import * as React from "react";
import { cn } from "@/lib/utils";
import { keyLabel } from "@/lib/keys";
import { StatBar, formatDuration } from "./game-core";
import { Button } from "./button";
import { useOptionalGoozzSound } from "./sound";
import { useReducedMotion } from "./motion";

type Meter={value:number;max:number;label?:string};
export type ResourceBarProps=React.ComponentProps<"div"> & Meter & {resource?:"health"|"mana"|"stamina"|"shield"|"cooldown";valueText?:React.ReactNode};
export function ResourceBar({value,max,label="Mana",resource="mana",...props}:ResourceBarProps){
  return <StatBar {...props} value={Math.max(0,Math.min(max,value))} max={Math.max(1,max)} label={label} tone={"var(--gz-game-"+resource+")"}/>;
}
const share=(value:number,max:number)=>Math.max(0,Math.min(100,100*value/Math.max(1,max)));
/** `shield` is drawn as a striped length after the health. At a quarter or less the bar turns to the warning colour. */
export type HealthBarProps=Omit<ResourceBarProps,"resource"> & {shield?:number};
export function HealthBar({shield=0,...props}:HealthBarProps){
  const full=Math.max(props.max,props.value+shield),health=share(props.value,full);
  return <div className="gz-health" data-low={share(props.value,props.max)<=25||undefined} style={{"--gz-damage-trail":health+"%","--gz-shield":share(shield,full)+"%"} as React.CSSProperties}>
    <ResourceBar {...props} {...(shield>0&&{max:full,valueText:props.value+" +"+shield})} label={props.label??"Health"} resource="health"/></div>
}
/** Someone else's health: the enemy colour, never the player's green. */
const ENEMY={"--gz-game-health":"var(--gz-game-enemy)"} as React.CSSProperties;
export function ShieldBar(props:Omit<HealthBarProps,"shield">){return <ResourceBar label="Shield" {...props} resource="shield"/>}

type PlateProps=React.ComponentProps<"div"> & {icon?:React.ReactNode;level?:number;side:"enemy"|"ally"};
/** A name plate: a round portrait that overlaps its card, a level pill and the bars beside it. */
function Plate({icon,level,side,className,children,...props}:PlateProps){
  return <div {...props} className={cn("gz-card gz-plate",className)} data-side={side} data-portrait={icon!=null||undefined}>
    {icon!=null&&<span className="gz-plate__face" aria-hidden="true">{icon}</span>}
    <div className="gz-plate__body">{children}</div>
    {level!=null&&<span className="gz-plate__level">{level}</span>}
  </div>
}
export type BossBarLabels={phase:string};
export const DEFAULT_BOSS_BAR_LABELS:BossBarLabels={phase:"Phase"};
/** With an `icon` the bar becomes a boss plate: portrait, name, phase marks and a notched bar. */
export type BossBarProps=Omit<HealthBarProps,"shield"> & {phases?:number;icon?:React.ReactNode;labels?:Partial<BossBarLabels>};
export function BossBar({phases=1,icon,labels,...props}:BossBarProps){
  const L={...DEFAULT_BOSS_BAR_LABELS,...labels};
  const phase=Math.min(phases,Math.max(1,Math.floor((1-props.value/Math.max(1,props.max))*phases)+1));
  const name=props.label??"Boss",label=name+" · "+L.phase+" "+phase+"/"+phases;
  if(icon==null)return <HealthBar {...props} style={{...ENEMY,...props.style}} label={label}/>;
  const {value,max,label:_label,...rest}=props;
  return <Plate {...rest} icon={icon} side="enemy" data-boss="">
    <div className="gz-plate__head"><strong>{name}</strong>{phases>1&&<span className="gz-plate__phases" aria-hidden="true">
      {Array.from({length:phases},(_,i)=><i key={i} data-state={i+1<phase?"past":i+1===phase?"now":undefined}/>)}</span>}</div>
    <div style={{"--gz-phases":phases} as React.CSSProperties}><HealthBar value={value} max={max} label={label} style={ENEMY}/></div>
  </Plate>
}
/** `side="ally"` makes it the player's or a teammate's plate. Extra bars (mana, stamina) go in as children. */
export type TargetFrameProps=React.ComponentProps<"div"> & Meter & {name:string;icon?:React.ReactNode;level?:number;shield?:number;side?:"enemy"|"ally"};
export function TargetFrame({name,value,max,label,shield,side="enemy",children,...props}:TargetFrameProps){
  return <Plate {...props} side={side}><div className="gz-plate__head"><strong>{name}</strong></div>
    <HealthBar value={value} max={max} label={label} shield={shield} style={side==="enemy"?ENEMY:undefined}/>{children}</Plate>
}
export type CooldownLabels={ready:string};
export const DEFAULT_COOLDOWN_LABELS:CooldownLabels={ready:"Ready"};
export type CooldownProps=React.ComponentProps<"div"> & {remaining:number;total:number;labels?:Partial<CooldownLabels>};
export function Cooldown({remaining,total,labels,...props}:CooldownProps){
  const L={...DEFAULT_COOLDOWN_LABELS,...labels};
  return <StatBar {...props} label={remaining>0?formatDuration(remaining):L.ready} valueText="" value={Math.max(0,total-remaining)} max={Math.max(1,total)} tone={remaining>0?"var(--gz-game-cooldown)":"var(--gz-game-ready)"}/>
}
export type AbilityBarLabels={seconds:string};
export const DEFAULT_ABILITY_BAR_LABELS:AbilityBarLabels={seconds:"s"};
/** Times are in milliseconds. `total` draws the cooldown as a sweep; `cost` and `charges` are the pill in the corner. */
export type Ability={id:string;label:string;remaining?:number;total?:number;disabled?:boolean;icon?:React.ReactNode;hotkey?:string;cost?:number;charges?:number;
  /** Any CSS colour for the tile, e.g. `var(--gz-game-fire)`. */
  color?:string};
export type AbilityBarProps=React.ComponentProps<"div"> & {abilities:Ability[];onUse:(id:string)=>void;labels?:Partial<AbilityBarLabels>};
export function AbilityBar({abilities,onUse,labels,className,...props}:AbilityBarProps){
  const L={...DEFAULT_ABILITY_BAR_LABELS,...labels};
  return <div {...props} className={cn("gz-abilities",className)}>{abilities.map(a=>{
    const left=Math.max(0,a.remaining??0),seconds=Math.ceil(left/1000),pill=a.charges!=null?"×"+a.charges:a.cost;
    return <Button key={a.id} variant="outline" className="gz-ability" title={a.icon!=null?a.label:undefined} aria-label={a.label+(left?" "+seconds+L.seconds:"")+(pill!=null?", "+pill:"")} aria-keyshortcuts={a.hotkey}
      data-icon={a.icon!=null||undefined} data-cooling={left>0||undefined} disabled={a.disabled||left>0} onClick={()=>onUse(a.id)}
      style={{"--gz-ability":a.color,"--gz-sweep":(left?a.total?Math.min(1,left/a.total)*360:360:0)+"deg"} as React.CSSProperties}>
      <span className="gz-ability__art" aria-hidden="true">{a.icon??a.label}</span>
      {left>0&&<span className="gz-ability__sweep" aria-hidden="true" data-text={seconds}/>}
      {a.hotkey&&<kbd className="gz-game-key gz-ability__key" aria-hidden="true" data-text={keyLabel(a.hotkey)}/>}
      {pill!=null&&<span className="gz-ability__pill" aria-hidden="true" data-text={pill}/>}
    </Button>})}</div>
}
export type DamageNumberLabels={critical:string};
export const DEFAULT_DAMAGE_NUMBER_LABELS:DamageNumberLabels={critical:"Critical"};
/** `floating` makes it rise and fade once: give each hit its own React key and place it over the target. */
export type DamageNumberProps=React.ComponentProps<"strong"> & {amount:number;critical?:boolean;floating?:boolean;labels?:Partial<DamageNumberLabels>};
export function DamageNumber({amount,critical=false,floating=false,labels,className,...props}:DamageNumberProps){
  const L={...DEFAULT_DAMAGE_NUMBER_LABELS,...labels};
  return <strong {...props} className={cn("gz-damage",className)} data-critical={critical||undefined} data-heal={amount>0||undefined} data-floating={floating||undefined}>
    {critical&&<small>{L.critical} </small>}{amount>0?"+":""}{amount}</strong>
}
export type CombatEvent=string|{text:string;icon?:React.ReactNode};
export type CombatLogProps=React.ComponentProps<"ol"> & {events:CombatEvent[]};
export function CombatLog({events,className,"aria-label":ariaLabel="Combat log",...props}:CombatLogProps){
  return <ol {...props} className={cn("gz-game-list gz-combat-log",className)} aria-live="polite" aria-relevant="additions" aria-label={ariaLabel}>{events.map((event,i)=>{
    const e=typeof event==="string"?{text:event}:event;
    return <li key={i}>{e.icon!=null&&<span className="gz-combat-log__icon" aria-hidden="true">{e.icon}</span>}{e.text}</li>})}</ol>
}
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

Types: `import type { Ability, CombatEvent, GameEffect } from "@goozz-ui/ui"`
