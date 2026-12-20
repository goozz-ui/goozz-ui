import {useState} from "react";
import {SpatialCommandPalette,SpatialFloatingToolbar,SpatialRadialMenu,SpatialVirtualKeyboard,SpatialCombatHUD,SpatialPartyPanel} from "@/spatial";
import {SpatialDemoFrame} from "../spatial/demo-stage";

export default function Demo(){
  const [mode,set]=useState("Toolbar");
  const [value,write]=useState("");
  const [hp,update]=useState(80);
  const props={actions:["Strike","Heal","Reset"].map(label=>({id:label,label})),onAction:(id:string)=>update(h=>id==="Reset"?80:Math.max(0,Math.min(100,h+(id==="Heal"?10:-10))))};
  return <SpatialDemoFrame camera={{position:[0,0,2.8],fov:40}} target={[0,0,0]} status={mode==="Numpad"?value:"Health "+hp}
    controls={<label>Layout <select value={mode} onChange={e=>set(e.target.value)}>{["Toolbar","Radial","Search","HUD","Numpad","Party"].map(m=><option key={m}>{m}</option>)}</select></label>}>
    <ambientLight intensity={1.4}/><directionalLight position={[2,4,3]} intensity={2}/>
    {mode==="Search"?<SpatialCommandPalette {...props}/>:mode==="Toolbar"?<SpatialFloatingToolbar {...props}/>:mode==="Radial"?<SpatialRadialMenu {...props}/>:mode==="HUD"?<SpatialCombatHUD {...props} health={hp} max={100}/>:mode==="Numpad"?<SpatialVirtualKeyboard layout="number" value={value} onChange={write}/>:<SpatialPartyPanel members={[{id:"1",name:"Mint",online:true},{id:"2",name:"Leaf",online:false}]}/>}
  </SpatialDemoFrame>
}
