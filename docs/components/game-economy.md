# Trading and season rewards

Split or drag stacks between two bags, compare upgrades, view item durability and loot weights, and claim seasonal rewards.

Docs: https://www.goozz.io/docs/components/game-economy/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/game-economy`

### Usage

```tsx
import { TradingPanel } from "@/components/ui/game-economy"

<TradingPanel bags={[[null],[null]]} onBagsChange={bags => console.log(bags)} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| progress | `number` | – | BattlePass: how far the player is from level to the next one, 0 to 1. It fills the line between the two. |
| entries | `{ name, weight, icon?, rarity? }[]` | – | LootTable: the chance is worked out from the weights and drawn behind each row. |
| season | `string` | – | Accessible label for the current BattlePass reward list. |
| rewards | `{ name, level, claimed, icon?, rarity? }[]` | – | Use one entry per level and update claimed after confirmation. rarity colours the tile border; without an icon the tile shows a gift. |
| onClaim | `(level:number) => void` | – | Request the reward for an unlocked level. |
| durability | `number` | – | Remaining equipment durability from 0 to 100. |
| bags | `TradeBags` | – | Choose the source, quantity and destination with touch or keyboard. Drag moves the full stack. Incompatible merges leave both bags unchanged. Validate all transfers and reward claims on the server. Controlled only: pass bags and update it in onBagsChange. |
| onBagsChange | `(next: TradeBags) => void` | – | TradingPanel: called with the new bags after a transfer (renamed from onChange in 0.32.0). |
| labels | `Partial<TradingPanelLabels> \| Partial<ItemUpgradeLabels> \| Partial<BattlePassLabels>` | – | Override built-in text. TradingPanel, ItemUpgrade and BattlePass each take their own label keys (see the exported *Labels types). |
| className | `string` | – | Added to the root element of TradingPanel, ItemUpgrade, LootTable and BattlePass. Other props spread onto that root. |

Choose the source, quantity and destination with touch or keyboard. Drag moves the full stack. Incompatible merges leave both bags unchanged. Validate all transfers and reward claims on the server.

### Example

```tsx
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BattlePass, ItemUpgrade, LootTable, TradingPanel, type TradeBags } from "@/components/ui/game-economy";
import { Coin, Pumpkin, Sprout, Tools } from "../art";
import { Gem, Lantern, StrawHat } from "../art/game";

const art = (Icon: typeof Sprout) => <Icon width="100%" height="100%" />;

const REWARDS = [
  { level: 1, name: "Seed pouch", icon: <Sprout />, rarity: "common" },
  { level: 2, name: "200 coins", icon: <Coin />, rarity: "uncommon" },
  { level: 3, name: "Straw hat", icon: <StrawHat />, rarity: "rare" },
  { level: 4, name: "Moon gem", icon: <Gem />, rarity: "epic" },
  { level: 5, name: "Lantern skin", icon: <Lantern />, rarity: "legendary" },
];

export default function Demo() {
  const [bags, set] = useState<TradeBags>([
    [
      { id: "a", name: "Mint", quantity: 8, maxStack: 10, corner: "M", icon: art(Sprout), rarity: "uncommon" },
      { id: "b", name: "Pumpkin", quantity: 2, maxStack: 5, icon: art(Pumpkin), rarity: "rare" },
      null,
    ],
    [
      null,
      { id: "c", name: "Moon gem", quantity: 1, maxStack: 5, icon: art(Gem), rarity: "legendary" },
      null,
    ],
  ]);
  const [level, upgrade] = useState(1);
  const [claimed, setClaimed] = useState<number[]>([1, 2]);
  const [total, setTotal] = useState(3640);
  const season = Math.floor(total / 1000);
  const xp = total % 1000;
  const blade = (n: number) => ({
    id: String(n),
    name: "Blade +" + n,
    rarity: (n >= 3 ? "epic" : n === 2 ? "rare" : "uncommon") as "uncommon" | "rare" | "epic",
    icon: art(Tools),
    stats: [{ label: "Attack", value: n * 2, amount: n * 2 }],
  });

  return (
    <div className="gsys-demo grid w-full max-w-2xl gap-4 md:grid-cols-2">
      <div className="gz-card gsys-panel md:col-span-2">
        <div className="gsys-subhead">
          <strong>Season pass</strong>
          <Badge variant="outline">Level {season} · {xp} / 1000 XP</Badge>
        </div>
        <BattlePass
          season="Autumn season"
          level={season}
          progress={xp / 1000}
          rewards={REWARDS.map((r) => ({ ...r, claimed: claimed.includes(r.level) }))}
          onClaim={(lv) => setClaimed((c) => [...c, lv])}
        />
        <div><Button size="sm" variant="outline" onClick={() => setTotal((v) => Math.min(5000, v + 360))}>Earn 360 XP</Button></div>
      </div>
      <div className="grid content-start gap-4">
        <div className="grid gap-2">
          <div className="gsys-subhead">
            <strong>Bag &amp; chest transfer</strong>
            <Badge variant="outline">Click or drag</Badge>
          </div>
          <TradingPanel bags={bags} onBagsChange={set} />
        </div>

        <div className="gz-card gsys-panel">
          <div className="gsys-subhead">
            <strong>Drop rates</strong>
            <Badge variant="outline">Loot table</Badge>
          </div>
          <LootTable
            entries={[
              { name: "Mint", weight: 8, icon: <Sprout />, rarity: "uncommon" },
              { name: "Blade", weight: 2, icon: <Tools />, rarity: "rare" },
              { name: "Moon gem", weight: 1, icon: <Gem />, rarity: "legendary" },
            ]}
          />
        </div>
      </div>

      <div className="grid content-start gap-4">
        <div className="grid gap-2">
          <div className="gsys-subhead">
            <strong>Blacksmith upgrade</strong>
            <Badge variant="default">Lv {level}</Badge>
          </div>
          <ItemUpgrade item={blade(level)} next={blade(level + 1)} durability={90} onUpgrade={() => upgrade(level + 1)} />
        </div>
      </div>
    </div>
  );
}
```

### Source (components/ui/game-economy.tsx)

```tsx
import * as React from "react";
import { Button } from "./button";
import { Check, Gift, Lock } from "@goozz-ui/icons";
import { ItemSlot, StatBar, rarityStyle, type GameItem, type Rarity } from "./game-core";
import { Input } from "./input";
import { ItemInfo } from "./item-info";
import { cn } from "@/lib/utils";

export type TradeBags=[(GameItem|null)[],(GameItem|null)[]];
type Slot=[0|1,number];

/** Moving to an occupied slot only merges compatible stacks. No partial transfer on overflow. */
export function transferStack(bags:TradeBags,from:Slot,to:Slot,quantity:number,splitId:string):TradeBags {
  const [a,i]=from,[b,j]=to;
  const item=bags[a][i], target=bags[b][j];
  if(!item || (a===b&&i===j) || !Number.isInteger(j)||j<0||j>=bags[b].length || !Number.isSafeInteger(quantity)||quantity<1)return bags;
  const count=item.quantity??1;
  if(quantity>count || !Number.isSafeInteger(count))return bags;
  if(target && ((target.stackKey??target.name)!==(item.stackKey??item.name) || quantity+(target.quantity??1)>(target.maxStack??1)))return bags;
  if(!target&&quantity<count&&(!splitId||bags.flat().some(it=>it?.id===splitId)))return bags;
  const next:TradeBags=[bags[0].slice(),bags[1].slice()];
  next[a][i]=count===quantity?null:{...item,quantity:count-quantity};
  next[b][j]=target?{...target,quantity:(target.quantity??1)+quantity}:{...item,id:quantity===count?item.id:splitId,quantity};
  return next;
}

export type TradingPanelLabels = {bag:string;chest:string;empty:string;quantity:string;chooseDestination:string;moved:string;noSpace:string};
export const DEFAULT_TRADING_PANEL_LABELS: TradingPanelLabels = {bag:"Bag",chest:"Chest",empty:"Empty",quantity:"Quantity",chooseDestination:"Choose quantity and destination",moved:"Moved",noSpace:"Choose a compatible slot with enough space."};
/** Controlled only: pass `bags` and update it in `onBagsChange`. */
export type TradingPanelProps = React.ComponentProps<"div"> & {bags:TradeBags;onBagsChange:(next:TradeBags)=>void;labels?:Partial<TradingPanelLabels>};
export function TradingPanel({bags,onBagsChange,labels:labelsProp,className,ref,...props}:TradingPanelProps){
  const L={...DEFAULT_TRADING_PANEL_LABELS,...labelsProp};
  const [source,pick]=React.useState<Slot|null>(null);
  const [count,set]=React.useState(1);
  const [message,announce]=React.useState("");
  const dragged=React.useRef(false);
  const panel=React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref,()=>panel.current as HTMLDivElement);
  function select(to:Slot){
    if(!source){
      const item=bags[to[0]][to[1]];
      if(item){pick(to);set(item.quantity??1);announce(L.chooseDestination)}
      return;
    }
    if(source[0]===to[0]&&source[1]===to[1]){pick(null);announce("");return}
    const next=transferStack(bags,source,to,count,crypto.randomUUID());
    if(next===bags){announce(L.noSpace);return}
    onBagsChange(next);pick(null);announce(L.moved+" "+count);
  }
  return <div {...props} ref={panel} className={cn("gz-card",className)}>
    {bags.map((bag,index)=><fieldset key={index} className="gz-game-fields"><legend>{index?L.chest:L.bag}</legend><div className="gz-game-actions">
      {bag.map((item,j)=>{
        const slot:Slot=[index===0?0:1,j];
        const corner = typeof item?.corner === "string" || typeof item?.corner === "number" ? item.corner : "";
        const label = [index ? L.chest : L.bag, j+1, item?.name ?? L.empty, corner,
          item?.quantity === 1 ? undefined : item?.quantity].filter(value=>value !== "" && value != null).join(" ");
        return <ItemSlot key={j} item={item} aria-label={label} selected={source?.[0]===index&&source[1]===j}
          data-bag={index} data-cell={j} style={{touchAction:"none",width:56,height:56}}
          onClick={e=>{if(!e.detail||!dragged.current)select(slot)}} onPointerDown={e=>{dragged.current=false;if(item&&e.isPrimary&&e.button===0)e.currentTarget.setPointerCapture(e.pointerId)}}
          onPointerUp={e=>{
            if(!item||!e.currentTarget.hasPointerCapture(e.pointerId))return;
            const el=document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLElement>("[data-bag]");
            if(!el||el===e.currentTarget||!panel.current?.contains(el))return;
            dragged.current=true;
            const next=transferStack(bags,slot,[el.dataset.bag==="0"?0:1,Number(el.dataset.cell)],item.quantity??1,item.id);
            if(next!==bags){onBagsChange(next);pick(null);announce(L.moved+" "+item.name)}
            else announce(L.noSpace);
          }}/>;
      })}
    </div></fieldset>)}
    {source&&<label className="gz-game-setting">{L.quantity} <Input type="number" min={1} max={bags[source[0]][source[1]]?.quantity??1} value={count} onChange={e=>set(Number(e.target.value))}/></label>}
    <span role="status">{message}</span>
  </div>
}
export type ItemUpgradeLabels = {durability:string;upgrade:string};
export const DEFAULT_ITEM_UPGRADE_LABELS: ItemUpgradeLabels = {durability:"Durability",upgrade:"Upgrade"};
export type ItemUpgradeProps = React.ComponentProps<"div"> & {item:GameItem;next:GameItem;durability:number;onUpgrade:()=>void;disabled?:boolean;labels?:Partial<ItemUpgradeLabels>};
export function ItemUpgrade({item,next,durability,onUpgrade,disabled,labels:labelsProp,className,...props}:ItemUpgradeProps){
  const L={...DEFAULT_ITEM_UPGRADE_LABELS,...labelsProp};
  return <div className={cn("gz-card",className)} {...props}><ItemInfo item={next} compareTo={item}/><StatBar label={L.durability} value={durability} max={100}/>
    <Button disabled={disabled} onClick={onUpgrade}>{L.upgrade} {item.name}</Button></div>
}
export type LootTableProps = React.ComponentProps<"ul"> & {entries:{name:string;weight:number;icon?:React.ReactNode;rarity?:Rarity}[]};
export function LootTable({entries,className,...props}:LootTableProps){
  const total=entries.reduce((sum,e)=>sum+Math.max(0,e.weight),0);
  return <ul className={cn("gz-game-list gz-loot",className)} {...props}>{entries.map((e,i)=>{
    const chance=(total?Math.max(0,e.weight)/total*100:0).toFixed(1)+"%";
    return <li key={i} style={{"--chance":chance,...rarityStyle(e.rarity)} as React.CSSProperties}><span className="gz-loot__name">{e.icon}{e.name}</span><strong>{chance}</strong></li>})}</ul>
}
export type BattlePassLabels = {level:string;claimed:string;locked:string;claim:string};
export const DEFAULT_BATTLE_PASS_LABELS: BattlePassLabels = {level:"Level",claimed:"Claimed",locked:"Locked",claim:"Claim"};
/** `progress` (0 to 1) is how far the player is from `level` to the next one. */
export type BattlePassProps = React.ComponentProps<"ol"> & {season?:string;level:number;progress?:number;rewards:{name:string;level:number;claimed:boolean;icon?:React.ReactNode;rarity?:Rarity}[];onClaim:(level:number)=>void;labels?:Partial<BattlePassLabels>};
export function BattlePass({level,progress=0,rewards,onClaim,season="Season rewards",labels:labelsProp,className,...props}:BattlePassProps){
  const L={...DEFAULT_BATTLE_PASS_LABELS,...labelsProp};
  const at=level+Math.max(0,Math.min(1,progress));
  const current=React.useRef<HTMLLIElement>(null);
  React.useEffect(()=>{ // the row opens on the player's level; only the row scrolls, never the page
    const li=current.current,row=li?.parentElement;
    if(li&&row)row.scrollLeft=li.offsetLeft-(row.clientWidth-li.offsetWidth)/2;
  },[level]);
  return <ol className={cn("gz-pass",className)} tabIndex={0} {...props} aria-label={season}>{rewards.map((r,i)=>{
    const state=r.claimed?"claimed":level<r.level?"locked":"ready",next=rewards[i+1]?.level??r.level+1;
    const fill=Math.max(0,Math.min(1,(at-r.level)/Math.max(1,next-r.level)))*100;
    return <li key={r.level} ref={r.level<=level&&next>level?current:undefined} data-state={state} style={{"--fill":fill+"%",...rarityStyle(r.rarity)} as React.CSSProperties}>
      <span className="gz-pass__tile" aria-hidden="true">{r.icon??<Gift/>}{state==="locked"&&<Lock className="gz-pass__lock" tint={false}/>}</span>
      <span className="gz-pass__node"><span className="gz-sr-only">{L.level} {r.level}</span>{state==="claimed"?<Check strokeWidth={4} tint={false}/>:<span aria-hidden="true">{r.level}</span>}</span>
      <span className="gz-pass__name">{r.name}</span>
      {state==="ready"?<Button size="sm" variant="reward" aria-label={L.claim+" "+r.name} onClick={()=>onClaim(r.level)}>{L.claim}</Button>:<span className="gz-sr-only">{state==="claimed"?L.claimed:L.locked}</span>}
    </li>})}</ol>
}
```

npm: `import { transferStack, DEFAULT_TRADING_PANEL_LABELS, TradingPanel, DEFAULT_ITEM_UPGRADE_LABELS, ItemUpgrade, LootTable, DEFAULT_BATTLE_PASS_LABELS, BattlePass } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { TradeBags } from "@goozz-ui/ui"`
