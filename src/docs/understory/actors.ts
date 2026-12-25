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
      const lit = world.mat(SKIN, /* glsl */ `uniform sampler2D uMap,uNm; uniform vec3 uTint; uniform float uR,uHasN,uHasM; varying vec3 vB; void main(){ ${CLIP} under_(.8); vec4 t=mix(vec4(1.),texture2D(uMap,vUv),uHasM); ${cut ? "t.a=cover(uMap,vUv,t.a); if(t.a<.02) discard;" : "t.a=1.;"} vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; vec3 N=uHasN>.5?bump(n,vW,vUv,texture2D(uNm,vUv).rgb*2.-1.):n; float s=sunlight(vW,n,.8); vec3 v=normalize(uEye-vW); vec3 c=t.rgb*uTint*${fur ? "1." : ".78"}; ${fur ? "" : s.name === "kit" ? "float skin=0.;" : "float skin=smoothstep(1.35,2.,c.r/(c.b+.002))*smoothstep(.05,.16,c.r);"} vec3 o=lit(c,N,${fur ? "uR" : "mix(.85,.56,skin)"},.55+.35*clamp(N.y*.5+.5,0.,1.),s,.035); float rim=pow(1.-abs(dot(n,v)),3.); ${fur ? "" : "{ /* light goes a little way into skin and comes out red where the shade begins */ float q=dot(N,uSun); o+=c*vec3(.13,.03,.012)*uSunCol*s*skin*smoothstep(-.35,.1,q)*smoothstep(.55,.05,q); }"} o+=${fur ? "c*uSunCol*s*pow(max(dot(-v,uSun),0.),3.)*rim*2.6+c*skylight(n)*rim*.5" : "c*uSunCol*s*pow(max(dot(-v,uSun),0.),4.)*rim*.8"}; gl_FragColor=pack(o,${cut || fur ? "t.a" : ".5"}); }`, u, { side: s.side, alphaToCoverage: cut });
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
  /** hold a clip at a time of the caller's choosing */
  hold(n: string, t: number, fade = 0.1) { this.play(n, fade, true, 0); const a = this.acts.get(n); if (a) { a.paused = false; a.time = Math.min(t, a.getClip().duration - 1e-3); } }
  private kept: [THREE.Object3D, THREE.Quaternion][] = []; private hipsY: number | null = null; private legs = [0, 0]; private drop = 0;
  /** the clips move on, without what `stand` bent last time: the mixer does not write a value that did not change */
  tick(dt: number) { for (const [b, q] of this.kept) b.quaternion.copy(q); this.kept.length = 0; if (this.hipsY !== null) this.bones.get("hips")!.position.y = this.hipsY; this.hipsY = null; this.mixer.update(dt); }
  /** turn a bone about an axis of the world */
  private bend(b: THREE.Object3D, q: THREE.Quaternion) { if (!this.kept.some((k) => k[0] === b)) this.kept.push([b, b.quaternion.clone()]); const p = b.parent!.getWorldQuaternion(new THREE.Quaternion()); b.quaternion.premultiply(p.clone().invert().multiply(q).multiply(p)); b.updateMatrixWorld(true); }
  /**
   * The clip meets the ground: each foot goes to the height under it and lies along it, the hips come down for the lower one,
   * the body leans (pitch ahead, roll to its left) and the head turns to where the player looks. `on` 0..1 = how much the feet follow, `pace` 0..1 = standing to walking.
   */
  stand(dt: number, on: number, floor: (x: number, z: number) => number, pitch: number, roll: number, look: number, nod: number, pace: number) {
    const hips = this.bones.get("hips"), G = (n: string) => this.bones.get(n)!; if (!hips) return; const V = THREE.Vector3, Q = THREE.Quaternion, base = this.root.position.y, yaw = this.root.rotation.y, up = new V(0, 1, 0), side = new V(Math.cos(yaw), 0, -Math.sin(yaw)), ahead = new V(Math.sin(yaw), 0, Math.cos(yaw)), turn = (a: THREE.Vector3, r: number) => new Q().setFromAxisAngle(a, r);
    this.root.updateMatrixWorld(true); const feet = ["_l", "_r"].map((s, i) => { const f = G("foot" + s), at = f.getWorldPosition(new V()), q = f.getWorldQuaternion(new Q()), e = 0.13, h = floor(at.x, at.z), n = new V(floor(at.x - e, at.z) - floor(at.x + e, at.z), 2 * e, floor(at.x, at.z - e) - floor(at.x, at.z + e)).normalize(), d = h - base; if (n.y < 0.8) n.lerp(up, 0.6).normalize(); this.legs[i] = THREE.MathUtils.damp(this.legs[i], Math.abs(d) < 0.42 ? d * on : 0, 16, dt); return { s, at, q, n, low: on * (1 - THREE.MathUtils.smoothstep(at.y - base, 0.12, 0.26)) }; });
    /* standing, the hips wait for the lower foot; on the move they go with the foot that carries */ const least = Math.min(this.legs[0], this.legs[1]), carry = (this.legs[0] * (feet[0].low + 0.02) + this.legs[1] * (feet[1].low + 0.02)) / (feet[0].low + feet[1].low + 0.04); this.drop = THREE.MathUtils.damp(this.drop, least + (carry - least) * pace, 14, dt); this.hipsY = hips.position.y; hips.position.y += this.drop; hips.updateMatrixWorld(true);
    this.bend(hips, turn(side, pitch * 0.45).multiply(turn(ahead, -roll))); this.bend(G("spine1"), turn(side, pitch * 0.55)); this.bend(G("neck"), turn(up, look * 0.4)); this.bend(G("head"), turn(up, look * 0.45).multiply(turn(side, nod - pitch * 0.7)));
    feet.forEach(({ s, at, q, n, low }, i) => {
      const T = G("thigh" + s), C = G("calf" + s), F = G("foot" + s), to = at.clone(); to.y += this.legs[i]; const a = T.getWorldPosition(new V()), b = C.getWorldPosition(new V()), c = F.getWorldPosition(new V()), u = b.clone().sub(a), w = c.clone().sub(b), l1 = u.length(), l2 = w.length(), d = THREE.MathUtils.clamp(a.distanceTo(to), Math.abs(l1 - l2) + 0.05, l1 + l2 - 0.002), knee = new V().crossVectors(u, w); if (knee.lengthSq() < 1e-6) knee.copy(side); knee.normalize();
      this.bend(C, turn(knee, Math.PI - Math.acos(THREE.MathUtils.clamp((l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2), -1, 1)) - u.angleTo(w))); this.bend(T, new Q().setFromUnitVectors(F.getWorldPosition(c).sub(a).normalize(), to.sub(a).normalize()));
      this.bend(F, new Q().slerpQuaternions(new Q(), new Q().setFromUnitVectors(up, n), low).multiply(q).multiply(F.getWorldQuaternion(new Q()).invert()));
    });
  }
  get clip() { return this.now; }
  phase() { const a = this.acts.get(this.now); return a ? a.time / a.getClip().duration : 0; }
}

export async function bodies(world: World) {
  const L = new GLTFLoader(); const get = (n: string) => L.loadAsync(world.base + n + ".glb").catch(() => null);
  const [ranger, hind, stag, wolf, raven] = await Promise.all(["ranger", "hind", "stag", "wolf", "raven"].map(get)); return { ranger, hind, stag, wolf, raven };
}
