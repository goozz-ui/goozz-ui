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
| season | `string` | – | Accessible label for the current BattlePass reward list. |
| rewards | `{name:string; level:number; claimed:boolean}[]` | – | Use one entry per level and update claimed after confirmation. |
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
import { BattlePass, ItemUpgrade, LootTable, TradingPanel, type TradeBags } from "@/components/ui/game-economy";
import { Pumpkin, Sprout, Tools } from "../art";
import { Gem } from "../art/game";

const art = (Icon: typeof Sprout) => <Icon width="100%" height="100%" />;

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
  const [claimed, setClaimed] = useState<number[]>([1]);
  const blade = (n: number) => ({
    id: String(n),
    name: "Blade +" + n,
    rarity: (n >= 3 ? "epic" : n === 2 ? "rare" : "uncommon") as "uncommon" | "rare" | "epic",
    icon: art(Tools),
    stats: [{ label: "Attack", value: n * 2, amount: n * 2 }],
  });

  return (
    <div className="gsys-demo grid w-full max-w-2xl gap-4 md:grid-cols-2">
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
              { name: "Mint", weight: 8 },
              { name: "Blade", weight: 2 },
              { name: "Moon gem", weight: 1 },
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

        <div className="gz-card gsys-panel">
          <div className="gsys-subhead">
            <strong>Season pass</strong>
            <Badge variant="reward">Level {level}</Badge>
          </div>
          <BattlePass
            level={level}
            rewards={[
              { name: "Seed pouch", level: 1, claimed: claimed.includes(1) },
              { name: "Spring chest", level: 2, claimed: claimed.includes(2) },
              { name: "Lantern skin", level: 3, claimed: claimed.includes(3) },
            ]}
            onClaim={(lv) => setClaimed((c) => (c.includes(lv) ? c : [...c, lv]))}
          />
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
import { ItemSlot, StatBar, type GameItem } from "./game-core";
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
    {bags.map((bag,index)=><fieldset key={index}><legend>{index?L.chest:L.bag}</legend><div className="gz-game-actions">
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
    {source&&<label>{L.quantity} <input type="number" min={1} max={bags[source[0]][source[1]]?.quantity??1} value={count} onChange={e=>set(Number(e.target.value))}/></label>}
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
export type LootTableProps = React.ComponentProps<"ul"> & {entries:{name:string;weight:number}[]};
export function LootTable({entries,className,...props}:LootTableProps){
  const total=entries.reduce((sum,e)=>sum+Math.max(0,e.weight),0);
  return <ul className={cn(className)} {...props}>{entries.map((e,i)=><li key={i}>{e.name} · {total?(Math.max(0,e.weight)/total*100).toFixed(1):0}%</li>)}</ul>
}
export type BattlePassLabels = {level:string;claimed:string;locked:string;claim:string};
export const DEFAULT_BATTLE_PASS_LABELS: BattlePassLabels = {level:"Level",claimed:"Claimed",locked:"Locked",claim:"Claim"};
export type BattlePassProps = React.ComponentProps<"ol"> & {season?:string;level:number;rewards:{name:string;level:number;claimed:boolean}[];onClaim:(level:number)=>void;labels?:Partial<BattlePassLabels>};
export function BattlePass({level,rewards,onClaim,season="Season rewards",labels:labelsProp,className,...props}:BattlePassProps){
  const L={...DEFAULT_BATTLE_PASS_LABELS,...labelsProp};
  return <ol className={cn(className)} {...props} aria-label={season}>{rewards.map(r=><li key={r.level} className="gz-game-actions">{L.level} {r.level} · {r.name}
    <Button disabled={r.claimed||level<r.level} onClick={()=>onClaim(r.level)}>{r.claimed?L.claimed:level<r.level?L.locked:L.claim}</Button></li>)}</ol>
}
```

npm: `import { transferStack, DEFAULT_TRADING_PANEL_LABELS, TradingPanel, DEFAULT_ITEM_UPGRADE_LABELS, ItemUpgrade, LootTable, DEFAULT_BATTLE_PASS_LABELS, BattlePass } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { TradeBags } from "@goozz-ui/ui"`
