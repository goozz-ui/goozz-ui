var e=`import { pxToMeters } from "./units";

import { SPATIAL_STAGE_DEFAULTS as spatialDefaults } from "./tokens";
export { spatialDefaults };

export function boardHit(u:number,v:number,columns:number,count:number){
  if(!(u>=0&&u<1&&v>0&&v<=1&&Number.isSafeInteger(columns)&&columns>0))return -1;
  const x=u*columns,y=(1-v)*Math.ceil(count/columns);
  const index=Math.floor(y)*columns+Math.floor(x);
  if(index>=count||x%1<.04||x%1>.96||y%1<.08||y%1>.92)return -1;
  return index;
}

export function spatialLength(value:number, unit:"px"|"m"|"deg", distance:number=spatialDefaults.distance){
  if(!Number.isFinite(value)||!Number.isFinite(distance)||distance<=0)throw new RangeError("Invalid spatial measurement");
  if(unit==="deg"&&Math.abs(value)>=180)throw new RangeError("Expected an angle below 180 degrees");
  return unit==="px"?pxToMeters(value):unit==="deg"?2*distance*Math.tan(value*Math.PI/360):value;
}

export function spatialCells(count:number,columns:number,stepX:number,stepY:number,arc=0){
  if(!Number.isSafeInteger(count)||count<0||!Number.isSafeInteger(columns)||columns<1||
    ![stepX,stepY,arc].every(Number.isFinite)||stepX<=0||stepY<=0)throw new RangeError("Invalid grid");
  const rows=Math.ceil(count/columns);
  const angle=Math.max(-spatialDefaults.maxArc,Math.min(spatialDefaults.maxArc,arc))*Math.PI/180;
  return Array.from({length:count},(_,i)=>{
    const row=Math.floor(i/columns),size=Math.min(columns,count-row*columns);
    const offset=i%columns-(size-1)/2;
    const yaw=size>1?-angle*offset/(size-1):0;
    const radius=angle&&size>1?stepX/(2*Math.sin(angle/(2*(size-1)))):0;
    const position:[number,number,number]=[radius?-radius*Math.sin(yaw):offset*stepX,((rows-1)/2-row)*stepY,radius*(1-Math.cos(yaw))];
    return {position,yaw};
  });
}

export function spatialFrameStats(samples:number[]){
  const times=samples.filter(n=>Number.isFinite(n)&&n>0).sort((a,b)=>a-b);
  if(!times.length)return null;
  const at=(p:number)=>Number(times[Math.ceil(times.length*p)-1].toFixed(2));
  return {frames:times.length,p50:at(.5),p95:at(.95),p99:at(.99)};
}
`;export{e as default};