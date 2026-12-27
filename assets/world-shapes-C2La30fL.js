var e=`// The solids a miniature world is built from. Every edge is rounded, as on a hand-made toy, by a radius in metres that
// does not stretch with the piece: each solid is cut at its real size and stored one unit wide, to be scaled by the mesh.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { WorldPoint } from "./world-state";

export type WorldSolid = "ball" | "cylinder" | "cone" | "box";
const EDGE = 0.035;

/** A quarter turn of radius r round (x, y), from angle a. */
const corner = (x: number, y: number, r: number, a: number) =>
  Array.from({ length: 5 }, (_, i) => new THREE.Vector2(x + r * Math.cos(a + (i * Math.PI) / 8), y + r * Math.sin(a + (i * Math.PI) / 8)));

export function worldSolid(shape: WorldSolid, size: WorldPoint, segments: number, edge = EDGE): THREE.BufferGeometry {
  if (shape === "ball") return new THREE.SphereGeometry(0.5, segments, Math.max(10, segments >> 1));
  const [w, h, d] = size;
  const r = Math.min(edge, w * 0.3, h * 0.45, d * 0.3);
  if (shape === "box") return new RoundedBoxGeometry(w, h, d, 2, r).scale(1 / w, 1 / h, 1 / d);
  const R = w / 2, H = h / 2;
  // A flat end keeps its flat light: the profile has a point just inside the edge, so the rounded corner alone is shaded round.
  const foot = [new THREE.Vector2(0, -H), new THREE.Vector2(R - r - 1e-3, -H), ...corner(R - r, -H + r, r, -Math.PI / 2)];
  const top = shape === "cone"
    ? [new THREE.Vector2(r * 0.9, H - r * 1.4), new THREE.Vector2(r * 0.55, H - r * 0.5), new THREE.Vector2(0, H - r * 0.2)]
    : [...corner(R - r, H - r, r, 0), new THREE.Vector2(R - r - 1e-3, H), new THREE.Vector2(0, H)];
  return new THREE.LatheGeometry([...foot, ...top], segments).scale(1 / w, 1 / h, 1 / w);
}
`;export{e as default};