import {OrbSurface,CursorSurface,SpatialVideoPanel} from "../dashboard-parts";
import {useState, type ReactNode} from "react";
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
    {items.map(item=><SpatialPanel key={item.id} title={item.title} size={[1.25,1]} metrics={item.metrics}/>)}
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

export type SpatialWindowState={id:string;title:string;position:WorldPoint;scale:number;content:ReactNode};
function SpatialResizablePanel({item,onChange,onClose}:{item:SpatialWindowState;onChange:(next:SpatialWindowState)=>void;onClose:()=>void}){
  return <group position={item.position} scale={item.scale}>
    <SpatialPanel title={item.title} size={[1.55,1.1]}>
      <group position={[0,-.05,.06]}>{item.content}</group>
    </SpatialPanel>
    <group position={[0,-.73,.06]}>
      <SpatialInline stepX={.49}>
        <SpatialButton label="Smaller" disabled={item.scale<=.5} onPress={()=>onChange({...item,scale:Math.max(.5,item.scale-.1)})}/>
        <SpatialButton label="Larger" disabled={item.scale>=2} onPress={()=>onChange({...item,scale:Math.min(2,item.scale+.1)})}/>
        <SpatialButton label="Close" onPress={onClose}/>
      </SpatialInline>
    </group>
  </group>
}

function SpatialWindowManager({items,onChange}:{items:SpatialWindowState[];onChange:(items:SpatialWindowState[])=>void}){
  return <group>{items.map(item=><SpatialResizablePanel key={item.id} item={item}
    onChange={next=>onChange(items.map(it=>it.id===item.id?next:it))}
    onClose={()=>onChange(items.filter(it=>it.id!==item.id))}/>)}</group>
}

function SpatialRemoteCursor({position,name,color}:{position:WorldPoint;name:string;color:string}){
  return <group position={position}>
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
