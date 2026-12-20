import { useState } from "react";
import { SpatialInput } from "./spatial-input";
import { SpatialTrackedHUD } from "../tracked-hud";
import { SpatialButton } from "./spatial-button";
import { SpatialBadge } from "./spatial-badge";
import { SpatialProgress } from "./spatial-progress";
import { SpatialFlex,SpatialGrid,SpatialStack } from "../stage-layout-react";

export type SpatialAction={id:string;label:string;disabled?:boolean};
export type SpatialActionsProps={actions:SpatialAction[];onAction:(id:string)=>void};
function buttons({actions,onAction}:SpatialActionsProps,width=.5){
  return actions.map(a=><SpatialButton key={a.id} width={width} label={a.label} disabled={a.disabled} onPress={()=>onAction(a.id)}/>);
}

function SpatialFloatingToolbar({width=1.8,...props}:SpatialActionsProps&{width?:number}){
  return <SpatialFlex width={width} stepX={.56}>{buttons(props)}</SpatialFlex>;
}

function SpatialRadialMenu({radius=.65,...props}:SpatialActionsProps&{radius?:number}){
  const items=buttons(props);
  const r=Math.max(radius,items.length>1?.29/Math.sin(Math.PI/items.length):0);
  return <group>{items.map((item,i)=>{
    const angle=i*Math.PI*2/items.length;
    return <group key={item.key??i} position={[r*Math.sin(angle),r*Math.cos(angle),0]}>{item}</group>;
  })}</group>
}

function SpatialVirtualKeyboard({onChange,value,layout="text",onSubmit}:{value:string;onChange:(next:string)=>void;layout?:"text"|"number";onSubmit?:(value:string)=>void}){
  const numeric=layout==="number";
  const keys=numeric?[..."1234567890"]:[..."QWERTYUIOPASDFGHJKLZXCVBNM","Space"];
  const actions=[...keys,"Delete",...(onSubmit?["Enter"]:[])].map(label=>({id:label,label,disabled:label==="Delete"&&!value}));
  return <SpatialGrid columns={numeric?3:10} stepX={.28} stepY={.22}>
    {buttons({actions,onAction:key=>{
      if(key==="Enter")onSubmit?.(value);
      else if(key==="Delete")onChange(Array.from(value).slice(0,-1).join(""));
      else onChange(value+(key==="Space"?" ":key));
    }},.25)}
  </SpatialGrid>;
}

function SpatialCombatHUD({health,max,actions,onAction,damage}:{health:number;max:number;damage?:number}&SpatialActionsProps){
  return <SpatialStack>
    <SpatialProgress label="Health" value={health} max={max} width={1.3}/>
    {damage!==undefined&&<SpatialBadge label={"−"+Math.abs(damage)} />}
    <SpatialFloatingToolbar actions={actions} onAction={onAction}/>
  </SpatialStack>;
}

function SpatialPartyPanel({members}:{members:{id:string;name:string;online:boolean}[]}){
  return <SpatialStack stepY={.16}>{members.map(m=><SpatialBadge key={m.id} label={m.name+" · "+(m.online?"Online":"Away")}/>)}</SpatialStack>;
}

function SpatialWristMenu({hand="left",...props}:SpatialActionsProps&{hand?:"left"|"right"}){
  return <SpatialTrackedHUD mount={hand==="left"?"left-wrist":"right-wrist"} offset={[0,.04,0]} scale={.13}>
    <group rotation-x={-Math.PI/2}><SpatialFloatingToolbar {...props}/></group>
  </SpatialTrackedHUD>
}

export { SpatialFloatingToolbar, SpatialCommandPalette, SpatialWristMenu, SpatialRadialMenu, SpatialVirtualKeyboard, SpatialCombatHUD, SpatialPartyPanel };

function SpatialCommandPalette({actions,onAction}:{actions:SpatialAction[];onAction:(id:string)=>void}){
  const [query,set]=useState("");
  const matches=actions.filter(a=>a.label.toLowerCase().includes(query.trim().toLowerCase()));
  return <SpatialStack stepY={.32}>
    <SpatialInput label="Search commands" placeholder="Search commands" value={query} onValueChange={set}/>
    {matches.length?<SpatialFloatingToolbar actions={matches.slice(0,3)} onAction={onAction}/>:<SpatialBadge label="No match"/>}
  </SpatialStack>
}
