var e=`import { useState, useEffect, useRef } from "react";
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
`;export{e as default};