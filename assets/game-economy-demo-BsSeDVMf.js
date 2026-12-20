var e=`import { useState } from "react";
import { BattlePass, ItemUpgrade, LootTable, TradingPanel, type TradeBags } from "@/components/ui/game-economy";

export default function Demo(){
  const [bags,set]=useState<TradeBags>([[{id:"a",name:"Mint",quantity:8,maxStack:10,corner:"M"},null],[null,null]]);
  const [level,upgrade]=useState(1);
  const [claimed,claim]=useState(false);
  const blade=(n:number)=>({id:String(n),name:"Blade +"+n,stats:[{label:"Attack",value:n*2,amount:n*2}]});
  return <div className="gz-stack">
    <TradingPanel bags={bags} onBagsChange={set}/>
    <ItemUpgrade item={blade(level)} next={blade(level+1)} durability={90} onUpgrade={()=>upgrade(level+1)}/>
    <LootTable entries={[{name:"Mint",weight:8},{name:"Blade",weight:2}]}/>
    <BattlePass level={level} rewards={[{name:"Spring chest",level:2,claimed}]} onClaim={()=>claim(true)}/>
  </div>
}
`;export{e as default};