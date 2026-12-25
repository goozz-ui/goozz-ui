var e=`import * as React from "react";
import { Button } from "./button";
import { KeyHint } from "./key-hint";
import { connectGameControls, createGameControls, inputDevice, stickVector, watchInputDevice, type GameBindings, type GameControls, type InputDevice } from "@/lib/game-controls";
import { cn } from "@/lib/utils";

export { connectGameControls, createGameControls, defaultGameBindings, stickVector } from "@/lib/game-controls";
export type { GameBindings, GameControls, InputDevice, StickPosition } from "@/lib/game-controls";

export type GameDirection = "up"|"down"|"left"|"right";
export type GameAction = GameDirection|"confirm"|"back"|"primary"|"secondary";
export const defaultGameKeys: Record<GameAction,string> = {
  up:"KeyW",down:"KeyS",left:"KeyA",right:"KeyD",confirm:"Enter",back:"Escape",primary:"KeyQ",secondary:"KeyE",
};
const directions:GameDirection[]=["up","down","left","right"];
const arrows=["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];
const padButtons: Record<GameAction,number>={up:12,down:13,left:14,right:15,confirm:0,back:1,primary:6,secondary:7};

export type ControllerHintProps = React.ComponentProps<"kbd"> & {action:GameAction;layout?:"xbox"|"playstation"|"generic"};
export function ControllerHint({action,layout="generic",className,...props}:ControllerHintProps){
  const labels={xbox:["A","B","LT","RT"],playstation:["×","○","L2","R2"],generic:["0","1","6","7"]};
  return <kbd aria-label={action} className={cn("gz-game-key",className)} {...props}>{labels[layout][["confirm","back","primary","secondary"].indexOf(action)]??action}</kbd>;
}
export { KeyHint, type KeyHintProps } from "./key-hint";

/** The device the player used last. "keyboard" on the server and until the page is live. */
export function useInputDevice():InputDevice{return React.useSyncExternalStore(watchInputDevice,inputDevice,()=>"keyboard")}

export type UseGameControlsOptions<A extends string> = {
  /** Off while a menu is open: everything held is let go. Default true. */
  enabled?:boolean;
  /** Only take presses that start inside this element. Default: the whole window. */
  root?:React.RefObject<HTMLElement|null>;
  /** Called once when an action starts and once when it ends. */
  onAction?:(action:A,pressed:boolean)=>void;
};
/**
 * Controls that are held: walk, run, crouch, aim. The returned object never changes and never renders, so a game loop
 * reads it each frame: \`controls.move()\`, \`controls.held("run")\`. For menus and grids use \`useGameInput\`.
 */
export function useGameControls<A extends string>(bindings:GameBindings<A>,{enabled=true,root,onAction}:UseGameControlsOptions<A>={}):GameControls<A>{
  const [controls]=React.useState(()=>createGameControls(bindings));
  const handler=React.useRef(onAction);
  React.useLayoutEffect(()=>{handler.current=onAction},[onAction]);
  React.useEffect(()=>controls.bind(bindings),[controls,bindings]);
  React.useEffect(()=>controls.on((action,pressed)=>handler.current?.(action,pressed)),[controls]);
  React.useEffect(()=>enabled?connectGameControls(controls,root?.current??window):undefined,[controls,enabled,root]);
  return controls;
}

export type InputMapperProps = React.ComponentProps<"div"> & {keys:Record<GameAction,string>;onKeysChange:(next:Record<GameAction,string>)=>void};
export function InputMapper({keys,onKeysChange,className,...props}:InputMapperProps){
  return <div className={cn("gz-game-bindings",className)} {...props}>{(Object.keys(keys) as GameAction[]).map(action=>
    <Button key={action} variant="outline" onKeyDown={e=>{
      if(!e.code || e.repeat || arrows.includes(e.key) || e.metaKey || e.ctrlKey || e.altKey || ["Tab","Escape"].includes(e.key))return;
      e.preventDefault();e.stopPropagation();
      const other=(Object.keys(keys) as GameAction[]).find(k=>keys[k]===e.code);
      onKeysChange({...keys,...(other?{[other]:keys[action]}:{}),[action]:e.code});
    }}>{action} <KeyHint code={keys[action]}/></Button>)}</div>;
}

export function moveGameFocus(root:HTMLElement,dir:GameDirection){
  const active=document.activeElement;
  if(active?.matches("[data-inv-index]")){
    const event=new KeyboardEvent("keydown",{key:arrows[directions.indexOf(dir)],bubbles:true,cancelable:true});
    if(!active.dispatchEvent(event))return;
  }
  // The spatial mirror is intentionally offscreen, so navigate in its tab order.
  const mirror=active?.closest('[data-slot="spatial-a11y-mirror"]');
  if(mirror&&active){
    const key=arrows[directions.indexOf(dir)];
    if(!active.dispatchEvent(new KeyboardEvent("keydown",{key,bubbles:true,cancelable:true})))return;
    const scope=active.closest('[role="dialog"]')??mirror;
    const items=Array.from(scope.querySelectorAll<HTMLElement>("[data-spatial-mirror]"))
      .filter(el=>el.tabIndex>=0&&!el.matches(":disabled")&&!el.closest("[inert],[aria-disabled=true],[hidden]"));
    const next=items.indexOf(active as HTMLElement)+(dir==="left"||dir==="up"?-1:1);
    items[next]?.focus({preventScroll:true});
    return;
  }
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
      const dialog=document.activeElement?.closest<HTMLElement>('[role="dialog"]');
      if(dialog&&host.contains(dialog)){
        if(action==="back")dialog.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true,cancelable:true}));
        else if(action==="confirm")(document.activeElement as HTMLElement)?.click();
        else if(action!=="primary"&&action!=="secondary")moveGameFocus(dialog,action);
        return;
      }
      if(handler.current){handler.current(action);return;}
      if(action==="confirm") (document.activeElement as HTMLElement)?.click();
      else if(action==="back") document.activeElement?.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true,cancelable:true}));
      else if(action!=="primary"&&action!=="secondary")moveGameFocus(host,action);
    }
    function key(e:KeyboardEvent){
      if(!handler.current||(e.key==="Escape"&&(e.target as Element).closest('[role="dialog"]'))||e.repeat||e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||(e.target as Element).closest("input,textarea,select,[contenteditable=true]"))return;
      const action=e.key==="Escape"?"back":arrows.includes(e.key)?directions[arrows.indexOf(e.key)]:(Object.keys(keys) as GameAction[]).find(a=>keys[a]===e.code);
      if(!action || (["Enter","Space"].includes(e.code) && (e.target as Element).closest("button,a"))) return;
      e.preventDefault();dispatch(action);
    }
    let frame=0,last=new Set<GameAction>();
    function poll(){
      const pad=document.hasFocus()&&host.contains(document.activeElement)?navigator.getGamepads?.().find(Boolean):null;
      const pressed=new Set<GameAction>();
      if(pad){
        for(const a of Object.keys(padButtons) as GameAction[])if(pad.buttons[padButtons[a]]?.pressed)pressed.add(a);
        const [x=0,y=0]=pad.axes??[];
        if(Math.max(Math.abs(x),Math.abs(y))>.55)pressed.add(Math.abs(x)>Math.abs(y)?(x>0?"right":"left"):(y>0?"down":"up"));
      }
      if(pressed.has("back")){
        if(!last.has("back"))dispatch("back");
      }else for(const action of pressed)if(!last.has(action))dispatch(action);
      last=pressed;frame=requestAnimationFrame(poll);
    }
    node.addEventListener("keydown",key);
    if(typeof navigator.getGamepads==="function")poll();
    return ()=>{node.removeEventListener("keydown",key);cancelAnimationFrame(frame)};
  },[enabled,root,keys]);
}

export type DPadProps = React.ComponentProps<"div"> & {onDirection:(d:GameDirection)=>void};
export function DPad({onDirection,className,...props}:DPadProps){
  return <div className={cn("gz-dpad",className)} {...props}>{directions.map((d,i)=><Button key={d} aria-label={d} style={{gridArea:["1/2","3/2","2/1","2/3"][i]}} onClick={()=>onDirection(d)}>{["↑","↓","←","→"][i]}</Button>)}</div>
}

export type VirtualJoystickLabels = {move:string};
export const DEFAULT_VIRTUAL_JOYSTICK_LABELS: VirtualJoystickLabels = {move:"Move with arrow keys or drag"};
export type VirtualJoystickProps = React.ComponentProps<"button"> & {
  /** x right and y down, length 0 to 1. \`run\` is true past \`runAt\`, or with Shift on a keyboard. */
  onMove:(x:number,y:number,run:boolean)=>void;
  /** How much of the radius does nothing, 0 to 1. Default 0. */
  deadZone?:number;
  /** Push the thumb this many radii out to run, for example 1.5. Default: never. */
  runAt?:number;
  /** The middle is where the thumb lands, so a first touch off centre does not walk. */
  floating?:boolean;
  labels?:Partial<VirtualJoystickLabels>;
};
export function VirtualJoystick({onMove,deadZone,runAt,floating,labels:labelsProp,className,...props}:VirtualJoystickProps){
  const L={...DEFAULT_VIRTUAL_JOYSTICK_LABELS,...labelsProp};
  const [point,set]=React.useState({x:0,y:0,run:false});
  const middle=React.useRef([0,0]);
  // any finger may hold the stick: the first one on the glass is often the one that looks around
  const finger=React.useRef<number|null>(null);
  function update(x:number,y:number,run=false){
    const v=stickVector(x,y,{deadZone,runAt});
    v.run||=run;
    set(v);onMove(v.x,v.y,v.run);
  }
  function move(e:React.PointerEvent<HTMLButtonElement>){
    const r=e.currentTarget.getBoundingClientRect();
    update((e.clientX-middle.current[0])/r.width*2,(e.clientY-middle.current[1])/r.height*2);
  }
  return <button className={cn("gz-joystick",className)} aria-label={L.move} data-run={point.run||undefined} {...props} type="button"
    onPointerDown={e=>{
      if(finger.current!==null)return;
      finger.current=e.pointerId;e.currentTarget.setPointerCapture(e.pointerId);
      const r=e.currentTarget.getBoundingClientRect();
      middle.current=floating?[e.clientX,e.clientY]:[r.left+r.width/2,r.top+r.height/2];move(e);
    }}
    onPointerMove={e=>{if(finger.current===e.pointerId)move(e)}}
    onLostPointerCapture={()=>{finger.current=null;update(0,0)}} onBlur={()=>update(0,0)}
    onKeyDown={e=>{const i=arrows.indexOf(e.key);if(i>=0){e.preventDefault();update([0,0,-1,1][i],[-1,1,0,0][i],e.shiftKey)}}}
    onKeyUp={e=>{if(arrows.includes(e.key))update(0,0)}}>
    <span style={{translate:\`\${point.x*85}% \${point.y*85}%\`}}/>
  </button>
}

export type ActionButtonProps = Omit<React.ComponentProps<typeof Button>, "onClick"> & {
  /** A tap, or Enter and Space. */
  onAction?:()=>void;
  /** Once, after half a second. */
  onHold?:()=>void;onSwipe?:(d:GameDirection)=>void;
  /** The moment it goes down, and the moment it is let go (or the finger, the focus or the window is lost). For actions that last while held. */
  onPress?:()=>void;onRelease?:()=>void;
};
export function ActionButton({children,onAction,onHold,onSwipe,onPress,onRelease,disabled,className,...props}:ActionButtonProps){
  const start=React.useRef<[number,number] | null>(null);
  const consumed=React.useRef(false);
  const timer=React.useRef<number|undefined>(undefined);
  const down=React.useRef(false);
  const release=React.useRef(onRelease);
  React.useLayoutEffect(()=>{release.current=onRelease},[onRelease]);
  const press=()=>{if(!down.current){down.current=true;onPress?.()}};
  const cancel=React.useCallback(()=>{
    start.current=null;window.clearTimeout(timer.current);
    if(down.current){down.current=false;release.current?.()}
  },[]);
  React.useEffect(()=>{
    window.addEventListener("blur",cancel);
    return ()=>{cancel();window.removeEventListener("blur",cancel)};
  },[disabled,cancel]);
  const lasts=!!(onPress||onRelease);
  return <Button {...props} className={cn(className)} disabled={disabled} style={{touchAction:onSwipe||lasts?"none":"manipulation",...props.style}} onPointerDown={e=>{
    if(e.button!==0||start.current)return;
    consumed.current=false;start.current=[e.clientX,e.clientY];e.currentTarget.setPointerCapture(e.pointerId);
    press();
    if(onHold)timer.current=window.setTimeout(()=>{consumed.current=true;onHold()},500);
  }} onPointerMove={e=>{
    if(!start.current||!onSwipe||consumed.current)return;
    const x=e.clientX-start.current[0],y=e.clientY-start.current[1];
    if(Math.max(Math.abs(x),Math.abs(y))<32)return;
    window.clearTimeout(timer.current);consumed.current=true;
    onSwipe(Math.abs(x)>Math.abs(y)?(x>0?"right":"left"):(y>0?"down":"up"));
  }} onPointerCancel={cancel} onLostPointerCapture={cancel}
    onContextMenu={lasts?e=>e.preventDefault():undefined}
    onKeyDown={lasts?e=>{if(e.key===" "||e.key==="Enter")press()}:undefined} onKeyUp={lasts?cancel:undefined} onBlur={lasts?cancel:undefined}
    onClick={e=>{if(!e.detail||!consumed.current)onAction?.()}}>{children}</Button>
}
`;export{e as default};