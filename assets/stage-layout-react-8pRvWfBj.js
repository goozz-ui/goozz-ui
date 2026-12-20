var e=`import * as React from "react";
import { spatialCells, spatialLength } from "./stage-layout";

export type SpatialGridProps={
  children:React.ReactNode; columns:number; stepX?:number; stepY?:number;
  arc?:number; unit?:"px"|"m"|"deg"; distance?:number;
};
export function SpatialGrid({children,columns,stepX,stepY,arc,unit="m",distance}:SpatialGridProps){
  const items=React.Children.toArray(children);
  const cells=spatialCells(items.length,columns,stepX===undefined?.6:spatialLength(stepX,unit,distance),stepY===undefined?.24:spatialLength(stepY,unit,distance),arc);
  return <group>{items.map((child,i)=><group key={React.isValidElement(child)?child.key??i:i} position={cells[i].position} rotation-y={cells[i].yaw}>{child}</group>)}</group>;
}
type Line=Omit<SpatialGridProps,"columns">;
export function SpatialStack(props:Line){return <SpatialGrid {...props} columns={1}/>}
export function SpatialInline(props:Line){return <SpatialGrid {...props} columns={Math.max(1,React.Children.count(props.children))}/>}
export function SpatialFlex({width,stepX=.6,...props}:Omit<SpatialGridProps,"columns"|"unit">&{width:number}){
  return <SpatialGrid {...props} columns={Math.max(1,Math.floor(width/stepX))} stepX={stepX}/>;
}

/** Fit a measured board within a safe rectangle without stretching or enlarging it. */
export function SpatialSafeArea({size,content,inset=0,children}:{size:[number,number];content:[number,number];inset?:number;children:React.ReactNode}){
  if(![...size,...content].every(v=>Number.isFinite(v)&&v>0)||!Number.isFinite(inset)||inset<0)throw new RangeError("Invalid safe area");
  const scale=Math.min(1,(size[0]-2*inset)/content[0],(size[1]-2*inset)/content[1]);
  return scale>0?<group scale={scale}>{children}</group>:null;
}

export function SpatialContainer({children,position=[0,0,0],unit="m",distance,scale=1}:{children:React.ReactNode;position?:[number,number,number];unit?:SpatialGridProps["unit"];distance?:number;scale?:number}){
  const [x,y,z]=position.map(n=>spatialLength(n,unit,distance));
  return <group position={[x,y,z]} scale={scale}>{children}</group>;
}

export function SpatialCurvedPanel({arc=60,...props}:Line){
  return <SpatialInline {...props} arc={arc}/>;
}
`;export{e as default};