import * as THREE from "three";
import { Actor, bodies } from "./actors";
import { Hiker } from "./hiker";
import { Film } from "./render";
import { pace, sharp } from "./sharp";
import { LAKE } from "./land";
import { World } from "./world";
import { Forest } from "./sound";
import { CUTS, film as intro, FILM_LENGTH } from "./film";
import { CHAPTERS, NOTES, type Entry, type Goal, type Light } from "./chapters";
import { POND } from "./places";
import { Raven, Wolf } from "./wild";
import { createGameControls } from "@/lib/game-controls";
import { BINDINGS } from "./controls";

export type Phase = "loading" | "film" | "title" | "play" | "vista";
export type Hud = { phase: Phase; load: number; chapter: number; resume: number | null; done: string[]; step: number; prompt: string | null; hint: string | null; watching: number; task: string | null; mood: "calm" | "listening" | "gone"; minutes: number; x: number; z: number; heading: number; entries: Entry[]; caption: string | null; arriving: boolean; lamp: boolean; fps: number };
export const PLACES = { start: [505, 560], prints: [493, 547.4], ford: [491.5, 544.3], trunk: [469.2, 525.2], hide: [452.5, 516.5], herd: [447.5, 540.5], foot: [437.4, 500.4], top: [428.6, 500], look: [423.2, 501.5] } as const;
const { clamp, lerp, damp, smoothstep } = THREE.MathUtils; const V = THREE.Vector3; const near = (x: number, z: number, p: readonly number[], r: number) => Math.hypot(x - p[0], z - p[1]) < r;
/** how far up and over the body is, each tenth of a second of the pull-up, so the hands stay on the ledge */
const PULL = [[0, 0], [0, 0.006], [0.035, 0.021], [0.165, 0.046], [0.308, 0.076], [0.41, 0.132], [0.503, 0.229], [0.585, 0.354], [0.662, 0.511], [0.74, 0.65], [0.822, 0.779], [0.893, 0.878], [0.951, 0.95], [1, 1]];
const lens = (mm: number) => (2 * Math.atan(12 / mm) * 180) / Math.PI;

type Crag = { x: number; z: number; foot: readonly number[]; wall: number[]; y: number };
const SAVE = "goozz-understory";
/** where the walk stopped, which stories are done, and what is written down. A save from when the valley had levels counted them in "far". */
const saved = (): { resume: number | null; done: string[]; notes: string[] } => { try { const v = JSON.parse(localStorage.getItem(SAVE) ?? "{}") as Record<string, unknown>, far = Math.min(Math.max(Number(v.far) | 0, 0), CHAPTERS.length), list = (a: unknown, ok: (s: string) => boolean) => (Array.isArray(a) ? a.filter((n): n is string => typeof n === "string" && ok(n)) : []); return { resume: CHAPTERS[v.at as number] ? (v.at as number) : far ? Math.min(far, CHAPTERS.length - 1) : null, done: far ? CHAPTERS.slice(0, far).map((c) => c.id) : list(v.done, (n) => CHAPTERS.some((c) => c.id === n)), notes: list(v.notes, (n) => n in NOTES) }; } catch { return { resume: null, done: [], notes: [] }; } };

type Deer = { a: Actor; x: number; z: number; yaw: number; home: readonly number[]; mode: "calm" | "alert" | "flee" | "away" | "none"; t: number; v: number; drink: boolean; stag: boolean; seed: number };

/** the highest edge a foot takes without a jump, in metres */
const STEP = 0.4;
/** water deeper than this carries the body; the land goes on this far from the middle of the valley */
const SWIM = 1.3, EDGE = 2400, /* rock higher than this over the feet is overhead */ TALL = 1.7;
/** where the camera may stand when rock is in the way: how much higher, and which shoulder (1 right, 0 the middle, -1 left) */
const SHOTS = [0, 0.35, 0.7, 1.05].flatMap((t) => [1, 0, -1].map((s) => [t, s] as const));
const G = 9.81;
/** The recorded jumps, in seconds of their clips: where the hands of the clock stand at the start, when the feet leave and come down, where they may run on, and the step of the run it begins and ends in (0..1). */
type Hop = { clip: string; go: number; off: number; down: number; end: number; up: number; from?: number; to?: number };
const HOPS = { stand: { clip: "jump", go: 0.24, off: 0.467, down: 1.1, end: 1.93, up: 2.85 }, left: { clip: "run_jump", go: 0.1, off: 0.233, down: 0.833, end: 1.26, up: 2.95, from: 0.944, to: 0.444 }, right: { clip: "run_jump_m", go: 0.1, off: 0.233, down: 0.833, end: 1.26, up: 2.95, from: 0.5, to: 0.944 } } satisfies Record<string, Hop>;
export class Game {
  readonly world: World; film!: Film; readonly cam = new THREE.PerspectiveCamera(lens(35), 1, 0.12, 4200); readonly sound = new Forest(); readonly actors = new THREE.Group();
  hud: Hud = { phase: "loading", load: 0, chapter: 0, resume: saved().resume, done: saved().done, step: 0, prompt: null, hint: null, watching: 0, task: null, mood: "calm", minutes: 340, x: 505, z: 560, heading: 0, entries: saved().notes.map((n) => NOTES[n]), caption: null, arriving: false, lamp: false, fps: 60 };
  private ch = 0; private going: number | null = null; private lk = 0; private lit = new V(); private rain = 0; private hush = 0; private pond: number = POND.dry; /** whose animals are out */ private zone = 0; private card = 0; private crack = 9; wolves: Wolf[] = []; ravens: Raven[] = []; private lantern: THREE.Mesh | null = null;
  private get C() { return CHAPTERS[this.ch]; } private get goal(): Goal | undefined { return this.ch ? this.C.goals[this.hud.step] : undefined; }
  private subs = new Set<() => void>(); private raf = 0; stepOnly = false; touch = false; private last = 0; private clock = 0; paused = false; dead = false; calm = false;
  p = new V(505, 18, 560); private vel = new V(); yaw = 4.74; private pitch = -0.04; private face = 4.4; private crouch = false; ranger: Hiker | null = null; private stub: THREE.Mesh | null = null; deer: Deer[] = [];
  private act: null | { kind: "vault" | "climb" | "top"; t: number; from: THREE.Vector3; to: THREE.Vector3; h: number } = null; private crags: Crag[] = [{ x: 436, z: 500.2, foot: PLACES.foot, wall: [], y: 0 }, { x: 276, z: 246, foot: [279.4, 246], wall: [], y: 0 }]; private K = this.crags[0]; private watch = 0; private dist = 3.1; private side = 0.5; private rise = 1.62; private fov = lens(35); private sunAlt = 3.4; private sunShown = -9; private vista = 0; filmT = 0; private stepped = 0; private hintT = 0; private seen = new V(); private wet = 0; private ran = false; private fpsN = 0; private fpsT = 0; private seenN = 0; private seenT = 0; private sharp = sharp(); private shake = 0;

  constructor(private canvas: HTMLCanvasElement, base: string, readonly controls = createGameControls(BINDINGS)) { this.world = new World(base); }
  on = (f: () => void) => { this.subs.add(f); return () => { this.subs.delete(f); }; };
  private set(p: Partial<Hud>) { let d = false; for (const k in p) if (this.hud[k as keyof Hud] !== p[k as keyof Hud]) d = true; if (!d) return; this.hud = { ...this.hud, ...p }; this.subs.forEach((f) => f()); }

  async load(skipFilm = false) {
    const W = this.world; const [noise, b] = await Promise.all([fetch(W.base + "noise.bin").then((r) => r.arrayBuffer()), bodies(W), W.load((load) => this.set({ load })), this.sound.prepare()]); if (this.dead) return;
    this.film = new Film(this.canvas, W, new Uint8Array(noise)); W.scene.add(this.actors); this.film.actors = this.actors; this.film.bodies = [];
    if (b.ranger) { this.ranger = new Hiker(W, b.ranger); this.actors.add(this.ranger.root); this.film.bodies.push(this.ranger); }
    if (b.hind) { const stags = [2, 5]; for (let i = 0; i < 7; i++) { const stag = stags.includes(i), a = new Actor(W, stag && b.stag ? b.stag : b.hind, true); this.actors.add(a.root); this.film.bodies.push(a); this.deer.push({ a, x: 0, z: 0, yaw: 0, home: [0, 0], mode: "none", t: 0, v: 0, drink: false, stag, seed: i }); } }
    if (b.wolf) for (let i = 0; i < 4; i++) { const a = new Actor(W, b.wolf, true); this.actors.add(a.root); this.film.bodies.push(a); this.wolves.push(new Wolf(a, W)); }
    if (b.raven) for (let i = 0; i < 4; i++) { const a = new Actor(W, b.raven); this.actors.add(a.root); this.film.bodies.push(a); this.ravens.push(new Raven(a, (i + 0.35) / 4)); }
    this.lantern = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.045, 4, 14), W.mat("void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vUv=uv; vC=vI=vec4(1.); gl_Position=projectionMatrix*viewMatrix*w; }", "void main(){ gl_FragColor=pack(vec3(.9,.46,.15)*(.4+.6*abs(dot(normalize(vN),normalize(uEye-vW)))),1.); }")); { const iron = W.mat("void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vUv=uv; vC=vI=vec4(1.); gl_Position=projectionMatrix*viewMatrix*w; }", "void main(){ gl_FragColor=pack(lit(vec3(.05,.04,.03),normalize(vN),.45,1.,sunlight(vW,vN,.8),.3),1.); }"), part = (q: THREE.BufferGeometry, x: number, y: number, z: number) => { const m = new THREE.Mesh(q, iron); m.position.set(x, y, z); this.lantern!.add(m); }; part(new THREE.CylinderGeometry(0.02, 0.046, 0.026, 14), 0, 0.066, 0); part(new THREE.CylinderGeometry(0.046, 0.05, 0.018, 14), 0, -0.06, 0); for (let i = 0; i < 4; i++) part(new THREE.CylinderGeometry(0.0028, 0.0028, 0.12, 5), Math.cos(i * 1.571 + 0.6) * 0.041, 0.002, Math.sin(i * 1.571 + 0.6) * 0.041); part(new THREE.TorusGeometry(0.03, 0.0026, 6, 18), 0, 0.1, 0); }
    this.lantern.visible = false; this.actors.add(this.lantern); this.cast(0); this.dam(this.hud.done.includes("meadow"));
    this.profile(); this.p.set(PLACES.start[0], W.land.height(505, 560), PLACES.start[1]); this.sun(true);
    this.sound.start(); if (!skipFilm) this.sound.score(CUTS, 0); this.set({ phase: skipFilm ? "title" : "film", load: 1 }); this.listen(); this.last = performance.now(); this.raf = requestAnimationFrame(this.loop);
  }
  dispose() { this.dead = true; cancelAnimationFrame(this.raf); this.off.forEach((f) => f()); this.sound.stop(); this.film?.dispose(); }

  /* the wall of the climb, felt out with rays: how far east does the rock stand at each height? */
  private profile() { for (const K of this.crags) this.feel(K); }
  private feel(K: Crag) {
    const W = this.world, ray = new THREE.Raycaster(), rocks: THREE.Mesh[] = []; for (const o of W.propList()) if (/^rock_face|^boulder/.test(o.k)) { const m = new THREE.Mesh(W.geometryOf(o.k), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })); m.position.set(o.v[0], o.v[1], o.v[2]); m.scale.setScalar(o.v[3]); m.rotation.y = Math.atan2(o.v[5], o.v[4]); m.updateMatrixWorld(); rocks.push(m); }
    const y0 = W.land.height(K.x + (K === this.crags[0] ? 0 : 3), K.z); for (let i = 0; i <= 44; i++) { const y = y0 + 0.25 + i * 0.25; let x = K.x - 8; for (let q = K.x - 8; q < K.x + 4; q += 0.1) if (W.land.height(q, K.z) > y) x = q; ray.set(new V(K.x + 9, y, K.z), new V(-1, 0, 0)); const h = ray.intersectObjects(rocks, false)[0]; if (h && h.point.x > x) x = h.point.x; K.wall.push(x); }
    for (let k = 0; k < 3; k++) for (let i = 1; i < 44; i++) K.wall[i] = (K.wall[i - 1] + 2 * K.wall[i] + K.wall[i + 1]) / 4; K.y = y0;
  }
  private wallAt(y: number) { const K = this.K, t = clamp((y - K.y - 0.25) / 0.25, 0, 43.99), i = t | 0; return lerp(K.wall[i], K.wall[i + 1], t - i); }

  /* ---- input ---- */
  private off: (() => void)[] = [];
  private listen() {
    const c = this.canvas, on = <K extends keyof WindowEventMap>(t: Window | HTMLElement | Document, k: K, f: (e: WindowEventMap[K]) => void) => { t.addEventListener(k, f as EventListener); this.off.push(() => t.removeEventListener(k, f as EventListener)); };
    let drag: { id: number; x: number; y: number } | null = null;
    on(c, "pointerdown", (e) => { if (this.hud.phase !== "play") return; if (e.pointerType === "mouse" && e.button === 2) return; drag = { id: e.pointerId, x: e.clientX, y: e.clientY }; if (e.pointerType === "mouse") void Promise.resolve(c.requestPointerLock?.()).catch(() => {}); });
    on(window, "pointermove", (e) => { const lock = document.pointerLockElement === c; if (!lock && drag?.id !== e.pointerId) return; const dx = lock ? e.movementX : e.clientX - drag!.x, dy = lock ? e.movementY : e.clientY - drag!.y; if (drag) { drag.x = e.clientX; drag.y = e.clientY; } this.look(dx, dy, e.pointerType === "touch" ? 0.006 : 0.0024); });
    on(window, "pointerup", (e) => { if (drag?.id === e.pointerId) drag = null; });
  }
  look(dx: number, dy: number, k: number) { if (this.paused || this.hud.phase !== "play") return; const z = this.fov / lens(35); this.yaw -= dx * k * z; this.pitch = clamp(this.pitch - dy * k * z, -0.95, 0.75); }
  duck() { this.crouch = !this.crouch; }
  /** seconds off the ground (0 = standing), climb speed, the crouch before the leap, the bend after it, where it began, which jump it is and how far its clip has come */
  private air = 0; private up = 0; private wind = 0; private bent = 0; private from = new V(); private hop: Hop | null = null; private hopT = 0; private pace = 0; private roll = 0; private tilt = 0; private gaze = 0; private feet = 1; private was = new V(); private wasFace = 0; private ride = 0; private thick = 0; private rubbed = 0; private wake = new V();
  /** leap; in front of the fallen trunk or the rock it is the start of the climb instead */
  jump() {
    if (this.hud.phase !== "play" || this.act || this.going !== null || this.paused || this.air || this.wind > 0) return; if (this.grip) { this.grip = false; this.vel.set(this.lay.x * 2.6, 0, this.lay.z * 2.6); this.up = 2.4; this.air = 0.01; this.from.copy(this.p); this.sound.cloth(); return; } const o = this.offer(); if (o?.id === "vault" || o?.id === "climb") { this.use(); return; }
    if (this.wade(this.p.x, this.p.z) > 0.55) return; this.crouch = false; this.bent = 0; const at = this.ranger?.step ?? 0, far = (h: Hop) => Math.abs(((at - h.from! + 1.5) % 1) - 0.5); this.hop = Math.hypot(this.vel.x, this.vel.z) < 2.2 ? HOPS.stand : far(HOPS.left) < far(HOPS.right) ? HOPS.left : HOPS.right; this.wind = this.hop.go; this.hopT = this.hop.off - this.hop.go; this.sound.cloth();
  }
  private wade(x: number, z: number) { return Math.max(this.world.still(x, z) - this.world.land.height(x, z), this.brookDepth(x, z)); }
  /** what carries the feet: the ground, or a rock or log no higher than a step */
  private floor(x: number, z: number, step = STEP) { const h = this.world.land.height(x, z), t = this.world.topAt(x, z, this.p.y + TALL); return t > h && t < this.p.y + step ? t : h; }
  lamp() { if (this.C.lamp && this.hud.phase === "play") { this.set({ lamp: !this.hud.lamp }); this.sound.step(0.5, 2, 0.5); } }
  skip() { if (this.hud.phase === "film") { this.filmT = FILM_LENGTH; } }
  start() { this.sound.start(); this.sound.endScore(); this.set({ phase: "play", arriving: true }); this.card = 5; this.say(this.touch ? "Use the pad to walk, push it further to run, drag anywhere else to look" : "W A S D to walk, move the mouse to look, Shift to run, Space to jump", 9); }
  /** dip to black, then stand somewhere else in the valley */
  go(i: number) { this.going = i; this.sound.endScore(); this.controls.clear(); this.set({ caption: null, prompt: null, hint: null, arriving: false }); }
  again() { this.go(this.ch); }
  /** the pond stands or falls with the dam */
  private dam(whole: boolean) { this.pond = whole ? POND.full : POND.dry; this.world.mend(whole ? 3 : 0); }
  /** with nothing left to do here, the animals of the nearest part come out, unless the player would see it happen */
  private wander() { const d = CHAPTERS.map((_, i) => this.off_(i, this.p.x, this.p.z)), i = d.indexOf(Math.min(...d)); if (i !== this.zone && [...this.deer.filter((q) => q.mode !== "none").map((q) => [q.x, q.z]), ...(CHAPTERS[i].deer?.at ?? [])].every((q) => !near(this.p.x, this.p.z, q as number[], 45))) this.cast(i); }
  private cast(i: number) {
    const c = CHAPTERS[i]; this.zone = i; this.deer.forEach((d) => { d.mode = "none"; d.a.root.visible = false; }); const free = [...this.deer]; (c.deer?.at ?? []).forEach(([x, z, drink, stag], i) => { const k = free.findIndex((d) => d.stag === !!stag); if (k < 0) return; const d = free.splice(k, 1)[0]; Object.assign(d, { x, z, home: [x, z], yaw: 0.2 + i * 0.7, mode: "calm", t: i * 1.7, v: 0, drink: !!drink, seed: i }); d.a.root.position.y = 0; });
    for (const w of this.wolves) w.hide(); for (const r of this.ravens) r.hide();
    if (c.id === "gorge") this.ravens.slice(0, 3).forEach((r) => r.circle(290, 142, 246, 17)); if (c.id === "old") this.ravens[0]?.circle(500, 92, 360, 46);
    if (c.id === "raven") { const L = this.world.land, on: [number, number, number, number][] = [[316.6, 57.8, 0.96, 0.4], [325.4, 56.6, 0.78, -0.5], [318.4, 55.2, 0, 0.9]]; on.forEach(([x, z, up, yaw], i) => this.ravens[i]?.perch(x, L.height(x, z) + up, z, yaw)); this.ravens[3]?.circle(330, 214, 90, 40); }
  }
  private arrive(i: number) {
    const c = CHAPTERS[i], W = this.world, [x, z, yaw] = c.start; this.ch = i; this.going = null; this.act = null; this.vista = 0; this.watch = 0; this.hush = 0; this.wet = 0; this.ran = false; this.crouch = false; this.air = this.wind = this.bent = this.steep = this.hug = 0; this.grip = this.swims = false; this.hop = null; this.pace = 0; this.vel.set(0, 0, 0);
    /* whoever walked here stays where they stand */ if (!near(this.p.x, this.p.z, c.start, 6)) { this.p.set(x, W.land.height(x, z), z); this.yaw = yaw; this.face = this.shown = yaw; this.pitch = -0.04; } this.dam(c.id !== "meadow" && this.hud.done.includes("meadow")); const P = c.path; W.focus((P[0][0] + P[P.length - 1][0]) / 2, (P[0][1] + P[P.length - 1][1]) / 2, true);
    this.set({ chapter: i, step: 0, phase: "play", watching: 0, task: null, mood: "calm", lamp: !!c.lamp, arriving: true }); this.keep(); this.card = 5.5; this.cast(i); this.lk = 0; this.rain = c.light?.rain[0] ?? 0; this.sunFor = null; if (c.light) this.light(c.light, true); else this.sun(true); this.follow(0);
  }
  private keep() { try { localStorage.setItem(SAVE, JSON.stringify({ at: this.ch, done: this.hud.done, notes: this.hud.entries.map((e) => e.id) })); } catch { /* private window: the walk just is not remembered */ } }
  private say(hint: string, s = 5) { this.hintT = s; this.set({ hint }); }
  private learn(id: string) { if (this.hud.entries.some((e) => e.id === id)) return; this.set({ entries: [...this.hud.entries, NOTES[id]] }); this.sound.note(); this.keep(); }
  /** this goal is done: write down what it taught, then set up the next one */
  private complete() { const g = this.goal!; if (g.note) this.learn(g.note); if (g.say) this.say(g.say, 7); this.watch = this.hush = 0; this.set({ watching: 0, task: null }); this.next(this.hud.step + 1); if (this.goal) this.enter(); }
  private clear = 0; private night = 1;
  private enter() {
    const c = this.C.id, s = this.hud.step, W = this.wolves; if (c === "old" && s === 5) { const d = this.deer.find((q) => q.stag && q.mode !== "none"); if (d) { d.mode = "alert"; d.t = 0; } }
    if (c === "meadow") { if (s === 2 || s === 3 || s === 5) this.sound.thunder(); if (s === 3) W[0]?.run([[204, 398], [176, 392], [150, 390], [132, 384], [112, 390], [92, 398]], 3.1, 0, 3); if (s > 6) { this.world.mend(s - 6); this.sound.cloth(); this.sound.step(1.2, s === 9 ? 3 : 0, 1); } }
    if (c === "wolf") { if (s === 1) this.sound.howl(1); if (s === 4) { for (const d of this.deer) if (d.mode !== "none") { d.mode = "flee"; d.t = -d.seed * 0.3; } this.sound.hooves(); W.forEach((w, i) => w.run([[368, 300], [348, 317], [334, 330], [324, 334.5], [311, 337], [301, 350], [290, 372], [278, 400]], 3 + i * 0.05, 4.5 + i * 1.15)); } if (s === 5) this.ridge(); }
  }
  private ridge() { const [a, b, ...o] = this.wolves, L = this.world.land; a?.stand(408.6, L.height(408.6, 243.4) + 1.44, 243.4, [391, 256]); b?.stand(412.2, L.height(412.2, 246.4) + 0.1, 246.4, [391, 256]); for (const w of o) w.hide(); }
  /** everything that waits for the feet, the eyes or the patience of the player */
  private errand(dt: number, v: number) {
    const g = this.goal; if (!g) return; const here = near(this.p.x, this.p.z, g.at, g.r ?? 3);
    if (here && g.hint && this.hintT <= 0 && !(g.kind === "watch" && this.watch > 0)) this.say(this.touch ? g.hint.replace("Press C", "Press Crouch").replace("Press L", "Press Lamp").replace("Hold F or the right mouse button", "Hold Watch") : g.hint, 4);
    if ((g.kind === "reach" && here) || (g.kind === "climb" && this.p.y > this.crags[1].y + 9.5 && near(this.p.x, this.p.z, g.at, 16))) this.complete(); else if (g.kind === "dark" && !this.hud.lamp) this.complete();
    else if (g.kind === "still") { const pass = g.see === "wolves", ready = !pass || this.wolves.some((w) => w.here); this.hush = clamp(this.hush + (here && v < 0.12 ? (ready ? dt : 0) : -2 * dt), 0, g.secs ?? 3); this.set({ watching: Math.max(0.02, Math.round((this.hush / (g.secs ?? 3)) * 20) / 20), task: v < 0.12 ? "Hold still" : "They notice you when you move" }); if (this.hush >= (g.secs ?? 3)) this.complete(); }
    else if (g.kind === "watch" && g.see === "wolves" && this.C.id === "meadow" && this.wolves[0]?.done && !this.wolves[0].here) this.enter();
  }
  private next(step: number) { if (this.hud.step >= step) return; this.set({ step }); this.sound.note(); const { id, goals } = this.C; if (step >= goals.length) { this.set({ done: [...this.hud.done.filter((d) => d !== id), id] }); this.keep(); } }

  private offer(): { id: string; text: string; i?: number } | null {
    if (this.act || this.air || this.grip || this.going !== null) return null; const { x, z } = this.p, s = this.hud.step, g = this.goal;
    if (g && (g.kind === "use" || g.kind === "vista") && near(x, z, g.at, g.r ?? 3)) return { id: g.kind, text: g.prompt! }; if (this.crag()) return { id: "climb", text: "Climb the rock" };
    if (!this.ch && s <= 1 && near(x, z, PLACES.prints, 2.4)) return { id: "print", text: "Read the prints" };
    if (near(x, z, PLACES.trunk, 4) && this.trunkSide() !== null) return { id: "vault", text: "Climb over" };
    // where a story begins: nobody has to take it, and taking it brings its hour
    const i = CHAPTERS.findIndex((c, i) => near(x, z, c.start, 4) && (i !== this.ch || !this.C.goals[s])); return i < 0 ? null : { id: "begin", text: `${CHAPTERS[i].name}, ${CHAPTERS[i].time}`, i };
  }
  private crag() { return this.crags.find((c) => near(this.p.x, this.p.z, c.foot, 2.5) && this.p.y < c.y + 1.5); }
  private trunkSide() { const n = this.world.trunk, d = (this.p.x - n.x) * n.nx + (this.p.z - n.z) * n.nz, a = Math.abs((this.p.x - n.x) * n.nz - (this.p.z - n.z) * n.nx); return a < 3.2 && Math.abs(d) < 3 ? Math.sign(d) || 1 : null; }
  use() {
    const o = this.offer(); if (!o || this.hud.phase !== "play") return;
    if (o.id === "use") { this.crouch = false; this.complete(); }
    if (o.id === "begin") this.go(o.i!);
    if (o.id === "print") { this.learn("print"); this.next(2); this.say("Wade across. The stones are slick, so walk.", 6); }
    if (o.id === "vault") { const n = this.world.trunk, s = this.trunkSide()!, to = new V(this.p.x - n.nx * s * 2.9, 0, this.p.z - n.nz * s * 2.9); to.y = this.world.land.height(to.x, to.z); this.face = Math.atan2(-n.nx * s, -n.nz * s); this.act = { kind: "vault", t: 0, from: this.p.clone(), to, h: 1.25 }; this.crouch = false; this.sound.cloth(); if (!this.ch) { if (!this.ran && this.hud.step <= 4) { this.ran = true; this.bolt(); } this.next(4); } }
    if (o.id === "climb") { this.K = this.crag()!; this.act = { kind: "climb", t: 0, from: this.p.clone(), to: this.p.clone(), h: 0 }; this.crouch = false; this.face = -Math.PI / 2; if (!this.ch && this.K === this.crags[0]) this.next(5); this.say(this.touch ? "Push the pad up to climb, down to come back" : "Hold W to climb, S to come down", 5); }
    if (o.id === "vista") { this.vista = 0; this.crouch = false; this.set({ phase: "vista", prompt: null, hint: null }); }
  }
  /** two hinds cross the trail in the mist */
  private bolt() { const q = this.deer.filter((d) => !d.stag && !d.drink && d.mode !== "none"); q.forEach((d, i) => { d.mode = "flee"; d.t = -0.5 * i; d.x = 463 + i * 2.6; d.z = 499 + i * 2.2; d.yaw = 0.15; }); this.sound.hooves(); }

  /* ---- each frame ---- */
  private loop = (now: number) => {
    if (this.dead) return; this.raf = requestAnimationFrame(this.loop); const dt = Math.min(Math.max(now - this.last, 0) / 1000, 0.066); this.last = now; if (this.stepOnly) return; this.tick(this.paused ? 0 : dt);
    this.fpsN++; if (now - this.fpsT > 1500) { const f = (this.fpsN * 1000) / (now - this.fpsT), Q = this.sharp; this.fpsN = 0; this.fpsT = now; if (document.visibilityState === "visible") pace(Q, f, this.hud.phase === "film" ? 0 : Math.max(1, Math.min(window.devicePixelRatio || 1, 2) / 1.5)); this.film.scale = Q.scale; this.world.quality = Math.min(1, Math.sqrt(Q.scale)); }
    this.seenN++; if (now - this.seenT > 500) { this.set({ fps: Math.round((this.seenN * 1000) / (now - this.seenT)) }); this.seenN = 0; this.seenT = now; }
  };
  tick(dt: number) {
    this.clock += dt; const u = this.world.u; u.uTime.value = this.clock; const F = this.film, L = F.look, w = this.canvas.clientWidth || 1, h = this.canvas.clientHeight || 1, dpr = Math.min(window.devicePixelRatio || 1, 1.5) * F.scale; F.size(Math.max(2, Math.round(w * dpr)), Math.max(2, Math.round(h * dpr))); this.cam.aspect = w / h;
    if (this.hud.phase === "film") { this.filmT += dt; const done = intro(this, this.filmT); if (done) { this.set({ phase: "title", caption: null }); this.sun(true); } }
    if (this.hud.phase === "play" && this.going === null) this.walk(dt); else if (this.ranger && !this.act) this.pose(dt, 0);
    if (this.hud.phase !== "film") this.thin = damp(this.thin, this.controls.held("watch") && this.hud.phase === "play" ? 0.3 : 1, 3, dt); this.herd(dt); const held = this.goal?.kind === "still" && this.hush <= 0 && Math.hypot(this.vel.x, this.vel.z) > 0.3; for (const w of this.wolves) w.tick(dt, held && this.C.id === "wolf"); for (const r of this.ravens) r.tick(dt); if (this.C.light) this.light(this.C.light, false, dt); else this.sun(false, dt); this.carry(dt); if (this.hud.phase === "vista") this.sweep(dt, this.goal!.view!, this.goal!.at); else if (this.hud.phase !== "film") this.follow(dt); this.waters(); if (!this.C.goals[this.hud.step]) this.wander();
    if (this.hintT > 0 && (this.hintT -= dt) <= 0) this.set({ hint: null });
    if (this.card > 0 && (this.card -= dt) <= 0) this.set({ arriving: false }); const fade = this.going !== null ? 0 : this.hud.phase === "film" ? L.fade : 1; L.fade = damp(L.fade, fade, this.going !== null ? 6 : 3, dt); if (this.going !== null && L.fade < 0.02) this.arrive(this.going); if (this.hud.phase !== "film") this.world.focus(this.p.x, this.p.z); L.bars = damp(L.bars, this.hud.phase === "play" ? 0 : 1, 2.5, dt);
    (u.uPush.value as THREE.Vector4).set(this.p.x, this.p.y, this.p.z, 1); this.wake.lerp(this.p, 1 - Math.exp(-3.2 * dt)); if (this.wake.distanceTo(this.p) > 2.5) this.wake.copy(this.p); (u.uWake.value as THREE.Vector4).set(this.wake.x, this.wake.y, this.wake.z, 0.09); { const a = this.foot("foot_l"), b = this.foot("foot_r"), on = this.act ? 0 : 0.17; (u.uLegL.value as THREE.Vector4).set(a.x, a.y - 0.1, a.z, on); (u.uLegR.value as THREE.Vector4).set(b.x, b.y - 0.1, b.z, on); } this.ranger?.tick(dt); this.plant(dt); F.body.copy(this.ranger?.root.position ?? this.p); for (const d of this.deer) d.a.mixer.update(dt);
    this.sound.tick(dt, this.world.listen(this.cam), this.sunAlt, this.rain, !!this.C.light?.stars); (u.uWind.value as THREE.Vector4).z = 0.2 + 0.42 * this.sound.gust + 0.22 * this.rain; this.cam.updateProjectionMatrix(); F.draw(this.cam, this.hud.phase === "film" ? this.seen : this.p);
    this.set({ minutes: Math.round(this.ch ? lerp(this.C.clock[0], this.C.clock[1], this.lk) : 340 + clamp((this.sunAlt - 3.4) / 12.1, 0, 1) * 72), x: Math.round(this.p.x * 2) / 2, z: Math.round(this.p.z * 2) / 2, heading: Math.round((((Math.PI - this.yaw) * 180) / Math.PI / 5)) * 5 });
  }

  /** the still water nearest the hiker is the one that mirrors, and the fall blows its spray only where it can be seen */
  private waters() { const W = this.world, { x, y, z } = this.p, pond = x > 60 && x < 232 && z > 320 && z < 560, s = W.u.uSpray.value as THREE.Vector4; W.pond.position.y = this.pond; W.level = pond ? this.pond : LAKE; W.mirrors = pond || (y < 40 && z > 430); s.w = near(x, z, [s.x, s.z], 170) ? 1 : 0; }

  private walk(dt: number) {
    const L = this.world.land, K = this.controls, a = this.act, go = K.move(), turn = K.look(), mx = go.x, mz = -go.y; if (turn.x || turn.y) this.look(turn.x * dt, turn.y * dt, 2.4);
    const offer = this.offer(); this.set({ prompt: offer?.text ?? null });
    if (a) { this.moveAct(dt, mz); return; }
    const watching = K.held("watch"), len = Math.hypot(mx, mz), run = K.held("run"), brook = this.brookDepth(this.p.x, this.p.z), wade = this.wade(this.p.x, this.p.z), fly = this.air > 0;
    if (run && len > 0.2) this.crouch = false; let top = this.crouch ? 0.95 : run ? 4.4 : 1.6; if (watching) top = 0.5; if (wade > 0.12) top = Math.min(top, this.swims ? (run ? 2 : 1.2) : lerp(run ? 3.6 : 1.9, 0.9, clamp(wade / 0.9, 0, 1))); this.thick = damp(this.thick, fly ? 0 : this.world.brush(this.p.x, this.p.z), 7, dt); top *= 1 - (run ? 0.28 : 0.45) * this.thick; if ((this.bent -= dt) > 0) top *= 0.25; if (this.wind > 0 && this.hop === HOPS.stand) top *= 0.4;
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw), wish = new V((s * mz - c * mx) * top, 0, (c * mz + s * mx) * top); if (this.tight > 0.95) { /* no way between these two: a few steps back and round */ this.round = 0.9; this.side_ = -this.side_; this.tight = 0; } if ((this.round -= dt) > 0) wish.applyAxisAngle(new V(0, 1, 0), 1.9 * this.side_); const grip = fly ? (len ? 1.2 : 0.2) : len ? (run ? 4.5 : 7) : Math.hypot(this.vel.x, this.vel.z) > 2.4 ? 5 : 9; this.vel.x = damp(this.vel.x, wish.x, grip, dt); this.vel.z = damp(this.vel.z, wish.z, grip, dt);
    if (this.grip) { this.scramble(dt, wish.x, wish.z, len > 0.15, run); this.tell(dt, 0, brook, watching); return; }
    let x = this.p.x + this.vel.x * dt, z = this.p.z + this.vel.z * dt; const x0 = this.p.x, z0 = this.p.z;
    /* the foot asks at a step's height, the shoulders at the hips' */ const over = (px: number, pz: number, h = STEP) => this.world.topAt(px, pz, this.p.y + TALL) > this.p.y + h, held = over(this.p.x, this.p.z), /* a log's side rises faster than the body does: that is a step still being taken, not a body in stone */ sunk = over(this.p.x, this.p.z, 0.75), wall = (px: number, pz: number) => { const l = Math.hypot(px - this.p.x, pz - this.p.z) || 1, ux = ((px - this.p.x) / l) * 0.2, uz = ((pz - this.p.z) / l) * 0.2; return over(px + ux, pz + uz) || over(px + ux - uz * 0.6, pz + uz + ux * 0.6, 1) || over(px + ux + uz * 0.6, pz + uz - ux * 0.6, 1); };
    const bad = (px: number, pz: number) => !held && wall(px, pz);
    const stone = bad(x, z); if (stone && (held || !wall(x, z))) { if (!bad(x, this.p.z)) z = this.p.z; else if (!bad(this.p.x, z)) x = this.p.x; else { x = this.p.x; z = this.p.z; this.vel.multiplyScalar(0.5); } }
    else if (bad(x, z)) { /* a rock: go round it whichever way is nearer */ const mx_ = x - this.p.x, mz_ = z - this.p.z; let ok = false; for (const a of [0.45, -0.45, 0.9, -0.9, 1.35, -1.35]) { const c_ = Math.cos(a), s_ = Math.sin(a), px = this.p.x + (mx_ * c_ - mz_ * s_) * c_, pz = this.p.z + (mx_ * s_ + mz_ * c_) * c_; if (!bad(px, pz)) { x = px; z = pz; ok = true; break; } } if (!ok) { x = this.p.x; z = this.p.z; this.vel.multiplyScalar(0.5); } }
    if (sunk) { /* inside the stone, whatever brought him there: out by the shortest way */ const to = this.clearing(); if (to) { const dx = to[0] - this.p.x, dz = to[1] - this.p.z, l = Math.hypot(dx, dz) || 1, s = Math.min(l, 3.5 * dt); x = this.p.x + (dx / l) * s; z = this.p.z + (dz / l) * s; this.vel.set(0, 0, 0); } }
    for (const o of this.world.near(x, z)) { const dx = x - o.x, dz = z - o.z, d = Math.hypot(dx, dz) || 1, /* caught between two trunks he turns his shoulders */ r = o.r + 0.3 - 0.26 * clamp(this.tight * 2 - 0.6, 0, 1); if (d < r) { x = o.x + (dx / d) * r; z = o.z + (dz / d) * r; /* straight at it: round it, on the side he is nearer to */ const into = -(dx * wish.x + dz * wish.z) / d, s = (dx * wish.z - dz * wish.x < 0 ? -1 : 1) * 0.7 * dt; if (into > 0.85 * Math.hypot(wish.x, wish.z)) { x += (-dz / d) * into * s; z += (dx / d) * into * s; } } }
    { const n = this.world.trunk, q = (px: number, pz: number) => (px - n.x) * n.nx + (pz - n.z) * n.nz, al = (x - n.x) * -n.nz + (z - n.z) * n.nx, was = q(this.p.x, this.p.z), is = q(x, z), side = was < 0 ? -1 : 1; if (Math.abs(al) < 3.4 && is * side < 0.85 && !fly) { x += n.nx * (0.85 * side - is); z += n.nz * (0.85 * side - is); /* walked into: over it */ if (-side * (wish.x * n.nx + wish.z * n.nz) > 0.7 * top && this.offer()?.id === "vault") { this.use(); return; } } }
    /* the land itself ends 2.4 km out */ x = clamp(x, 320 - EDGE, 320 + EDGE); z = clamp(z, 320 - EDGE, 320 + EDGE);
    // too steep for the feet, or a rock there is no way round: up it with the hands
    if (len > 0.15 && !sunk) { const w = Math.hypot(wish.x, wish.z), ux = wish.x / w, uz = wish.z / w, under = this.ground(this.p.x, this.p.z), /* on top of a rock the slope beneath it does not count */ on = this.p.y - under > STEP ? 0 : (this.ground(this.p.x + ux * 0.5, this.p.z + uz * 0.5) - under) / 0.5; if (fly ? L.height(x, z) > this.p.y + STEP : (this.steep = Math.abs(on) > 1.2 ? this.steep + dt : Math.hypot(x - x0, z - z0) < 0.25 * w * dt && stone ? this.steep + dt / 3 : 0) > 0.12) { this.seize(ux, uz); this.tell(dt, 0, brook, watching); return; } } else if (fly && L.height(x, z) > this.p.y + STEP) { x = x0; z = z0; }
    this.tight = clamp(this.tight + (len > 0.15 && Math.hypot(x - this.wake.x, z - this.wake.z) < 0.08 * Math.hypot(wish.x, wish.z) ? dt : -0.7 * dt), 0, 1);
    /* the legs go as fast as the ground passes, so against a rock he stands */ const v = (this.pace = damp(this.pace, Math.min(Math.hypot(this.vel.x, this.vel.z), Math.hypot(x - this.p.x, z - this.p.z) / Math.max(dt, 1e-4)), 18, dt)), foot = Math.max(this.floor(x, z, held && !sunk ? 0.75 : STEP), this.afloat(x, z)); this.swims = !this.air && this.wade(x, z) > SWIM - 0.04;
    if (this.wind > 0 && (this.wind -= dt) <= 0) { this.air = dt; this.up = this.hop?.up ?? 2.85; this.from.copy(this.p); this.sound.step(0.9, this.soil(wade), 1); this.sound.rustle(this.thick); }
    if (this.air > 0) { this.air += dt; this.up -= 9.81 * dt; const y = this.p.y + this.up * dt; if (y <= foot && this.up < 0) this.touch_(x, z); this.p.set(x, this.air ? y : Math.max(y, foot - 0.12), z); }
    else if (this.p.y - foot > 0.6) { this.air = dt; this.up = 0; this.hop = null; this.from.copy(this.p); this.p.set(x, this.p.y, z); } else this.p.set(x, damp(this.p.y, foot, 14, dt), z);
    if (!this.air && (this.rubbed += v * dt * this.thick) > 0.2) { this.rubbed = 0; this.sound.rustle(this.thick * clamp(v / 2.5, 0.25, 1)); } if (v > 0.15) { const want = Math.atan2(this.vel.x, this.vel.z); this.face += Math.atan2(Math.sin(want - this.face), Math.cos(want - this.face)) * (1 - Math.exp(-9 * dt)); }
    this.pose(dt, v); this.steps(v, wade); this.tell(dt, v, brook, watching);
  }
  /** the story moves with the feet */
  private tell(dt: number, v: number, brook: number, watching: boolean) {
    const { x, z } = this.p; if (near(x, z, [321, 58], 9)) this.ravens.forEach((r) => r.sitting && r.up()); if (this.ch) { this.errand(dt, v); if (this.hud.phase === "play") this.observe(dt, watching); return; }
    const st = this.hud.step; if (st === 0 && near(x, z, PLACES.prints, 5.5)) this.next(1); if (st <= 2 && brook > 0.05) { this.wet += dt * v; if (this.wet > 1.4 && !this.hud.entries.some((e) => e.id === "water")) this.learn("water"); } if (st <= 2 && near(x, z, [488.6, 537.9], 3.2) && brook < 0.02) this.next(3); if (st === 3 && this.p.x < 464) this.next(4); if (st === 4 && near(x, z, PLACES.hide, 7) && this.hintT <= 0 && this.watch === 0) this.say(this.touch ? (this.crouch ? "Hold Watch and keep the deer in view" : "Crouch in the ferns, then hold Watch") : this.crouch ? "Hold F or the right mouse button to watch" : "Press C to crouch in the ferns, then hold F to watch", 4); if (this.p.y > 24.5 && near(x, z, PLACES.top, 9)) this.next(6); if (st === 6 && near(x, z, PLACES.look, 3.4)) { this.next(7); this.say("The herd has gone up into the old forest, north of the lake. Go where you like: the map shows where each story begins.", 11); }
    this.observe(dt, watching);
  }
  /** the height at which a body floats here, and the ground as the hands and feet find it */
  private afloat(x: number, z: number) { const d = this.wade(x, z); return d > SWIM ? this.world.land.height(x, z) + d - SWIM : -1e9; }
  private ground(x: number, z: number) { return Math.max(this.world.land.height(x, z), this.afloat(x, z)); }
  private grip = false; private swims = false; private steep = 0; private tight = 0; private tip = 0; private over = 1; private told = false; private round = 0; private side_ = 1; private hug = 0; private roof = 0; private lip = false; private lay = new V(0, 1, 0); private reach = 0; private lift = 0;
  private seize(ux: number, uz: number) { this.grip = true; this.steep = this.air = this.wind = this.bent = this.reach = 0; this.hop = null; this.crouch = this.swims = false; this.vel.set(0, 0, 0); this.lay.set(-ux, 0.6, -uz).normalize(); this.ride = this.p.y; this.sound.cloth(); if (!this.told) { this.told = true; this.say(this.touch ? "Keep pushing the pad to climb. Jump lets go" : "Keep walking to climb. Space lets go", 5); } }
  /** hands and feet on steep rock, up, down or across it, for as long as it is too steep to stand */
  private scramble(dt: number, wx: number, wz: number, go: boolean, run: boolean) {
    const top = (x: number, z: number) => Math.max(this.ground(x, z), this.world.topAt(x, z, this.p.y + TALL)), P = this.p, w = Math.hypot(wx, wz) || 1, ux = wx / w, uz = wz / w, rise = (d: number) => top(P.x + ux * d, P.z + uz * d) - P.y, c = run ? 1.8 : 1.15, e = 0.4, at = top(P.x, P.z), q = (x: number, z: number) => clamp(top(x, z), P.y - 1.4, P.y + 1.4), gx = (q(P.x + e, P.z) - q(P.x - e, P.z)) / (2 * e), gz = (q(P.x, P.z + e) - q(P.x, P.z - e)) / (2 * e), g = Math.hypot(gx, gz); let up = 0;
    /* a roof of rock over the head: hand over hand back to its lip, then up the outside. 5 s at most, so nothing can hold him */ const W = this.world, roof = W.topAt(P.x, P.z, P.y + TALL), under = go && this.roof < 5 && roof > P.y + 0.35 && roof > Math.max(W.topAt(P.x, P.z, P.y + 0.2), this.ground(P.x, P.z)), bx = P.x - ux * 1.5 * c * dt, bz = P.z - uz * 1.5 * c * dt; const lip = go && !under && this.lip && W.topAt(P.x + ux * 0.2, P.z + uz * 0.2) > P.y + 0.3; this.lip = under || lip; this.roof = Math.max(0, this.roof + (under ? dt : lip ? 0 : -dt / 8));
    if (under && this.ground(bx, bz) < P.y + 0.35) { P.x = bx; P.z = bz; up = 1; }
    else if (lip) { P.y += c * dt; up = 1; }
    else if (go) {
      const s = (top(P.x + ux * 0.25, P.z + uz * 0.25) - at) / 0.25, k = (c * dt) / Math.hypot(1, Math.min(Math.abs(s), 6)); let x = clamp(P.x + ux * k, 320 - EDGE, 320 + EDGE), z = clamp(P.z + uz * k, 320 - EDGE, 320 + EDGE); for (const o of this.world.near(x, z)) { const dx = x - o.x, dz = z - o.z, d = Math.hypot(dx, dz), r = o.r + 0.3; if (d < r) { x = o.x + (dx / (d || 1)) * r; z = o.z + (dz / (d || 1)) * r; } }
      const to = top(x, z), dy = to - P.y; up = Math.sign(s) || 1; if (dy > 0.35 || (dy < -0.9 && rise(0.12) > 0.35)) /* the wall is a hand away, however short this frame's step is */ P.y += c * dt; else if (dy < -0.9) { /* over the edge of a rock: let go */ this.grip = false; P.x = x; P.z = z; return; } else { P.x = x; P.z = z; P.y += clamp(dy, -1.6 * c * dt, 1.3 * c * dt); }
      if ((this.reach += dt * c) > 0.75) { this.reach = 0; this.sound.step(0.6, 2, 0.8); }
      // flat enough ahead to stand up again
      if (Math.abs(rise(0)) < 0.2 && g < 1.5 && rise(0.3) < 0.3 && rise(0.6) < 0.5 && rise(0.6) > -0.55) this.grip = false;
    } else P.y = damp(P.y, Math.max(at, P.y - 0.2), 6, dt);
    if (!go && g < 0.85 && Math.abs(P.y - at) < 0.2) this.grip = false;
    if (g > 0.3) this.lay.lerp(new V(-gx, 1, -gz).normalize(), 1 - Math.exp(-7 * dt)).normalize(); this.face = Math.atan2(-this.lay.x, -this.lay.z); this.pace = 0; this.turn(dt);
    this.hug = damp(this.hug, 1, 8, dt); this.ranger?.play(go ? "climb" : "climb_idle", 0.25, false, go ? (up * c) / 0.45 / 1.6 : 1); this.rest(); if (!this.grip) this.vel.set(ux * 0.8, 0, uz * 0.8);
  }
  /** the body lies along the rock: the wall of the clip stands 0.4 m before it, and the hands press in a little */
  private rest() { const R = this.ranger; if (!R) return; R.root.position.copy(this.p).addScaledVector(this.lay, 0.3 * this.hug); R.root.position.y += this.lift; R.root.rotation.set(0, this.shown, 0); R.root.rotateX((Math.PI / 2 - Math.acos(clamp(this.lay.y, 0, 1))) * this.hug); }
  /** the feet come down */
  private touch_(x: number, z: number) { const hit = -this.up, wet = this.wade(x, z); this.air = 0; if (this.hop) this.hopT = this.hop.down; this.bent = hit > 6 || (this.hop !== HOPS.left && this.hop !== HOPS.right) ? (hit > 6 ? 0.6 : 0.34) : 0; if (hit > 6) this.hop = null; if (this.bent) this.vel.multiplyScalar(0.35); this.shake = clamp(hit / 4, 0.4, 1.4); this.stepped = 0; this.sound.step(1.5, this.soil(wet), 1.2); this.sound.rustle(this.world.brush(x, z)); if (wet > 0.04) this.world.drop(x, z, 1.4); }
  private soil(wade: number) { const { x, z } = this.p; return wade > 0.04 ? 1 : this.off_(2, x, z) < 15 || this.off_(5, x, z) < 25 || this.world.topAt(x, z, this.p.y + TALL) > this.world.land.height(x, z) ? 2 : this.world.land.trail(x, z) < 1 ? 3 : 0; }
  /** metres from the trail of one part */
  private off_(i: number, x: number, z: number) { const P = CHAPTERS[i].path; let d = 1e9; for (let i = 0; i < P.length - 1; i++) { const [a, b] = [P[i], P[i + 1]], ux = b[0] - a[0], uz = b[1] - a[1], t = clamp(((x - a[0]) * ux + (z - a[1]) * uz) / (ux * ux + uz * uz), 0, 1); d = Math.min(d, Math.hypot(x - a[0] - ux * t, z - a[1] - uz * t)); } return d; }
  /** the nearest ground with no stone over it and no cliff under it */
  private clearing(): [number, number] | null { const L = this.world.land; for (let r = 0.3; r < 9; r += 0.3) for (let i = 0; i < 20; i++) { const a = this.face + i * 0.314 * (i % 2 ? 1 : -1), x = this.p.x + Math.sin(a) * r, z = this.p.z + Math.cos(a) * r, y = L.height(x, z); if (Math.abs(y - this.p.y) < 0.5 + r * 0.9 && this.world.still(x, z) - y < 0.9 && this.world.topAt(x, z, y + TALL) < y + STEP * 0.8 && Math.abs(L.height(x + 0.3, z) - L.height(x - 0.3, z)) + Math.abs(L.height(x, z + 0.3) - L.height(x, z - 0.3)) < 1) return [x, z]; } return null; }
  brookDepth(x: number, z: number) { const b = this.world.brookY(x, z); return b === null ? 0 : b - this.world.land.height(x, z); }
  private moveAct(dt: number, push: number) {
    const a = this.act!, R = this.ranger; a.t += dt; this.vel.set(0, 0, 0);
    if (a.kind === "vault") { const T = 1.5, t = clamp(a.t / T, 0, 1), e = smoothstep(t, 0.12, 0.95); this.p.lerpVectors(a.from, a.to, e); this.p.y = lerp(a.from.y, a.to.y, e) + a.h * Math.sin(Math.PI * clamp((t - 0.05) / 0.9, 0, 1)) ** 0.8 * 0.92; R?.play(t < 0.55 ? "mantle" : "land", 0.18, true, 1.2); this.turn(dt); if (t >= 1) { this.act = null; this.sound.step(1, 0, 1.4); this.shake = 0.5; } }
    if (a.kind === "climb") { const K = this.K, top = K.y + (K === this.crags[1] ? 10.4 : 8.6), y = this.p.y + push * dt * 0.8; if (push < 0 && y < K.y + 0.1) { this.act = null; this.p.set(this.wallAt(K.y + 1) + 1.2, 0, K.z + 0.2); this.p.y = this.world.land.height(this.p.x, this.p.z); return; } const e = Math.min(1, a.t * 2.5); this.p.set(damp(this.p.x, this.wallAt(clamp(y + 1, K.y, top)) + 0.4, 8 * e, dt), y, damp(this.p.z, K.z + Math.sin(y * 0.9) * 0.35, 5, dt)); this.face = -Math.PI / 2; this.turn(dt); R?.play(Math.abs(push) > 0.1 ? "climb" : "climb_idle", 0.25, false, Math.abs(push) > 0.1 ? (push * 0.8) / 0.45 : 1); if (Math.abs(push) > 0.1 && (this.stepped += dt) > 0.62) { this.stepped = 0; this.sound.step(0.6, 2, 0.8); }
      const ledge = this.world.land.height(this.p.x - 0.72, this.p.z); if (this.p.y > K.y + 5 && this.p.y >= ledge - 1) { const to = new V(this.p.x - 0.72, ledge, this.p.z); this.act = { kind: "top", t: 0, from: this.p.clone(), to, h: 0 }; } }
    if (a.kind === "top") { const t = clamp(a.t / 1.3, 0, 1), i = Math.min(12, (t * 13) | 0), f = t * 13 - i, up = lerp(PULL[i][0], PULL[i + 1][0], f), on = lerp(PULL[i][1], PULL[i + 1][1], f); this.p.x = lerp(a.from.x, a.to.x, on); this.p.y = lerp(a.from.y, a.to.y, up); R?.play("mantle", 0.12, true); this.turn(dt); if (t >= 1) { this.act = null; if (this.goal?.kind === "climb") this.complete(); else if (!this.ch && this.K === this.crags[0] && this.hud.step < 7) { this.next(6); this.say("Walk to the edge and look out", 6); } } }
    if (R) { R.root.position.copy(this.p); R.root.rotation.y = this.shown; }
  }
  private shown = 4.4; private turn(dt: number) { this.shown += Math.atan2(Math.sin(this.face - this.shown), Math.cos(this.face - this.shown)) * (1 - Math.exp(-10 * dt)); }
  private pose(dt: number, v: number) {
    const R = this.ranger; this.turn(dt); if (!R) { if (!this.stub) { this.stub = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 1.2), this.world.mat("void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vUv=uv; vC=vI=vec4(1.); gl_Position=projectionMatrix*viewMatrix*w; }", "void main(){ gl_FragColor=pack(lit(vec3(.045,.05,.03),normalize(vN),.95,.7,sunlight(vW,vN,.8),.03),1.); }")); this.actors.add(this.stub); } this.stub.position.set(this.p.x, this.p.y + (this.crouch ? 0.5 : 0.9), this.p.z); return; }
    this.hug = damp(this.hug, 0, 7, dt); /* stretched out, a swimmer lies higher */ this.lift = damp(this.lift, this.swims ? (v > 0.25 ? 0.22 : -0.06) : 0, 5, dt); this.rest(); const h = this.hop;
    if (h) {
      const T = (2 * h.up) / G, late = this.air - T; this.hopT = this.wind > 0 ? h.off - this.wind : this.air ? h.off + (h.down - h.off) * clamp(this.air / T, 0, 1) : this.hopT + dt;
      // a drop at the end of it, the pace of someone who walks on, or the end of the clip
      if (this.air && late > 0.25) this.hop = null; else if (this.wind <= 0 && !this.air && (this.hopT >= h.end || (h.to === undefined ? this.hopT > h.down + 0.3 && v > 0.5 : v < 2))) { this.hop = null; if (h.to !== undefined && v >= 2) { R.move(dt, v, false, 0.2, h.to); return; } } else { R.hold(h.clip, this.hopT, h.to === undefined ? 0.24 : 0.18); return; }
    }
    if (this.swims) R.play(v > 0.25 ? "swim" : "swim_idle", 0.45, false, v > 0.25 ? clamp(v / 1.1, 0.6, 1.5) : 1); else if (this.air > 0.12) R.play("fall", 0.3); else if (this.bent > 0) R.play("land", 0.08, true, 1); else R.move(dt, v, this.crouch);
  }
  private foot(n: string) { return this.ranger?.bones.get(n)?.getWorldPosition(new V()) ?? this.p; }
  /** after the clip: feet on the ground they are over, weight into the turn, the start and the hill, eyes where the player looks */
  private plant(dt: number) {
    const R = this.ranger; if (!R) return; const free = !this.act && !this.air && !this.grip && !this.swims, v = Math.hypot(this.vel.x, this.vel.z), a = Math.sin(this.shown), b = Math.cos(this.shown), L = this.world.land, d = dt > 0 ? 1 / dt : 0, ahead = ((this.vel.x - this.was.x) * a + (this.vel.z - this.was.z) * b) * d, spin = Math.atan2(Math.sin(this.shown - this.wasFace), Math.cos(this.shown - this.wasFace)) * d, hill = v > 0.3 ? clamp((L.height(this.p.x + a * 0.6, this.p.z + b * 0.6) - L.height(this.p.x - a * 0.6, this.p.z - b * 0.6)) / 1.2, -0.7, 0.7) : 0;
    this.was.copy(this.vel); this.wasFace = this.shown; this.tilt = damp(this.tilt, free ? clamp((ahead / G) * 0.5, -0.12, 0.14) + hill * 0.24 + /* a runner leans into his run */ clamp(v - 2, 0, 3) * 0.022 : 0, 6, dt); this.roll = damp(this.roll, free ? clamp((v * spin) / G, -1, 1) * 0.17 : 0, 6, dt); this.feet = damp(this.feet, free ? 1 : 0, free ? 14 : 24, dt);
    const side = Math.atan2(Math.sin(this.yaw - this.shown), Math.cos(this.yaw - this.shown)), calm = this.act || this.hud.phase !== "play" ? 0 : Math.abs(side) > 2.2 ? 0 : v > 2.3 ? 0.35 : 0.7; this.gaze = damp(this.gaze, clamp(side, -1.15, 1.15) * calm, 4, dt);
    if (this.act || this.grip || this.swims || this.hug > 0.25) { this.feet = 0; return; } R.stand(dt, this.feet, (x, z) => this.floor(x, z), this.tilt, this.roll, this.gaze, clamp(-this.pitch, -0.35, 0.35) * calm * 0.8, clamp(v, 0, 1) * 0.8);
  }
  private steps(v: number, wade: number) { if (v < 0.3 || this.air) return; if (this.swims) { if ((this.reach += v / 60) > 0.9) { this.reach = 0; this.sound.step(0.8, 1, 0.8); this.world.drop(this.p.x, this.p.z, 1.1); } return; } if (this.ranger?.landed) { this.sound.step(this.crouch ? 0.3 : v > 2.2 ? 1.2 : 0.7, this.soil(wade), 1); if (this.world.still(this.p.x, this.p.z) - this.world.land.height(this.p.x, this.p.z) > 0.04) this.world.drop(this.p.x, this.p.z, 0.8); } }

  private observe(dt: number, on: boolean) {
    const g = this.goal, due = this.ch ? g?.kind === "watch" : this.hud.step <= 4, whom = this.ch && g?.see === "wolves" ? this.wolves.filter((w) => w.here) : this.deer.filter((d) => d.mode === "calm" || d.mode === "alert"), show = () => { if (due || !this.ch) this.set({ watching: due ? Math.round(this.watch * 20) / 20 : 0, task: g?.see === "wolves" ? "Keep it in view" : null }); };
    if (!on || !due || !whom.length) { this.watch = Math.max(0, this.watch - dt * 0.6); show(); return; }
    const f = new V(), e = new V(); this.cam.getWorldDirection(f); const seen = whom.some((d) => { const y = d instanceof Wolf ? d.a.root.position.y + 0.6 : this.world.land.height(d.x, d.z) + 1; return Math.hypot(d.x - this.p.x, d.z - this.p.z) < 75 && f.dot(e.set(d.x, y, d.z).sub(this.cam.position).normalize()) > Math.cos(0.12); }); if (seen) { this.watch = Math.min(1, this.watch + dt / (g?.secs ?? 4)); if (this.watch >= 1) { if (this.ch) { this.complete(); return; } this.learn("deer"); this.next(5); this.say("The rock above you has a view of the whole lake", 7); } } show();
  }

  private herd(dt: number) {
    const L = this.world.land, v = Math.hypot(this.vel.x, this.vel.z), play = this.hud.phase === "play"; let mood: Hud["mood"] = "calm"; let away = 0;
    const run = CHAPTERS[this.zone].deer?.flee ?? [398, 520], split = this.ran && !this.zone;
    for (const d of this.deer) {
      if (d.mode === "none") continue;
      const dx = this.p.x - d.x, dz = this.p.z - d.z, far = Math.hypot(dx, dz); d.t += dt; const noise = play ? (this.crouch ? 0.35 : v > 2.6 ? 2.4 : v > 0.3 ? 1 : 0.55) * (12 / Math.max(far, 1)) : 0; let want = "graze", goal = d.yaw, sp = 0;
      if (d.mode === "calm") { const c = (d.t + d.seed * 3.7) % 17; want = d.drink ? (c < 9.5 ? "drink" : c < 13 ? "look" : "graze") : c < 11 ? "graze" : c < 14.5 ? "look" : "walk"; if (want === "walk") { const hx = d.home[0] + Math.sin(d.t * 0.21 + d.seed * 2) * 3 - d.x, hz = d.home[1] - 2 + Math.cos(d.t * 0.17 + d.seed) * 2 - d.z; if (d.drink || Math.hypot(hx, hz) < 0.6) want = "graze"; else { goal = Math.atan2(hx, hz); sp = 0.95; } } if (d.drink) goal = d.seed % 2 ? 1 : -0.8; if (noise > 0.72) { d.mode = "alert"; d.t = 0; } }
      else if (d.mode === "alert") { mood = "listening"; want = "alert"; goal = Math.atan2(dx, dz) + (d.seed % 2 ? 0.5 : -0.4); if (noise > 1.25 || far < 7) { d.mode = "flee"; d.t = 0; for (const o of this.deer) if (o.mode !== "away" && o.mode !== "none" && o !== d) { o.mode = "flee"; o.t = -0.15 - o.seed * 0.12; } this.sound.hooves(); } else if (noise < 0.6 && d.t > 4) { d.mode = "calm"; d.t = 3; } }
      else if (d.mode === "flee") { if (d.t > 0) { want = "gallop"; const tx = split && d.z < 520 && !d.drink ? 462 : run[0], tz = split && d.z < 520 && !d.drink ? 538 : run[1]; goal = Math.atan2(tx - d.x, tz - d.z); const push = this.world.near(d.x + Math.sin(d.yaw) * 3, d.z + Math.cos(d.yaw) * 3).find((o) => Math.hypot(o.x - d.x - Math.sin(d.yaw) * 2.5, o.z - d.z - Math.cos(d.yaw) * 2.5) < 1.4); if (push) goal += 0.9; sp = 8.6; if (Math.hypot(tx - d.x, tz - d.z) < 5) { if (tx === 462) { d.mode = "calm"; d.t = 11.2; } else { d.mode = "away"; d.t = 0; } } if (LAKE - L.height(d.x, d.z) > 0.6) goal = -0.4 + Math.PI; } else want = "alert"; }
      else { away++; if (d.t > 16 && far > 14 && this.C.id !== "wolf") { d.mode = "calm"; d.x = d.home[0] - 9 - d.seed; d.z = d.home[1] - 3; d.t = 12; } }
      d.v = damp(d.v, sp, 3.5, dt); d.yaw += clamp(Math.atan2(Math.sin(goal - d.yaw), Math.cos(goal - d.yaw)), -2.6 * dt, 2.6 * dt) * (sp > 0 || d.mode === "alert" || d.drink ? 1 : 0); d.x += Math.sin(d.yaw) * d.v * dt; d.z += Math.cos(d.yaw) * d.v * dt; const y = L.height(d.x, d.z), fr = L.height(d.x + Math.sin(d.yaw) * 0.7, d.z + Math.cos(d.yaw) * 0.7), bk = L.height(d.x - Math.sin(d.yaw) * 0.7, d.z - Math.cos(d.yaw) * 0.7); d.a.root.position.set(d.x, damp(d.a.root.position.y || y, (fr + bk) / 2, 12, dt), d.z); d.a.root.rotation.set(0, d.yaw, 0); d.a.root.rotateX(-Math.atan2(fr - bk, 1.4) * 0.8); d.a.root.visible = d.mode !== "away";
      if (want === "walk" && d.v < 0.2) want = "graze"; d.a.play(want, 0.55, false, want === "gallop" ? clamp(d.v / 9, 0.5, 1.1) : want === "walk" ? clamp(d.v / 1.1, 0.4, 1.2) : 1); if (d.drink && want === "drink" && d.mode === "calm" && (d.t % 2.6) < dt) this.world.drop(d.x + Math.sin(d.yaw) * 1.15, d.z + Math.cos(d.yaw) * 1.15, 0.45);
    }
    if (away >= 3) { mood = "gone"; if (this.hud.mood !== "gone" && (this.ch ? this.goal?.see === "herd" : this.hud.step === 4)) this.say("They are gone. Keep low and still, and they will come back.", 7); } this.set({ mood });
  }

  /* ---- light: the sun climbs as the story does ---- */
  private sun(now = false, dt = 0) {
    const U = this.world.u; (U.uZen.value as THREE.Vector4).w = 0; (U.uHor.value as THREE.Vector4).w = 0; (U.uCloud.value as THREE.Vector4).set(0, 0, 0, 0); U.uRain.value = 0; U.uWet.value = 0.5; this.world.drops.visible = false;
    const s = this.hud.step, want = this.sunFor ?? [3.4, 8, 12, 14, 15, 15.5, 15.5][s] ?? 15.5, step = this.sunFor === null ? 0.1 * dt : 9; this.sunAlt = now ? want : this.sunAlt + clamp(want - this.sunAlt, -step, step); /* slow enough that nobody sees the shadows walk */
    const e = (this.sunAlt * Math.PI) / 180, a = ((100.5 - (9.8 - this.sunAlt) * 0.6) * Math.PI) / 180, d = new V(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)), k = clamp((this.sunAlt - 1) / 9, 0, 1), hi = clamp((this.sunAlt - 8) / 6, 0, 1);
    this.world.setSun(d, new THREE.Color(8.4 + 2 * k + 0.8 * hi, 3.9 + 2 * k + 1.9 * hi, 1.35 + 1.6 * k + 2.1 * hi), lerp(0.46, 0.66, k), new THREE.Color(lerp(0.95, 1, k), lerp(0.98, 0.98, k), lerp(1.06, 1.0, k))); if (Math.abs(this.sunShown - this.sunAlt) > 0.2 || now) { this.sunShown = this.sunAlt; this.world.land.castShade(d); }
    const L = this.film.look; L.exposure = lerp(7, 1.6, clamp((this.sunAlt - 3.4) / 5, 0, 1) ** 0.8) * (this.gain ?? 1); L.warm = 0.12 + k * 0.6; L.mist = lerp(0.8, 0.78, k) * this.thin; L.haze = 1; L.mistTop = lerp(4.2, 6, k); L.sea = 0; L.adapt = 0.55;
  }
  /** the light of a level that has its own hour: it moves from the first state to the second as the goals fall */
  private light(l: Light, now = false, dt = 0) {
    const U = this.world.u, W = this.world, to = Math.min(1, this.hud.step / Math.max(1, this.C.goals.length - 1)); this.lk = now ? to : damp(this.lk, to, 0.22, dt); const k = this.lk, last = this.hud.step >= this.C.goals.length - 1, q = (this.clear = now ? 0 : damp(this.clear, l.clear && last ? 1 : 0, 0.4, dt)), m = (n: "alt" | "az" | "cloud" | "dark" | "exposure" | "warm" | "mist" | "haze" | "wet") => { const v = lerp(l[n][0], l[n][1], k); return l.clear ? lerp(v, l.clear[n], q) : v; }, rgb = (n: "sun" | "zen" | "hor") => l[n][0].map((v, i) => { const w = lerp(v, l[n][1][i], k); return l.clear ? lerp(w, l.clear[n][i], q) : w; }), v3 = (n: "zen" | "hor", w: number, o: THREE.IUniform) => { const [x, y, z] = rgb(n); (o.value as THREE.Vector4).set(x, y, z, w); };
    this.sunAlt = m("alt"); const e = (this.sunAlt * Math.PI) / 180, a = (m("az") * Math.PI) / 180, d = new V(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)), c = rgb("sun");
    const wantRain = l.rain[1] > 0 && this.hud.step >= 3 && !(l.clear && last) ? l.rain[1] : l.rain[0]; this.rain = now ? wantRain : this.rain + clamp(wantRain - this.rain, -0.12 * dt, 0.12 * dt); const veil = 1 - 0.75 * this.rain; W.setSun(d, new THREE.Color(c[0] * veil, c[1] * veil, c[2] * veil), 1, new THREE.Color(1, 1, 1)); if (now || Math.hypot(this.lit.x - d.x, this.lit.y - d.y, this.lit.z - d.z) > 0.012) { this.lit.copy(d); W.land.castShade(d); }
    v3("zen", 1, U.uZen); v3("hor", l.stars, U.uHor); (U.uCloud.value as THREE.Vector4).set(m("cloud"), m("dark"), 0, 0); U.uWet.value = Math.max(m("wet"), this.rain); U.uRain.value = this.rain; W.drops.visible = this.rain > 0.02;
    // the dam holds: rain and river fill the basin
    if (this.C.id === "meadow") { const full = this.hud.step >= 9 ? POND.full : this.hud.step >= 7 ? lerp(POND.dry, POND.full, 0.22 * (this.hud.step - 6)) : POND.dry + 0.06 * this.rain; this.pond += clamp(full - this.pond, 0, (this.hud.step >= 9 ? 0.16 : 0.07) * dt); if ((this.crack -= dt) < 0 && this.rain > 0.4) { this.crack = 9 + Math.random() * 14; this.sound.thunder(); } }
    const L = this.film.look; this.night = now ? 1 : damp(this.night, l.stars && !this.hud.lamp ? 1.75 : 1, 0.55, dt); L.exposure = m("exposure") * this.night; /* with the lamp out, the eye opens */ L.warm = m("warm"); L.mist = m("mist") * this.thin; L.haze = m("haze"); L.mistTop = l.top; L.sea = l.sea ? Math.min(l.sea, this.p.y - 8) : 0; /* the sea of cloud sinks before whoever walks down into the valley */ L.adapt = l.stars ? 0 : 0.55;
  }
  /** the lamp hangs from the right hand */
  private carry(dt: number) {
    const u = this.world.u.uLamp.value as THREE.Vector4, on = this.hud.lamp && !!this.C.lamp; u.w = damp(u.w, on ? 0.7 * (1 + 0.05 * Math.sin(this.clock * 11) * Math.sin(this.clock * 7.3)) : 0, 9, dt); if (!on && u.w < 0.001) u.w = 0; const hand = this.ranger && [...this.ranger.bones].find(([n]) => n === "hand_r")?.[1], at = new V(this.p.x - Math.cos(this.shown) * 0.34 + Math.sin(this.shown) * 0.2, this.p.y + 0.8, this.p.z + Math.sin(this.shown) * 0.34 + Math.cos(this.shown) * 0.2); if (hand) { hand.getWorldPosition(at); at.y -= 0.2; } u.set(at.x, at.y, at.z, u.w); if (this.lantern) { this.lantern.visible = u.w > 0.01; this.lantern.position.copy(at); }
  }
  /** the long lens sees through the mist better */
  thin = 1; sunFor: number | null = null; gain: number | null = null;

  /* ---- the camera ---- */
  private follow(dt: number) {
    const watching = this.hud.phase === "play" && this.controls.held("watch") && !this.act, climb = this.act?.kind === "climb" || this.act?.kind === "top", v = Math.hypot(this.vel.x, this.vel.z), run = v > 2.8, title = this.hud.phase === "title", L = this.film.look, land = this.world.land;
    const mm = watching ? 105 : climb ? 24 : this.crouch ? 45 : run ? 28 : 35; this.fov = damp(this.fov, lens(mm), watching ? 4 : 3, dt); this.dist = damp(this.dist, watching ? 0.15 : climb ? 3.7 : this.crouch ? 2.7 : run ? 3.5 : 3.05, 4, dt); this.side = damp(this.side, watching ? 0.2 : climb ? 0.9 : title ? -1.15 : 0.55, 4, dt); this.rise = damp(this.rise, this.grip && this.roof > 0 && this.lip ? 0.7 : this.crouch ? 1.02 : 1.58, 5, dt);
    if (title) { this.yaw = 4.74 + Math.sin(this.clock * 0.12) * 0.03; this.pitch = -0.02; } const yaw = climb ? damp(this.yaw, -Math.PI / 2 + 0.45, 2, dt) : this.yaw; if (climb) this.yaw = yaw; const aim = (p: number) => new V(Math.sin(yaw) * Math.cos(p), Math.sin(p), Math.cos(yaw) * Math.cos(p)), right = new V(-Math.cos(yaw), 0, Math.sin(yaw)), t = this.clock, k = (0.35 + v * 0.25) * (watching ? 0.35 : 1) * (this.calm ? 0 : 1);
    if (Math.abs(this.ride - this.p.y) > 1.2 || dt === 0) this.ride = this.p.y; this.ride = damp(this.ride, this.p.y, this.air || climb ? 4 : 12, dt); const from = (s: number) => this.p.clone().setY(this.ride + this.rise).addScaledVector(right, s * this.side * clamp(this.cam.aspect / 1.5, 0.2, 1)); const room = (dir: THREE.Vector3, eye: THREE.Vector3) => { let D = this.dist; for (let i = 1; i <= 10; i++) { const q = (this.dist * i) / 10, e = eye.clone().addScaledVector(dir, -q); if (e.y < land.height(e.x, e.z) + 0.32 || (!climb && e.y < this.world.topAt(e.x, e.z, e.y + 0.2) + 0.2)) { D = Math.max(0.35, q - 0.3); break; } if (this.world.near(e.x, e.z).some((o) => !o.thin && Math.hypot(e.x - o.x, e.z - o.z) < o.r + 0.12)) { D = Math.max(0.6, q - 0.3); break; } } return D; };
    /* rock at the shoulder or right behind him: over the middle of his back, over the other shoulder, or down from higher up */ let up = 0, over = 1; if (!watching && !climb) for (const [t, s] of SHOTS) if (room(aim(this.pitch - t), from(s)) > (t ? 1.6 : 1.2)) { up = t; over = s; break; }
    this.tip = damp(this.tip, up, up ? 5 : 2, dt); this.over = damp(this.over, over, over < 1 ? 7 : 2, dt); const dir = aim(Math.max(this.pitch - this.tip, -1.4)), eye = from(this.over), D = room(dir, eye);
    const want = eye.addScaledVector(dir, -D); this.shake = damp(this.shake, 0, 5, dt); want.y += (Math.sin(t * 1.7) * 0.012 + Math.sin(t * (run ? 15 : 9.4)) * 0.006 * v) * k - this.shake * 0.07; want.addScaledVector(right, Math.sin(t * 1.1) * 0.012 * k); want.y = Math.max(want.y, land.height(want.x, want.z) + 0.28, LAKE + 0.25);
    const g = title ? 1.6 : 16; this.cam.position.lerp(want, dt === 0 ? 1 : 1 - Math.exp(-g * dt)); const q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(new V(), dir, new V(0, 1, 0))); this.cam.quaternion.slerp(q, dt === 0 ? 1 : 1 - Math.exp(-(title ? 1.8 : 22) * dt)); this.cam.fov = this.fov; this.film.look.focus = damp(L.focus, watching ? 26 : 4.2, 3, dt); L.blur = damp(L.blur, watching ? 0.32 : climb ? 0.02 : 0.05, 3, dt); if (this.ranger) this.ranger.root.visible = !(watching && this.dist < 1.1) && D > 0.6;
  }
  /** a crane shot described by the goal: it leaves the shoulder, swings, rises, and ends on the view */
  private sweep(dt: number, w: NonNullable<Goal["view"]>, at: [number, number]) {
    this.vista += dt; const t = clamp(this.vista / w.secs, 0, 1), e = smoothstep(t, 0, 0.92), L = this.world.land, P = new V(at[0], L.height(at[0], at[1]), at[1]); this.p.lerp(P, 1 - Math.exp(-2 * dt)); this.face = w.face; this.vel.set(0, 0, 0);
    const a = w.face + Math.PI + w.swing * (1 - e) ** 1.4, r = lerp(3.4, w.back, smoothstep(t, 0, 0.8)), h = lerp(1.7, w.high, e), pos = new V(P.x + Math.sin(a) * r, P.y + h, P.z + Math.cos(a) * r); pos.y = Math.max(pos.y, L.height(pos.x, pos.z) + 0.6);
    const close = new V(P.x, P.y + 1.5 + (w.high > 15 ? h * 0.85 + 5 * Math.sin(Math.PI * Math.min(1, t * 1.5)) : 0), P.z), far = new V(P.x + Math.sin(w.face) * w.far, P.y + w.look, P.z + Math.cos(w.face) * w.far), look = close.lerp(far, smoothstep(t, 0.35, 0.9));
    const k = 1 - Math.exp(-2.2 * dt); this.cam.position.lerp(pos, k); this.cam.quaternion.slerp(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(this.cam.position, look, new V(0, 1, 0))), k * 1.3); this.cam.fov = this.fov = damp(this.fov, lens(w.mm), 1.2, dt); this.film.look.blur = damp(this.film.look.blur, 0, 2, dt);
    const m = this.controls.move(); if (this.vista > w.secs || (this.vista > 0.8 && Math.hypot(m.x, m.y) > 0.3)) { this.yaw = w.face; this.set({ phase: "play" }); this.complete(); }
  }
  /** for the film */
  shoot(pos: THREE.Vector3, at: THREE.Vector3, mm: number, focus: number, blur: number, fade: number, roll = 0) { this.cam.position.copy(pos); this.cam.up.set(Math.sin(roll), Math.cos(roll), 0); this.cam.lookAt(at); this.cam.up.set(0, 1, 0); this.cam.fov = this.fov = lens(mm); const L = this.film.look; L.focus = focus; L.blur = blur; L.fade = fade; this.seen.copy(at).lerp(pos, 0.5); }
  caption(c: string | null) { this.set({ caption: c }); }
  freeze(on: boolean) { this.paused = on; if (on) { this.controls.clear(); if (document.pointerLockElement === this.canvas) document.exitPointerLock(); } this.sound.hush(on); }
}
