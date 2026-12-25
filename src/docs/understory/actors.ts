import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import type { GLTF } from "three/addons/loaders/GLTFLoader.js";
import { CLIP } from "./glsl";
import type { World } from "./world";

const SKIN = /* glsl */ `
#include <skinning_pars_vertex>
varying vec3 vB; varying float vO; attribute vec4 _shade; void main(){ vec3 transformed=position, objectNormal=normal; vB=position; vO=_shade.x;
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
 vec4 w=modelMatrix*vec4(transformed,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*objectNormal); vUv=uv; vC=vec4(1.); vI=vec4(0.); gl_Position=projectionMatrix*viewMatrix*w; }`;

/* skin and cloth from close by: pores, blotches, the thread of the shirt, and the shade of straps, cap and arms baked into the body */
const PERSON = /* glsl */ `float h3(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
 float n3(vec3 x){ vec3 p=floor(x), f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h3(p),h3(p+vec3(1.,0.,0.)),f.x),mix(h3(p+vec3(0.,1.,0.)),h3(p+vec3(1.,1.,0.)),f.x),f.y),mix(mix(h3(p+vec3(0.,0.,1.)),h3(p+vec3(1.,0.,1.)),f.x),mix(h3(p+vec3(0.,1.,1.)),h3(p+vec3(1.,1.,1.)),f.x),f.y),f.z); }
 vec3 person(inout vec3 c,inout vec3 N,float s,float skin){ float px=length(fwidth(vB)), near=smoothstep(.0035,.0008,px); vec3 q=vB+4.; float blot=n3(q*38.)*.6+n3(q*95.)*.4-.5, pore=n3(q*620.)-.5, knit=(sin(q.y*2600.)*.5+.5)*(sin(q.x*2600.+q.z*2600.)*.5+.5)-.25;
  float fine=mix(knit*.55,pore,skin)*near; vec3 X=dFdx(vW), Y=dFdy(vW), gx=cross(Y,N), gy=cross(N,X); float det=dot(X,gx); N=normalize(abs(det)*N-sign(det)*(dFdx(fine)*gx+dFdy(fine)*gy)*mix(.0005,.00035,skin));
  c*=mix(vec3(1.+fine*.35+blot*.10),1.+blot*vec3(.10,.24,.26)+fine*.12,skin); float open_=clamp(vO*1.12,0.,1.), ao=(.5+.45*clamp(N.y*.5+.5,0.,1.))*open_; s*=smoothstep(.04,.34,open_)*mix(1.,.68,skin); /* bare skin in low sun must not burn out to white */
  vec3 o=lit(c,N,mix(.86,.50+blot*.22-fine*.1,skin),ao,s,mix(.03,.04,skin)); /* light that has been through skin is red */ o+=c*skylight(N)*leafy*(vec3(1.,.42,.3)*.5)*open_*(1.-open_)*skin; float e=1.-abs(dot(N,normalize(uEye-vW))); /* loose threads catch the light at the rim */ o+=(1.-skin)*c*skylight(N)*leafy*open_*pow(e,2.5)*.55; return o; }`;

/** A scanned or modelled body with its clips, lit like the forest it stands in. */
export class Actor {
  readonly root = new THREE.Group(); readonly mixer: THREE.AnimationMixer; readonly bones = new Map<string, THREE.Object3D>(); protected acts = new Map<string, THREE.AnimationAction>(); protected now = ""; private mats: { m: THREE.Mesh; lit: THREE.Material; dark: THREE.Material }[] = [];
  constructor(world: World, src: GLTF, fur = false) {
    const body = clone(src.scene); this.root.add(body); this.mixer = new THREE.AnimationMixer(body);
    for (const c of src.animations) this.acts.set(c.name, this.mixer.clipAction(c));
    body.traverse((o) => {
      this.bones.set(o.name, o); if (!(o instanceof THREE.Mesh)) return; o.frustumCulled = false; const s = o.material as THREE.MeshStandardMaterial, cut = !!s.alphaMap || s.transparent || s.alphaTest > 0;
      const u = { uMap: { value: s.map }, uNm: { value: s.normalMap }, uTint: { value: s.color.clone() }, uR: { value: s.roughness ?? 0.9 }, uHasN: { value: s.normalMap ? 1 : 0 }, uHasM: { value: s.map ? 1 : 0 } };
      const lit = world.mat(SKIN, /* glsl */ `uniform sampler2D uMap,uNm; uniform vec3 uTint; uniform float uR,uHasN,uHasM; varying vec3 vB; varying float vO; ${fur ? "" : PERSON} void main(){ ${CLIP} under_(.8); vec4 t=mix(vec4(1.),texture2D(uMap,vUv),uHasM); ${cut ? "t.a=cover(uMap,vUv,t.a); if(t.a<.02) discard;" : "t.a=1.;"} vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; vec3 N=uHasN>.5?bump(n,vW,vUv,texture2D(uNm,vUv).rgb*2.-1.):n; float s=sunlight(vW,n,.8); vec3 v=normalize(uEye-vW); vec3 c=t.rgb*uTint*${fur ? "1." : ".78"}; ${fur ? "" : s.name === "kit" ? "float skin=0.;" : "float skin=smoothstep(1.35,2.,c.r/(c.b+.002))*smoothstep(.05,.16,c.r);"} ${fur ? "vec3 o=lit(c,N,uR,.55+.35*clamp(N.y*.5+.5,0.,1.),s,.035);" : "vec3 o=person(c,N,s,skin);"} float rim=pow(1.-abs(dot(n,v)),3.); ${fur ? "" : "{ /* light goes a little way into skin and comes out red where the shade begins */ float q=dot(N,uSun); o+=c*vec3(.13,.03,.012)*uSunCol*s*skin*smoothstep(-.35,.1,q)*smoothstep(.55,.05,q); }"} o+=${fur ? "c*uSunCol*s*pow(max(dot(-v,uSun),0.),3.)*rim*2.6+c*skylight(n)*rim*.5" : "c*uSunCol*s*pow(max(dot(-v,uSun),0.),4.)*rim*.8"}; gl_FragColor=pack(o,${cut || fur ? "t.a" : ".5"}); }`, u, { side: s.side, alphaToCoverage: cut });
      const dark = world.mat(SKIN, `uniform sampler2D uMap; void main(){ ${cut ? "if(texture2D(uMap,vUv).a<.5) discard;" : ""} gl_FragColor=vec4(1.); }`, u, { side: THREE.DoubleSide, colorWrite: false });
      o.material = lit; this.mats.push({ m: o, lit, dark });
    });
  }
  shade(dark: boolean) { for (const q of this.mats) q.m.material = dark ? q.dark : q.lit; }
  has(n: string) { return this.acts.has(n); }
  length(n: string) { return this.acts.get(n)?.getClip().duration ?? 1; }
  play(n: string, fade = 0.25, once = false, rate = 1, at?: number) {
    const a = this.acts.get(n); if (!a) return; a.timeScale = rate; if (n === this.now) return; const old = this.acts.get(this.now);
    a.enabled = true; a.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity); a.clampWhenFinished = once;
    // steps keep their beat from one gait to the next
    const beat = old && !once && /walk|run|trot|gallop|lope/.test(n) && /walk|run|trot|gallop|lope/.test(this.now) ? (old.time / old.getClip().duration) * a.getClip().duration : 0; a.reset(); a.time = at === undefined ? beat : at * a.getClip().duration; a.setEffectiveWeight(1); a.play(); if (old && old !== a) old.crossFadeTo(a, fade, false); this.now = n;
  }
  get clip() { return this.now; }
}

export async function bodies(world: World) {
  const L = new GLTFLoader(); const get = (n: string) => L.loadAsync(world.base + n + ".glb").catch(() => null);
  const [ranger, hind, stag, wolf, raven] = await Promise.all(["ranger", "hind", "stag", "wolf", "raven"].map(get)); return { ranger, hind, stag, wolf, raven };
}
