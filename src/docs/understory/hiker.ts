import * as THREE from "three";
import type { GLTF } from "three/addons/loaders/GLTFLoader.js";
import { Actor } from "./actors";
import type { World } from "./world";

const V = THREE.Vector3, Q = THREE.Quaternion, { clamp, lerp, damp, smoothstep, smootherstep } = THREE.MathUtils;
/** the recorded gaits: metres a second, and seconds of a cycle of two steps. All of them put the left foot under the body at a quarter of it. */
export const GAITS = [{ clip: "walk", v: 1.433, T: 1.0667 }, { clip: "jog", v: 3.042, T: 0.7667 }, { clip: "run", v: 5.609, T: 0.6 }] as const;
const CREEP = { v: 0.762, T: 2 };
/** What a speed is made of: how much of each gait (the rest is standing), and the cycles a second that keep the feet still on the ground. Slower than a walk the steps get shorter and fewer. */
export function gait(v: number, crouched = false) {
  const G = GAITS, share = [0, 0, 0]; if (v < 1e-3) return { share, rate: 0 }; const slow = crouched ? CREEP : G[0];
  if (crouched || v < slow.v) { share[0] = Math.min(1, Math.sqrt(v / slow.v)); return { share, rate: v / (slow.v * slow.T * share[0]) }; }
  const i = v < G[1].v ? 0 : 1, k = smoothstep(v, G[i].v, G[i + 1].v); share[i] = 1 - k; share[i + 1] = k; return { share, rate: v / lerp(G[i].v * G[i].T, G[i + 1].v * G[i + 1].T, k) };
}

/** a turn as an axis times its angle, the short way round */
const log = (q: THREE.Quaternion) => { const s = q.w < 0 ? -1 : 1, l = Math.hypot(q.x, q.y, q.z), k = l < 1e-6 ? 2 * s : (s * 2 * Math.atan2(l, Math.abs(q.w))) / l; return new V(q.x * k, q.y * k, q.z * k); };
const exp = (w: THREE.Vector3) => { const a = w.length(); return a < 1e-6 ? new Q() : new Q().setFromAxisAngle(w.clone().divideScalar(a), a); };

type Foot = { s: string; pin: THREE.Vector3 | null; off: THREE.Vector3; from: THREE.Vector3; t: number; down: boolean; h: number; was: THREE.Vector3 };
/**
 * The player's body. Its gaits are mixed by speed in one step; a change of clip carries on from the pose it left (what was different
 * fades, no two poses are crossfaded); a foot that bears weight stays where it came down.
 */
export class Hiker extends Actor {
  private rig: { b: THREE.Object3D; raw: THREE.Quaternion; seen: THREE.Quaternion; old: THREE.Quaternion; off: THREE.Vector3; vel: THREE.Vector3 }[] = []; private hips: THREE.Object3D; private hip = { raw: new V(), seen: new V(), off: new V() };
  private time = 0; private rate = 1; private loop = true; private cut = 0; private fade = 0; private left = 0; private fresh = true; private lastDt = 0;
  private v = 0; private low = 0; private drop = 0; private close = 0; private feet: Foot[] = ["_l", "_r"].map((s) => ({ s, pin: null, off: new V(), from: new V(), t: 1, down: false, h: 0, was: new V() }));
  /** where the feet are in their cycle, 0..1 */ step = 0; /** feet that came down in the last frame */ landed = 0;
  constructor(world: World, src: GLTF) {
    super(world, src); for (const a of this.acts.values()) { a.play(); a.setEffectiveWeight(0); a.timeScale = 0; }
    this.hips = this.bones.get("hips")!; for (const b of this.bones.values()) if ((b as THREE.Bone).isBone) this.rig.push({ b, raw: b.quaternion.clone(), seen: b.quaternion.clone(), old: b.quaternion.clone(), off: new V(), vel: new V() }); this.hip.raw.copy(this.hips.position); this.now = "move";
  }
  private change(n: string, fade: number) { if (n !== "move") for (const f of this.feet) f.pin = null; this.now = n; this.cut = fade; }
  /** on the feet at v metres a second; `from`: the step to begin in */
  move(dt: number, v: number, crouched: boolean, fade = 0.3, from?: number) {
    if (this.now !== "move") { this.change("move", fade); this.time = 0; } if (from !== undefined) this.step = from; else if (this.v < 0.05 && v >= 0.05) this.step = 0;
    this.v = v; this.low = damp(this.low, crouched ? 1 : 0, 7, dt); this.time += dt; this.step = (this.step + dt * gait(v, crouched).rate) % 1;
  }
  play(n: string, fade = 0.25, once = false, rate = 1) { this.rate = rate; this.loop = !once; if (n !== this.now) { this.change(n, fade); this.time = 0; } }
  /** hold a clip at a time of the caller's choosing */
  hold(n: string, t: number, fade = 0.1) { if (n !== this.now || Math.abs(t - this.time) > 0.07) this.change(n, fade); this.time = t; this.rate = 0; this.loop = false; }
  get clip() { return this.now !== "move" ? this.now : this.low > 0.5 ? (this.v < 0.12 ? "crouch_idle" : "crouch_walk") : this.v < 0.12 ? "idle" : this.v < 2.2 ? "walk" : "run"; }
  private set(n: string, weight: number, t: number) { const a = this.acts.get(n); if (!a) return; a.setEffectiveWeight(weight); const T = a.getClip().duration; a.time = this.now === "move" || this.loop ? ((t % T) + T) % T : clamp(t, 0, T - 1e-3); }
  /** the clips move on. The mixer does not write a value that did not change, so every bone first goes back to what it wrote. */
  tick(dt: number) {
    for (const r of this.rig) r.b.quaternion.copy(r.raw); this.hips.position.copy(this.hip.raw); for (const a of this.acts.values()) a.setEffectiveWeight(0);
    if (this.now === "move") { const up = gait(this.v).share, still = 1 - up[0] - up[1] - up[2], c = this.low, w = gait(this.v, true).share[0]; GAITS.forEach((q, i) => this.set(q.clip, up[i] * (1 - c), this.step * (this.acts.get(q.clip)?.getClip().duration ?? 1))); this.set("idle", still * (1 - c), this.time); this.set("crouch_walk", w * c, this.step * CREEP.T); this.set("crouch_idle", (1 - w) * c, this.time); }
    else { this.time += dt * this.rate; this.set(this.now, 1, this.time); }
    this.mixer.update(0); const born = this.fresh; this.fresh = false; if (this.cut) { this.fade = this.left = this.cut; this.cut = 0; /* where each bone was, and how fast it went there */ for (const r of this.rig) { const i = r.b.quaternion.clone().invert(); r.off.copy(log(r.seen.clone().multiply(i))); r.vel.copy(log(r.seen.clone().multiply(r.old.invert()))).divideScalar(Math.max(this.lastDt, 1 / 240)).clampLength(0, 9); } this.hip.off.copy(this.hip.seen).sub(this.hips.position); } if (born) this.left = 0;
    this.left = Math.max(0, this.left - dt); const u = this.fade ? 1 - this.left / this.fade : 1, k = (1 + 2 * u) * (1 - u) ** 2, m = u * (1 - u) ** 2 * this.fade;
    for (const r of this.rig) { r.raw.copy(r.b.quaternion); if (u < 1) r.b.quaternion.premultiply(exp(r.off.clone().multiplyScalar(k).addScaledVector(r.vel, m))); if (dt > 0) r.old.copy(r.seen); r.seen.copy(r.b.quaternion); } if (dt > 0) this.lastDt = dt;
    this.hip.raw.copy(this.hips.position); if (k > 0) this.hips.position.addScaledVector(this.hip.off, k); this.hip.seen.copy(this.hips.position);
  }
  /** turn a bone about an axis of the world */
  private bend(b: THREE.Object3D, q: THREE.Quaternion) { const p = b.parent!.getWorldQuaternion(new Q()); b.quaternion.premultiply(p.clone().invert().multiply(q).multiply(p)); b.updateMatrixWorld(true); }
  /**
   * The clip meets the ground: a foot that is down stays on its spot and lies along the ground there, the hips follow the foot that carries,
   * the body leans (pitch ahead, roll to its left) and the head turns to where the player looks. `on` 0..1 = how much the feet follow, `pace` 0..1 = standing to walking.
   */
  stand(dt: number, on: number, floor: (x: number, z: number) => number, pitch: number, roll: number, look: number, nod: number, pace: number) {
    const G = (n: string) => this.bones.get(n)!, base = this.root.position.y, yaw = this.root.rotation.y, up = new V(0, 1, 0), side = new V(Math.cos(yaw), 0, -Math.sin(yaw)), ahead = new V(Math.sin(yaw), 0, Math.cos(yaw)), turn = (a: THREE.Vector3, r: number) => new Q().setFromAxisAngle(a, r); this.landed = 0;
    this.root.updateMatrixWorld(true);
    /* across a slope he stands with his feet closer together, and the upper hip gives a little, so no knee has to fold */ const mid = this.root.position, [pl, pr] = this.feet.map((f) => G("toe" + f.s).getWorldPosition(new V())), rise = clamp(floor(pl.x, pl.z) - floor(pr.x, pr.z), -0.3, 0.3); this.close = damp(this.close, clamp(1 - 0.09 / Math.max(Math.abs(rise), 0.09), 0, 0.45) * Math.max(0, 1 - pace * 3) * on, 8, dt); const list = rise * this.close * Math.sign(pl.sub(pr).dot(side));
    const pose = this.feet.map((f, i) => {
      const F = G("foot" + f.s), at = F.getWorldPosition(new V()), q = F.getWorldQuaternion(new Q()), toe = G("toe" + f.s).getWorldPosition(new V()), y = Math.min(toe.y - base - 0.002, at.y - base - 0.1), was = f.down; let lift = 0; toe.y = 0; const fore = toe.clone().sub(at).setY(0).normalize(), out = new V(fore.z, 0, -fore.x); /* low and still: a foot that swings past the other one is low too, but fast */ const fast = dt > 0 ? toe.distanceTo(f.was) / dt : 0; if (dt > 0) { f.was.copy(toe); f.down = on > 0.5 && y < (was ? 0.05 : 0.03) && fast < (was ? 0.5 : 0.35) * this.v + 0.3; } const nx = (mid.x - toe.x) * this.close, nz = (mid.z - toe.z) * this.close; toe.x += nx; toe.z += nz; at.x += nx; at.z += nz;
      if (f.t < 1) { /* one short step to where the body wants the foot */ f.t = Math.min(1, f.t + dt / 0.34); f.off.copy(f.from).multiplyScalar(1 - smootherstep(f.t, 0, 1)); lift = 0.05 * Math.sin(Math.PI * f.t); f.pin = f.t < 1 ? null : toe.clone().add(f.off); }
      else if (f.down) { if (!f.pin) { f.pin = toe.clone().add(f.off); if (!was) this.landed++; } f.off.copy(f.pin).sub(toe); const d = f.off.length(), most = lerp(0.07, 0.3, pace); if (d > most) { if (pace < 0.3 && this.feet[1 - i].t >= 1 && d < 1) { f.from.copy(f.off); f.t = 0; f.pin = null; } else if (d > 0.3) { f.off.multiplyScalar(0.3 / d); f.pin = toe.clone().add(f.off); } } }
      else { f.pin = null; f.off.multiplyScalar(Math.exp(-11 * dt)); }
      at.add(f.off); const e = 0.13, h = floor(at.x, at.z), n = new V(floor(at.x - e, at.z) - floor(at.x + e, at.z), 2 * e, floor(at.x, at.z - e) - floor(at.x, at.z + e)).normalize(), d = h - base; /* an ankle bends far ahead and little to the side: on a steep slope the shoe stands on its edge */ const tip = clamp(n.dot(fore) / n.y, -0.5, 0.5), cant = clamp(n.dot(out) / n.y, -0.22, 0.22); n.copy(up).addScaledVector(fore, tip).addScaledVector(out, cant).normalize(); f.h = damp(f.h, Math.abs(d) < 0.42 ? d * on : 0, 16, dt); at.y += f.h + lift; return { f, at, q, n, low: on * (1 - smoothstep(y, 0.02, 0.16)) };
    });
    /* half over an edge: a foot hangs in the air a little rather than fold the other leg up to the chest */ for (const i of [0, 1]) { const d = this.feet[1 - i].h - 0.24 - this.feet[i].h; if (d > 0) { this.feet[i].h += d; pose[i].at.y += d; } }
    /* standing, the hips wait for the lower foot; on the move they go with the foot that carries */ const [l, r] = this.feet, least = Math.min(l.h, r.h), a_ = pose[0].low + 0.02, b_ = pose[1].low + 0.02; this.drop = damp(this.drop, least + ((l.h * a_ + r.h * b_) / (a_ + b_) - least) * pace, 14, dt); this.hips.position.y += this.drop; this.hips.updateMatrixWorld(true);
    this.bend(this.hips, turn(side, pitch * 0.45).multiply(turn(ahead, list - roll))); this.bend(G("spine1"), turn(side, pitch * 0.55).multiply(turn(ahead, -list))); this.bend(G("neck"), turn(up, look * 0.4)); this.bend(G("head"), turn(up, look * 0.45).multiply(turn(side, nod - pitch * 0.7)));
    for (const { f, at: to, q, n, low } of pose) {
      const T = G("thigh" + f.s), C = G("calf" + f.s), F = G("foot" + f.s), a = T.getWorldPosition(new V()), b = C.getWorldPosition(new V()), c = F.getWorldPosition(new V()), u = b.clone().sub(a), w = c.clone().sub(b), l1 = u.length(), l2 = w.length(), d = clamp(a.distanceTo(to), Math.abs(l1 - l2) + 0.05, l1 + l2 - 0.002), knee = new V().crossVectors(u, w); if (knee.lengthSq() < 1e-6) knee.copy(side); knee.normalize();
      this.bend(C, turn(knee, Math.PI - Math.acos(clamp((l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2), -1, 1)) - u.angleTo(w))); this.bend(T, new Q().setFromUnitVectors(F.getWorldPosition(c).sub(a).normalize(), to.sub(a).normalize()));
      this.bend(F, new Q().slerpQuaternions(new Q(), new Q().setFromUnitVectors(up, n), low).multiply(q).multiply(F.getWorldQuaternion(new Q()).invert()));
    }
  }
}
