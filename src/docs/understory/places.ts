import * as THREE from "three";
import { CHAPTERS } from "./chapters";
import { SIZE, type Land } from "./land";
import type { World } from "./world";

/* The country beyond the first level: how the gorge, the beaver meadow and the summit are cut out of the height map, and what stands on them. */
const { lerp, smoothstep } = THREE.MathUtils; const V = THREE.Vector3, N = SIZE + 1;
const rnd = (s: number) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const h2 = (i: number, j: number) => { const s = Math.imul(Math.imul(i, 73856093) ^ Math.imul(j, 19349663), 1597334677); return ((s ^ (s >>> 15)) >>> 0) / 4294967296; };
/** smooth noise, 0..1 */
/** true when the line of any later level passes within r metres */
export const onPath = (x: number, z: number, r: number) => CHAPTERS.slice(1).some(({ path: P }) => P.some(([ax, az], i) => { if (i === P.length - 1) return false; const ux = P[i + 1][0] - ax, uz = P[i + 1][1] - az, t = Math.min(1, Math.max(0, ((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz))); return Math.hypot(x - ax - ux * t, z - az - uz * t) < r; }));

export const cloud = (x: number, z: number) => { const i = Math.floor(x), j = Math.floor(z), a = x - i, b = z - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b); return lerp(lerp(h2(i, j), h2(i + 1, j), u), lerp(h2(i, j + 1), h2(i + 1, j + 1), u), v); };
/** a line through points, one sample every half metre or so; y is carried along */
const line = (P: number[][], step = 0.5) => { const cv = new THREE.CatmullRomCurve3(P.map((p) => new V(p[0], p[2] ?? 0, p[1])), false, "centripetal"); return cv.getSpacedPoints(Math.ceil(cv.getLength() / step)); };

const GORGE = [[352, 166], [340, 176], [318, 196], [309, 209], [300, 222], [296, 232], [290, 246], [284, 258], [272, 282], [260, 304], [246, 326]];
/** the lip of the fall, the way it faces, and how far it drops */
export const FALL = { x: 299, z: 222.5, tx: -0.3, tz: 0.954, top: 122.35, foot: 95.2 };
/** the ledges beside the fall, from the top of the climb to the lip */
const LEDGES = (() => { const P = CHAPTERS[2].path.slice(6), at = [0]; for (let i = 1; i < P.length; i++) at.push(at[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return P.map((p, i) => [p[0], p[1], lerp(98.6, 124.4, at[i] / at[at.length - 1])]); })();
const SUMMIT = [[362, 112, 161], [350, 97, 162], [351, 82, 169.5], [349, 66, 177.5], [336, 59, 186.5], [321, 61.5, 190.8]];
/** the old dam: a low bank right across the meadow, and the gap the flood tore */
const DAM = [[97, 468], [112, 473], [130, 475], [148, 474], [168, 470.5], [178, 468.2], [196, 463], [215, 452]]; export const GAP = { x: 172.8, z: 469.5, half: 4.6 };
export const POND = { dry: 29.40, full: 31.25 };

export function shape(land: Land) {
  const H = land.h, each = (x0: number, z0: number, x1: number, z1: number, f: (x: number, z: number, h: number) => number) => { for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) H[z * N + x] = f(x, z, H[z * N + x]); };
  const river = line(GORGE, 1), was = H.slice(), raw = (x: number, z: number) => was[z * N + x];
  // the walls of the gorge are stacked beds of rock: a tread you could stand on, then a riser
  each(200, 150, 392, 338, (x, z, h) => { let d = 1e9; for (const p of river) d = Math.min(d, (p.x - x) ** 2 + (p.z - z) ** 2); d = Math.sqrt(d); const slope = Math.hypot(raw(x + 2, z) - raw(x - 2, z), raw(x, z + 2) - raw(x, z - 2)) / 4, k = smoothstep(d, 9, 13) * (1 - smoothstep(d, 38, 50)) * smoothstep(slope, 0.5, 0.85); if (k <= 0) return h; const step = 4.6 + 2 * cloud(x * 0.03, z * 0.03), wob = 3.4 * cloud(x * 0.12, z * 0.12) + 1.1 * cloud(x * 0.4, z * 0.4), t = (h + wob) / step, i = Math.floor(t), f = t - i; return lerp(h, step * (i + 0.24 * f + 0.76 * smoothstep(f, 0.5, 0.92)) - wob, k); });
  // the bowl the fall has dug
  each(284, 214, 314, 240, (x, z, h) => { const dx = x - FALL.x, dz = z - FALL.z, a = dx * FALL.tx + dz * FALL.tz, b = Math.abs(dx * FALL.tz - dz * FALL.tx); if (a <= -4 || a >= 13) return h; const lip = a < 3 ? lerp(Math.max(h, 122.1), h, smoothstep(b, 4.6, 6.6)) : h, bowl = lerp(Math.min(h, FALL.foot - 0.9 * smoothstep(4.5 - b, 0, 3) * smoothstep(9 - a, 0, 3)), h, smoothstep(b + 2.2 * cloud(x * 0.3, z * 0.3) - 1.1, 5.4, 9)); return lerp(lip, bowl, smoothstep(a, 0, 2.6)); });
  // a wall to climb, with a ledge on top
  each(264, 238, 281, 254, (x, z, h) => lerp(x >= 277 ? Math.min(h, 88.7) : x <= 275 ? (x >= 270 ? 98.6 : Math.max(98.6, h)) : 94, h, smoothstep(Math.abs(z - 246), 3.6, 6.6)));
  each(268, 206, 293, 240, (x, z, h) => { let d = 1e9; for (const p of LEDGES.slice(5)) d = Math.min(d, Math.hypot(p[0] - x, p[1] - z)); return Math.min(h, 125 + 5 * cloud(x * 0.13, z * 0.13) + 1.8 * cloud(x * 0.41, z * 0.41) + Math.max(0, d - 6) * 1.25); }); // room to see from the lip
  grade(land, LEDGES, 1.9, 4.2); level(land, 290, 219.5, 124.4, 2.6, 5);
  grade(land, CHAPTERS[2].path.slice(0, 6), 1.3, 3.4); grade(land, SUMMIT, 1.3, 4); level(land, 321, 61.5, 190.8, 4, 9);
  each(286, 66, 352, 100, (_x, z, h) => Math.min(h, 190.6 - (z - 66) * 0.8)); // the summit falls away to the south, so the valley shows
  // the hills open to the west of the meadow: the evening sun and the weather come in there
  each(0, 340, 118, 600, (x, z, h) => { const c = 420 + (150 - x) * 0.326, a = Math.max(0, Math.abs(z - c) - 26 - (118 - x) * 0.12); return Math.min(h, lerp(33.5 + (118 - x) * 0.075 + 2.5 * cloud(x * 0.06, z * 0.06) + a * (0.36 + 0.5 * cloud(x * 0.028, z * 0.028)) + Math.min(a / 9, 1) * (4.5 * cloud(x * 0.09, z * 0.09) + 1.6 * cloud(x * 0.31, z * 0.31)), h, smoothstep(x, 96, 118))); });
  // the meadow: a flat bed of silt, held by the bank the beavers built
  each(104, 418, 212, 472, (x, z, h) => { const e = Math.hypot((x - 157) / 46, (z - 446) / 23); return h > 33.5 ? h : lerp(29.3 + 0.35 * cloud(x * 0.16, z * 0.16), h, smoothstep(e, 0.72, 1.08)); });
  const dam = line(DAM); each(88, 440, 224, 486, (x, z, h) => { let d = 1e9; for (const p of dam) d = Math.min(d, Math.hypot(p.x - x, p.z - z)); const gap = Math.hypot(x - GAP.x, z - GAP.z); const crest = 32 + 0.3 * cloud(x * 0.2, z * 0.2) - 2.6 * (1 - smoothstep(gap, GAP.half - 1.6, GAP.half + 0.9)); return Math.max(h, crest - Math.max(0, d - 1.1) * 0.62); });
  for (const i of [2, 3, 5]) wear(land, CHAPTERS[i].path);
  // where bare rock stands: steep, and out of the way of feet and water
  const walks = [1, 2, 3, 4, 5].flatMap((i) => line(CHAPTERS[i].path, 1)); for (let z = 2; z < 440; z++) for (let x = 2; x < N - 2; x++) { const s = Math.hypot(H[z * N + x + 1] - H[z * N + x - 1], H[(z + 1) * N + x] - H[(z - 1) * N + x]) / 2; if (s < 0.95) continue; let k = smoothstep(s, 0.95, 1.7) * smoothstep(land.water(x, z), 0.6, 2.4) * smoothstep(Math.hypot(x - FALL.x, z - FALL.z), 5, 8); if (k > 0) for (const p of walks) { const d = Math.hypot(p.x - x, p.z - z); if (d < 3.4) k *= smoothstep(d, 1.8, 3.4); } if (k > 0) { ROCK[z * N + x] = k; HAS.add(Math.floor(x / 32) * 100 + Math.floor(z / 32)); } }
}
const ROCK = new Float32Array(N * N), HAS = new Set<number>();
/** is there a cliff in this patch of ground? */
export const crags = (x: number, z: number) => HAS.has(Math.floor(x / 32) * 100 + Math.floor(z / 32));
/** 0 on soil, 1 on a rock face */
export const crag = (x: number, z: number) => { if (x < 0 || z < 0 || x >= SIZE || z >= SIZE) return 0; const i = Math.floor(x), j = Math.floor(z), a = x - i, b = z - j, o = j * N + i; return lerp(lerp(ROCK[o], ROCK[o + 1], a), lerp(ROCK[o + N], ROCK[o + N + 1], a), b); };
/** how far the rock stands out here: hard beds jut, soft ones have been eaten away, and upright joints break them into blocks */
export const beds = (x: number, y: number, z: number) => {
  const s = y + 5 * cloud(x * 0.03 + 9, z * 0.03) + 0.7 * cloud(x * 0.21, z * 0.21), along = z * 0.9 - x * 0.42, over = x * 0.9 + z * 0.42; let out = 0;
  for (const [h, w, amp, q] of [[3.4, 5.2, 1.0, 1], [1.15, 1.9, 0.42, 7]] as const) { const t = s / h, i = Math.floor(t), f = t - i, bed = (n: number) => { const o = h2(n, q) * 9, u = along / w + o, v = over / w + o, a = Math.floor(u), b = Math.floor(v), e = Math.min(u - a, 1 - u + a) * w, c = h2(n * 31 + a, q + b * 17); return (0.55 * h2(n, q + 3) + 0.45 * c - 0.5) * smoothstep(e, 0, 0.22) - 0.3 * (1 - smoothstep(e, 0, 0.3)); }; out += amp * lerp(bed(i), bed(i + 1), smoothstep(f, 0.8, 1)); }
  return out + 0.28 * (cloud(x * 0.9 + y * 0.7, z * 0.9 - y * 0.5) - 0.5);
};
/** cut or fill a walkway: flat across, even along */
function grade(land: Land, P: number[][], half: number, blend: number) {
  const L = line(P); if (P[0][2] === undefined) { const y = L.map((p) => land.height(p.x, p.z)); L.forEach((p, i) => { let s = 0, w = 0; for (let j = -12; j <= 12; j++) { const v = y[i + j]; if (v !== undefined) { s += v; w++; } } p.y = s / w; }); }
  const best = new Map<number, [number, number]>(); for (const p of L) for (let z = Math.ceil(p.z - blend); z <= p.z + blend; z++) for (let x = Math.ceil(p.x - blend); x <= p.x + blend; x++) { const d = Math.hypot(x - p.x, z - p.z), k = z * N + x, b = best.get(k); if (!b || d < b[0]) best.set(k, [d, p.y]); }
  for (const [k, [d, y]] of best) land.h[k] = lerp(y, land.h[k], smoothstep(d, half, blend));
}
function level(land: Land, cx: number, cz: number, y: number, r: number, R: number) { for (let z = Math.floor(cz - R); z <= cz + R; z++) for (let x = Math.floor(cx - R); x <= cx + R; x++) { const k = z * N + x; land.h[k] = lerp(y, land.h[k], smoothstep(Math.hypot(x - cx, z - cz), r, R)); } }
/** feet have been here: the trail layer of the map takes the new paths in */
function wear(land: Land, P: number[][]) { const t = land.maskTex.image.data as unknown as Uint8Array; for (const p of line(P, 1)) for (let z = Math.floor(p.z) - 8; z <= p.z + 8; z++) for (let x = Math.floor(p.x) - 8; x <= p.x + 8; x++) { if (x < 0 || z < 0 || x >= SIZE || z >= SIZE) continue; const o = (z * SIZE + x) * 4 + 2, d = Math.min(255, (Math.hypot(x + 0.5 - p.x, z + 0.5 - p.z) / 8) * 255); if (d < t[o]) t[o] = land.mask[o] = d; } land.maskTex.needsUpdate = true; }

const PATHS = [2, 3, 4, 5].map((i) => line(CHAPTERS[i].path, 1)); export const OLD = { x: 512.6, z: 365.4 };
const cone = (x: number, z: number, ex: number, ez: number, tx: number, tz: number, w: number, len: number) => { const dx = x - ex, dz = z - ez, l = Math.hypot(dx, dz), t = Math.hypot(tx - ex, tz - ez); return l < len && (dx * (tx - ex) + dz * (tz - ez)) / (l * t + 1e-6) > Math.cos(w); };
/** how hard the ground falls away here */
export const steep = (L: Land, x: number, z: number) => Math.hypot(L.height(x + 1, z) - L.height(x - 1, z), L.height(x, z + 1) - L.height(x, z - 1)) / 2;
/** places where no tree may stand: paths, glades, and what a view needs open */
export function open(x: number, z: number) {
  if (z > 480 || (x > 540 && z > 300)) return false; const near = (a: number, b: number, r: number) => (x - a) ** 2 + (z - b) ** 2 < r * r;
  if (near(OLD.x, OLD.z, 9) || cone(x, z, 521.5, 379, OLD.x, OLD.z, 0.42, 15) || near(504.5, 402.5, 3.4) || ((x - 495) / 12) ** 2 + ((z - 345) / 9) ** 2 < 1 || cone(x, z, 514.5, 357.5, 495, 346, 0.24, 24) || cone(x, z, 508, 316, 494, 354, 0.5, 34) || near(514.5, 357.5, 2.6)) return true;
  if (((x - 156) / 52) ** 2 + ((z - 404) / 74) ** 2 < 1 || near(172, 474, 16) || near(119, 354, 7)) return true;
  if (near(325, 346, 17) || cone(x, z, 312, 352, 372, 306, 0.27, 78) || near(400, 249, 13) || cone(x, z, 391, 256, 408.6, 243.4, 0.3, 52) || near(320, 62, 26) || ((x - 318) / 36) ** 2 + ((z - 104) / 40) ** 2 < 1 || near(289, 220, 9) || near(270, 243, 9)) return true;
  return PATHS.some((p) => Math.abs(p[0].x - x) < 130 && p.some((q) => (q.x - x) ** 2 + (q.z - z) ** 2 < 6.8));
}

/** everything that is placed by hand */
export function dress(W: World) {
  const L = W.land, r = rnd(4021), river = line(GORGE, 1), moss = ["rock_moss_set_01_rock01", "rock_moss_set_01_rock02", "rock_moss_set_01_rock04", "rock_moss_set_01_rock05", "rock_moss_set_01_rock06", "rock_moss_set_02_rock07", "rock_moss_set_02_rock11"];
  const near = (p: { x: number; z: number }[], x: number, z: number) => { let d = 1e9; for (const q of p) d = Math.min(d, Math.hypot(q.x - x, q.z - z)); return d; }, way = PATHS[0];
  // outcrops on both walls of the gorge, each one facing the river
  for (let i = 60; i < river.length - 14; i += 4) for (const side of [-1, 1]) for (let o = 10.5; o < 40; o += 6.5) { const p = river[i], q = river[Math.min(i + 1, river.length - 1)], tx = q.x - p.x, tz = q.z - p.z, l = Math.hypot(tx, tz), a = o + (r() - 0.5) * 4, x = p.x - (tz / l) * a * side + (r() - 0.5) * 3, z = p.z + (tx / l) * a * side + (r() - 0.5) * 3, s = 1.1 + r() * 1.5; if (z < 234 || Math.hypot(x - 289, z - 220) < 13 || r() < 0.2 || near(way, x, z) < 2.2 + 2.2 * s) continue; const slope = (L.height(x - (tz / l) * 2 * side, z + (tx / l) * 2 * side) - L.height(x + (tz / l) * 2 * side, z - (tx / l) * 2 * side)) / 4; if (slope < 0.55) continue; const b = Math.atan2((tz / l) * side, (-tx / l) * side) + (r() - 0.5) * 0.7; W.put(r() < 0.72 ? "rock_face_01" : "rock_face_02", x, z, r() < 0.72 ? s : s * 1.3, b, -(0.7 + slope * 0.5) * s, 0.3); }
  // the cliff behind the fall
  for (const [y, a0] of [[93.6, -3.2], [102.4, -3.6], [111.6, -4]]) for (const b of [-10.5, -5.6, -0.6, 4.4, 9.4]) { const a = a0 + (Math.abs(b) > 3 ? 1.7 : 0) + (r() - 0.5) * 1.1, x = FALL.x + FALL.tx * a + FALL.tz * (b + r() - 0.5), z = FALL.z + FALL.tz * a - FALL.tx * (b + r() - 0.5); if ((near(way, x, z) < 4 && y > 100) || (b < -4 && y > 110)) continue; W.set("rock_face_01", x, y + r(), z, 2.45 + r() * 0.3, Math.atan2(FALL.tx, FALL.tz) + (b > 0 ? -1 : 1) * Math.abs(b) * 0.035 + (r() - 0.5) * 0.3, 1.5); }
  // the wall of the climb
  for (const [k, x, z, s, a, dy] of [["rock_face_01", 272.4, 246, 2.5, Math.PI / 2, 88], ["rock_face_01", 271.2, 253, 2.2, Math.PI / 2 - 0.5, 87.6], ["rock_face_01", 272.6, 239, 2.3, Math.PI / 2 + 0.4, 89], ["rock_face_02", 277, 250.6, 1.3, 1.3, 87.8]] as [string, number, number, number, number, number][]) W.set(k, x, dy, z, s, a, 0.3);
  // blocks that came down, along the water and in the pool
  for (let i = 0; i < 90; i++) { const p = river[62 + ((r() * (river.length - 76)) | 0)], a = (3 + r() * 6) * (r() < 0.5 ? -1 : 1), x = p.x + a, z = p.z + (r() - 0.5) * 5, s = 0.5 + r() ** 2 * 2.1; if (steep(L, x, z) > 0.7 || near(way, x, z) < 1.4 + s * 1.1 || (z < 233 && Math.abs(x - 296) < 4)) continue; W.put(r() < 0.5 ? "boulder_01" : moss[(r() * moss.length) | 0], x, z, s, r() * 6.3, -0.22 * s); }
  W.put("boulder_01", 268, 270.6, 2.5, 0.9, -0.3); W.block(268, 270.6, 1.7); // the rock with the dark band
  // the oldest spruce, and the trees it has outlived
  W.grow("sc", OLD.x, OLD.z, 2.8); W.grow("sc", OLD.x + 0.62, OLD.z + 0.2, 2.3); W.grow("sc", OLD.x - 0.25, OLD.z + 0.6, 1.9); for (const [x, z, a] of [[506, 371, 0.4], [519, 361.5, 2.1], [500, 361, 1.1]]) W.put("dead_tree_trunk_02", x, z, 1.5, a, -0.2); for (const [x, z] of [[514.6, 367], [510.4, 366.6], [512, 363.2]]) W.put(r() < 0.5 ? "pine_roots_a" : "pine_roots_b", x, z, 1.6, r() * 6.3, -0.03);
  for (let i = 0; i < 13; i++) { const a = r() * 6.3, d = 0.7 + r() * 2.6; W.grow("bit", 504.8 + Math.cos(a) * d, 402 + Math.sin(a) * d, 0.2 + r() * 0.12); }
  // meadow: the big stone, the stump, the drowned trees, the empty lodge
  W.put("boulder_01", 118.4, 353.6, 3.6, 2.5, -0.5); W.block(118.4, 353.6, 2.7); W.put("tree_stump_01", 139.4, 350.2, 0.62, 1, -0.02);
  const snag = (x: number, z: number, s: number) => W.grow("snag", x, z, s); snag(136.8, 402.4, 0.6); for (let i = 0; i < 34; i++) { const a = r() * 6.3, d = Math.sqrt(r()), x = 156 + Math.cos(a) * d * 47, z = 434 + Math.sin(a) * d * 30; if (Math.hypot(x - GAP.x, z - GAP.z) > 9 && near(PATHS[1], x, z) > 2) snag(x, z, 0.34 + r() * 0.42); }
  for (const [x, z, a] of [[147, 421, 0.5], [160, 438, 2], [131, 437, 1.2], [181, 446, 2.7]]) W.put("dead_tree_trunk_02", x, z, 1.3, a, -0.25);
  // night: stones round the clearing, and the rock the wolves stand on
  for (const [k, x, z, s, a] of [["boulder_01", 326, 356, 1.5, 0.3], ["boulder_01", 309.5, 349, 1.2, 2], [moss[0], 335, 339, 1.1, 1], ["boulder_01", 408.6, 243.4, 2.6, 0.9], [moss[1], 404.5, 247, 1.2, 2.2]] as [string, number, number, number, number][]) { W.put(k, x, z, s, a, -0.28 * s); W.block(x, z, 0.75 * s); }
  // summit: bare stone
  for (let i = 0; i < 70; i++) { const a = r() * 6.3, d = 3.4 + r() ** 0.7 * 20, x = 321 + Math.cos(a) * d, z = 61.5 + Math.sin(a) * d, s = 0.35 + r() ** 2 * 1.7; if (near(PATHS[3], x, z) < 1.3 + s || (Math.abs(x - 321) < 9 && z > 60)) continue; const k = r(); W.put(k < 0.6 ? "boulder_01" : moss[(r() * moss.length) | 0], x, z, s, r() * 6.3, -(0.25 + 0.55 * steep(L, x, z)) * s); }
  for (const [x, z, s] of [[316.6, 57.8, 1.5], [325.4, 56.6, 1.2]]) { W.put("boulder_01", x, z, s, x, -0.32 * s); W.block(x, z, 0.7 * s); }
  dam(W, r); fall(W); rain(W);
}

/** many sticks as one mesh */
function sticks(W: World, list: { a: THREE.Vector3; b: THREE.Vector3; r: number; bend: number }[], pale = 0) {
  const pos: number[] = [], nor: number[] = [], uv: number[] = [], col: number[] = [], idx: number[] = [], base = 26, S = 6, T = 4, up = new V(0, 1, 0);
  for (const q of list) { const d = q.b.clone().sub(q.a), l = d.length(); d.normalize(); const u = new V().crossVectors(d, Math.abs(d.y) > 0.9 ? new V(1, 0, 0) : up).normalize(), v = new V().crossVectors(d, u), o = pos.length / 3; for (let i = 0; i <= T; i++) { const t = i / T, c = q.a.clone().addScaledVector(d, l * t).addScaledVector(v, Math.sin(t * Math.PI) * q.bend), rr = q.r * (1 - 0.45 * t); for (let j = 0; j <= S; j++) { const g = (j / S) * 6.2832, n = u.clone().multiplyScalar(Math.cos(g)).addScaledVector(v, Math.sin(g)); pos.push(c.x + n.x * rr, c.y + n.y * rr - base, c.z + n.z * rr); nor.push(n.x, n.y, n.z); uv.push(j / S * 0.5 + q.bend * 7, t * l * 0.35 + q.r * 40); col.push(0.62, 0, 0, 1); } } for (let i = 0; i < T; i++) for (let j = 0; j < S; j++) { const k = o + i * (S + 1) + j; idx.push(k, k + 1, k + S + 1, k + 1, k + S + 2, k + S + 1); } }
  const g = new THREE.BufferGeometry(), n = pos.length / 3, at = (k: string, v: number[], c: number) => g.setAttribute(k, new THREE.Float32BufferAttribute(v, c)), all = (v: number[]) => Array.from({ length: n * 4 }, (_, i) => v[i % 4]); at("position", pos, 3); at("normal", nor, 3); at("uv", uv, 2); at("color", col, 4); at("ia", all([0, base, 0, 1]), 4); at("ib", all([1, 0, 0.3, 1]), 4); g.setIndex(idx);
  const M = W.propMat("dead_tree_trunk", 0.02 + pale), m = new THREE.Mesh(g, M.m), c = new THREE.Mesh(g, M.d); W.scene.add(m); W.casters.add(c); const t = new THREE.Mesh(g, M.m); W.mirrorScene.add(t); return [m, c, t];
}
function dam(W: World, r: () => number) {
  const L = W.land, arc = line(DAM, 0.5), list: Parameters<typeof sticks>[1] = [], one = (x: number, y: number, z: number, l: number, yaw: number, tilt: number, rad: number) => { const d = new V(Math.sin(yaw) * Math.cos(tilt), Math.sin(tilt), Math.cos(yaw) * Math.cos(tilt)).multiplyScalar(l / 2), c = new V(x, y, z); return { a: c.clone().sub(d), b: c.add(d), r: rad, bend: (r() - 0.5) * 0.16 * l }; };
  arc.forEach((p, i) => { const q = arc[Math.min(i + 1, arc.length - 1)], o = arc[Math.max(i - 1, 0)], yaw = Math.atan2(q.x - o.x, q.z - o.z), g = Math.hypot(p.x - GAP.x, p.z - GAP.z); if (g < GAP.half - 0.4) return; const many = g < 16 ? 11 : g < 34 ? 5 : 1; for (let k = 0; k < many; k++) { const a = (r() - 0.45) * 4.6, x = p.x + Math.cos(yaw) * a + (r() - 0.5), z = p.z - Math.sin(yaw) * a + (r() - 0.5); list.push(one(x, L.height(x, z) + 0.03 + r() * r() * 0.34, z, 0.8 + r() * 2, yaw + (r() < 0.6 ? 1.57 : 0) + (r() - 0.5) * 1.3, (r() - 0.5) * 0.6, 0.012 + r() ** 2 * 0.045)); } });
  // sticks the flood left standing in the torn ends, and the lodge nobody lives in
  for (let k = 0; k < 90; k++) { const s = r() < 0.5 ? -1 : 1, x = GAP.x + s * (GAP.half - 0.6 + r() * 1.6), z = GAP.z - s * 1.4 + (r() - 0.5) * 3.4; list.push(one(x, L.height(x, z) + 0.2 + r() * 0.5, z, 0.7 + r() * 1.7, r() * 6.3, (r() - 0.3) * 1.2, 0.012 + r() ** 2 * 0.05)); }
  for (let k = 0; k < 620; k++) { const a = r() * 6.283, d = Math.sqrt(r()) * 3, x = 143 + Math.cos(a) * d, z = 446 + Math.sin(a) * d; list.push(one(x, 29.4 + 2.3 * Math.sqrt(Math.max(0, 1 - (d / 3.1) ** 2)) + r() * 0.12, z, 0.7 + r() * 1.7, a + 1.57 * (r() < 0.5 ? 1 : 0.2) + (r() - 0.5), -Math.atan(d * 0.5) * (r() * 0.9) * (r() < 0.5 ? 1 : -1), 0.012 + r() ** 2 * 0.04)); }
  sticks(W, list);
  // what the player puts back, in three layers
  const ax = Math.atan2(DAM[5][0] - DAM[4][0], DAM[5][1] - DAM[4][1]), ux = Math.sin(ax), uz = Math.cos(ax), at = (s: number, o: number) => [GAP.x + ux * s + uz * o, GAP.z + uz * s - ux * o];
  const logs = [[-0.5, 29.75, 0.17], [0.35, 29.95, 0.15], [-0.25, 30.45, 0.14], [0.3, 30.8, 0.13], [0, 31.2, 0.12]].map(([o, y, rad]) => { const [x, z] = at((r() - 0.5) * 0.8, o); return one(x, y, z, 11.4 + r(), ax + (r() - 0.5) * 0.06, (r() - 0.5) * 0.05, rad); });
  const weave = Array.from({ length: 520 }, () => { const s = (r() - 0.5) * 10.4, o = (r() - 0.55) * 2.6, [x, z] = at(s, o), y = 32.1 - Math.abs(o) * 0.75 - r() * 1.5; return one(x, Math.max(y, 29.6), z, 0.8 + r() * 1.9, ax + (r() < 0.45 ? 0 : 1.57) + (r() - 0.5) * 1.1, (r() - 0.5) * 0.7, 0.012 + r() ** 2 * 0.04); });
  const g = new THREE.PlaneGeometry(1, 1, 48, 14), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const s = p.getX(i) * 12.4, o = p.getY(i) * 5.6, [x, z] = at(s, o); p.setXYZ(i, x, 31.95 - Math.abs(o) * 0.95 + (cloud(x * 1.9, z * 1.9) - 0.5) * 0.36 + (cloud(x * 5, z * 5) - 0.5) * 0.12, z); } g.computeVertexNormals(); if (g.attributes.normal.getY(400) < 0) for (let i = 0; i < p.count; i++) g.attributes.normal.setXYZ(i, -g.attributes.normal.getX(i), -g.attributes.normal.getY(i), -g.attributes.normal.getZ(i));
  const mud = new THREE.Mesh(g, W.mat("void main(){ vW=position; vN=normal; vUv=uv; vC=vI=vec4(1.); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }", "void main(){ vec3 n=normalize(vN); float a=fbm(vW.xz*2.2+vW.y), b=fbm(vW.xz*11.+vW.y*7.); n=normalize(n+vec3(a-.5,0.,b-.5)*.5); gl_FragColor=pack(lit(mix(vec3(.030,.021,.014),vec3(.062,.046,.031),a*.6+b*.5),n,.42+.3*b,.55+.5*b,sunlight(vW,n,.9),.04),1.); }", {}, { side: THREE.DoubleSide })); W.scene.add(mud);
  W.mended = [sticks(W, logs), sticks(W, weave), [mud]]; W.mend(0);
}

/** the fall: every sheet is water thrown over the lip, so it stretches and tears as it gains speed */
function fall(W: World) {
  const g = new THREE.BufferGeometry(), pos: number[] = [], uv: number[] = [], c: number[] = [], idx: number[] = [], U = 28, T = 84, drop = FALL.top - FALL.foot + 0.3, end = Math.sqrt((2 * drop) / 9.81);
  [[0, 1.5, 1.7, 0], [0.35, 1.9, 1.45, 0.3], [-0.5, 1.15, 2.1, 0.6], [2.7, 0.5, 1, 0.9], [-3, 0.34, 0.9, 1.2]].forEach(([b0, half, v0, id]) => { const o = pos.length / 3; for (let i = 0; i <= T; i++) for (let j = 0; j <= U; j++) { const t = (i / T) * end, s = (j / U) * 2 - 1, w = half * (0.92 + 0.42 * (t / end) + 0.05 * Math.sin(t * 9 + id * 7)), a = 0.2 + v0 * t + 0.12 * Math.cos(s * 2.6 + id * 9) * (0.4 + t), b = b0 + s * w, y = FALL.top - 0.02 - 4.905 * t * t; pos.push(FALL.x + FALL.tx * a + FALL.tz * b, y, FALL.z + FALL.tz * a - FALL.tx * b); uv.push(s, t); c.push(id, half, t / end, half < 0.8 ? 0.55 : 1); if (i < T && j < U) { const k = o + i * (U + 1) + j; idx.push(k, k + 1, k + U + 1, k + 1, k + U + 2, k + U + 1); } } });
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("flow", new THREE.Float32BufferAttribute(c, 4)); g.setIndex(idx);
  const m = new THREE.Mesh(g, W.mat("attribute vec4 flow; void main(){ vW=position; float w=sin(uTime*2.3+uv.y*5.+flow.x*20.)+.6*sin(uTime*3.7+uv.y*9.); vW.xz+=vec2(.05,.03)*w*uv.y; vN=vec3(-.3,.25,.95); vUv=uv; vC=flow; vI=vec4(0.); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }", /* glsl */ `uniform sampler2D uWav; vec4 wav(vec2 p){ return texture2D(uWav,p); }
void main(){ float b=vUv.x*vC.y, t=vUv.y, e=t-uTime, k=vC.z; /* e: the moment this drop went over the edge, so its pattern falls with it */
  float bend=(wav(vec2(b*.21+vC.x,e*.31)).w-.5)*.5; b+=bend*k; vec4 p=wav(vec2(b*.42+vC.x*3.1,e*.47)), q=wav(vec2(b*1.35+vC.x*5.3,e*1.21+.2)), r=wav(vec2(b*3.7+vC.x*1.7,e*2.9+.6)), s=wav(vec2(b*9.,e*5.3));
  float n=p.w*.40+q.w*.30+r.w*.20+s.w*.10, edge=1.-smoothstep(.45,1.,abs(vUv.x)+(q.w-.5)*.55+(r.w-.5)*.35);
  float a=smoothstep(.34+.12*k,.60+.10*k,n+.16*edge)*edge*mix(.95,.62,k)*vC.w; a=max(a,edge*.24*(1.-k)); a*=smoothstep(0.,.05,t); if(a<.012) discard;
  float sh=sunlight(vW,vec3(0.,1.,0.),.9), form=clamp(.5+(p.w-.5)*1.1+(q.w-.5)*.9+(r.w-.5)*.6,0.,1.); vec3 up=normalize(vec3(-.3+(p.x-.5)*1.6,.5,.8)); vec3 v=normalize(uEye-vW);
  vec3 c=(skylight(up)*.62+uSunCol*sh*(.10+.30*max(dot(up,uSun),0.)+.16*pow(max(dot(-v,uSun),0.),3.)))*mix(.34,1.06,form); c=mix(c,c*vec3(.78,.92,.95),(1.-form)*.6); gl_FragColor=pack(c,a); }`, { uWav: { value: W.waves } }, { transparent: true, depthWrite: false, side: THREE.DoubleSide })); m.renderOrder = 3; W.waters.add(m);
  (W.u.uSpray.value as THREE.Vector4).set(FALL.x + FALL.tx * 4.6, FALL.foot + 1.2, FALL.z + FALL.tz * 4.6, 1);
}

/** a box of drops that travels with the eye */
function rain(W: World) {
  const n = 5200, g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1), a = new Float32Array(n * 4); g.index = q.index; g.setAttribute("position", q.attributes.position); for (let i = 0; i < a.length; i++) a[i] = Math.random(); g.setAttribute("ia", new THREE.InstancedBufferAttribute(a, 4)); g.instanceCount = n;
  const m = new THREE.Mesh(g, W.mat(/* glsl */ `attribute vec4 ia; varying float vD; void main(){ vec3 B=vec3(30.,16.,30.); vec3 vel=vec3(uWind.x*3.2,-8.6-2.*ia.w,uWind.y*3.2); vec3 p=ia.xyz*B+vel*uTime; p=mod(p-cameraPosition,B)-B*.5+cameraPosition; vec3 e=p-cameraPosition; float d=length(e); vec3 dir=normalize(vel), side=normalize(cross(dir,e)); vD=d; vW=p+dir*position.y*(.30+.16*ia.w)+side*position.x*(.0026+.0015*d); vN=vec3(0.,1.,0.); vUv=position.xy; vC=vI=ia; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`, /* glsl */ `uniform float uRain; varying float vD; void main(){ float a=(1.-abs(vUv.x)*2.)*(1.-pow(abs(vUv.y)*2.,2.))*smoothstep(.5,1.6,vD)*smoothstep(15.,9.,vD)*.62*uRain; if(a<.004) discard; gl_FragColor=pack(skylight(vec3(0.,.4,0.)+normalize(vW-uEye)*.6)*1.9+uSunCol*.07,a); }`, {}, { transparent: true, depthWrite: false })); m.frustumCulled = false; m.renderOrder = 5; W.waters.add(m); W.drops = m; m.visible = false;
}
