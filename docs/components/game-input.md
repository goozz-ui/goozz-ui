# Game controls

Unified keyboard, gamepad and touch controls. Drag the joystick, tap, hold or swipe, then select a key and press its replacement.

Docs: https://www.goozz.io/docs/components/game-input/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/game-input`

### Usage

```tsx
import { DPad } from "@/components/ui/game-input"

<DPad onDirection={direction => console.log(direction)} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| onDirection | `(direction: GameDirection) => void` | – | Use useGameInput with a focusable root and a controlled key map. Remapping swaps duplicate bindings. InputMapper reserves Escape for back. |
| onKeysChange | `(next: Record<GameAction, string>) => void` | – | InputMapper: called with the new key map after a rebind (renamed from onChange in 0.32.0). |
| labels | `Partial<VirtualJoystickLabels>` | – | VirtualJoystick: override the built-in accessible name (move). |
| className | `string` | – | Added to the root element of ControllerHint, KeyHint, InputMapper, DPad, VirtualJoystick and ActionButton. Other props spread onto that root. |

Use useGameInput with a focusable root and a controlled key map. Remapping swaps duplicate bindings. InputMapper reserves Escape for back.

### Example

```tsx
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ActionButton, ControllerHint, DPad, InputMapper, VirtualJoystick, defaultGameKeys } from "@/components/ui/game-input";

export default function Demo() {
  const [value, set] = useState("Drag the stick, hold or swipe the button");
  const [keys, remap] = useState(defaultGameKeys);
  return (
    <div className="gsys-demo grid w-full max-w-2xl gap-4">
      <div className="gz-card gsys-panel">
        <div className="gsys-subhead">
          <strong>Touch &amp; gamepad deck</strong>
          <output className="gsys-output">{value}</output>
        </div>
        <div className="gsys-pad-deck">
          <div className="gsys-pad-group">
            <VirtualJoystick onMove={(x, y) => set(x.toFixed(1) + ", " + y.toFixed(1))} />
            <span className="gsys-caption">Analog stick</span>
          </div>
          <div className="gsys-pad-group">
            <DPad onDirection={set} />
            <span className="gsys-caption">D-Pad</span>
          </div>
          <div className="gsys-pad-group">
            <ActionButton onAction={() => set("Tap")} onHold={() => set("Hold")} onSwipe={(d) => set("Swipe " + d)}>Action</ActionButton>
            <span className="gsys-caption">Tap · Hold · Swipe</span>
          </div>
        </div>
        <div className="gsys-hints">
          <span>Confirm <ControllerHint action="confirm" layout="playstation" /> / <ControllerHint action="confirm" layout="xbox" /></span>
          <span>Back <ControllerHint action="back" layout="playstation" /> / <ControllerHint action="back" layout="xbox" /></span>
          <span>Primary <ControllerHint action="primary" layout="xbox" /></span>
        </div>
      </div>

      <div className="gz-card gsys-panel">
        <div className="gsys-subhead">
          <div>
            <strong>Key bindings</strong>
            <p className="m-0 text-xs text-[var(--gz-text-muted)]">Select any binding and press a new key to remap.</p>
          </div>
          <div className="inline-flex items-center gap-2">
            <Badge variant="outline">8 actions</Badge>
            <Button size="sm" variant="outline" onClick={() => remap(defaultGameKeys)}>Reset</Button>
          </div>
        </div>
        <div className="gsys-bindings"><InputMapper keys={keys} onKeysChange={remap} /></div>
      </div>
    </div>
  );
}
```

### Source (components/ui/game-input.tsx)

```tsx
import * as React from "react";
import { Button } from "./button";
import { cn } from "@/lib/utils";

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
  return <kbd aria-label={action} className={cn(className)} {...props}>{labels[layout][["confirm","back","primary","secondary"].indexOf(action)]??action}</kbd>;
}
export type KeyHintProps = React.ComponentProps<"kbd"> & {code:string};
export function KeyHint({code,className,...props}:KeyHintProps){return <kbd className={cn(className)} {...props}>{code.replace(/^(Key|Digit)/,"")}</kbd>}

export type InputMapperProps = React.ComponentProps<"div"> & {keys:Record<GameAction,string>;onKeysChange:(next:Record<GameAction,string>)=>void};
export function InputMapper({keys,onKeysChange,className,...props}:InputMapperProps){
  return <div className={cn("gz-game-actions",className)} {...props}>{(Object.keys(keys) as GameAction[]).map(action=>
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
export type VirtualJoystickProps = React.ComponentProps<"button"> & {onMove:(x:number,y:number)=>void;labels?:Partial<VirtualJoystickLabels>};
export function VirtualJoystick({onMove,labels:labelsProp,className,...props}:VirtualJoystickProps){
  const L={...DEFAULT_VIRTUAL_JOYSTICK_LABELS,...labelsProp};
  const [point,set]=React.useState([0,0]);
  function update(x:number,y:number){
    const length=Math.max(1,Math.hypot(x,y));
    set([x/length,y/length]);onMove(x/length,y/length);
  }
  function move(e:React.PointerEvent<HTMLButtonElement>){
    const r=e.currentTarget.getBoundingClientRect();
    update((e.clientX-r.left)/r.width*2-1,(e.clientY-r.top)/r.height*2-1);
  }
  return <button className={cn("gz-joystick",className)} aria-label={L.move} {...props} type="button"
    onPointerDown={e=>{if(e.isPrimary){e.currentTarget.setPointerCapture(e.pointerId);move(e)}}}
    onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))move(e)}}
    onLostPointerCapture={()=>update(0,0)} onBlur={()=>update(0,0)}
    onKeyDown={e=>{const i=arrows.indexOf(e.key);if(i>=0){e.preventDefault();update([0,0,-1,1][i],[-1,1,0,0][i])}}}
    onKeyUp={e=>{if(arrows.includes(e.key))update(0,0)}}>
    <span style={{translate:point.map(n=>n*85+"%").join(" ")}}/>
  </button>
}

export type ActionButtonProps = Omit<React.ComponentProps<typeof Button>, "onClick"> & {
  onAction:()=>void;onHold?:()=>void;onSwipe?:(d:GameDirection)=>void;
};
export function ActionButton({children,onAction,onHold,onSwipe,disabled,className,...props}:ActionButtonProps){
  const start=React.useRef<[number,number] | null>(null);
  const consumed=React.useRef(false);
  const timer=React.useRef<number|undefined>(undefined);
  function cancel(){start.current=null;window.clearTimeout(timer.current)}
  React.useEffect(()=>{
    window.addEventListener("blur",cancel);
    return ()=>{cancel();window.removeEventListener("blur",cancel)};
  },[disabled]);
  return <Button {...props} className={cn(className)} disabled={disabled} style={{touchAction:onSwipe?"none":"manipulation"}} onPointerDown={e=>{
    if(!e.isPrimary||e.button!==0)return;
    consumed.current=false;start.current=[e.clientX,e.clientY];e.currentTarget.setPointerCapture(e.pointerId);
    if(onHold)timer.current=window.setTimeout(()=>{consumed.current=true;onHold()},500);
  }} onPointerMove={e=>{
    if(!e.isPrimary||!start.current||!onSwipe||consumed.current)return;
    const x=e.clientX-start.current[0],y=e.clientY-start.current[1];
    if(Math.max(Math.abs(x),Math.abs(y))<32)return;
    window.clearTimeout(timer.current);consumed.current=true;
    onSwipe(Math.abs(x)>Math.abs(y)?(x>0?"right":"left"):(y>0?"down":"up"));
  }} onPointerCancel={cancel} onLostPointerCapture={cancel}
    onClick={e=>{if(!e.detail||!consumed.current)onAction()}}>{children}</Button>
}
```

npm: `import { defaultGameKeys, ControllerHint, KeyHint, InputMapper, moveGameFocus, useGameInput, DPad, DEFAULT_VIRTUAL_JOYSTICK_LABELS, VirtualJoystick, ActionButton } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { GameDirection, GameAction } from "@goozz-ui/ui"`
