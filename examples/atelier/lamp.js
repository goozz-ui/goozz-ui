import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import * as T from 'three'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

const $=s=>document.querySelector(s)
const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.05,50)
const renderer=new T.WebGLRenderer({antialias:true})
document.body.prepend(renderer.domElement)
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFShadowMap
renderer.toneMapping=T.ACESFilmicToneMapping
const room=new RoomEnvironment(),pm=new T.PMREMGenerator(renderer)
scene.environment=pm.fromScene(room,.04).texture
scene.environmentIntensity=.145
room.dispose()
pm.dispose()
scene.background=new T.Color(0x14202b)
const mat=(color,roughness=.65,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness})
const brass=mat(0xe3a35b,.29,.86),green=mat(0x166459,.28,.26),ink=mat(0x192a2c),cream=mat(0xffedc4),wall=mat(0x21424b),dark=mat(0x102528)
function add(p,o,x,y,z){
  p.add(o)
  o.position.set(x,y,z)
  if(o.isMesh)o.castShadow=o.receiveShadow=true
  return o
}
const group=(p,...pos)=>add(p,new T.Group(),...pos)
const box=(p,m,x,y,z,w,h,d,r=.01)=>add(p,new T.Mesh(new RoundedBoxGeometry(w,h,d,2,r),m),x,y,z)
const cyl=(p,m,x,y,z,r,h,b=r,n=64)=>add(p,new T.Mesh(new T.CylinderGeometry(r,b,h,n),m),x,y,z)
const ball=(p,m,x,y,z,r)=>add(p,new T.Mesh(new T.SphereGeometry(r,48,32),m),x,y,z)
const ring=(p,m,x,y,z,r,t)=>{const o=add(p,new T.Mesh(new T.TorusGeometry(r,t,12,96),m),x,y,z);o.rotation.x=Math.PI/2;return o}
let seed=17
const rand=()=> (seed=seed*16807%2147483647)/2147483647
function texture(w,h,draw){
  const c=document.createElement('canvas')
  c.width=w;c.height=h
  draw(c.getContext('2d'),w,h)
  const t=new T.CanvasTexture(c)
  t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
  return t
}
let pending=false
function requestRender(){
 if(pending)return
 pending=true
 requestAnimationFrame(()=>{pending=false;render()})
}
const loader=new T.TextureLoader()
function surface(url,x=1,y=1){
 const t=loader.load(url,requestRender)
 t.wrapS=t.wrapT=T.RepeatWrapping
 t.repeat.set(x,y)
 t.anisotropy=8
 return t
}
const wear=surface(new URL('./textures/wear.jpg',import.meta.url).href)
brass.roughnessMap=green.roughnessMap=wear
brass.roughness=.59
green.roughness=.46
green.bumpMap=wear
green.bumpScale=.001
const wood=mat(0xd9ae93,.91)
wood.map=surface(new URL('./textures/diff.jpg',import.meta.url).href,2,2.2)
wood.map.colorSpace=T.SRGBColorSpace
wood.normalMap=surface(new URL('./textures/nor_gl.jpg',import.meta.url).href,2,2.2)
wood.roughnessMap=surface(new URL('./textures/rough.jpg',import.meta.url).href,2,2.2)
add(scene,new T.Mesh(new T.BoxGeometry(20,.28,22),wood),0,-.14,0)
const night=texture(1536,768,(c,w,h)=>{
 const sky=c.createLinearGradient(0,0,0,h)
 sky.addColorStop(0,'#07152b');sky.addColorStop(1,'#607d99')
 c.fillStyle=sky;c.fillRect(0,0,w,h)
 for(let i=0;i<50;i++){
   const x=rand()*w,y=rand()*340+320
   c.fillStyle=i%2?'#19293b':'#21334a';c.fillRect(x,y,90,h-y)
   for(let a=10;a<88;a+=19)for(let b=y+13;b<h;b+=24){
     if(rand()<.78)continue
     c.fillStyle=rand()<.65?'#ffc875':'#c2ecff'
     c.beginPath();c.arc(x+a,b,4+rand()*6,0,7);c.fill()
   }
 }
 c.filter='blur(7px)';c.drawImage(c.canvas,0,0)
})
const pane=add(scene,new T.Mesh(new T.PlaneGeometry(20,10),new T.MeshBasicMaterial({map:night,toneMapped:false})),0,4,-4)
pane.castShadow=false
for(let x=-7;x<9;x+=3.4)box(scene,dark,x,4,-3.73,.17,9,.28)
box(scene,dark,0,.4,-3.7,20,.8,.3)
box(scene,dark,0,.84,-3.65,20,.1,.5)
const pot=group(scene,-3.38,0,-2.13)
const clay=mat(0xb35b3d,.85)
clay.bumpMap=wear;clay.bumpScale=.01
cyl(pot,clay,0,.56,0,.67,1.1,.47)
cyl(pot,clay,0,1,0,.71,.22)
cyl(pot,ink,0,1.12,0,.64,.02)
new GLTFLoader().load(new URL('./textures/calathea_orbifolia_01.glb',import.meta.url).href,({scene:plant})=>{
 for(let i=0;i<18;i++){
   const {geometry,material}=plant.children[i%plant.children.length]
   geometry.computeBoundingBox()
   material.alphaTest=.44;material.side=T.DoubleSide
   const leaf=add(pot,new T.Mesh(geometry,material),0,1.06,0)
   leaf.scale.setScalar((1.53+Math.sin(i)*.46)/geometry.boundingBox.getSize(new T.Vector3()).y)
   leaf.rotation.y=i*2.4
 }
 render()
})
const cord=new T.CatmullRomCurve3([[-1.74,.09,-.88],[-2.15,.041,-1.36],[-2.89,.041,-1.1],[-3.7,.041,-.95],[-5,.04,-1.83],[-6,.04,-2]].map(p=>new T.Vector3(...p)))
add(scene,new T.Mesh(new T.TubeGeometry(cord,80,.037,10,false),ink),0,0,0)
const paper=mat(0xfff1cf,.9)
paper.map=texture(1024,1280,(c,w,h)=>{
  c.fillStyle='#fffdf3';c.fillRect(0,0,w,h)
  c.fillStyle='#353d35';c.font='36px serif';c.fillText('FIELD NOTES                                     N°  07',70,95)
  c.fillRect(70,122,884,2)
  c.font='italic 62px Georgia';c.fillText('Olea europaea',72,1180)
  c.strokeStyle='#494835';c.lineWidth=5
  c.beginPath();c.moveTo(310,1050);c.quadraticCurveTo(420,730,647,330);c.stroke()
  for(let i=0;i<13;i++){
    const u=i/13
    c.save();c.translate(332+310*u*u+120*u*(1-u),990-u*640)
    c.rotate(i===12?.52:(i%2?1.08:-.57)+rand()*.38)
    const l=170+rand()*124
    c.fillStyle=['#556e4d','#748053','#354f3d'][i%3]
    c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-63,-60,-42,-l*.72,0,-l);c.bezierCurveTo(60,-l*.52,36,-60,0,0);c.fill()
    c.fillStyle='#ebe09b';c.fillRect(-1,-l*.94,2,l*.94)
    for(let j=0;j<7;j++) {c.fillStyle='#f9edaf33';c.fillRect(-24,-48-j*15,47,1)}
    c.restore()
  }
  for(let i=0;i<4;i++){c.fillStyle=['#354f3d','#748053','#c09a63','#923f24'][i];c.fillRect(813,800+i*65,95,51)}
  for(let i=0;i<90000;i++){c.fillStyle='#56473217';c.fillRect(rand()*w,rand()*h,2,2)}
})
const pad=group(scene,.73,0,.69)
pad.rotation.y=-.18
box(pad,green,0,.045,0,2.62,.09,3.13,.04)
box(pad,cream,0,.103,0,2.53,.06,3.04)
box(pad,paper,0,.144,0,2.52,.022,3.03)
for(let i=0;i<15;i++)ring(pad,brass,-1.22,.13,-1.32+i*.19,.077,.013).rotation.x=0
const pencil=group(pad,.72,.212,.24)
pencil.rotation.x=Math.PI/2;pencil.rotation.z=.27
cyl(pencil,mat(0xbe522c),0,0,0,.056,1.81,.056,6)
cyl(pencil,cream,0,-1,0,.056,.19,.011)
cyl(pencil,ink,0,-1.12,0,.015,.05,0)
cyl(pencil,brass,0,.91,0,.058,.15)
cyl(pencil,mat(0xf3ad94),0,1.04,0,.052,.11)
for(let i=0;i<3;i++){
 const book=group(scene,2.81+i*.1,i*.245,-2.25)
 book.rotation.y=-.16+i*.16
 const cover=mat([0x1e3036,0x88351e,0x18403b][i])
 cover.bumpMap=wear;cover.bumpScale=.007
 const title=texture(1024,100,c=>{
  c.fillStyle='#efce8d';c.font='42px Georgia';c.textAlign='center'
  c.fillText(['THE ART OF LIGHT','ATLAS   ·   VOL. II','FLORA   BOTANICA'][i],512,66)
 })
 const print=add(book,new T.Mesh(new T.PlaneGeometry(2.2,.21),new T.MeshStandardMaterial({map:title,transparent:true,roughness:.48})),0,.12,.779)
 print.castShadow=false
 box(book,cream,0,.12,0,2.25,.19,1.45)
 for(const y of [.02,.22])box(book,cover,0,y,0,2.34,.04,1.52)
 box(book,cover,0,.12,.735,2.33,.235,.08,.035)
 for(const x of [-.98,-.91,.91,.98])box(book,brass,x,.12,.78,.018,.2,.01)
}
const mug=group(scene,3.05,0,.28)
const ceramic=cream.clone()
ceramic.roughness=.28
ceramic.side=T.DoubleSide
add(mug,new T.Mesh(new T.LatheGeometry([[.04,0],[.37,0],[.408,.04],[.5,.89],[.46,.89],[.4,.28]].map(p=>new T.Vector2(...p)),96),ceramic),0,0,0)
ring(mug,cream,0,.9,0,.478,.03)
const coffee=mat(0x291106,.22)
coffee.map=texture(512,512,c=>{
 c.fillStyle='#42200c';c.fillRect(0,0,512,512)
 for(let i=0;i<2200;i++){
   const a=rand()*Math.PI*2,r=250-rand()**3*(9+Math.sin(a*4)*5)
   c.fillStyle=rand()<.5?'#f5b55e':'#a46732'
   c.beginPath();c.arc(256+r*Math.cos(a),256+r*Math.sin(a),rand()*2.6,0,7);c.fill()
 }
})
coffee.color.setHex(0xffffff)
coffee.map.colorSpace=T.SRGBColorSpace
const drink=cyl(mug,coffee,0,.78,0,.46,.008)
drink.castShadow=false
ring(mug,cream,.5,.5,0,.256,.075).rotation.x=0
for(let i=0;i<4;i++)ring(mug,green,0,.23+i*.044,0,.427+i*.005,.01)
const base=group(scene,-1.72,0,-.15)
cyl(base,ink,0,.063,0,.9,.12)
cyl(base,green,0,.163,0,.77,.19,.91)
ring(base,brass,0,.124,0,.908,.017)
cyl(base,green,0,.262,0,.74,.04,.78)
cyl(base,brass,0,.38,-.3,.188,.24,.22)
cyl(base,brass,0,1.71,-.3,.072,2.55)
for(const h of [.52,.62,2.77])cyl(base,brass,0,h,-.3,.104,.046)
const hinge=group(base,0,2.96,-.3)
ball(hinge,brass,0,0,0,.19)
cyl(hinge,ink,0,0,.169,.113,.07).rotation.x=Math.PI/2
const arm=group(hinge,0,0,0)
const shade=group(arm,1.18,0,0)
cyl(arm,brass,.58,0,0,.066,1.16).rotation.z=Math.PI/2
const points=new T.SplineCurve([[.01,.49],[.22,.49],[.25,.425],[.48,.335],[.64,.225],[.76,.04],[.87,-.23],[.91,-.29],[.91,-.34]].map(v=>new T.Vector2(...v))).getPoints(64)
const shell=add(shade,new T.Mesh(new T.LatheGeometry(points.reverse(),96),green),0,0,0)
const lining=cream.clone();lining.side=T.BackSide
const inner=add(shade,new T.Mesh(shell.geometry,lining),0,0,0);inner.scale.setScalar(.98)
ring(shade,brass,0,-.335,0,.91,.029)
cyl(shade,brass,0,.54,0,.154,.17)
const bulb=ball(shade,cream.clone(),0,-.19,0,.235)
const knob=group(base,.05,.31,.37)
cyl(knob,ink,0,.015,0,.254,.07)
cyl(knob,brass,0,.116,0,.207,.18)
for(let i=0;i<40;i++){let t=i*Math.PI/20;cyl(knob,brass,.206*Math.cos(t),.116,.206*Math.sin(t),.009,.148,.009,6)}
box(knob,ink,0,.208,-.136,.025,.009,.118)
for(let i=-6;i<=6;i++){let t=i*.36;box(base,cream,.05+.31*Math.sin(t),.285,.37-.31*Math.cos(t),.018,.009,.055).rotation.y=-t}
const light=add(shade,new T.SpotLight(0xffd18b,40,12,.74,.82,2),0,-.41,0)
light.target=group(shade,0,-3,0)
light.castShadow=true;light.shadow.mapSize.set(1536,1536);light.shadow.radius=4;light.shadow.bias=-.0003;light.shadow.normalBias=.007
const glow=add(shade,new T.PointLight(0xffbb70,1,2.4),0,-.38,0)
const sky=add(scene,new T.DirectionalLight(0x99caff,1.05),-4,6,-3)
sky.shadow.radius=6;sky.castShadow=true;sky.shadow.mapSize.set(1024,1024);sky.shadow.normalBias=.012
scene.add(new T.HemisphereLight(0xcdecff,0x9a6745,.31))
// Soft contact at the feet stays in place as the task light moves.
const contact=texture(128,128,c=>{
  const g=c.createRadialGradient(64,64,0,64,64,64)
  g.addColorStop(0,'#000d');g.addColorStop(.61,'#0009');g.addColorStop(1,'#0000')
  c.fillStyle=g;c.fillRect(0,0,128,128)
})
for(const [x,z,w,d] of [[-1.72,-.15,2.65,2.65],[3.05,.28,1.36,1.36],[.73,.69,4.6,5],[2.9,-2.25,4,2.8]]){
  const shadow=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:contact,transparent:true,depthWrite:false}))
  shadow.rotation.x=-Math.PI/2
  shadow.position.set(x,.003,z)
  scene.add(shadow)
}
const bounce=add(scene,new T.PointLight(0xffb170,1,5),.48,.52,.52)
const canvas=renderer.domElement, note=$('#note'),leader=$('svg')
const ray=new T.Raycaster()
let power=true,level=65,angle=26,overhead=false,active=null,drag=null,guide=false
let selected=0
const controls=[
 {object:knob,name:'Độ sáng',hint:'Kéo ngang để thay đổi lượng ánh sáng trên trang giấy.',min:0,max:100,unit:'%',get:()=>level,set:v=>level=v},
 {object:shade,name:'Góc chiếu',hint:'Kéo ngang để đổi hướng đèn. Quan sát bóng bút trên giấy.',min:0,max:52,unit:'°',get:()=>angle,set:v=>angle=v},
 {object:pencil,name:'Bóng đổ',hint:'Bóng hướng ra xa nguồn sáng. Kéo chao đèn để kiểm chứng trên giấy.'}
]
function render(){
 camera.aspect=innerWidth/innerHeight
 const d=Math.max(1,1.19/camera.aspect)
 camera.position.set(.48,overhead ? 8.4 : 5.15,overhead ? 2.25 : 7.75).multiplyScalar(d)
 camera.lookAt(camera.aspect<.8?-.23:0,overhead ? .45 : 1.28,0)
 camera.updateProjectionMatrix()
 knob.rotation.y=(.5-level/100)*4.32
 const tilt=T.MathUtils.degToRad(angle)
 arm.rotation.y=(tilt-T.MathUtils.degToRad(26))*.89
 shade.rotation.order='YXZ'
 shade.rotation.y=-arm.rotation.y
 shade.rotation.z=tilt
 shade.rotation.x=-.23
 const energy=power?level/100:0
 // Intersect the beam axis with the desktop to place the warm bounce.
 const origin=light.getWorldPosition(new T.Vector3())
 const axis=light.target.getWorldPosition(new T.Vector3()).sub(origin)
 bounce.position.copy(origin).addScaledVector(axis,-origin.y/axis.y)
 bounce.position.y=.52
 bounce.intensity=energy*1.2
 light.intensity=energy*50;glow.intensity=energy*3.4
 lining.emissive.setHex(0xffb152);lining.emissiveIntensity=energy*1.5
 bulb.material.emissive.setHex(0xffd697)
 bulb.material.emissiveIntensity=energy*5
 renderer.render(scene,camera)
 for(const c of controls)if(c.input)c.input.value=c.get()
 $('#power').textContent=power?'Đèn bật':'Đèn tắt'
 $('#power').setAttribute('aria-pressed',power)
 $('#guide').textContent=guide?['Góc chiếu →','Bóng đổ →','Ẩn gợi ý'][selected]:'Khám phá'
 $('#view').textContent=overhead?'Nhìn ngang':'Nhìn từ trên'
 label()
}
function label(){
 note.hidden=!active;leader.toggleAttribute('hidden',!active)
 if(!active)return
 const c=active,v=c.object.localToWorld(new T.Vector3(0,c.object===knob?.22:0,0)).project(camera)
 const x=(v.x+1)*innerWidth/2,y=(1-v.y)*innerHeight/2
 note.querySelector('strong').textContent=c.name+(c.get?'  ·  '+c.get()+c.unit:'')
 note.querySelector('span').textContent=!power&&c.get?'Đèn đang tắt. Bật đèn để xem thay đổi.':c.hint
 const w=note.offsetWidth,h=note.offsetHeight
 const left=Math.max(8,Math.min(innerWidth-w-8,x>w+85?x-w-70:x+80))
 const top=innerWidth<560 ? (y>innerHeight*.5?innerHeight*.19:innerHeight*.68) : Math.max(66,Math.min(innerHeight-h-84,y>h+165?y-h-56:y+62))
 note.style.left=left+'px';note.style.top=top+'px'
 for(const [sel,attrs] of [['circle',{cx:x,cy:y}],['line',{x1:x,y1:y,x2:left+w/2,y2:top+h/2}]]){
   for(const [key,val] of Object.entries(attrs))$(sel).setAttribute(key,val)
 }
}
function pick(e){
 ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},camera)
 const hits=ray.intersectObjects(controls.map(c=>c.object))
 for(const c of controls){
   const v=c.object.getWorldPosition(new T.Vector3()).project(camera)
   if(Math.hypot((v.x+1)*innerWidth/2-e.clientX,(1-v.y)*innerHeight/2-e.clientY)<26)return c
 }
 let obj=hits[0]?.object
 while(obj){const c=controls.find(c=>c.object===obj);if(c)return c;obj=obj.parent}
}
for(const c of controls.filter(c=>c.get)){
 const input=document.createElement('input')
 Object.assign(input,{type:'range',min:c.min,max:c.max})
 input.setAttribute('aria-label',c.name)
 input.onfocus=()=>{active=c;label()}
 input.onblur=()=>{active=null;label()}
 input.oninput=()=>{c.set(+input.value);render()}
 document.body.append(input);c.input=input
}
canvas.onpointermove=e=>{
 if(drag){
  if(e.pointerId!==drag.id)return
  const c=drag.c
  c.set(Math.round(T.MathUtils.clamp(drag.value+(e.clientX-drag.x)*(c.max-c.min)/Math.min(320,innerWidth*.6),c.min,c.max)))
  requestRender();return
 }
 if(e.pointerType==='touch')return
 const c=pick(e)
 if(active===c)return
 canvas.style.cursor=c?.get?'ew-resize':c?'help':'default'
 active=c||(guide?controls[selected]:null);label()
}
canvas.onpointerdown=e=>{
 if(drag)return
 active=pick(e)
 if(active?.get){
  canvas.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,x:e.clientX,value:active.get(),c:active}
 }
 label()
}
function finish(cancel){
 if(cancel&&drag)drag.c.set(drag.value)
 drag=null;active=guide?controls[selected]:null;render()
}
canvas.onpointerup=e=>{if(drag?.id===e.pointerId)finish(false)}
canvas.onpointercancel=()=>finish(true)
canvas.onpointerleave=()=>{if(!drag&&!guide){active=null;label()}}
canvas.onlostpointercapture=()=>{if(drag)finish(true)}
window.onkeydown=e=>{if(e.key==='Escape'){guide=false;finish(true)}}
$('#power').onclick=()=>{power=!power;render()}
$('#view').onclick=()=>{overhead=!overhead;render()}
$('#guide').onclick=()=>{
 if(guide&&selected===2){guide=false;active=null;render();return}
 if(guide)selected++
 else selected=0
 guide=true;active=controls[selected];render()
}
$('#reset').onclick=()=>{level=65;angle=26;power=true;overhead=guide=false;finish(false)}
window.onresize=()=>{renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);render()}
window.onresize()
