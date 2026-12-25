import * as THREE from "three";
import { LAKE } from "./land";
import type { Game } from "./game";

/* The opening film, played live by the game's own engine. One rule: the camera follows the water.
   It races down the brook, bursts onto the lake, rests on one ring, finds the herd that made it, then climbs until the valley has a name. */
export const FILM_LENGTH = 28.5;
export const CUTS = [0, 5.4, 9, 12.6, 17.2, 24.4] as const;
const WORDS: [number, number, string][] = [[1.1, 4.3, "This valley ran on water"], [9.7, 12.2, "Then it went quiet"], [14.1, 16.9, "The deer noticed first"], [19.8, 24, "Understory"]];
const { clamp, lerp } = THREE.MathUtils; const V = THREE.Vector3; const ease = (t: number) => { t = clamp(t, 0, 1); return t * t * t * (t * (t * 6 - 15) + 10); };
let dropped = -1;

export function film(g: Game, t: number): boolean {
  const W = g.world, L = W.land, u = clamp(t, 0, FILM_LENGTH), shot = CUTS.filter((c) => c <= u).length - 1, s = u - CUTS[shot]; if (t < 0.1) dropped = -1;
  g.caption(WORDS.find(([a, b]) => u >= a && u < b)?.[2] ?? null); const fade = clamp(u / 0.7, 0, 1); g.gain = 1; g.thin = [1, 1, 0.45, 0.3, 1, 1][shot]; g.sunFor = shot === 4 ? 7.6 : shot === 5 ? 3.4 : 5.4;
  if (shot === 0) { const d = 58 + 36 * (s / 5.4) + 9 * (s / 5.4) ** 2, p = W.along(d), q = W.along(d + 4.5), r = W.along(d + 1.2); const y = 0.24 + 0.1 * Math.sin(s * 2.1); g.shoot(new V(p.x + Math.sin(s * 1.6) * 0.25, Math.max(p.y + y, L.height(p.x, p.z) + 0.2), p.z), new V(q.x, q.y + 0.35, q.z), 20, 5, 0.03, fade, (r.x - p.x > 0 ? 1 : -1) * 0.03 * Math.sin(s * 1.3)); }
  if (shot === 1) { const k = s / 3.6, x = 438 - 34 * k - 4 * k * k, z = 566 + 9 * k; g.shoot(new V(x, LAKE + 0.42 + 0.25 * k, z), new V(x - 20, LAKE + 1.1 + 1.6 * k, z + 1), 21, 14, 0.02, 1, -0.02 + 0.04 * k); }
  if (shot === 2) { const k = ease(s / 3.6), c = [436.5, 549.5]; if (dropped < 2) { dropped = 2; W.drop(c[0], c[1], 1.5); } if (s > 1.7 && dropped < 3) { dropped = 3; W.drop(c[0], c[1], 1.8); } g.shoot(new V(c[0] + 0.5 - 0.9 * k, LAKE + 0.62 - 0.26 * k, c[1] + 2.4 - 0.5 * k), new V(c[0] + 0.1, LAKE + 0.06 + 0.22 * k, c[1] - 0.6), 50, 2.3, 0.22, 1); }
  if (shot === 3) { const k = s / 4.6, h = g.deer[0], x = h?.x ?? 447.4, z = h?.z ?? 540.6; g.shoot(new V(x - 6.4 + 1.1 * k, LAKE + 0.55 + 0.1 * k, z + 11.6 - 1.4 * k), new V(x + 0.5, LAKE + 0.95 + 0.15 * k, z), 70, 12.4 - 1.2 * k, 0.12, 1); if (h) { h.t = s < 2 ? 1 : 10.2 + (s - 2) * 0.5; } }
  if (shot === 4) { const k = ease(s / 7.2), k2 = s / 7.2; g.shoot(new V(lerp(440, 470, k), LAKE + lerp(0.9, 40, k), lerp(560, 548, k)), new V(lerp(400, 300, k2), LAKE + lerp(4, 30, k), lerp(556, 520, k)), lerp(28, 24, k), 90, 0, 1, 0.02 * (1 - k)); }
  if (shot === 5) { const k = ease(s / 4.1), y0 = L.height(508, 561); const from = new V(500, y0 + 17, 552), to = new V(507.9, y0 + 1.62, 561.4); g.shoot(from.lerp(to, k), new V(lerp(430, 470, k), y0 + lerp(4, 1.3, k), lerp(556, 562, k)), lerp(24, 35, k), 6, 0.05 * k, 1); }
  if (t >= FILM_LENGTH) { g.sunFor = null; g.gain = null; return true; } return false;
}
