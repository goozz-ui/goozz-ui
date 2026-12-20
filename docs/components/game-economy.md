# Trading and season rewards

Split or drag stacks between two bags, compare upgrades, view item durability and loot weights, and claim seasonal rewards.

Docs: https://www.goozz.io/docs/components/game-economy/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/game-economy`

### Usage

```tsx
import { TradingPanel } from "@/components/ui/game-economy"

<TradingPanel bags={[[null],[null]]} onChange={bags => console.log(bags)} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| season | `string` | – | Accessible label for the current BattlePass reward list. |
| rewards | `{name:string; level:number; claimed:boolean}[]` | – | Use one entry per level and update claimed after confirmation. |
| onClaim | `(level:number) => void` | – | Request the reward for an unlocked level. |
| durability | `number` | – | Remaining equipment durability from 0 to 100. |
| bags | `TradeBags` | – | Choose the source, quantity and destination with touch or keyboard. Drag moves the full stack. Incompatible merges leave both bags unchanged. Validate all transfers and reward claims on the server. |

Choose the source, quantity and destination with touch or keyboard. Drag moves the full stack. Incompatible merges leave both bags unchanged. Validate all transfers and reward claims on the server.

### Example

```tsx
import { useState } from "react";
import { BattlePass, ItemUpgrade, LootTable, TradingPanel, type TradeBags } from "@/components/ui/game-economy";

export default function Demo(){
  const [bags,set]=useState<TradeBags>([[{id:"a",name:"Mint",quantity:8,maxStack:10,corner:"M"},null],[null,null]]);
  const [level,upgrade]=useState(1);
  const [claimed,claim]=useState(false);
  const blade=(n:number)=>({id:String(n),name:"Blade +"+n,stats:[{label:"Attack",value:n*2,amount:n*2}]});
  return <div className="gz-stack">
    <TradingPanel bags={bags} onChange={set}/>
    <ItemUpgrade item={blade(level)} next={blade(level+1)} durability={90} onUpgrade={()=>upgrade(level+1)}/>
    <LootTable entries={[{name:"Mint",weight:8},{name:"Blade",weight:2}]}/>
    <BattlePass level={level} rewards={[{name:"Spring chest",level:2,claimed}]} onClaim={()=>claim(true)}/>
  </div>
}
```

### Source (components/ui/game-economy.tsx)

```tsx
import * as React from "react";
import { Button } from "./button";
import { ItemSlot, StatBar, type GameItem } from "./game-core";
import { ItemInfo } from "./item-info";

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

export function TradingPanel({bags,onChange}:{bags:TradeBags;onChange:(next:TradeBags)=>void}){
  const [source,pick]=React.useState<Slot|null>(null);
  const [count,set]=React.useState(1);
  const [message,announce]=React.useState("");
  const dragged=React.useRef(false);
  const panel=React.useRef<HTMLDivElement>(null);
  function select(to:Slot){
    if(!source){
      const item=bags[to[0]][to[1]];
      if(item){pick(to);set(item.quantity??1);announce("Choose quantity and destination")}
      return;
    }
    if(source[0]===to[0]&&source[1]===to[1]){pick(null);announce("");return}
    const next=transferStack(bags,source,to,count,crypto.randomUUID());
    if(next===bags){announce("Choose a compatible slot with enough space.");return}
    onChange(next);pick(null);announce("Moved "+count);
  }
  return <div ref={panel} className="gz-card">
    {bags.map((bag,index)=><fieldset key={index}><legend>{index?"Chest":"Bag"}</legend><div className="gz-game-actions">
      {bag.map((item,j)=>{
        const slot:Slot=[index===0?0:1,j];
        const corner = typeof item?.corner === "string" || typeof item?.corner === "number" ? item.corner : "";
        const label = [index ? "Chest" : "Bag", j+1, item?.name ?? "Empty", corner,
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
            if(next!==bags){onChange(next);pick(null);announce("Moved "+item.name)}
            else announce("Choose a compatible slot with enough space.");
          }}/>;
      })}
    </div></fieldset>)}
    {source&&<label>Quantity <input type="number" min={1} max={bags[source[0]][source[1]]?.quantity??1} value={count} onChange={e=>set(Number(e.target.value))}/></label>}
    <span role="status">{message}</span>
  </div>
}
export function ItemUpgrade({item,next,durability,onUpgrade,disabled}:{item:GameItem;next:GameItem;durability:number;onUpgrade:()=>void;disabled?:boolean}){
  return <div className="gz-card"><ItemInfo item={next} compareTo={item}/><StatBar label="Durability" value={durability} max={100}/>
    <Button disabled={disabled} onClick={onUpgrade}>Upgrade {item.name}</Button></div>
}
export function LootTable({entries}:{entries:{name:string;weight:number}[]}){
  const total=entries.reduce((sum,e)=>sum+Math.max(0,e.weight),0);
  return <ul>{entries.map((e,i)=><li key={i}>{e.name} · {total?(Math.max(0,e.weight)/total*100).toFixed(1):0}%</li>)}</ul>
}
export function BattlePass({level,rewards,onClaim,season="Season rewards"}:{season?:string;level:number;rewards:{name:string;level:number;claimed:boolean}[];onClaim:(level:number)=>void}){
  return <ol aria-label={season}>{rewards.map(r=><li key={r.level} className="gz-game-actions">Level {r.level} · {r.name}
    <Button disabled={r.claimed||level<r.level} onClick={()=>onClaim(r.level)}>{r.claimed?"Claimed":level<r.level?"Locked":"Claim"}</Button></li>)}</ol>
}
```

npm: `import { transferStack, TradingPanel, ItemUpgrade, LootTable, BattlePass } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { TradeBags } from "@goozz-ui/ui"`
