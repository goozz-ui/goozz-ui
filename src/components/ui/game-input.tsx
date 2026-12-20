import * as React from "react";
import { Button } from "./button";

export type GameDirection = "up"|"down"|"left"|"right";
export type GameAction = GameDirection|"confirm"|"back"|"primary"|"secondary";
export const defaultGameKeys: Record<GameAction,string> = {
  up:"KeyW",down:"KeyS",left:"KeyA",right:"KeyD",confirm:"Enter",back:"Escape",primary:"KeyQ",secondary:"KeyE",
};
const directions:GameDirection[]=["up","down","left","right"];
const arrows=["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];
const padButtons: Record<GameAction,number>={up:12,down:13,left:14,right:15,confirm:0,back:1,primary:6,secondary:7};

export function ControllerHint({action,layout="generic"}:{action:GameAction;layout?:"xbox"|"playstation"|"generic"}){
  const labels={xbox:["A","B","LT","RT"],playstation:["×","○","L2","R2"],generic:["0","1","6","7"]};
  return <kbd aria-label={action}>{labels[layout][["confirm","back","primary","secondary"].indexOf(action)]??action}</kbd>;
}
export function KeyHint({code}:{code:string}){return <kbd>{code.replace(/^(Key|Digit)/,"")}</kbd>}

export function InputMapper({keys,onChange}:{keys:Record<GameAction,string>;onChange:(next:Record<GameAction,string>)=>void}){
  return <div className="gz-game-actions">{(Object.keys(keys) as GameAction[]).map(action=>
    <Button key={action} variant="outline" onKeyDown={e=>{
      if(!e.code || e.metaKey || e.ctrlKey || e.altKey || ["Tab","Escape"].includes(e.key))return;
      e.preventDefault();e.stopPropagation();
      const other=(Object.keys(keys) as GameAction[]).find(k=>keys[k]===e.code);
      onChange({...keys,...(other?{[other]:keys[action]}:{}),[action]:e.code});
    }}>{action} <KeyHint code={keys[action]}/></Button>)}</div>;
}

export function moveGameFocus(root:HTMLElement,dir:GameDirection){
  const active=document.activeElement;
  const origin=active?.getBoundingClientRect();
  const controls=Array.from(root.querySelectorAll<HTMLElement>("button:enabled,a[href],input:enabled,select:enabled,[tabindex='0']"))
    .filter(el=>el!==active && el.tabIndex>=0 && !el.closest("[inert],[aria-disabled=true]") && el.getClientRects().length && getComputedStyle(el).visibility==="visible");
  let next:HTMLElement|undefined, best=Infinity;
  if(origin && active!==root) for(const el of controls){
    const rect=el.getBoundingClientRect();
    const dx=rect.x+rect.width/2-origin.x-origin.width/2,dy=rect.y+rect.height/2-origin.y-origin.height/2;
    const forward={up:-dy,down:dy,left:-dx,right:dx}[dir];
    if(forward<=1)continue;
    const score=forward+3*Math.abs(dir==="up"||dir==="down"?dx:dy);
    if(score<best){best=score;next=el;}
  }
  (next??(active===root?controls[0]:undefined))?.focus();
}

export function useGameInput(root:React.RefObject<HTMLElement|null>, enabled:boolean, onAction?:(a:GameAction)=>void, keys=defaultGameKeys){
  const handler=React.useRef(onAction);
  React.useLayoutEffect(()=>{handler.current=onAction},[onAction]);
  React.useEffect(()=>{
    const node=root.current;
    if(!node || !enabled)return;
    const host=node;
    function dispatch(action:GameAction){
      if(handler.current){handler.current(action);return;}
      if(action==="confirm") (document.activeElement as HTMLElement)?.click();
      else if(action==="back") document.activeElement?.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true,cancelable:true}));
      else if(action!=="primary"&&action!=="secondary")moveGameFocus(host,action);
    }
    function key(e:KeyboardEvent){
      if(!handler.current||e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||(e.target as Element).closest("input,textarea,select,[contenteditable=true]"))return;
      const action=arrows.includes(e.key)?directions[arrows.indexOf(e.key)]:(Object.keys(keys) as GameAction[]).find(a=>keys[a]===e.code);
      if(!action || (action==="confirm" && (e.target as Element).closest("button,a"))) return;
      e.preventDefault();dispatch(action);
    }
    let frame=0,last:GameAction|undefined;
    function poll(){
      const pad=document.hasFocus()&&host.contains(document.activeElement)?navigator.getGamepads?.().find(Boolean):null;
      let action:GameAction|undefined;
      if(pad){
        action=(Object.keys(padButtons) as GameAction[]).find(a=>pad.buttons[padButtons[a]]?.pressed);
        const [x=0,y=0]=pad.axes??[];
        if(!action&&Math.max(Math.abs(x),Math.abs(y))>.55)action=Math.abs(x)>Math.abs(y)?(x>0?"right":"left"):(y>0?"down":"up");
      }
      if(action && action!==last)dispatch(action);
      last=action;frame=requestAnimationFrame(poll);
    }
    node.addEventListener("keydown",key);
    if(typeof navigator.getGamepads==="function")poll();
    return ()=>{node.removeEventListener("keydown",key);cancelAnimationFrame(frame)};
  },[enabled,root,keys]);
}

export function DPad({onDirection}:{onDirection:(d:GameDirection)=>void}){
  return <div className="gz-dpad">{directions.map((d,i)=><Button key={d} aria-label={d} style={{gridArea:["1/2","3/2","2/1","2/3"][i]}} onClick={()=>onDirection(d)}>{["↑","↓","←","→"][i]}</Button>)}</div>
}

export function VirtualJoystick({onMove}:{onMove:(x:number,y:number)=>void}){
  const [point,set]=React.useState([0,0]);
  function update(x:number,y:number){
    const length=Math.max(1,Math.hypot(x,y));
    set([x/length,y/length]);onMove(x/length,y/length);
  }
  function move(e:React.PointerEvent<HTMLButtonElement>){
    const r=e.currentTarget.getBoundingClientRect();
    update((e.clientX-r.left)/r.width*2-1,(e.clientY-r.top)/r.height*2-1);
  }
  return <button className="gz-joystick" aria-label="Move with arrow keys or drag" type="button"
    onPointerDown={e=>{if(e.isPrimary){e.currentTarget.setPointerCapture(e.pointerId);move(e)}}}
    onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))move(e)}}
    onLostPointerCapture={()=>update(0,0)} onBlur={()=>update(0,0)}
    onKeyDown={e=>{const i=arrows.indexOf(e.key);if(i>=0){e.preventDefault();update([0,0,-1,1][i],[-1,1,0,0][i])}}}
    onKeyUp={e=>{if(arrows.includes(e.key))update(0,0)}}>
    <span style={{translate:point.map(n=>n*85+"%").join(" ")}}/>
  </button>
}

export function ActionButton({children,onAction,onHold,onSwipe,disabled}:{
  children:React.ReactNode; onAction:()=>void;onHold?:()=>void;onSwipe?:(d:GameDirection)=>void;disabled?:boolean;
}){
  const start=React.useRef<[number,number] | null>(null);
  const consumed=React.useRef(false);
  const timer=React.useRef<number|undefined>(undefined);
  React.useEffect(()=>()=>window.clearTimeout(timer.current),[disabled]);
  return <Button disabled={disabled} style={{touchAction:onSwipe?"none":"manipulation"}} onPointerDown={e=>{
    if(!e.isPrimary||e.button!==0)return;
    consumed.current=false;start.current=[e.clientX,e.clientY];e.currentTarget.setPointerCapture(e.pointerId);
    if(onHold)timer.current=window.setTimeout(()=>{consumed.current=true;onHold()},500);
  }} onPointerMove={e=>{
    if(!start.current||!onSwipe||consumed.current)return;
    const x=e.clientX-start.current[0],y=e.clientY-start.current[1];
    if(Math.max(Math.abs(x),Math.abs(y))<32)return;
    window.clearTimeout(timer.current);consumed.current=true;
    onSwipe(Math.abs(x)>Math.abs(y)?(x>0?"right":"left"):(y>0?"down":"up"));
  }} onLostPointerCapture={()=>{start.current=null;window.clearTimeout(timer.current)}}
    onClick={e=>{if(!e.detail||!consumed.current)onAction()}}>{children}</Button>
}
