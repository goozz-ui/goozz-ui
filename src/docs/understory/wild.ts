import * as THREE from "three";
import type { Actor } from "./actors";
import type { World } from "./world";

/* The wolves and the ravens. They keep their own business: the game only tells them which way to go. */
const { clamp, damp } = THREE.MathUtils; const V = THREE.Vector3;
type Pt = readonly [number, number];

export class Wolf {
  x = 0; z = 0; yaw = 0; v = 0; private way: Pt[] = []; private i = 0; private top = 0; private wait = 0; private look: Pt | null = null; private stop = -1; private rest = 0; private y = 0;
  constructor(readonly a: Actor, private W: World) { this.hide(); }
  get here() { return this.a.root.visible; } get done() { return this.i >= this.way.length; }
  hide() { this.a.root.visible = false; this.way = []; this.i = 0; }
  /** run a line of points after a delay; look back once at one of them */
  run(way: Pt[], speed: number, wait = 0, stop = -1) { this.way = way; [this.x, this.z] = way[0]; this.i = 1; this.top = speed; this.wait = wait; this.stop = stop; this.rest = 0; this.v = 0; this.yaw = Math.atan2(way[1][0] - this.x, way[1][1] - this.z); this.a.root.visible = wait <= 0; this.y = NaN; }
  /** stand on a rock and look at someone */
  stand(x: number, y: number, z: number, look: Pt) { this.way = []; this.i = 0; this.x = x; this.z = z; this.y = y; this.v = 0; this.top = 0; this.look = look; this.yaw = Math.atan2(look[0] - x, look[1] - z) + 0.5; this.a.root.visible = true; }
  tick(dt: number, held: boolean) {
    if (this.wait > 0) { this.wait -= held ? 0 : dt; if (this.wait > 0) return; this.a.root.visible = true; } if (!this.here) return; const L = this.W.land; let want = 0, clip = "stand";
    if (this.i < this.way.length) { const [tx, tz] = this.way[this.i], dx = tx - this.x, dz = tz - this.z; want = held ? 0 : this.top; if (this.i === this.stop && this.rest < 3.2) { this.rest += dt; want = 0; clip = "look"; } if (Math.hypot(dx, dz) < Math.max(0.7, this.v * 0.35)) { this.i++; if (this.done) { this.hide(); return; } } const goal = want ? Math.atan2(dx, dz) : this.yaw; this.yaw += clamp(Math.atan2(Math.sin(goal - this.yaw), Math.cos(goal - this.yaw)), -2.2 * dt, 2.2 * dt); if (held) clip = "look"; }
    else if (this.look) clip = Math.sin((this.rest += dt) * 0.5) > 0.2 ? "look" : "stand";
    this.v = damp(this.v, want, 2.6, dt); this.x += Math.sin(this.yaw) * this.v * dt; this.z += Math.cos(this.yaw) * this.v * dt; const s = Math.sin(this.yaw) * 0.45, c = Math.cos(this.yaw) * 0.45, f = L.height(this.x + s, this.z + c), b = L.height(this.x - s, this.z - c), R = this.a.root; if (this.look && !this.way.length) R.position.set(this.x, this.y, this.z); else { this.y = Number.isNaN(this.y) ? (f + b) / 2 : damp(this.y, (f + b) / 2, 14, dt); R.position.set(this.x, this.y, this.z); }
    R.rotation.set(0, this.yaw, 0); if (this.way.length) R.rotateX(-Math.atan2(f - b, 0.9) * 0.85);
    if (this.v > 5) this.a.play("lope", 0.35, false, this.v / 7); else if (this.v > 2) this.a.play("trot", 0.35, false, this.v / 3); else if (this.v > 0.25) this.a.play("walk", 0.35, false, clamp(this.v / 1.148, 0.5, 1.8)); else this.a.play(clip, 0.5); this.a.mixer.update(dt);
  }
}

export class Raven {
  private t = 0; private mode: "hidden" | "circle" | "perch" | "up" = "hidden"; readonly at = new V(); private yaw = 0; private c = new V(); private r = 20; private w = 0.3; private h = 0;
  constructor(readonly a: Actor, private seed: number) { a.root.visible = false; }
  hide() { this.mode = "hidden"; this.a.root.visible = false; }
  circle(x: number, y: number, z: number, r: number) { this.mode = "circle"; this.c.set(x, y, z); this.r = r * (0.8 + 0.3 * this.seed); this.w = (7.6 / this.r) * (this.seed > 0.5 ? 1 : -1); this.t = this.seed * 40; this.h = this.seed * 5; this.a.root.visible = true; }
  perch(x: number, y: number, z: number, yaw: number) { this.mode = "perch"; this.at.set(x, y, z); this.yaw = yaw; this.t = this.seed * 9; this.a.root.visible = true; }
  /** startled: up and away into a wide circle round the summit */
  up() { if (this.mode === "perch") { this.mode = "up"; this.t = 0; this.a.play("takeoff", 0.08, true); } }
  get sitting() { return this.mode === "perch"; }
  tick(dt: number) {
    if (this.mode === "hidden") return; this.t += dt; const R = this.a.root; this.a.mixer.update(dt);
    if (this.mode === "perch") { this.a.play("perch", 0.3); R.position.copy(this.at); R.rotation.set(0, this.yaw, 0); return; }
    if (this.mode === "up") { const f = Math.max(0, this.t - 0.36); this.at.x += Math.sin(this.yaw) * Math.min(f * 5, 7.5) * dt; this.at.z += Math.cos(this.yaw) * Math.min(f * 5, 7.5) * dt; this.at.y += Math.min(f * 3, 2.1) * dt; if (this.t > 1.15) this.a.play("flap", 0.15); R.position.copy(this.at); R.rotation.set(0, this.yaw, 0); if (this.t > 1.2) { this.yaw += 0.28 * dt * (this.seed > 0.5 ? 1 : -1); R.rotateX(-0.12); } if (this.t > 9) this.a.play("glide", 0.4); return; }
    const a = this.t * this.w + this.seed * 6.28, x = this.c.x + Math.sin(a) * this.r, z = this.c.z + Math.cos(a) * this.r * 0.72, y = this.c.y + this.h + Math.sin(this.t * 0.31 + this.seed * 9) * 2.2; this.yaw = Math.atan2(x - this.at.x, z - this.at.z); this.at.set(x, y, z); R.position.copy(this.at); R.rotation.set(0, this.yaw, 0); R.rotateZ(-Math.sign(this.w) * 0.34); this.a.play((this.t + this.seed * 7) % 6.5 < 1.9 ? "flap" : "glide", 0.35);
  }
}
