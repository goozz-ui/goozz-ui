var e=`import { useState,useEffect } from "react";
import { SpatialButton, SpatialGrid, SpatialWindowManager, type SpatialWindowState, SpatialDashboard, SpatialTimeline, SpatialCombatHUD, SpatialPartyPanel, SpatialVideoPanel, SpatialBadge, SpatialProgress } from "@/spatial";

export const scenes = {
  "Spatial Desktop":["Files","Notes","Close"],
  "AR Product Viewer":["Rotate","Enlarge","Reset"],
  "VR Control Room":["Power","Boost","Stop"],
  "Spatial Game HUD":["Attack","Heal","Restart"],
  "Virtual Gallery":["Previous","Next","Frame"],
  "Spatial Business":["Q1","Q2","Q3"],
  "AR Tabletop":["Left","Jump","Right"],
  "Immersive Media":["Play","Pause","Rewind"],
} as const;
export type Widget={kind:"Button"|"Badge"|"Progress"|"Party"|"Combat"|"Timeline"|"Dashboard";x:number;y:number;scale:number;label:string};
function WidgetView({item}:{item:Widget}){
  const [clicks,set]=useState(0);
  return <group scale={item.scale} position={[item.x,item.y,.15]}>
    {item.kind==="Party"?<SpatialPartyPanel members={[{id:"me",name:item.label,online:true}]}/>:
    item.kind==="Timeline"?<SpatialTimeline labels={["Morning","Noon","Dusk"]} index={clicks} onChange={set}/>:
    item.kind==="Dashboard"?<SpatialDashboard items={[{id:"a",title:item.label,metrics:[{label:"Load",value:"65%"}]}]}/>:
    item.kind==="Combat"?<SpatialCombatHUD health={100-clicks%110} max={100} actions={[{id:"hit",label:item.label}]} onAction={()=>set(v=>v+10)}/>:
    item.kind==="Badge"?<SpatialBadge label={item.label}/>:item.kind==="Progress"?<SpatialProgress label={item.label} value={65} max={100} width={.65}/>:<SpatialButton label={item.label+(clicks?" "+clicks:"")} onPress={()=>set(n=>n+1)}/>}
  </group>;
}
export type SceneConfig={widgets:Widget[];scene:keyof typeof scenes; arc:number; scale:number; yaw:number; x:number; y:number; light:number; roughness:number; color:string};
export function Scene({config:c}:{config:SceneConfig}){
  const [windows,manage]=useState<SpatialWindowState[]>([]);
  const [n,set]=useState(c.scene==="AR Tabletop"?-2:0);
  const [alt,toggle]=useState(false);
  const [video,setVideo]=useState<HTMLVideoElement|null>(null);
  const [notice,message]=useState("");
  useEffect(()=>{
    if(c.scene!=="Immersive Media")return;
    const media=document.createElement("video");
    media.muted=true;
    media.playsInline=true;
    media.loop=true;
    media.onerror=()=>message("Video unavailable");
    media.src="/media/goozz-ui-paper.mp4";
    setVideo(media);
    return ()=>{media.onerror=null;media.pause();media.removeAttribute("src");media.load()};
  },[c.scene]);
  const scene=c.scene;
  function press(i:number){
    switch(scene){
      case "Spatial Desktop": {
        if(i===2){manage([]);break}
        const id=String(i);
        const item={id,title:scenes[scene][i],position:[i?.58:-.58,0,0] as [number,number,number],scale:.62,
          content:<SpatialBadge label={i?"Review layout":"scene.json"}/>};
        manage(old=>[...old.filter(w=>w.id!==id),item]);
        break;
      }
      case "AR Product Viewer": if(i===2){set(0);toggle(false)}else if(i===0)set(v=>v+1);else toggle(!alt);break;
      case "VR Control Room": set(i===2?0:i===0?1:2);break;
      case "Spatial Game HUD": set(v=>i===2?0:Math.max(0,Math.min(5,v+(i===0?1:-1))));break;
      case "Virtual Gallery": if(i===2)toggle(!alt);else set((n+(i===0?2:1))%3);break;
      case "Spatial Business": set(i);break;
      case "AR Tabletop":
        if(i===1){message(n===2?"Goal!":"Jump over the gate at center");if(n===0)set(1)}
        else set(Math.max(-2,Math.min(n===0?0:2,n+i-1)));
        break;
      case "Immersive Media":
        if(!video)return;
        if(i===2)video.currentTime=0;
        else if(i===0)void video.play().catch(()=>message("Playback unavailable"));
        else video.pause();
        break;
    }
  }
  const bar=(i:number,height:number)=><mesh key={i} position={[(i-2)*.21,height/2,0]}>
    <boxGeometry args={[.16,height,.09]}/><meshStandardMaterial color={c.color} roughness={c.roughness}/>
  </mesh>;
  return <group position={[c.x,c.y,0]} rotation-y={c.yaw*Math.PI/180} scale={c.scale}>
    {c.widgets.map((item,i)=><WidgetView key={i} item={item}/>)}
    <ambientLight intensity={c.light}/><directionalLight position={[2,3,4]} intensity={2}/>
    <group position={[0,.18,0]}>
      {scene==="Spatial Desktop"&&<group position={[0,.27,0]} scale={.48}><SpatialWindowManager items={windows} onChange={manage}/></group>}
      {scene==="AR Product Viewer"&&<mesh rotation={[.3,n*.45,.1]} scale={alt?1.3:1} position={[0,.24,0]}><boxGeometry args={[.55,.35,.24]}/><meshStandardMaterial color={c.color} roughness={c.roughness}/></mesh>}
      {scene==="VR Control Room"&&[0,1,2].map(i=>bar(i+1,i<=n?.38:.09))}
      {scene==="Spatial Game HUD"&&<group><SpatialProgress label="Health" max={5} value={5-n}/><SpatialBadge position={[0,.25,0]} label={"Health "+(5-n)+"/5"}/></group>}
      {scene==="Virtual Gallery"&&<mesh position={[0,.26,0]}><icosahedronGeometry args={[.26,n]}/><meshStandardMaterial color={["#cd6444","#3da880","#9666ca"][n]} wireframe={alt} flatShading/></mesh>}
      {scene==="Spatial Business"&&[.19,.35,.28,.43,.2].map((h,i)=>bar(i,h*(1+n*.18)))}
      {scene==="AR Tabletop"&&<group>
        <SpatialBadge label={notice||"Reach the right edge and jump"} position={[0,.42,0]}/>
        <mesh position={[.11,.05,0]}><boxGeometry args={[.04,.16,.12]}/><meshStandardMaterial color="orange"/></mesh>
        <mesh position={[n*.22,.12,0]}><sphereGeometry args={[.11]}/><meshStandardMaterial color={c.color}/></mesh></group>}
      {scene==="Immersive Media"&&video&&<group position={[0,.27,0]}><SpatialVideoPanel video={video} width={1.15}/>{notice&&<SpatialBadge label={notice} position={[0,0,.02]}/>}</group>}
    </group>
    <group position={[0,-.14,0]}>
      <SpatialGrid columns={3} stepX={.57} arc={c.arc}>
        {scenes[scene].map((label,i)=><SpatialButton key={label} width={.52} label={label} onPress={()=>press(i)}/>)}
      </SpatialGrid>
    </group>
  </group>
}
`;export{e as default};