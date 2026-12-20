import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {initial,minutes,transfer} from './budget.js'
import './time.css'
const $=s=>document.querySelector(s)
const names=['Đọc','Sáng tạo','Nghỉ'],tones=['#246659','#a24c31','#496594']
const stamp=i=>String(8+Math.floor(i/4)).padStart(2,'0')+':'+String(i%4*15).padStart(2,'0')
document.title='Goozz Atelier · Vườn thời gian'
document.body.innerHTML=`<header><div><a href="./">← Atelier · 02</a><h1>Vườn thời gian</h1><small>08:00 — 10:00 · 120 phút</small></div></header>
<nav aria-label="Góc nhìn"><button>Mô hình</button><button>Đi bộ</button><button>Mặt bằng</button></nav>
<aside><button id="undo">Hoàn tác</button><button id="reset">Đặt lại</button></aside>
<div id="slots" aria-label="Lịch buổi sáng">${initial.map((_,i)=>`<button>${stamp(i)}</button>`).join('')}</div>
<div id="caption" role="status"></div><footer>${names.map(()=>'<button></button>').join('')}</footer>`
const scene=new T.Scene(),renderer=new T.WebGLRenderer({alpha:true,antialias:true})
const canvas=renderer.domElement
document.body.prepend(canvas)
renderer.shadowMap.enabled=true
renderer.toneMapping=T.ACESFilmicToneMapping
const pm=new T.PMREMGenerator(renderer),env=new RoomEnvironment()
scene.environment=pm.fromScene(env,.04).texture
scene.environmentIntensity=.45;pm.dispose();env.dispose()
const ortho=new T.OrthographicCamera(),eye=new T.PerspectiveCamera(68,1,.04,80)
let cam=ortho,mode=0,room=0,slots=initial,selected=null,history=[],yaw=0,pitch=-.19,drag=null
const mats=new Map()
function material(color){
 if(typeof color==='object')return color
 if(!mats.has(color))mats.set(color,new T.MeshStandardMaterial({color,roughness:.63}))
 return mats.get(color)
}
function put(parent,obj,x,y,z){parent.add(obj);obj.position.set(x,y,z);return obj}
function mesh(p,geo,m,...pos){
 const o=put(p,new T.Mesh(geo,material(m)),...pos)
 o.castShadow=o.receiveShadow=true
 return o
}
const box=(p,m,x,y,z,w,h,d,r=.02)=>mesh(p,r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d),m,x,y,z)
const cyl=(p,m,x,y,z,r,h)=>mesh(p,new T.CylinderGeometry(r,r,h,32),m,x,y,z)
const cream='#fff0cf',oak='#ac6942',dark='#382c29',gold='#d49b48'
const wood=material('#eed0ac').clone()
wood.map=new T.TextureLoader().load(new URL('./textures/diff.jpg',import.meta.url).href,()=>draw())
wood.map.colorSpace=T.SRGBColorSpace
wood.map.wrapS=wood.map.wrapT=T.RepeatWrapping;wood.map.repeat.set(3,1)
const sun=put(scene,new T.DirectionalLight(0xffe2b2,2.7),-5,9,5)
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.1,far:32})
sun.shadow.normalBias=.015;sun.shadow.radius=4
scene.add(new T.HemisphereLight(0xfff6ec,0xbdb7ca,1.25))
box(scene,wood,0,-.21,.2,13.3,.43,6.9,.14)
box(scene,dark,0,-.47,.2,13,.16,6.6,.07)
const ground=mesh(scene,new T.PlaneGeometry(80,80),new T.ShadowMaterial({opacity:.18}),0,-.56,0)
ground.rotation.x=-Math.PI/2;ground.castShadow=false
const rooms=[],blocks=[],partitions=[]
function plant(p,x,z){
 cyl(p,'#be693f',x,.28,z,.29,.56)
 cyl(p,dark,x,.562,z,.24,.03)
 for(let i=0;i<9;i++){
  const a=i*2.4,leaf=mesh(p,new T.SphereGeometry(.5,12,10),i%2?'#47785b':'#7e9c53',x+.21*Math.cos(a),.93+i*.055,z+.21*Math.sin(a))
  leaf.scale.set(.24,1,.12);leaf.rotation.y=-a;leaf.rotation.z=-.6
 }
}
for(let i=0;i<3;i++){
 const p=put(scene,new T.Group(),(i-1)*4.3,0,0)
 p.userData.room=i
 const tone=tones[i]
 box(p,['#6c9984','#bc7754','#7b91ae'][i],0,1.65,-3,4.3,3.3,.16)
 box(p,cream,0,3.3,-3,4.3,.085,.23)
 box(p,oak,0,.09,-2.88,4.3,.18,.08)
 box(p,tone,0,.028,0,3.83,.038,4.82,.02)
 box(p,'#eacba2',0,.052,0,3.59,.014,4.58)
 box(p,tone,0,.066,0,3.51,.016,4.5)
 for(let j=-7;j<=7;j++)box(p,'#f7dfb0',j*.23,.07,2.31,.1,.012,.2,0)
 const wall=box(p,cream,-2.15,1.65,-1.06,.13,3.3,4)
 partitions.push(wall)
 if(i===2)partitions.push(box(p,cream,2.15,1.65,-1.06,.13,3.3,4))
 plant(p,1.54,-2.03)
 // A different piece of furniture identifies each activity.
 if(i===0){
  for(const x of [-1.59,1])box(p,oak,x,1.39,-2.58,.1,2.72,.6)
  for(let k=0;k<5;k++){
   box(p,oak,-.3,.18+k*.63,-2.58,2.7,.09,.63)
   for(let j=0;j<16&&k<4;j++)box(p,[tone,cream,'#aa4930',dark,gold][(k*3+j*7)%5],-1.44+j*.15,.44+k*.63,-2.53,.135,.36+.17*Math.sin(j*7+k)**2,.38)
  }
 }else if(i===1){
  box(p,oak,0,1.82,-2.84,2.22,2.16,.12)
  box(p,cream,0,1.82,-2.76,2.09,2.04,.08)
  cyl(p,'#dd6333',.38,2.18,-2.68,.41,.08).rotation.x=Math.PI/2
  for(let k=0;k<3;k++)box(p,['#d59547','#517768','#294849'][k],-.34+k*.3,1.64-k*.23,-2.63+k*.04,1.24,.38,.05,.02).rotation.z=.35-k*.31
 }else{
  box(p,dark,-.15,1.96,-2.85,2.57,1.85,.1)
  box(p,'#96cde3',-.15,1.96,-2.78,2.45,1.73,.06)
  for(const x of [-.57,.27])box(p,cream,x,1.96,-2.69,.055,1.75,.08)
  box(p,'#c4c8af',-.24,.36,-1.95,2.8,.68,1.19,.2)
  box(p,'#adbbaa',-.24,.95,-2.44,2.82,.9,.32,.14)
  for(const x of [-1,.55])box(p,x<0?gold:tone,x,.97,-2.17,.68,.63,.29,.12).rotation.z=.17
 }
 for(const x of [-1.4,1.4])for(const z of [-.63,.39])cyl(p,dark,x,.45,z,.056,.85)
 box(p,wood,0,.9,-.12,3.32,.16,1.34,.065)
 box(p,dark,0,.997,-.12,3.06,.05,.96)
 const lamp=put(p,new T.PointLight(0xffbc5d,1,4),0,2.15,-.6)
 const sign=document.createElement('canvas');sign.width=768;sign.height=112
 const map=new T.CanvasTexture(sign);map.colorSpace=T.SRGBColorSpace
 const plaque=mesh(p,new T.PlaneGeometry(3.31,.48),new T.MeshBasicMaterial({map,toneMapped:false}),0,.083,1.54)
 plaque.rotation.x=-Math.PI/2;plaque.castShadow=false
 rooms.push({p,lamp,map,plaque})
}
for(let i=0;i<8;i++){
 const block=box(scene,new T.MeshStandardMaterial({roughness:.27}),0,0,0,.64,.22,.38,.055)
 block.userData.index=i
 box(block,cream,0,.112,0,.43,.01,.022)
 for(let k=0;k<3;k++)box(block,gold,-.17+k*.17,.114,.065,.018,.012,.06)
 blocks.push(block)
}
const buttons=s=>Array.from(document.querySelectorAll(s+' button'))
function draw(){renderer.render(scene,cam)}
function paint(){
 const counts=[0,0,0]
 blocks.forEach((b,i)=>{
  const owner=slots[i],n=counts[owner]++
  b.position.set((owner-1)*4.3+(n%4-1.5)*.74,1.14+(selected===i?.33:0),-.34+Math.floor(n/4)*.45)
  b.material.color.set(tones[owner])
  b.material.emissive.set(selected===i?'#ffc458':tones[owner])
  b.material.emissiveIntensity=selected===i?.78:.33
  const btn=buttons('#slots')[i]
  btn.style.setProperty('--tone',tones[owner])
  btn.setAttribute('aria-label',stamp(i)+' · '+names[owner]+' · 15 phút')
  btn.setAttribute('aria-pressed',selected===i)
 })
 rooms.forEach(({map,lamp,plaque},i)=>{
  const m=minutes(slots,i),c=map.image.getContext('2d')
  lamp.intensity=m/6
  c.fillStyle=tones[i];c.fillRect(0,0,768,112)
  c.font='bold 60px sans-serif';c.textAlign='center';c.fillStyle='#fff1cd'
  c.fillText(names[i]+'  ·  '+m+' phút',384,78)
  map.needsUpdate=true
  plaque.visible=mode!==1
  const btn=buttons('footer')[i]
  btn.textContent=names[i]+' · '+m+'′'
  btn.setAttribute('aria-pressed',room===i)
 })
 buttons('nav').forEach((b,i)=>b.setAttribute('aria-pressed',mode===i))
 $('#undo').disabled=!history.length
 $('#undo').style.opacity=history.length?1:.45
 $('#caption').textContent=selected!==null?stamp(selected)+' – '+stamp(selected+1)+' · '+names[slots[selected]]+' · Chọn phòng để chuyển 15 phút':mode===1?'WASD để đi · Kéo để nhìn · Chọn một khối thời gian':'Mỗi khối là 15 phút · Kéo sang bàn khác hoặc chọn giờ rồi chọn phòng'
 draw()
}
function camera(){
 const a=innerWidth/innerHeight
 cam=mode===1?eye:ortho
 document.body.classList.toggle('walk',mode===1)
 if(mode===1){
  eye.aspect=a
  eye.rotation.order='YXZ';eye.rotation.set(pitch,yaw,0)
 }else{
  const width=Math.max(mode===2?14.8:16.8,(mode===2?11.2:15.8)*a)
  ortho.left=-width/2;ortho.right=width/2;ortho.top=width/2/a;ortho.bottom=-ortho.top
  ortho.near=.1;ortho.far=100
  ortho.position.set(...(mode===2?[0,22,.26]:[6.2,13,18]))
  ortho.lookAt(0,mode===2?0:.93,.25)
 }
 cam.updateProjectionMatrix()
 partitions.forEach(w=>w.scale.y=mode===0?.67:1)
 partitions.forEach(w=>w.position.y=1.65*w.scale.y)
 draw()
}
function enter(i){
 room=i;mode=1;yaw=0;pitch=-.22
 eye.position.set((i-1)*4.3,1.68,2.85)
 camera();paint()
}
function choose(i){
 if(selected===null){enter(i);return}
 if(slots[selected]!==i){history.push(slots);slots=transfer(slots,selected,i)}
 room=i;selected=null;paint()
}
buttons('nav').forEach((b,i)=>b.onclick=()=>{
 if(i===1)return enter(room)
 mode=i;camera();paint()
})
buttons('#slots').forEach((b,i)=>b.onclick=()=>{selected=selected===i?null:i;paint()})
buttons('footer').forEach((b,i)=>b.onclick=()=>choose(i))
$('#undo').onclick=()=>{slots=history.pop()??slots;selected=null;paint()}
$('#reset').onclick=()=>{slots=initial;history=[];selected=null;room=mode=0;camera();paint()}
const ray=new T.Raycaster()
function hit(e){
 ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam)
 const h=ray.intersectObjects(scene.children).find(h=>h.object!==ground&&h.object!==drag?.moving&&!drag?.moving?.children.includes(h.object))
 if(!h)return {}
 let o=h.object
 while(o&&o.userData.index===undefined)o=o.parent
 const index=o?.userData.index
 const i=Math.round(h.point.x/4.3)+1
 return {index,owner:index!=null?slots[index]:i>=0&&i<=2?i:null}
}
canvas.onpointerdown=e=>{
 if(drag)return
 const {index,owner}=hit(e)
 drag={index,owner,x:e.clientX,y:e.clientY,yaw,pitch,id:e.pointerId}
 canvas.setPointerCapture(e.pointerId)
}
canvas.onpointermove=e=>{
 if(!drag){const h=hit(e);canvas.style.cursor=h.index!=null?'grab':h.owner!=null?'pointer':'default';return}
 if(drag.id!==e.pointerId)return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y
 if(!drag.moved&&Math.hypot(dx,dy)<5)return
 drag.moved=true
 if(drag.index!=null&&mode!==1){
  drag.moving=blocks[drag.index]
  const {owner}=hit(e)
  const point=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),-1.55),new T.Vector3())
  if(point)drag.moving.position.copy(point)
  $('#caption').textContent=owner!=null?stamp(drag.index)+' · '+names[slots[drag.index]]+' → '+names[owner]:'Thả để huỷ'
  draw()
 }else if(mode===1){
  yaw=drag.yaw-dx*.005;pitch=T.MathUtils.clamp(drag.pitch-dy*.005,-1.3,1.2);camera()
 }
}
canvas.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return
 const {owner}=hit(e),d=drag;drag=null
 if(d.moving&&owner!=null){selected=d.index;choose(owner);return}
 if(!d.moved){
  if(selected!=null&&owner!=null)return choose(owner)
  if(d.index!=null)selected=d.index
  else if(owner!=null&&mode!==1)return enter(owner)
 }
 paint()
}
canvas.onlostpointercapture=()=>{if(drag){drag=null;paint()}}
window.onkeydown=e=>{
 if(e.key==='Escape'){drag=null;selected=null;if(mode===1){mode=0;camera()}paint();return}
 if(mode!==1||e.ctrlKey||e.metaKey||!['KeyW','KeyA','KeyS','KeyD'].includes(e.code))return
 const t=yaw+({KeyW:0,KeyS:Math.PI,KeyA:Math.PI/2,KeyD:-Math.PI/2})[e.code]
 eye.position.x=T.MathUtils.clamp(eye.position.x-.15*Math.sin(t),-5.94,5.94)
 eye.position.z=T.MathUtils.clamp(eye.position.z-.15*Math.cos(t),1.29,3.4)
 room=Math.round(eye.position.x/4.3)+1;paint()
}
window.onresize=()=>{renderer.setPixelRatio(Math.min(2,devicePixelRatio));renderer.setSize(innerWidth,innerHeight);camera()}
window.onresize();paint()
