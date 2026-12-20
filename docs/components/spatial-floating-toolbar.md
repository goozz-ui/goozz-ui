# Spatial Floating Toolbar

Use the same actions in SpatialFloatingToolbar, SpatialRadialMenu or SpatialCombatHUD. SpatialVirtualKeyboard accepts text and number layouts. SpatialPartyPanel displays presence supplied by your app. SpatialCommandPalette pages through three matches at a time. SpatialWristMenu requires tracked hand joints. Provide a toolbar fallback when hands are unavailable.

Docs: https://www.goozz.io/docs/components/spatial-floating-toolbar/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/spatial-floating-toolbar`

### Usage

```tsx
import { SpatialFloatingToolbar } from "@goozz-ui/ui/spatial"

<SpatialFloatingToolbar actions={[{id:"map",label:"Map"}]} onAction={id=>console.log(id)}/>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| actions | `SpatialAction[]` | – | Unique id, label and optional disabled flag for each button. |
| onAction | `(id:string)=>void` | – | Receives the selected action id. |
| width | `number` | – | Width in metres before the next action wraps. |

### Example

```tsx
import {useState} from "react";
import {SpatialButton,SpatialScroller,SpatialCurvedPanel,SpatialCommandPalette,SpatialFloatingToolbar,SpatialRadialMenu,SpatialVirtualKeyboard,SpatialCombatHUD,SpatialPartyPanel} from "@/spatial";
import {SpatialDemoFrame} from "../spatial/demo-stage";

export default function Demo(){
  const [offset,scroll]=useState(0);
  const [mode,set]=useState("Toolbar");
  const [value,write]=useState("");
  const [hp,update]=useState(80);
  const props={actions:["Strike","Heal","Reset"].map(label=>({id:label,label})),onAction:(id:string)=>update(h=>id==="Reset"?80:Math.max(0,Math.min(100,h+(id==="Heal"?10:-10))))};
  return <SpatialDemoFrame camera={{position:[0,0,2.8],fov:40}} target={[0,0,0]} status={mode==="Scroll"?"Offset "+Math.round(offset):mode==="Numpad"?value:"Health "+hp}
    controls={<label>Layout <select value={mode} onChange={e=>set(e.target.value)}>{["Toolbar","Radial","Search","Scroll","HUD","Numpad","Party"].map(m=><option key={m}>{m}</option>)}</select></label>}>
    <ambientLight intensity={1.4}/><directionalLight position={[2,4,3]} intensity={2}/>
    {mode==="Scroll"?<SpatialCurvedPanel arc={36} stepX={.78}>
      {[0,1,2].map(col=><SpatialScroller key={col} width={180} height={160} onScroll={scroll}>
        {Array.from({length:10},(_,row)=><SpatialButton key={row} label={"Item "+col+"."+row} box={{x:4,y:row*52,width:156,height:44}} onPress={()=>update(row*10)}/>)}
      </SpatialScroller>)}
    </SpatialCurvedPanel>:mode==="Search"?<SpatialCommandPalette {...props}/>:mode==="Toolbar"?<SpatialFloatingToolbar {...props}/>:mode==="Radial"?<SpatialRadialMenu {...props}/>:mode==="HUD"?<SpatialCombatHUD {...props} health={hp} max={100}/>:mode==="Numpad"?<SpatialVirtualKeyboard layout="number" value={value} onChange={write}/>:<SpatialPartyPanel members={[{id:"1",name:"Mint",online:true},{id:"2",name:"Leaf",online:false}]}/>}
  </SpatialDemoFrame>
}
```

### Source (spatial/components/spatial-floating-toolbar.tsx)

```tsx
import { useState, useEffect, useRef } from "react";
import { SpatialInput } from "./spatial-input";
import { SpatialTrackedHUD } from "../tracked-hud";
import { SpatialButton } from "./spatial-button";
import { SpatialBadge } from "./spatial-badge";
import { SpatialProgress } from "./spatial-progress";
import { SpatialFlex,SpatialGrid,SpatialStack } from "../stage-layout-react";

export type SpatialAction={id:string;label:string;disabled?:boolean};
export type SpatialActionsProps={actions:SpatialAction[];onAction:(id:string)=>void};
function buttons({actions,onAction}:SpatialActionsProps,width=.5){
  return actions.map(a=><SpatialButton key={a.id} width={width} label={a.label} disabled={a.disabled} onPress={()=>onAction(a.id)}/>);
}

function SpatialFloatingToolbar({width=1.8,...props}:SpatialActionsProps&{width?:number}){
  return <SpatialFlex width={width} stepX={.56}>{buttons(props)}</SpatialFlex>;
}

function SpatialRadialMenu({radius=.65,...props}:SpatialActionsProps&{radius?:number}){
  const items=buttons(props);
  const r=Math.max(radius,items.length>1?.29/Math.sin(Math.PI/items.length):0);
  return <group>{items.map((item,i)=>{
    const angle=i*Math.PI*2/items.length;
    return <group key={item.key??i} position={[r*Math.sin(angle),r*Math.cos(angle),0]}>{item}</group>;
  })}</group>
}

function SpatialVirtualKeyboard({onChange,value,layout="text",onSubmit}:{value:string;onChange:(next:string)=>void;layout?:"text"|"number";onSubmit?:(value:string)=>void}){
  const numeric=layout==="number";
  const keys=numeric?[..."1234567890"]:[..."QWERTYUIOPASDFGHJKLZXCVBNM","Space"];
  const actions=[...keys,"Delete",...(onSubmit?["Enter"]:[])].map(label=>({id:label,label,disabled:label==="Delete"&&!value}));
  return <SpatialGrid columns={numeric?3:10} stepX={.28} stepY={.22}>
    {buttons({actions,onAction:key=>{
      if(key==="Enter")onSubmit?.(value);
      else if(key==="Delete")onChange(Array.from(value).slice(0,-1).join(""));
      else onChange(value+(key==="Space"?" ":key));
    }},.25)}
  </SpatialGrid>;
}

export function SpatialAbilityBar({actions,onAction}:SpatialActionsProps){
  return <SpatialFloatingToolbar actions={actions} onAction={onAction}/>;
}
export function SpatialDamageNumber({amount,critical=false}:{amount:number;critical?:boolean}){
  return <SpatialBadge label={(critical?"Critical ":"")+"−"+Math.abs(amount)} bounce={critical}/>;
}
function SpatialCombatHUD({health,max,actions,onAction,damage}:{health:number;max:number;damage?:number}&SpatialActionsProps){
  return <SpatialStack>
    <SpatialProgress label="Health" value={health} max={max} width={1.3}/>
    {damage!==undefined&&<SpatialDamageNumber amount={damage}/>}
    <SpatialAbilityBar actions={actions} onAction={onAction}/>
  </SpatialStack>;
}

function SpatialPartyPanel({members}:{members:{id:string;name:string;online:boolean}[]}){
  return <SpatialStack stepY={.16}>{members.map(m=><SpatialBadge key={m.id} label={m.name+" · "+(m.online?"Online":"Away")}/>)}</SpatialStack>;
}

function SpatialWristMenu({hand="left",...props}:SpatialActionsProps&{hand?:"left"|"right"}){
  return <SpatialTrackedHUD mount={hand==="left"?"left-wrist":"right-wrist"} offset={[0,.04,0]} scale={.13}>
    <group rotation-x={-Math.PI/2}><SpatialFloatingToolbar {...props}/></group>
  </SpatialTrackedHUD>
}

export { SpatialFloatingToolbar, SpatialCommandPalette, SpatialWristMenu, SpatialRadialMenu, SpatialVirtualKeyboard, SpatialCombatHUD, SpatialPartyPanel };

function SpatialCommandPalette({actions,onAction}:{actions:SpatialAction[];onAction:(id:string)=>void}){
  const [query,set]=useState("");
  const [page,go]=useState(0);
  const matches=actions.filter(a=>a.label.toLowerCase().includes(query.trim().toLowerCase()));
  const start=Math.min(page,Math.max(0,Math.ceil(matches.length/3)-1))*3;
  return <SpatialStack stepY={.32}>
    <SpatialInput label="Search commands" placeholder="Search commands" value={query} onValueChange={q=>{set(q);go(0)}}/>
    {matches.length?<SpatialFloatingToolbar actions={matches.slice(start,start+3)} onAction={onAction}/>:<SpatialBadge label="No match"/>}
    {matches.length>3&&<SpatialFloatingToolbar actions={[{id:"prev",label:"Previous",disabled:!start},{id:"next",label:"Next",disabled:start+3>=matches.length}]} onAction={id=>go(start/3+(id==="next"?1:-1))}/>}
  </SpatialStack>
}

type Recognizer={
  lang:string; start:()=>void; abort:()=>void;
  onresult:((e:{results:ArrayLike<ArrayLike<{transcript:string}>>})=>void)|null;
  onend:(()=>void)|null; onerror:(()=>void)|null;
};
type SpeechWindow=Window&{SpeechRecognition?:new()=>Recognizer;webkitSpeechRecognition?:new()=>Recognizer};

/** Opt-in dictation. The host reviews the transcript before applying any command. */
export function SpatialVoiceInput({lang="en-US",onTranscript}:{lang?:string;onTranscript:(value:string)=>void}){
  const ref=useRef<Recognizer|null>(null);
  const [status,set]=useState("Dictate");
  function cancel(){
    const r=ref.current;
    if(!r)return;
    ref.current=null;
    r.onend=r.onerror=r.onresult=null;
    r.abort();
  }
  useEffect(()=>cancel,[]);
  function listen(){
    if(ref.current){cancel();set("Dictate");return}
    const w=window as SpeechWindow;
    const Speech=w.SpeechRecognition??w.webkitSpeechRecognition;
    if(!Speech){set("Use keyboard");return}
    try{
      const r=new Speech();
      r.lang=lang;
      ref.current=r;
      r.onresult=e=>{
        const text=e.results[0]?.[0]?.transcript;
        if(text&&ref.current===r)onTranscript(text);
      };
      r.onend=()=>{if(ref.current===r){ref.current=null;set("Dictate")}};
      r.onerror=()=>{if(ref.current===r){ref.current=null;set("Retry voice")}};
      r.start();set("Cancel voice");
    }catch{cancel();set("Retry voice")}
  }
  return <SpatialButton width={.72} label={status} onPress={listen}/>;
}
```

npm: `import { SpatialFloatingToolbar, SpatialCommandPalette, SpatialWristMenu, SpatialRadialMenu, SpatialVirtualKeyboard, SpatialCombatHUD, SpatialPartyPanel, SpatialAbilityBar, SpatialDamageNumber, SpatialVoiceInput } from "@goozz-ui/ui/spatial"` (after `npm install @goozz-ui/ui three @react-three/fiber @react-three/xr`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { SpatialAction } from "@goozz-ui/ui/spatial"`
