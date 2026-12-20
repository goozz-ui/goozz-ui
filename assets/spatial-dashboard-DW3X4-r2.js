var e=`import {SpatialModel} from "../world-render";
import {RingSurface,OrbSurface,CursorSurface,SpatialVideoPanel} from "../dashboard-parts";
import {useState, type ReactNode, type Ref} from "react";
import type {Group} from "three";
import {SpatialPanel,type SpatialPanelMetric} from "./spatial-panel";
import {SpatialSlider} from "./spatial-slider";
import {SpatialButton} from "./spatial-button";
import {SpatialLabel} from "./spatial-label";
import {SpatialBadge} from "./spatial-badge";
import {SpatialGrid,SpatialStack,SpatialInline} from "../stage-layout-react";
import {SpatialImage} from "../image";
import {SpatialGrab} from "../world-input";
import type {WorldPoint} from "../world-state";

export type SpatialDashboardItem={id:string;title:string;metrics:SpatialPanelMetric[]};
function SpatialDashboard({items,columns=2}:{items:SpatialDashboardItem[];columns?:number}){
  return <SpatialGrid columns={columns} stepX={1.34} stepY={1.1}>
    {items.map(item=><SpatialPanel key={item.id} title={item.title} dimensions={[1.25,1]} metrics={item.metrics}/>)}
  </SpatialGrid>;
}
function SpatialTimeline({labels,index,onChange}:{labels:string[];index:number;onChange:(n:number)=>void}){
  if(!labels.length)return null;
  return <SpatialStack>
    <SpatialBadge label={labels[index]??"Choose a time"}/>
    {labels.length>1&&<SpatialSlider label="Timeline" min={0} max={labels.length-1} step={1} value={index} onValueChange={onChange}/>}
  </SpatialStack>;
}

function SpatialProgressOrb({value,label}:{value:number;label:string}){
  const share=Math.max(0,Math.min(1,value/100));
  return <group>
    <OrbSurface share={share}/>
    <SpatialBadge position={[0,-.24,0]} label={label+" "+Math.round(100*share)+"%"}/>
  </group>
}

export type SpatialWindowState={id:string;title:string;position:WorldPoint;scale:number;content:ReactNode;minimized?:boolean};
function SpatialResizablePanel({item,onChange,onClose,active=true,onFocus}:{active?:boolean;onFocus?:()=>void;item:SpatialWindowState;onChange:(next:SpatialWindowState)=>void;onClose:()=>void}){
  return <group onPointerDown={onFocus}>
    <SpatialGrab position={item.position} planeAxis="xy" snap={.025} limit={3} onMove={position=>onChange({...item,position})}>
      <group position={[0,.68*item.scale,.06]} scale={item.scale}>
        <SpatialBadge label={(active?"● ":"")+item.title+" · Drag"}/>
      </group>
    </SpatialGrab>
    <group position={item.position} scale={item.scale}>
    <group position-z={active?.08:0}>
    <SpatialPanel title={item.title} dimensions={[1.55,1.1]}>
      <group position={[0,-.05,.06]}>{item.content}</group>
    </SpatialPanel>
    <group position={[0,-.73,.06]}>
      <SpatialInline stepX={.49}>
        <SpatialButton label="Minimize" onPress={()=>onChange({...item,minimized:true})}/>
        <SpatialButton label="Smaller" disabled={item.scale<=.5} onPress={()=>onChange({...item,scale:Math.max(.5,item.scale-.1)})}/>
        <SpatialButton label="Larger" disabled={item.scale>=2} onPress={()=>onChange({...item,scale:Math.min(2,item.scale+.1)})}/>
        <SpatialButton label="Close" onPress={onClose}/>
      </SpatialInline>
    </group>
    </group>
    </group>
  </group>
}

function SpatialWindowManager({items,onChange}:{items:SpatialWindowState[];onChange:(items:SpatialWindowState[])=>void}){
  const [focus,setFocus]=useState("");
  const shown=items.filter(w=>!w.minimized);
  const active=shown.some(w=>w.id===focus)?focus:shown.at(-1)?.id;
  const replace=(next:SpatialWindowState)=>{
    setFocus(next.id);
    onChange(items.map(w=>w.id===next.id?next:w));
  };
  return <group>
    {shown.map(item=><SpatialResizablePanel key={item.id} item={item} active={active===item.id}
      onFocus={()=>setFocus(item.id)} onChange={replace}
      onClose={()=>onChange(items.filter(it=>it.id!==item.id))}/>)}
    <group position={[0,-1,.2]}>
      <SpatialInline>{items.map(w=><SpatialButton key={w.id} label={w.title} current={active===w.id}
        onPress={()=>replace({...w,minimized:false})}/>)}</SpatialInline>
    </group>
  </group>
}

function SpatialRemoteCursor({position,name,color,ref}:{position:WorldPoint;name:string;color:string;ref?:Ref<Group>}){
  return <group ref={ref} position={position}>
    <CursorSurface color={color}/>
    <SpatialLabel text={name} position={[0,.16,0]} facing="camera" occlusion="hide"/>
  </group>
}

function SpatialImageGallery({images}:{images:{src:string;label:string}[]}){
  const [page,set]=useState(0);
  if(!images.length)return null;
  const i=page%images.length;
  return <group>
    <SpatialImage src={images[i].src} size={{width:300,height:160}} fit="contain"/>
    <SpatialBadge label={images[i].label} position={[0,.41,0]}/>
    <group position={[0,-.48,0]}>
      <SpatialInline>
        <SpatialButton label="Previous" onPress={()=>set((i+images.length-1)%images.length)}/>
        <SpatialButton label="Next" onPress={()=>set((i+1)%images.length)}/>
      </SpatialInline>
    </group>
  </group>
}

function SpatialSnapZone({position,onMove,children,step=.1,limit=1}:{position:WorldPoint;onMove:(next:WorldPoint)=>void;children:ReactNode;step?:number;limit?:number}){
  return <SpatialGrab snap={step} limit={limit} position={position} onMove={onMove}>{children}</SpatialGrab>;
}

export { SpatialDashboard, SpatialTimeline, SpatialProgressOrb, SpatialResizablePanel, SpatialWindowManager, SpatialRemoteCursor, SpatialImageGallery, SpatialSnapZone, SpatialVideoPanel };

export function SpatialLoadingRing({value,label}:{value:number;label:string}){
  const share=Math.max(0,Math.min(100,value))/100;
  return <group><RingSurface value={share}/><SpatialBadge position={[0,-.24,0]} label={label+" "+Math.round(share*100)+"%"}/></group>
}

export function SpatialTransformGizmo({position,onMove,step=.1}:{position:WorldPoint;onMove:(p:WorldPoint)=>void;step?:number}){
  return <SpatialGrid columns={2} stepX={.48}>
    {["X","Y","Z"].flatMap((axis,i)=>[-1,1].map(sign=>
      <SpatialButton key={axis+sign} label={axis+(sign>0?" +":" −")} onPress={()=>{
        const next:WorldPoint=[...position];
        next[i]+=step*sign;
        onMove(next);
      }}/>))}
  </SpatialGrid>
}

export function SpatialModelViewer({src,scale=1}:{src:string;scale?:number}){
  const [yaw,rotate]=useState(0);
  const [zoom,resize]=useState(1);
  return <group>
    <group rotation-y={yaw} scale={zoom*scale}><SpatialModel src={src}/></group>
    <group position={[0,-.6,.2]}><SpatialInline>
      <SpatialButton label="Rotate" onPress={()=>rotate(v=>v+Math.PI/6)}/>
      <SpatialButton label="Zoom" onPress={()=>resize(v=>v>=2?.5:v+.25)}/>
      <SpatialButton label="Reset" onPress={()=>{rotate(0);resize(1)}}/>
    </SpatialInline></group>
  </group>
}
`;export{e as default};