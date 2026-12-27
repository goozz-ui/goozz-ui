var e=`// Paper in Goozz Spatial: the 2D sheet (src/styles/paper.css) as cut paper with a little thickness. A board is one torn
// sheet, and what lies on it is flat ink. Dependency-free: the tests load it without node_modules.
import { mixHexColors } from "./material";
import type { SpatialPalette, SpatialScheme, SpatialTokens } from "./tokens";

const NO_SHADOW = "inset 0 0 0 rgb(0 0 0 / 0)";

/** The base tokens as paper.css sets them on a part: hairlines, no gloss. A piece keeps a card's thickness, which 2D has no way to show. */
export function paperTokens(tokens: SpatialTokens): SpatialTokens {
  return {
    ...tokens,
    border: { thin: 1, thick: 1, frame: 1 },
    depth: { overlay: 4, lift: 3, liftHover: 4, liftSm: 3, press: 1 },
    shadow: { rim: NO_SHADOW, bevel: NO_SHADOW, well: NO_SHADOW, plastic: "none", specular: "none" },
  };
}

/** The palette on a sheet (paper.css: --gz-sheet, --gz-sheet-wash, --gz-sheet-patch and the --gz-outline of a part). */
export function paperColors<T extends SpatialPalette & { scheme: SpatialScheme }>(c: T): T {
  const sheet = c.scheme === "dark" ? c.surface : mixHexColors(c.surfaceTop, c.secondary, 0.84);
  return {
    ...c,
    surface: sheet,
    surfaceTop: sheet,
    surfaceBottom: sheet,
    surfaceSunken: mixHexColors(c.secondary, sheet, c.scheme === "dark" ? 0.14 : 0.24),
    surfaceWall: mixHexColors(c.secondaryWall, sheet, 0.42),
    secondary: mixHexColors(c.secondary, c.surfaceTop, 0.46),
    secondaryWall: mixHexColors(c.secondaryWall, c.surfaceTop, 0.6),
    secondaryText: c.text,
    outline: mixHexColors(c.text, c.surfaceTop, 0.42),
    outlineSoft: mixHexColors(c.text, c.surfaceTop, 0.26),
  };
}

/** Paints the rim of an empty choice, 1.5px in --gz-sheet-edge (paper.css, .gz-checkbox and .gz-radio): \`side\` and \`radius\` in design px. */
export function paperRim(text: string, side: number, radius: number) {
  return (ctx: CanvasRenderingContext2D, k: number) => {
    ctx.beginPath();
    ctx.roundRect(0.75 * k, 0.75 * k, (side - 1.5) * k, (side - 1.5) * k, (radius - 0.75) * k);
    ctx.lineWidth = 1.5 * k;
    ctx.globalAlpha = 0.62;
    ctx.strokeStyle = text;
    ctx.stroke();
    ctx.globalAlpha = 1;
  };
}

/** How far a tear reaches past the box it holds, in design px, so its waves never reach the words. */
export const TEAR_OUT = 9;
/** Sides shorter than this get a shallower tear, in design px: squeezed waves come out sharp. */
const TEAR_FULL = 150;

/**
 * The outline of a torn sheet round a box, as points in design px from its top left corner, clockwise. Long round
 * waves on every side and four corners that are not quite the same, always outside the box's own rounded outline.
 */
export function tornOutline(width: number, height: number, radius: number): [x: number, y: number][] {
  const reach = tearReach(width, height);
  const r = Math.max(0, Math.min(Math.max(radius, 24), width / 2, height / 2));
  const straight = [width - 2 * r, height - 2 * r];
  const arc = (Math.PI * r) / 2;
  const around = 2 * (straight[0] + straight[1]) + 4 * arc;
  // Whole waves round the sheet, so it closes without a step; the phase comes from the size, so two sheets differ.
  const phase = (width * 0.37 + height * 0.73) % (2 * Math.PI);
  const waves = [[Math.max(3, Math.round(around / 190)), 0.5], [Math.max(4, Math.round(around / 118)), 0.32], [Math.max(5, Math.round(around / 83)), 0.18]];
  const steps = Math.max(48, Math.round(around / 6));
  return Array.from({ length: steps }, (_, i) => {
    let s = (i / steps) * around, side = 0;
    while (side < 3 && s >= straight[side % 2] + arc) s -= straight[side++ % 2] + arc;
    const long = straight[side % 2];
    const turn = s > long ? (s - long) / Math.max(r, 1e-6) : 0;
    const a = (side - 1) * (Math.PI / 2) + turn;
    const centre = [[width - r, r], [width - r, height - r], [r, height - r], [r, r]][side];
    const back = s > long ? 0 : long - s;
    const along = [[-1, 0], [0, -1], [1, 0], [0, 1]][side];
    const wave = waves.reduce((sum, [n, share], k) => sum + share * Math.sin((i / steps) * 2 * Math.PI * n + phase * (k + 1)), 0);
    const out = reach * (0.55 + 0.45 * wave);
    return [centre[0] + along[0] * back + Math.cos(a) * (r + out), centre[1] + along[1] * back + Math.sin(a) * (r + out)];
  });
}

/** How far the tear of a sheet this size may reach, in design px. */
export const tearReach = (width: number, height: number) => TEAR_OUT * Math.min(1, Math.min(width, height) / TEAR_FULL);

/** The soft folds of a sheet as a seamless tile of greys round 128 (\`size\` px square): broad round dents lit from the top left. */
export function foldTile(size: number): Uint8ClampedArray {
  const cells = 7;
  const at = (x: number, y: number) => {
    const v = Math.sin((((x % cells) + cells) % cells) * 127.1 + (((y % cells) + cells) % cells) * 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const height = (px: number, py: number) => {
    const x = (px / size) * cells, y = (py / size) * cells, i = Math.floor(x), j = Math.floor(y), u = ease(x - i), v = ease(y - j);
    return (at(i, j) * (1 - u) + at(i + 1, j) * u) * (1 - v) + (at(i, j + 1) * (1 - u) + at(i + 1, j + 1) * u) * v;
  };
  const d = size / 60;
  return Uint8ClampedArray.from({ length: size * size }, (_, i) => 128 + 190 * (height((i % size) + d, Math.floor(i / size) + d) - height(i % size, Math.floor(i / size))));
}
`;export{e as default};