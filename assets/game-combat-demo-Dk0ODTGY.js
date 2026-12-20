var e=`import { useState } from "react";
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
`;export{e as default};