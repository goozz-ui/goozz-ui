import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import type { GLTF } from "three/addons/loaders/GLTFLoader.js";
import { CLIP } from "./glsl";
import type { World } from "./world";

const SKIN = /* glsl */ `
#include <skinning_pars_vertex>
varying vec3 vB; void main(){ vec3 transformed=position, objectNormal=normal; vB=position;
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
 vec4 w=modelMatrix*vec4(transformed,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*objectNormal); vUv=uv; vC=vec4(1.); vI=vec4(0.); gl_Position=projectionMatrix*viewMatrix*w; }`;

/** A scanned or modelled body with its clips, lit like the forest it stands in. */
export class Actor {
  readonly root = new THREE.Group(); readonly mixer: THREE.AnimationMixer; readonly bones = new Map<string, THREE.Object3D>(); private acts = new Map<string, THREE.AnimationAction>(); private now = ""; private mats: { m: THREE.Mesh; lit: THREE.Material; dark: THREE.Material }[] = [];
  constructor(world: World, src: GLTF, fur = false) {
    const body = clone(src.scene); this.root.add(body); this.mixer = new THREE.AnimationMixer(body);
    for (const c of src.animations) this.acts.set(c.name, this.mixer.clipAction(c));
    body.traverse((o) => {
      this.bones.set(o.name, o); if (!(o instanceof THREE.Mesh)) return; o.frustumCulled = false; const s = o.material as THREE.MeshStandardMaterial, cut = !!s.alphaMap || s.transparent || s.alphaTest > 0;
      const u = { uMap: { value: s.map }, uNm: { value: s.normalMap }, uTint: { value: s.color.clone() }, uR: { value: s.roughness ?? 0.9 }, uHasN: { value: s.normalMap ? 1 : 0 }, uHasM: { value: s.map ? 1 : 0 } };
      const lit = world.mat(SKIN, /* glsl */ `uniform sampler2D uMap,uNm; uniform vec3 uTint; uniform float uR,uHasN,uHasM; varying vec3 vB; void main(){ ${CLIP} under_(.8); vec4 t=mix(vec4(1.),texture2D(uMap,vUv),uHasM); ${cut ? "t.a=cover(uMap,vUv,t.a); if(t.a<.02) discard;" : "t.a=1.;"} vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; vec3 N=uHasN>.5?bump(n,vW,vUv,texture2D(uNm,vUv).rgb*2.-1.):n; float s=sunlight(vW,n,.8); vec3 v=normalize(uEye-vW); vec3 c=t.rgb*uTint*${fur ? "1." : ".78"}; ${fur ? "" : s.name === "kit" ? "float skin=0.;" : "float skin=smoothstep(1.35,2.,c.r/(c.b+.002))*smoothstep(.05,.16,c.r);"} vec3 o=lit(c,N,${fur ? "uR" : "mix(.85,.56,skin)"},.55+.35*clamp(N.y*.5+.5,0.,1.),s,.035); float rim=pow(1.-abs(dot(n,v)),3.); ${fur ? "" : "{ /* light goes a little way into skin and comes out red where the shade begins */ float q=dot(N,uSun); o+=c*vec3(.13,.03,.012)*uSunCol*s*skin*smoothstep(-.35,.1,q)*smoothstep(.55,.05,q); }"} o+=${fur ? "c*uSunCol*s*pow(max(dot(-v,uSun),0.),3.)*rim*2.6+c*skylight(n)*rim*.5" : "c*uSunCol*s*pow(max(dot(-v,uSun),0.),4.)*rim*.8"}; gl_FragColor=pack(o,t.a); }`, u, { side: s.side, alphaToCoverage: cut });
      const dark = world.mat(SKIN, `uniform sampler2D uMap; void main(){ ${cut ? "if(texture2D(uMap,vUv).a<.5) discard;" : ""} gl_FragColor=vec4(1.); }`, u, { side: THREE.DoubleSide, colorWrite: false });
      o.material = lit; this.mats.push({ m: o, lit, dark });
    });
  }
  shade(dark: boolean) { for (const q of this.mats) q.m.material = dark ? q.dark : q.lit; }
  has(n: string) { return this.acts.has(n); }
  length(n: string) { return this.acts.get(n)?.getClip().duration ?? 1; }
  play(n: string, fade = 0.25, once = false, rate = 1) {
    const a = this.acts.get(n); if (!a) return; a.timeScale = rate; if (n === this.now) return; const old = this.acts.get(this.now);
    a.enabled = true; a.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity); a.clampWhenFinished = once;
    // steps keep their beat from one gait to the next
    const beat = old && !once && /walk|run|trot|gallop|lope/.test(n) && /walk|run|trot|gallop|lope/.test(this.now) ? (old.time / old.getClip().duration) * a.getClip().duration : 0; a.reset(); a.time = beat; a.setEffectiveWeight(1); a.play(); if (old && old !== a) old.crossFadeTo(a, fade, false); this.now = n;
  }
  get clip() { return this.now; }
  phase() { const a = this.acts.get(this.now); return a ? a.time / a.getClip().duration : 0; }
}

export async function bodies(world: World) {
  const L = new GLTFLoader(); const get = (n: string) => L.loadAsync(world.base + n + ".glb").catch(() => null);
  const [ranger, hind, stag, wolf, raven] = await Promise.all(["ranger", "hind", "stag", "wolf", "raven"].map(get)); return { ranger, hind, stag, wolf, raven };
}
