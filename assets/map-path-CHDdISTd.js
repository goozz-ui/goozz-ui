var e=`// The path data of the kit's map board (.gz-map, drawn in SVG by src/components/ui/game-map.tsx) and the pure
// reads of it the Spatial board makes: where a region's name stands,
// which region holds a point and the marks of the player and the waypoint. Dependency-free (it imports only the generated glyph table,
// which imports nothing): the PR workflow runs the tests without node_modules.

import { MARKER_TABLE } from "./glyph-table";

/** A point of the map, in the map's own units (x right, y down), as the 2D component's MapPoint is. */
export type MapPoint = [x: number, y: number];

/**
 * The centre of a polygon's points, as the 2D component's \`centroid\` is: where a region's name stands without a
 * \`labelAt\` of its own. A polygon of no points stands the name at (0, 0), as dividing by the length of nothing
 * does there.
 */
export function mapCentroid(points: readonly MapPoint[]): MapPoint {
  const n = points.length || 1;
  return [points.reduce((s, p) => s + p[0], 0) / n, points.reduce((s, p) => s + p[1], 0) / n];
}

/**
 * The region that contains a point, if any — the last one wins when regions overlap — as the 2D component's
 * \`regionAt\` is: the ray the point throws to the left is counted against every edge (game-map.tsx).
 */
export function mapRegionAt(regions: readonly { points: readonly MapPoint[] }[] | undefined, x: number, y: number): { points: readonly MapPoint[] } | undefined {
  let hit: { points: readonly MapPoint[] } | undefined;
  for (const region of regions ?? []) {
    let inside = false;
    const p = region.points;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
      const [xi, yi] = p[i];
      const [xj, yj] = p[j];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
    }
    if (inside) hit = region;
  }
  return hit;
}

/**
 * The marks the 2D component draws for what stands on the map, both Goozz Icons in the line hand (game-map.tsx):
 * the player's arrow, pointing up at heading 0, and the flag of a waypoint. Each is its icon's line and tint
 * (MARKER_TABLE, generated from Goozz Icons' data), the frame of the icon's 24 grid the 2D <svg> shows in its box
 * (its viewBox) and the width of its line in that grid. Their colours are the rule's (the tint --gz-reward or
 * --gz-danger, the line --gz-outline) and live in MAP_LOOK.
 */
export const MAP_SHAPES = {
  /** PlayerArrow: <NavigationVertical size={34} strokeWidth={2.4}>, the whole 24 grid in its 34px box. */
  playerArrow: { icon: MARKER_TABLE["player-arrow"], frame: [0, 0, 24, 24], width: 2.4 } as const,
  /** Flag: <Flag viewBox="0.5 -0.6 18 22.5">, its pole's foot at 25% across and 96% down the 32 x 40 box (the anchor of .gz-map__waypoint). */
  flag: { icon: MARKER_TABLE.flag, frame: [0.5, -0.6, 18, 22.5], width: 2 } as const,
} as const;

/** The default corner radius of a region, in map units (MAP_REGION_RADIUS of the 2D component). */
export const MAP_REGION_RADIUS = 64;

/**
 * The corners of a closed polygon rounded as the 2D component's roundedPolygonPath rounds them: per corner, where the
 * curve leaves the side before it (\`a\`), the corner it bends through (\`c\`) and where it joins the side after (\`b\`).
 * Each corner is cut back by \`radius\` or half its shorter side; \`radius\` 0 leaves a, c and b on the corner.
 */
export function roundedCorners(points: readonly MapPoint[], radius = MAP_REGION_RADIUS): { a: MapPoint; c: MapPoint; b: MapPoint }[] {
  const n = points.length;
  return points.map((c, i) => {
    if (n < 3 || radius <= 0) return { a: c, c, b: c };
    const [x0, y0] = points[(i - 1 + n) % n], [x1, y1] = c, [x2, y2] = points[(i + 1) % n];
    const d1 = Math.hypot(x0 - x1, y0 - y1) || 1, d2 = Math.hypot(x2 - x1, y2 - y1) || 1;
    const r = Math.min(radius, d1 / 2, d2 / 2);
    return { a: [x1 + ((x0 - x1) * r) / d1, y1 + ((y0 - y1) * r) / d1], c, b: [x1 + ((x2 - x1) * r) / d2, y1 + ((y2 - y1) * r) / d2] };
  });
}
`;export{e as default};