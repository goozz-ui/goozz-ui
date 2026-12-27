// Draws the torn sheet of the Paper material into src/styles/paper.css: one nine-slice outline (corners, plus edges that repeat),
// its warm rim, the same pair with a baked shadow for sheets that scroll, and two seamless tiles (round folds, fibre). The browser paints each picture once, so a page full of sheets stays cheap.
// Run after changing a number here: node scripts/build-paper.mjs
import { readFileSync, writeFileSync } from "node:fs";
const file = new URL("../src/styles/paper.css", import.meta.url);
const SIZE = 300, SLICE = 48, MID = SIZE - 2 * SLICE, BASE = 4;
const n = (v) => +v.toFixed(1);
// Each edge: a few long waves [cos, sin] for 2, 3, 4 and 5 bumps. They repeat, and lie level where a corner joins.
const EDGES = [
  [[1.2, 0.8], [-1.0, 1.1], [0.6, -0.8], [0.6, 0]],
  [[1.3, 1.0], [1.1, -0.6], [-0.4, 0.4], [0.3, 0]],
  [[1.1, -0.9], [0.5, 1.2], [-1.0, -0.6], [-0.6, 0]],
  [[-1.0, 1.2], [0.8, 0.8], [0.4, -0.4], [-0.3, 0]],
].map((w) => { const lean = w.reduce((s, [, b], i) => s + b * (i + 2), 0); w[3] = [w[3][0], -lean / 5]; return w; });
const wave = (w, t) => w.reduce(([y, d], [a, b], i) => { const k = (2 * Math.PI * (i + 2)) / MID; return [y + a * Math.cos(k * t) + b * Math.sin(k * t), d + k * (b * Math.cos(k * t) - a * Math.sin(k * t))]; }, [BASE, 0]);
const CORNER = [0.6, 0.5, 0.64, 0.54]; // how full each corner is: no two alike, so a small round button looks like a pebble
// one side in its own frame (x along the edge, y inwards), then turned a quarter for the next one
const turn = [(x, y) => [x, y], (x, y) => [SIZE - y, x], (x, y) => [SIZE - x, SIZE - y], (x, y) => [y, SIZE - x]];
let d = "";
EDGES.forEach((w, side) => {
  const at = (x, y) => turn[side](x, y).map(n).join(" "), step = MID / 16;
  if (!side) d += `M${at(SLICE, wave(w, 0)[0])}`;
  for (let i = 0; i < 16; i++) {
    const [y0, d0] = wave(w, i * step), [y1, d1] = wave(w, (i + 1) * step), x = SLICE + i * step;
    d += `C${at(x + step / 3, y0 + (d0 * step) / 3)} ${at(x + (2 * step) / 3, y1 - (d1 * step) / 3)} ${at(x + step, y1)}`;
  }
  const y0 = wave(w, 0)[0], y1 = wave(EDGES[(side + 1) % 4], 0)[0], full = SLICE * CORNER[side];
  d += `C${at(SIZE - SLICE + full, y0)} ${at(SIZE - y1, SLICE - full)} ${at(SIZE - y1, SLICE)}`;
});
d += "Z";
const dip = Math.max(...EDGES.flatMap((w) => Array.from({ length: 200 }, (_, i) => wave(w, (i * MID) / 200)[0])));
if (dip > 8) throw new Error(`the tear dips ${dip.toFixed(1)}px in; past 8 it cuts into the component's box`);
const uri = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg.replace(/\n\s*/g, "")).replace(/%20/g, " ").replace(/%3D/g, "=").replace(/%3A/g, ":").replace(/%2F/g, "/").replace(/%2C/g, ",").replace(/'/g, "'")}")`;
const svg = (w, body) => uri(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${w}'>${body}</svg>`);
const grey = "<feColorMatrix values='1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 0 0 0 1'";
// PAD leaves room around the outline for the shadow: the mask lets a little of the brown there through.
const PAD = 8, FULL = SIZE + 2 * PAD;
// The brown stops 2px short: a tiled edge samples across to its far side, and drew a line where the parts meet.
const LIP = 2 - PAD;
const sheet = (y = PAD) => `<path d='${d}' transform='translate(${PAD} ${y})'`;
const blur = (id, r) => `<filter id='${id}' x='-10%' y='-10%' width='120%' height='120%'><feGaussianBlur stdDeviation='${r}'/></filter>`;
const art = {
  sheet: svg(FULL, `${blur("s", 2.6)}${sheet(PAD + 4)} opacity='.34' filter='url(#s)'/>${sheet()}/>`),
  rim: svg(FULL, `${blur("b", 4.5)}<path fill='#4a2c14' fill-rule='evenodd' d='M${LIP}${LIP}H${SIZE - LIP}V${SIZE - LIP}H${LIP}Z${d}' transform='translate(${PAD} ${PAD})'/>
    <g fill='none' stroke='#8a4f1c'>${sheet()} stroke-width='11' opacity='.36' filter='url(#b)'/>${sheet()} stroke-width='2' opacity='.16'/></g>`),
  fold: svg(400, `<filter id='f' filterUnits='userSpaceOnUse' x='-40' y='-40' width='480' height='480' color-interpolation-filters='sRGB'>
    <feTurbulence type='fractalNoise' baseFrequency='.02' numOctaves='1' seed='21' stitchTiles='stitch' x='0' y='0' width='400' height='400'/>
    <feTile/>${grey} result='h'/><feOffset dx='6' dy='7'/>
    <feComposite in2='h' operator='arithmetic' k2='-1.5' k3='2.4' k4='.03'/>${grey}/></filter><rect width='400' height='400' filter='url(#f)'/>`),
  fibre: svg(300, `<filter id='f' x='0' y='0' width='100%' height='100%' color-interpolation-filters='sRGB'>
    <feTurbulence type='fractalNoise' baseFrequency='.09 .55' numOctaves='2' seed='4' stitchTiles='stitch'/>
    <feColorMatrix values='0 0 0 0 .5 0 0 0 0 .34 0 0 0 0 .18 0 0 0 .16 -.07'/></filter><rect width='300' height='300' filter='url(#f)'/>`),
};
// A scrap: the small torn piece a control is cut from. Its corners are full enough for a 44px button.
{
  const SIDE = 140, CUT = 30, RUN = 80, ROOM = 6, ALL = SIDE + 2 * ROOM;
  // one long wave and one half as long: a third would come out as spikes on a short button
  const waves = [[0.6, 0.9, -0.7], [0.5, -0.8, 0.5], [-0.7, 0.9, 0.6], [0.6, 0.8, -0.5]].map(([a, b, c]) => [[a, b], [c, -b / 2]]);
  const at = (w, t) => w.reduce(([y, dy], [a, b], i) => { const k = (2 * Math.PI * (i + 1)) / RUN; return [y + a * Math.cos(k * t) + b * Math.sin(k * t), dy + k * (b * Math.cos(k * t) - a * Math.sin(k * t))]; }, [3, 0]);
  const spin = [(x, y) => [x, y], (x, y) => [SIDE - y, x], (x, y) => [SIDE - x, SIDE - y], (x, y) => [y, SIDE - x]];
  const full = [0.62, 0.5, 0.66, 0.54].map((v) => v * CUT);
  let o = "";
  waves.forEach((w, side) => {
    const p = (x, y) => spin[side](x, y).map(n).join(" "), step = RUN / 10;
    if (!side) o += `M${p(CUT, at(w, 0)[0])}`;
    for (let i = 0; i < 10; i++) {
      const [y0, d0] = at(w, i * step), [y1, d1] = at(w, (i + 1) * step), x = CUT + i * step;
      o += `C${p(x + step / 3, y0 + (d0 * step) / 3)} ${p(x + (2 * step) / 3, y1 - (d1 * step) / 3)} ${p(x + step, y1)}`;
    }
    const y0 = at(w, 0)[0], y1 = at(waves[(side + 1) % 4], 0)[0];
    o += `C${p(SIDE - CUT + full[side], y0)} ${p(SIDE - y1, CUT - full[side])} ${p(SIDE - y1, CUT)}`;
  });
  o += "Z";
  const piece = (y = ROOM, x = ROOM) => `<path d='${o}' transform='translate(${x} ${y})'`;
  const around = `<path fill='#4a2c14' fill-rule='evenodd' d='M${2 - ROOM}${2 - ROOM}H${SIDE + ROOM - 2}V${SIDE + ROOM - 2}H${2 - ROOM}Z${o}' transform='translate(${ROOM} ${ROOM})'/>`;
  art.scrap = svg(ALL, `${blur("s", 1.7)}${piece(ROOM + 2.5)} opacity='.42' filter='url(#s)'/>${piece()}/>`);
  art["scrap-rim"] = svg(ALL, `${blur("b", 2.6)}${around}<g fill='none' stroke='#8a4f1c'>${piece()} stroke-width='7' opacity='.42' filter='url(#b)'/>${piece()} stroke-width='1.6' opacity='.3'/></g>`);
  // Dyed paper is pale where it is torn.
  art["dyed-rim"] = svg(ALL, `${blur("b", 2.6)}${around}<g fill='none'>${piece()} stroke='#2a1408' stroke-width='8' opacity='.2' filter='url(#b)'/>${piece(ROOM - 0.9, ROOM + 0.7)} stroke='#fff3da' stroke-width='3.6' opacity='.5'/>${piece()} stroke='#fff3da' stroke-width='2.2' opacity='.5'/></g>`);
}
let css = readFileSync(file, "utf8");
for (const [name, value] of Object.entries(art)) {
  const line = new RegExp(`(--gz-paper-${name}: )[^\\n]*;`);
  if (!line.test(css)) throw new Error(`paper.css has no --gz-paper-${name}`);
  css = css.replace(line, (_, k) => `${k}${value};`);
}
writeFileSync(file, css);
