import { memo, useState, useRef, useEffect, useLayoutEffect } from "react";
import { Matrix4, type InstancedMesh } from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { useGameInput } from "@/components/ui/game-input";
import { Button } from "@/components/ui/button";
import { SpatialButtonBoard, SpatialButton, SpatialGrid, SpatialPerformance, spatialFrameStats, spatialDefaults } from "@/spatial";
import { SpatialDemoFrame } from "../spatial/demo-stage";
import { Scene, scenes, type SceneConfig, type Widget } from "../examples/spatial-starter";
import source from "../examples/spatial-starter.tsx?raw";

type Quality="auto"|keyof typeof spatialDefaults.dpr;
const DenseLoad=memo(function DenseLoad({count,activate}:{count:number;activate:(n:number)=>void}){
  return <group position={[0,.2,0]}>
    <SpatialButtonBoard columns={Math.ceil(Math.sqrt(count))} actions={Array.from({length:count},(_,i)=>({id:String(i+1),label:"B"+(i+1)}))} onAction={id=>activate(+id)}/>
  </group>;
});
const ButtonLoad=memo(function ButtonLoad({count,activate}:{count:number;activate:(n:number)=>void}){
  const columns=Math.ceil(Math.sqrt(count));
  return <group position={[0,.2,0]} scale={3.3/columns}>
    <ambientLight intensity={1.4}/>
    <SpatialGrid columns={columns} stepX={.49} stepY={.29}>
      {Array.from({length:count},(_,i)=><SpatialButton key={i} label={"B"+(i+1)} onPress={()=>activate(i+1)}/>)}
    </SpatialGrid>
  </group>;
});
function Stress({count}:{count:number}){
  const ref=useRef<InstancedMesh>(null);
  useLayoutEffect(()=>{
    const mesh=ref.current;
    if(!mesh)return;
    const columns=Math.ceil(Math.sqrt(count*1.5));
    const matrix=new Matrix4();
    for(let i=0;i<count;i++)mesh.setMatrixAt(i,matrix.makeTranslation((i%columns-(columns-1)/2)*1.7/columns,.65-Math.floor(i/columns)*1.5/columns,0));
    mesh.instanceMatrix.needsUpdate=true;
    mesh.computeBoundingSphere();
  },[count]);
  return <instancedMesh ref={ref} args={[undefined,undefined,count]}>
    <boxGeometry args={[1.3/Math.ceil(Math.sqrt(count*1.5)),.8/Math.ceil(Math.sqrt(count*1.5)),.05]}/>
    <meshNormalMaterial/>
  </instancedMesh>
}

function Monitor({report,quality}:{report:(s:string)=>void;quality:Quality}){
  const setDpr=useThree(s=>s.setDpr);
  const gl=useThree(s=>s.gl);
  useEffect(()=>{
    if(!gl.xr.isPresenting&&quality!=="auto")setDpr(spatialDefaults.dpr[quality]);
  },[quality,setDpr,gl]);
  const frames=useRef<number[]>([]);
  useFrame(({gl},dt)=>{
    if(document.hidden||dt>2){frames.current=[];return}
    frames.current.push(dt*1000);
    if(frames.current.length<60)return;
    const stats=spatialFrameStats(frames.current);
    const {render,memory}=gl.info;
    frames.current=[];
    if(stats)report([stats.p50,stats.p95,stats.p99].join(" / ")+" ms · "+render.calls+" calls · "+render.triangles+" triangles · "+memory.textures+" textures · "+memory.geometries+" geometries · DPR "+gl.getPixelRatio());
  });
  return null;
}

function Fit({children}:{children:React.ReactNode}){
  const width=useThree(s=>s.size.width/s.size.height);
  return <group scale={Math.min(1,1.4*width)}>{children}</group>;
}

const initial:SceneConfig={widgets:[],scene:"AR Product Viewer",arc:20,scale:1,x:0,y:0,yaw:0,light:spatialDefaults.light,roughness:spatialDefaults.roughness,color:"#ca5634"};
const fields=[["x",-.4,.4,.05],["y",-.3,.3,.05],["yaw",-60,60,5],["scale",.5,1.25,.05],["arc",0,120,5],["light",0,4,.1],["roughness",0,1,.05]] as const;
export default function SpatialStudio(){
  const stage=useRef<HTMLDivElement>(null);
  useGameInput(stage,true);
  const [config,set]=useState(initial);
  const [quality,setQuality]=useState<Quality>("auto");
  const [count,setCount]=useState(0);
  const [last,activate]=useState(0);
  const [selected,select]=useState(0);
  const item=config.widgets[selected];
  const edit=(change:Partial<Widget>)=>set({...config,widgets:config.widgets.map((w,i)=>i===selected?{...w,...change}:w)});
  const [stats,report]=useState("Collecting 60 frames…");
  const code=`"use client";
import { Canvas } from "@react-three/fiber";
import { GoozzProvider } from "@goozz-ui/ui";
import { SpatialProvider, SpatialA11yMirror } from "@goozz-ui/ui/spatial";
import "@goozz-ui/ui/styles.css";
${source.replace('"@/spatial"','"@goozz-ui/ui/spatial"')}
export default function App(){
  return <GoozzProvider gamepad><SpatialProvider><div style={{height:520}}><Canvas camera={{position:[0,.2,3],fov:45}}>
    <Scene config={${JSON.stringify(config)}}/>
  </Canvas></div><SpatialA11yMirror/></SpatialProvider></GoozzProvider>
}`;
  const staticCode=code.replace("<Canvas camera",'<Canvas frameloop="demand" camera');
  const xrCode=code.slice(0,code.indexOf("export default function App")).replace('import { Canvas } from "@react-three/fiber";','').replace('SpatialProvider, SpatialA11yMirror','SpatialStage')+`export default function App(){
  return <GoozzProvider gamepad><SpatialStage mode="auto" teleport environment>
    <Scene config={${JSON.stringify(config)}}/>
  </SpatialStage></GoozzProvider>
}`;
  return <div style={{display:"grid",gap:16,gridTemplateColumns:"minmax(0,1fr)"}}>
    <p>Choose a scene and add controls. App.tsx uses a desktop canvas. XR.tsx enables immersive sessions and requests optional environmental features. Use HTTPS or localhost for WebXR. Static.tsx renders on demand for still scenes and may skip animation frames.</p>
    <div className="gz-game-actions">{Object.keys(scenes).map(scene=><Button key={scene} variant={scene===config.scene?"default":"outline"} onClick={()=>{setCount(0);set({...config,scene:scene as SceneConfig["scene"]})}}>{scene}</Button>)}</div>
    {config.scene==="Immersive Media"&&<p>For the exported scene place a muted video at /media/goozz-ui-paper.mp4 or replace the URL in App.tsx.</p>}
    <div ref={stage} className="doc-stage">
      <SpatialDemoFrame title="Spatial Studio" status={config.scene} camera={{position:[0,.25,2.7],fov:28,fixedLens:true}} target={[0,.2,0]}>
        <Fit>{count<=-1000?<DenseLoad key={count} count={-count-1000} activate={activate}/>:count<0?<ButtonLoad count={-count} activate={activate}/>:count?<Stress key={count} count={count}/>:<Scene key={config.scene} config={config}/>}</Fit>
        {quality==="auto"&&<SpatialPerformance/>}
        <Monitor key={count+quality+config.scene} report={report} quality={quality}/>
      </SpatialDemoFrame>
    </div>
    <div className="gz-game-actions">
      <label>Desktop quality <select value={quality} onChange={e=>setQuality(e.target.value as Quality)}>
        {["auto","economy","balanced","high"].map(q=><option key={q}>{q}</option>)}
      </select></label>
      <label>Geometry load <select value={count} onChange={e=>{activate(0);setCount(+e.target.value);report("Collecting 60 frames…")}}>
        {[0,10,50,100,500].map(n=><option key={n} value={n}>{n?n+" instances":"Live scene"}</option>)}
        {[10,50,100,500].map(n=><option key={-1000-n} value={-1000-n}>{n} flat buttons</option>)}
        {[10,50,100,500].map(n=><option key={-n} value={-n}>{n} interactive buttons</option>)}
      </select></label>
    </div>
    {count<0&&<p>Each control includes a keyboard mirror. High counts can slow down the tab. Last press · {last||"none"}</p>}
    {count>0&&<p>One instanced mesh with shared geometry and material. Select Live scene for interactive controls. Downloads use the scene settings.</p>}
    {!count&&<fieldset style={{minWidth:0}}>
      <legend>Components</legend>
      <div className="gz-game-actions">
        {(["Button","Badge","Progress","Party","Combat","Timeline","Dashboard"] as const).map(kind=><Button key={kind} variant="outline" onClick={()=>{
          const i=config.widgets.length;
          select(i);set({...config,widgets:[...config.widgets,{kind,label:kind,x:(i%3-1)*.5,y:-.38,scale:.7}]});
        }}>Add {kind}</Button>)}
      </div>
      {item&&<div className="gz-game-actions">
        <label>Object <select value={selected} onChange={e=>select(+e.target.value)}>
          {config.widgets.map((w,i)=><option key={i} value={i}>{i+1} · {w.kind}</option>)}
        </select></label>
        <label>Label <input style={{maxWidth:150}} value={item.label} maxLength={24} onChange={e=>edit({label:e.target.value})}/></label>
        {(["x","y","scale"] as const).map(key=><label key={key}>Object {key}<input type="range" min={key==="scale"?.25:-.8} max={key==="scale"?1.5:.8} step={.05} value={item[key]} onChange={e=>edit({[key]:+e.target.value})}/></label>)}
        <Button variant="outline" onClick={()=>{set({...config,widgets:config.widgets.filter((_,i)=>i!==selected)});select(0)}}>Remove</Button>
      </div>}
    </fieldset>}
    <p data-stats="">Frame time P50 / P95 / P99 · {stats}</p>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:12}}>
      {fields.map(([key,min,max,step])=><label key={key}>{key} · {config[key]}
        <input style={{width:"100%",minHeight:44}} type="range" min={min} max={max} step={step} value={config[key]} onChange={e=>set({...config,[key]:+e.target.value})}/>
      </label>)}
      <label>Color <input type="color" value={config.color} onChange={e=>set({...config,color:e.target.value})}/></label>
    </div>
    <div className="gz-game-actions">
      <Button variant="outline" onClick={()=>set({...initial,widgets:config.widgets,scene:config.scene})}>Reset inspector</Button>
      {[["App.tsx",code],["XR.tsx",xrCode],...(config.scene==="Immersive Media"?[]:[["Static.tsx",staticCode]]),["scene.json",JSON.stringify(config,null,2)],["tokens.json",JSON.stringify({...spatialDefaults,light:config.light,scale:config.scale,roughness:config.roughness},null,2)]].map(([name,data])=>
        <Button asChild key={name}><a download={name} href={"data:text/plain;charset=utf-8,"+encodeURIComponent(data)}>{name}</a></Button>)}
    </div>
  </div>;
}
