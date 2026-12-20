var e=`import {useMemo,useRef,useEffect,useLayoutEffect,useId} from "react";
import {CanvasTexture,SRGBColorSpace,LinearFilter} from "three";
import {useThree,type ThreeEvent} from "@react-three/fiber";
import {useSpatialControl} from "./input";
import {useGoozzSpatialColors} from "./theme";
import {boardHit} from "./stage-layout";

type Action={id:string;label:string;disabled?:boolean};
type Events=ReturnType<typeof useSpatialControl>["pointerHandlers"];
function Cell({action,index,board,handlers,paint,activate}:{
  action:Action;index:number;board:string;handlers:Map<number,Events>;
  paint:(i:number,label:string,active:boolean,disabled:boolean)=>void;activate:(id:string)=>void;
}){
  const {state,pointerHandlers}=useSpatialControl({id:board+action.id,label:action.label,disabled:action.disabled,onPress:()=>activate(action.id)});
  useLayoutEffect(()=>{handlers.set(index,pointerHandlers);return ()=>{handlers.delete(index)}},[handlers,index,pointerHandlers]);
  useLayoutEffect(()=>paint(index,action.label,state.focused||state.phase!=="idle",!!action.disabled),[paint,index,state,action.label,action.disabled]);
  return null;
}

/** A flat, single-texture alternative for dense grids of short actions. */
export function SpatialButtonBoard({actions,columns,onAction,width=1.7}:{actions:Action[];columns:number;onAction:(id:string)=>void;width?:number}){
  const id=useId(),colors=useGoozzSpatialColors(),invalidate=useThree(s=>s.invalidate);
  const count=actions.length;
  const rows=Math.ceil(count/columns);
  if(!Number.isInteger(columns)||columns<1||columns>32||rows>64)throw new RangeError("Board supports up to 32 columns and 64 rows");
  const handlers=useRef(new Map<number,Events>()).current;
  const held=useRef(new Map<number,number>()).current;
  const texture=useMemo(()=>{
    const canvas=document.createElement("canvas");
    canvas.width=columns*128;canvas.height=Math.max(rows,1)*64;
    const t=new CanvasTexture(canvas);
    t.colorSpace=SRGBColorSpace;t.generateMipmaps=false;t.minFilter=LinearFilter;
    return t;
  },[columns,rows,count]);
  useEffect(()=>()=>texture.dispose(),[texture]);
  const paint=useMemo(()=>(i:number,label:string,active:boolean,disabled:boolean)=>{
    const ctx=texture.image.getContext("2d")!;
    const x=i%columns*128,y=Math.floor(i/columns)*64;
    ctx.clearRect(x,y,128,64);
    ctx.globalAlpha=disabled?.55:1;
    ctx.fillStyle=active?colors.reward:colors.surface;
    ctx.strokeStyle=active?colors.ring:colors.outline;
    ctx.lineWidth=4;ctx.beginPath();ctx.roundRect(x+6,y+6,116,52,11);ctx.fill();ctx.stroke();
    ctx.fillStyle=colors.text;ctx.textAlign="center";ctx.font="bold 26px sans-serif";
    ctx.fillText(label,x+64,y+41,104);
    texture.needsUpdate=true;invalidate();
  },[texture,colors,columns,invalidate]);
  type Event=ThreeEvent<PointerEvent>;
  const hit=(e:Event)=>e.uv?boardHit(e.uv.x,e.uv.y,columns,actions.length):-1;
  function cancel(e:Event){
    const i=held.get(e.pointerId);
    if(i!==undefined)handlers.get(i)?.onPointerCancel(e);
    held.delete(e.pointerId);
  }
  useEffect(()=>()=>held.clear(),[held,texture]);
  if(!actions.length)return null;
  return <group>
    {actions.map((a,i)=><Cell key={a.id} board={id} action={a} index={i} handlers={handlers} paint={paint} activate={onAction}/>)}
    <mesh onPointerDown={e=>{
      const i=hit(e);
      if(i<0||actions[i].disabled||held.has(e.pointerId))return;
      held.set(e.pointerId,i);handlers.get(i)?.onPointerDown(e);
    }} onPointerMove={e=>{
      if(held.has(e.pointerId)&&held.get(e.pointerId)!==hit(e))cancel(e);
    }} onPointerOut={cancel} onPointerCancel={cancel} onPointerUp={e=>{
      const i=hit(e);
      if(i!==held.get(e.pointerId)){cancel(e);return}
      held.delete(e.pointerId);handlers.get(i)?.onPointerUp(e);
    }}>
      <planeGeometry args={[width,width*rows/(2*columns)]}/>
      <meshBasicMaterial map={texture} transparent toneMapped={false}/>
    </mesh>
  </group>
}
`;export{e as default};