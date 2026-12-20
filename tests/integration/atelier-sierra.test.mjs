import {test} from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import {createGame} from '../../examples/atelier/sierra/src/kayak.js'
import {anchor,shore,passage} from '../../examples/atelier/sierra/src/passage.js'
import {coveStart} from '../../examples/atelier/sierra/src/cove-track.js'

for(const throttle of [0,1])test('Sierra keeps cruising at throttle '+throttle,()=>{
 const sim={sample:(x,z,s)=>Object.assign(s,{wave:0,vx:.2,vz:1.7,turbulence:0}),disturb(){}}
 const game=createGame({scene:new T.Scene(),camera:new T.PerspectiveCamera(62,16/9,.12,1400),sim,water:{surfaceAt:()=>0}},
    {axis:()=>throttle*.25,accelerate:()=>throttle})
 game.startLaunch({...coveStart,fixed:false})
 let previous=0
 for(let i=0;i<24000;i++){
  game.update(1/30)
  const {x,z}=game.boat.position
  const d=game.distance
  assert.ok(d>=previous)
  previous=d
  assert.equal(z,anchor)
  assert.ok(x>=shore(d,-1)+2 && x<=shore(d,1)-2)
 }
 assert.ok(game.distance>3000)
})

test('harbor geometry fits the instance buffers and clears the boat course',async t=>{
 const {harbor,layoutDistrict}=await import('../../examples/atelier/sierra/src/harbor.js')
 const previous=globalThis.document
 globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},createLinearGradient:()=>({addColorStop(){}})})})}
 t.after(()=>{if(previous===undefined)delete globalThis.document;else globalThis.document=previous})
 for(const low of [true,false]){
  const group=new T.Group()
  harbor(group,new T.MeshStandardMaterial(),low,new T.Texture())
  const ridge=group.children[0].geometry
  assert.equal(ridge.attributes.site.count,ridge.attributes.position.count)
  ridge.computeBoundingBox()
  assert.ok(ridge.boundingBox.min.z>246)
  const m=new T.Matrix4()
  const port=group.getObjectByName('harbor'),city=port.clone()
  const shifts=()=>{
   const changes=new Map()
   city.children.forEach((mesh,i)=>{
    for(const [instance,plot] of mesh.userData.plots??[]){
     const at=16*instance+12
     const dx=mesh.instanceMatrix.array[at]-port.children[i].instanceMatrix.array[at]
     if(changes.has(plot))assert.ok(Math.abs(dx-changes.get(plot))<.00002)
     changes.set(plot,dx)
    }
   })
   return changes
  }
  layoutDistrict(port,city,1)
  const first=shifts()
  assert.equal(first.size,36)
  layoutDistrict(port,city,2)
  assert.notDeepEqual(shifts(),first)
  layoutDistrict(port,city,1)
  assert.deepEqual(shifts(),first)
  for(const mesh of port.children){
   assert.ok(mesh.count<=mesh.instanceMatrix.count)
   for(let i=0;i<mesh.count;i++){
    mesh.getMatrixAt(i,m)
    assert.ok(m.elements[14]-m.elements[10]/2>246)
   }
  }
 }
})

test('streamed banks meet at every recycled tile boundary',t=>{
 t.mock.method(T.TextureLoader.prototype,'load',()=>new T.Texture())
 const group=new T.Group()
 for(const name of ['harbor','peaks']){
  const part=new T.Group()
  part.name=name
  group.add(part)
 }
 const river=passage({scene:new T.Scene(),landscape:{group,maps:{moraine:{value:null},granite:{value:null}}}})
 for(let d=0;d<4000;d+=80){
  river.update(d)
  const tiles=river.group.children.filter(o=>o.children[0]?.geometry?.type==="PlaneGeometry")
  assert.equal(tiles.length,12)
  for(const tile of tiles){
   tile.traverse(mesh=>{if(mesh.isMesh)assert.ok(mesh.castShadow&&mesh.receiveShadow)})
  }
  const columns=tiles[0].children[0].geometry.parameters.widthSegments+1
  for(let i=0;i<tiles.length;i+=2){
   const [left,right]=tiles.slice(i,i+2).map(tile=>tile.children[0].geometry.attributes.position)
   for(let row=0;row<left.count;row+=columns){
    assert.equal(left.getX(row),right.getX(row))
    assert.equal(left.getY(row),right.getY(row))
   }
  }
  for(const side of [-1,1]){
   const bank=tiles.filter(o=>Math.sign(o.children[0].geometry.attributes.position.getX(columns-1))===side)
     .sort((a,b)=>a.position.z-b.position.z)
   assert.equal(bank.length,6)
   for(let i=1;i<bank.length;i++){
    const a=bank[i-1],b=bank[i]
    assert.equal(b.position.z-a.position.z,80)
    const end=a.children[0].geometry.attributes.position
    const start=b.children[0].geometry.attributes.position
    for(let j=0;j<columns;j++){
     assert.equal(end.getX(end.count-columns+j),start.getX(j))
     assert.equal(end.getY(end.count-columns+j),start.getY(j))
    }
   }
  }
 }
})

test('river trees have volumetric crowns and rooted trunks',async()=>{
 const {riverTree}=await import('../../examples/atelier/sierra/src/forest.js')
 for(const kind of [0,1,2]){
  const model=riverTree(kind)
  model.computeBoundingBox()
  const {min,max}=model.boundingBox
  assert.ok(min.y<=0 && max.y>.65)
  assert.ok(max.x-min.x>.1 && max.z-min.z>.1)
  assert.ok(model.index.count>100)
  assert.ok(model.attributes.position.array.every(Number.isFinite))
 }
})

test('scrolling the river preserves the spray track of a moving hull',async()=>{
 const {createChine}=await import('../../examples/atelier/sierra/src/chine.js')
 function track(scroll){
  const boat=new T.Object3D()
  const game={boat,active:true,launch:true,speed:6,throttle:.5,elapsed:0}
  const sim={sample(x,z,out){out.vx=out.vz=0}}
  const spray=createChine({game,sim,params:{}},new T.Group(),{value:1})
  for(let i=0;i<=30;i++){
   game.elapsed=i/30
   boat.position.z=anchor+(scroll?0:i*.2)
   boat.rotation.y=.2*Math.sin(game.elapsed)
   spray.update(scroll&&i?.2:0)
  }
  const history=spray.mesh.material.uniforms.contact.value
  return Array.from(history, (v,i)=>i%4===2?v-boat.position.z:v)
 }
 const fixed=track(false),moving=track(true)
 assert.ok(moving.at(-2)<-2)
 fixed.forEach((v,i)=>assert.ok(Math.abs(v-moving[i])<.0003))
})

test('river encounters react to approach, pause and repeat after 960 metres',async()=>{
 const {landmarks}=await import('../../examples/atelier/sierra/src/landmarks.js')
 const group=new T.Group(),pulses=[]
 const update=landmarks(group,{game:{boat:new T.Object3D()},landscape:{maps:{}},sim:{disturb(...args){pulses.push(args)}}},anchor,shore)
 update(20,1)
 const bear=group.getObjectByName('Brown bear')
 const low=bear.rotation.y
 update(65,1)
 assert.notEqual(bear.rotation.y,low)
 for(const d of [68,139,204,248,351,423,514]){
  update(d,2)
  group.traverseVisible(mesh=>{
   if(!mesh.isInstancedMesh)return
   assert.ok(mesh.count<=mesh.instanceMatrix.count)
   assert.ok(mesh.instanceMatrix.array.every(Number.isFinite))
  })
 }
 update(248,3)
 const kraken=group.getObjectByName('Kraken')
 assert.ok(kraken.visible)
 const pose=kraken.position.clone()
 const before=pulses.length
 update(248,3)
 assert.deepEqual(kraken.position,pose)
 assert.equal(pulses.length,before)
 update(269,4)
 assert.equal(kraken.visible,false)
 update(1208,5)
 assert.equal(kraken.position.z,pose.z)
 assert.ok(kraken.visible)
 assert.equal(pulses.length,before+1)
})

test('Pacific presets stay within Sierra wind and precipitation limits',async()=>{
 const {climates,weatherAt}=await import('../../examples/atelier/sierra/src/pacific.js')
 for(const [climate,preset] of Object.entries(climates)){
  const params={climate,meanWind:preset.wind}
  for(let t=0;t<60;t+=.25){
   weatherAt(params,t)
   assert.ok(params.wind>=0&&params.wind<=1.5)
   assert.ok(params.storm>=0&&params.storm<=1)
   if(climate==='calm')assert.equal(params.storm,0)
  }
 }
})

test('mallards respond to nearby launches and hold their pose on pause',async()=>{
 const {mallards}=await import('../../examples/atelier/sierra/src/wildlife.js')
 const group=new T.Group(),boat=new T.Object3D(),game={boat,speed:8}
 const update=mallards(group,{game},anchor,shore)
 const birds=group.getObjectByName('Mallards')
 boat.position.x=shore(41,1)-3
 update(41,1)
 update(41,3)
 const afloat=birds.instanceMatrix.array[13]
 boat.position.x=shore(43,-1)+3
 game.speed=1
 update(41,4)
 assert.equal(birds.instanceMatrix.array[13],afloat)
 game.speed=8
 update(41,5)
 update(41,7)
 assert.ok(birds.instanceMatrix.array[13]>afloat+1)
 const pose=birds.instanceMatrix.array.slice()
 update(41,7)
 assert.deepEqual(birds.instanceMatrix.array,pose)
})

test('storm light precedes one thunder roll and reduced motion suppresses flashes',async()=>{
 const {weatherEffects}=await import('../../examples/atelier/sierra/src/flurries.js')
 const rolls=[]
 const ctx={effects:{group:new T.Group()},skyFlash:{value:new T.Vector3()},audio:{thunder:d=>rolls.push(d)},params:{climate:'cyclone',view:'natural'},camera:new T.Camera(),game:{},renderer:{domElement:{height:720}}}
 const update=weatherEffects(ctx)
 update(0,0)
 update(.04,3)
 assert.equal(ctx.skyFlash.value.z,1)
 assert.equal(rolls.length,0)
 update(.04,7)
 update(0,7)
 assert.deepEqual(rolls,[1260])
 ctx.reducedMotion=true
 update(.04,16+2*Math.sin(8.32))
 assert.equal(ctx.skyFlash.value.z,0)
 ctx.params.climate='snow'
 update(.04,20)
 assert.ok(ctx.effects.group.getObjectByName('Windborne snow').visible)
})

test('animated river shadows share the visible material pose and shader variant',async()=>{
 const {poseShadow}=await import('../../examples/atelier/sierra/src/tripo.js')
 const mesh=new T.Mesh()
 const clock={value:1}
 mesh.material.onBeforeCompile=shader=>{shader.uniforms.riverTime=clock}
 mesh.material.customProgramCacheKey=()=>'mallard'
 poseShadow(mesh)
 const shader={uniforms:{}}
 mesh.customDepthMaterial.onBeforeCompile(shader)
 clock.value=2
 assert.equal(shader.uniforms.riverTime.value,2)
 assert.equal(mesh.customDepthMaterial.customProgramCacheKey(),'mallard')
 assert.equal(mesh.customDepthMaterial.depthPacking,T.RGBADepthPacking)
})

test('recycled banks restore canopy counts after passing a clearing',t=>{
 t.mock.method(T.TextureLoader.prototype,'load',()=>new T.Texture())
 const group=new T.Group()
 for(const name of ['harbor','peaks']){
  const part=new T.Group()
  part.name=name
  group.add(part)
 }
 const river=passage({scene:new T.Scene(),landscape:{group,maps:{moraine:{value:null},granite:{value:null}}}})
 const counts=d=>{
  river.update(d)
  const trees=[]
  river.group.traverse(mesh=>{
   if(!mesh.isInstancedMesh||!mesh.geometry.attributes.flutter)return
   assert.ok(mesh.count<=mesh.instanceMatrix.count)
   assert.equal(mesh.customDepthMaterial.onBeforeCompile,mesh.material.onBeforeCompile)
   trees.push(mesh.count)
  })
  return trees
 }
 const first=counts(0)
 assert.equal(first.length,60)
 assert.notDeepEqual(counts(480),first)
 assert.deepEqual(counts(0),first)
})
