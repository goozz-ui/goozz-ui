import { SharedMotion } from "../examples/shared-motion";
import sample from "../examples/shared-motion.tsx?raw";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { GoozzProvider, Inline, Stack } from "@/components/ui/layout";
import { MotionNumber, MotionPresence, useMotionLayout, type MotionProfile } from "@/components/ui/motion";
import { useReducedMotion } from "@/components/ui/moment-core";
import tokens from "@/tokens/tokens.json";
import { NavIcon } from "../site/nav-icons";
import { CodeBlock } from "../site/CodeBlock";

const profiles=tokens.motionProfiles;
type Timing=typeof profiles.core;
const title=(s:string)=>s[0].toUpperCase()+s.slice(1);

function Preview({reverse,show,run}:{reverse:boolean;show:boolean;run:number}) {
  const ref=useMotionLayout<HTMLDivElement>(String(reverse));
  const cards=["Overview","Reports","Activity"];
  return <Stack gap={3}>
    <div><Button>Try a press</Button></div>
    <MotionPresence show={show}>
      <div className="gz-card">
        <strong>Orders · <MotionNumber value={reverse?128:64} formatValue={n=>String(Math.round(n))}/></strong>
        <div key={run} ref={ref} className="gz-stack gz-motion-stagger">
          {(reverse?cards.reverse():cards).map((label,i)=>
            <div key={label} className="gz-badge" style={{"--gz-index":i} as CSSProperties}>{label}</div>)}
        </div>
      </div>
    </MotionPresence>
  </Stack>;
}

export function MotionStudio() {
  const [profile,pick]=useState<MotionProfile>("core");
  const [values,set]=useState<Timing>(profiles.core);
  const [reverse,flip]=useState(false);
  const [show,toggle]=useState(true);
  const [run,replay]=useState(0);
  const [reduce,mute]=useState(false);
  const [report,update]=useState("");
  const frame=useRef(0);
  const reduced=useReducedMotion() || reduce;
  const vars=Object.fromEntries(Object.entries(values).map(([key,n])=>["--gz-motion-"+key,n+"ms"]));
  const css='[data-motion-profile="'+profile+'"] {\n'+Object.entries(vars).map(([k,v])=>"  "+k+": "+v+";").join("\n")+"\n}";
  useEffect(()=>{
    update("");
    return ()=>cancelAnimationFrame(frame.current);
  },[values,reduced]);
  function measure(){
    cancelAnimationFrame(frame.current);
    const times:number[]=[];
    flip(false);
    update("Measuring…");
    function sample(now:number){
      if(document.hidden){update("Keep the tab visible and try again.");return;}
      times.push(now);
      if(times.length===11){toggle(true);replay(n=>n+1);}
      if(times.length===36) flip(v=>!v);
      if(times.length<71){frame.current=requestAnimationFrame(sample);return;}
      const baseline=times.slice(1,11).map((t,i)=>t-times[i]).sort((a,b)=>a-b)[5];
      const ms=(now-times[10])/60;
      if(!baseline || !ms){update("Frame timing unavailable");return;}
      const missed=times.slice(11).reduce((n,t,i)=>n+Math.max(0,Math.round((t-times[i+10])/baseline)-1),0);
      update(Math.round(1000/ms)+" FPS · "+ms.toFixed(2)+" ms/frame · "+missed+" estimated missed frames");
    }
    frame.current=requestAnimationFrame(sample);
  }
  return <section aria-label="Motion Studio" id="studio">
    <h2 className="doc-h2">Motion Studio</h2>
    <Stack>
      <div className="motion-studio">
        <ToggleGroup type="single" value={profile} aria-label="Motion profile" onValueChange={v=>{const p=v as MotionProfile;if(p){pick(p);set(profiles[p]);replay(n=>n+1);}}}>
          {(Object.keys(profiles) as MotionProfile[]).map(p=><ToggleGroupItem key={p} value={p}>{title(p)}</ToggleGroupItem>)}
        </ToggleGroup>
      <div className="motion-studio__controls">
        <div className="motion-studio__sliders">
          {(Object.keys(values) as (keyof Timing)[]).map(k=><div key={k}>
            <div className="motion-studio__value"><span>{title(k)}</span><span>{values[k]} ms</span></div>
            <Slider aria-label={title(k)} min={k==="stagger"?0:20} max={k==="stagger"?100:600} value={[values[k]]} onValueChange={([n])=>set({...values,[k]:n})}/>
          </div>)}
        </div>
        <Label className="cursor-pointer"><Checkbox checked={reduce} onCheckedChange={v=>mute(v===true)}/> Reduce motion</Label>
      </div>
      <div className="motion-studio__result">
      <Inline>
        <Button size="sm" onClick={()=>{toggle(true);replay(n=>n+1)}}>Replay</Button>
        <Button size="sm" variant="outline" onClick={()=>toggle(!show)}>{show?"Hide":"Show"}</Button>
        <Button size="sm" variant="outline" disabled={!show} onClick={()=>flip(!reverse)}>Reverse</Button>
      </Inline>
      <GoozzProvider motionProfile={profile} material={profile==="business"?"business":"plastic"} motion={reduced?"reduced":"system"} style={vars as CSSProperties}>
        <Preview reverse={reverse} show={show} run={run}/>
        <SharedMotion/>
      </GoozzProvider>
      </div>
      </div>
      <Inline>
        <Button variant="outline" disabled={reduced} onClick={measure}>Measure frames</Button>
        <output>{reduced?"Reduced motion active":report}</output>
      </Inline>
      <p>Ten warm-up frames estimate your display interval. The next 60 sample entry and reorder. Missed frames are estimates from browser callbacks. This measures a DOM preview, including for the spatial profile.</p>
      <Inline>{[["SharedMotion.tsx",sample.replace("@/components/ui/button","@goozz-ui/ui/button").replace("@/components/ui/motion","@goozz-ui/ui/motion")],["motion.css",css],["motion.json",JSON.stringify({profile,values},null,2)]].map(([file,text])=>
        <Button key={file} variant="outline" asChild><a download={file} href={"data:text/plain;charset=utf-8,"+encodeURIComponent(text)}><NavIcon name="Download"/>{file}</a></Button>)}</Inline>
      <CodeBlock title="motion.css" code={css}/>
    </Stack>
  </section>;
}
