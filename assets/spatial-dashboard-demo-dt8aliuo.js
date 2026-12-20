var e=`import {useState} from "react";
import {SpatialDashboard,SpatialTimeline} from "@/spatial";
import {SpatialDemoFrame} from "../spatial/demo-stage";
export default function Demo(){
  const [index,set]=useState(0);
  const labels=["Morning","Noon","Evening"];
  return <SpatialDemoFrame camera={{position:[0,0,3],fov:42}} target={[0,0,0]} status={labels[index]}>
    <ambientLight intensity={1.4}/><directionalLight position={[2,4,3]} intensity={2}/>
    <group position={[0,.26,0]}>
      <SpatialDashboard items={["North","South"].map((title,i)=>({id:title,title,metrics:[{label:"Flow",value:(24+index*(i?4:-2))+" L/s"},{label:"Load",value:(54+index*(i?5:-3))+"%"}]}))}/>
    </group>
    <group position={[0,-.61,0]}><SpatialTimeline labels={labels} index={index} onChange={set}/></group>
  </SpatialDemoFrame>
}
`;export{e as default};