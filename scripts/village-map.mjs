// Draws the survey sheet of the Game Map examples (public/art/map/village.svg), 1200 × 800 map units: shaded relief and
// contour lines of one height field, ink trees, buildings, the river, lanes, paddies and a compass rose. The places of
// src/docs/examples/map-data.tsx stand on what is drawn here. Same input, same file: run `node scripts/village-map.mjs`.
import { mkdirSync, writeFileSync } from "node:fs";
import { deflateSync } from "node:zlib";
import assert from "node:assert/strict";

const W = 1200, H = 800, INK = "#3b2a1a";
let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const n1 = (v) => +v.toFixed(1);

/* ---------- features, in map units ---------- */
const RIVER = [[-30, 512], [100, 532], [220, 548], [340, 572], [470, 588], [600, 588], [730, 572], [850, 530], [960, 486], [1080, 446], [1230, 418]];
const ROADS = [
  { w: 9, p: [[600, 830], [604, 740], [596, 660], [600, 588], [603, 500], [600, 410]] },
  { w: 9, p: [[600, 410], [540, 382], [470, 362], [390, 346], [300, 338], [200, 330], [110, 316], [-20, 296]] },
  { w: 7, p: [[600, 410], [690, 402], [780, 376], [860, 338], [930, 298], [985, 252], [1020, 205], [1056, 158]] },
  { w: 6, p: [[548, 384], [530, 345], [508, 312], [478, 292]] },
  { w: 5, p: [[850, 342], [930, 366], [1000, 384], [1040, 408]] },
];
const PADDIES = [[80, 652, 440, 118], [800, 622, 340, 128]];
const POND = [300, 172, 88, 46];
// x, y, width, depth, turn: footprints, the way a survey draws a village
const HOUSES = [
  [470, 268, 34, 22, -8], [446, 288, 14, 12, -8], [400, 238, 26, 18, 12], [566, 242, 24, 17, 4], [700, 206, 26, 18, -10], [784, 356, 24, 17, -20],
  [680, 300, 34, 26, 0], [420, 424, 24, 17, 6], [652, 262, 20, 15, 14], [612, 330, 20, 15, -6], [728, 462, 14, 11, 0], [746, 462, 14, 11, 0], [764, 462, 14, 11, 0], [736, 480, 14, 11, 0], [756, 480, 14, 11, 0],
  [520, 440, 22, 16, 18], [330, 372, 22, 16, -4], [1060, 118, 30, 30, 45], [1060, 118, 16, 16, 45],
];

/* ---------- the height field ---------- */
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x, y) => {
  const xi = Math.floor(x), yi = Math.floor(y), f = (t) => t * t * (3 - 2 * t), u = f(x - xi), v = f(y - yi);
  return (hash(xi, yi) * (1 - u) + hash(xi + 1, yi) * u) * (1 - v) + (hash(xi, yi + 1) * (1 - u) + hash(xi + 1, yi + 1) * u) * v;
};
const segDist = (x, y, pts) => {
  let d = Infinity;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i], t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)));
    d = Math.min(d, Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay)));
  }
  return d;
};
const HILLS = [[1075, 70, 170, 130, 300], [880, 120, 130, 100, 90], [110, 190, 130, 90, 110], [-10, 40, 200, 120, 170], [560, 40, 190, 70, 90], [230, 430, 110, 50, 45], [1180, 620, 120, 110, 110], [670, 760, 90, 70, 60], [20, 800, 150, 110, 60]];
const height = (x, y) => {
  let h = HILLS.reduce((s, [cx, cy, rx, ry, a]) => s + a * Math.exp(-(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2)), 0);
  h += 70 * noise(x / 170 + 3, y / 170 + 9) + 26 * noise(x / 62, y / 62) + 9 * noise(x / 25, y / 25);
  return h * Math.min(1, 0.12 + segDist(x, y, RIVER) / 190);
};

/** Contour lines of one level: marching squares over a 10-unit grid, the segments joined into lines. */
function contour(level, step = 10) {
  const segs = [], key = (p) => `${p[0].toFixed(2)},${p[1].toFixed(2)}`;
  for (let y = -20; y < H + 20; y += step) for (let x = -20; x < W + 20; x += step) {
    const c = [[x, y], [x + step, y], [x + step, y + step], [x, y + step]], v = c.map(([a, b]) => height(a, b) - level), cut = [];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; if (v[i] > 0 !== v[j] > 0) { const t = v[i] / (v[i] - v[j]); cut.push([c[i][0] + t * (c[j][0] - c[i][0]), c[i][1] + t * (c[j][1] - c[i][1])]); } }
    for (let i = 0; i + 1 < cut.length; i += 2) segs.push([cut[i], cut[i + 1]]);
  }
  const at = new Map();
  segs.forEach((s) => s.forEach((p) => at.set(key(p), [...(at.get(key(p)) ?? []), s])));
  const used = new Set(), lines = [];
  for (const s of segs) {
    if (used.has(s)) continue;
    used.add(s);
    const line = [...s];
    for (const end of ["push", "unshift"]) for (;;) {
      const tip = end === "push" ? line[line.length - 1] : line[0], next = at.get(key(tip)).find((o) => !used.has(o));
      if (!next) break;
      used.add(next);
      line[end](key(next[0]) === key(tip) ? next[1] : next[0]);
    }
    if (line.length > 5) lines.push(line.filter((_, i) => i % 2 === 0 || i === line.length - 1));
  }
  return lines;
}
/** A soft line through points: a quadratic through each middle. */
const soft = (pts) => pts.length < 3 ? `M${pts.map((p) => p.map(n1).join(" ")).join("L")}` : `M${pts[0].map(n1).join(" ")}` + pts.slice(1, -1).map((p, i) => {
  const q = pts[i + 2], last = i === pts.length - 3;
  return `Q${n1(p[0])} ${n1(p[1])} ${n1(last ? q[0] : (p[0] + q[0]) / 2)} ${n1(last ? q[1] : (p[1] + q[1]) / 2)}`;
}).join("");

/** The relief as a small grey PNG with alpha: light from the north-west. */
function relief(w = 300, h = 200) {
  const raw = Buffer.alloc((w * 2 + 1) * h), s = W / w;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const x = i * s, y = j * s, slope = (height(x + 4, y) - height(x - 4, y) + height(x, y + 4) - height(x, y - 4)) / 8;
    const o = j * (w * 2 + 1) + 1 + i * 2;
    raw[o] = slope < 0 ? 30 : 255;
    raw[o + 1] = Math.min(120, Math.abs(slope) * (slope < 0 ? 60 : 42));
  }
  const crcT = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
  const chunk = (type, data) => {
    const body = Buffer.concat([Buffer.from(type), data]), len = Buffer.alloc(4), crc = Buffer.alloc(4);
    len.writeUInt32BE(data.length);
    crc.writeUInt32BE((body.reduce((c, b) => crcT[(c ^ b) & 255] ^ (c >>> 8), 0xffffffff) ^ 0xffffffff) >>> 0);
    return Buffer.concat([len, body, crc]);
  };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 4;
  return `data:image/png;base64,${Buffer.concat([Buffer.from("\x89PNG\r\n\x1a\n", "latin1"), chunk("IHDR", ihdr), chunk("IDAT", deflateSync(raw, { level: 9 })), chunk("IEND", Buffer.alloc(0))]).toString("base64")}`;
}

/* ---------- drawing ---------- */
const clear = (x, y, pad = 0) => segDist(x, y, RIVER) > 52 + pad && ROADS.every((r) => segDist(x, y, r.p) > 16 + pad)
  && PADDIES.every(([a, b, w, h]) => x < a - 12 || x > a + w + 12 || y < b - 8 || y > b + h + 18)
  && ((x - POND[0]) / (POND[2] + 16)) ** 2 + ((y - POND[1]) / (POND[3] + 14)) ** 2 > 1 && HOUSES.every(([a, b]) => Math.hypot(x - a, y - b) > 30);
const trees = [];
const plant = (kind, x, y) => { if (clear(x, y) && trees.every((t) => Math.hypot(t.x - x, (t.y - y) * 1.5) > 12)) trees.push({ kind, x, y }); };
for (let i = 0; i < 9000; i++) {
  const x = rnd() * W, y = rnd() * H, wood = noise(x / 110 + 40, y / 110 + 7);
  if (((x - 122) / 112) ** 2 + ((y - 215) / 78) ** 2 < 1) plant("b", x, y);
  else if (wood > 0.62 || (height(x, y) > 185 && wood > 0.4)) plant(height(x, y) > 150 ? "p" : "t", x, y);
}
for (let i = 0; i < 24; i++) plant("t", 812 + (i % 6) * 21, 186 + Math.floor(i / 6) * 20);
trees.push({ kind: "o", x: 560, y: 372 });
trees.sort((a, b) => a.y - b.y);

const levels = Array.from({ length: 18 }, (_, i) => 24 + i * 20);
const lines = levels.map((l, i) => `<path d="${contour(l).map(soft).join("")}"${i % 4 === 3 ? ' stroke-width="1.5" opacity=".62"' : ""}/>`).join("");
const bank = (off, sway = 4) => { // the river's line moved sideways, a little uneven
  const p = [];
  for (let i = 0; i < RIVER.length - 1; i++) for (let t = 0; t < 1; t += 0.125) {
    const [ax, ay] = RIVER[i], [bx, by] = RIVER[i + 1], l = Math.hypot(bx - ax, by - ay);
    const o = off + (noise((ax + t * (bx - ax)) / 38 + off, 3) - 0.5) * sway * 4;
    p.push([ax + t * (bx - ax) - ((by - ay) / l) * o, ay + t * (by - ay) + ((bx - ax) / l) * o]);
  }
  return p;
};
const water = [...bank(-38), ...bank(38).reverse()];
const pond = (k) => `${soft(Array.from({ length: 25 }, (_, i) => { const a = (i * Math.PI) / 12, w = k * (0.88 + 0.24 * noise(Math.cos(a) * 1.7 + 9, Math.sin(a) * 1.7 + 9)); return [POND[0] + Math.cos(a) * POND[2] * w, POND[1] + Math.sin(a) * POND[3] * w]; }))}Z`;
const paddy = ([x, y, w, h]) => {
  const cols = Math.round(w / 74), out = [`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#c3c189" stroke="${INK}" stroke-width="1.6"/>`];
  let rows = "";
  for (let i = 0; i < cols; i++) for (let j = 0; j < 2; j++) {
    const a = x + (i * w) / cols, b = y + (j * h) / 2, cw = w / cols, ch = h / 2;
    rows += `M${n1(a)} ${n1(b)}h${n1(cw)}v${n1(ch)}`;
    for (let k = 1; k < 7; k++) rows += (i + j) % 2 ? `M${n1(a + 5)} ${n1(b + (k * ch) / 7)}h${n1(cw - 10)}` : `M${n1(a + (k * cw) / 7)} ${n1(b + 5)}v${n1(ch - 10)}`;
  }
  return out[0] + `<path d="${rows}" fill="none" stroke="${INK}" stroke-width=".8" opacity=".55"/>`;
};
const rose = (x, y, r) => {
  const pt = (a, l) => `${n1(Math.sin(a) * l)} ${n1(-Math.cos(a) * l)}`;
  let dark = "", light = "";
  for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, l = i % 2 ? r * 0.55 : r; dark += `M0 0L${pt(a, l)}L${pt(a + 0.39, r * 0.2)}Z`; light += `M0 0L${pt(a, l)}L${pt(a - 0.39, r * 0.2)}Z`; }
  return `<g transform="translate(${x} ${y})" stroke="${INK}" stroke-width="1" stroke-linejoin="round"><circle r="${r * 0.7}" fill="none"/><circle r="${r * 0.64}" fill="none" stroke-width=".6"/><path d="${light}" fill="#efe3c6"/><path d="${dark}" fill="${INK}"/><path d="M-5 ${-r - 6}v-13l10 13v-13" fill="none" stroke-width="2"/></g>`;
};
const grid = Array.from({ length: 5 }, (_, i) => `M${(i + 1) * 200} 0V800`).join("") + Array.from({ length: 3 }, (_, i) => `M0 ${(i + 1) * 200}H1200`).join("");
const wash = (x, y, rx, ry, c, o) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}"/>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs>
<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="34"/></filter>
<g id="t"><path d="M0 1V-4M-6-6a4.5 4.5 0 0 1 2-7a5 5 0 0 1 8 0a4.5 4.5 0 0 1 2 7q-3 3.500-6 2q-3 1.500-6-2Z" fill="#a9a873" fill-opacity=".8"/><path d="M1-6q3-.5 4-3M2-9q2 0 2-2" /></g>
<g id="p"><path d="M0 2V-3M0-17L-5-3Q0-1.5 5-3Z" fill="#8f9468" fill-opacity=".85"/><path d="M0-14l3 5M0-10l3.5 5M0-7l1.5 3"/></g>
<g id="b"><path d="M-3 1Q-4-9 0-17M1 1Q2-8-3-14M4 1Q3-7 6-15M0-17q4 1 5 4M0-17q-4 0-5 3M6-15q3 0 4 3M-3-14q-3 0-4 3"/></g>
<g id="o"><path d="M-3 4Q-1-4-4-8M3 4Q1-4 4-8M-16-8a9 9 0 0 1 4-13a11 11 0 0 1 24 0a9 9 0 0 1 4 13q-8 5-16 1q-8 4-16-1Z" fill="#a9a873" fill-opacity=".9"/><path d="M4-10q7 0 9-6M5-16q5-1 5-5M-9-10v6M10-10v5"/></g>
</defs>
<rect width="${W}" height="${H}" fill="#e6d7b3"/>
<g filter="url(#soft)">${wash(120, 210, 150, 100, "#9ea26b", 0.6)}${wash(560, 330, 260, 130, "#d9b878", 0.45)}${wash(1060, 90, 210, 150, "#a98a5c", 0.5)}${wash(860, 210, 110, 70, "#a9a970", 0.5)}${wash(300, 700, 280, 90, "#b4b476", 0.45)}${wash(980, 690, 240, 90, "#b4b476", 0.45)}${wash(250, 440, 150, 60, "#a9a970", 0.35)}${wash(30, 30, 200, 100, "#a98a5c", 0.35)}</g>
<image href="${relief()}" width="${W}" height="${H}" preserveAspectRatio="none" opacity=".62"/>
<path d="${grid}" fill="none" stroke="${INK}" stroke-width=".7" opacity=".22"/>
<g fill="none" stroke="#7b5a35" stroke-width=".9" opacity=".72">${lines}</g>
<path d="${soft(water)}Z" fill="#b4c4bb" stroke="${INK}" stroke-width="1.9"/>
<g fill="none" stroke="#4c6468"><path d="${soft(bank(-34))}${soft(bank(34))}" stroke-width="7" opacity=".16"/><path d="${soft(bank(-30))}${soft(bank(30))}" opacity=".6"/><path d="${soft(bank(-23))}${soft(bank(23))}" opacity=".36"/><path d="${soft(bank(-2, 6))}" stroke-dasharray="46 60" opacity=".4"/></g>
<g stroke="${INK}"><path d="${pond(1)}" fill="#b4c4bb" stroke-width="1.7"/><path d="${pond(0.91)}${pond(0.82)}" fill="none" stroke="#4c6468" stroke-width=".9" opacity=".5"/>
<path d="M258 180a9 5 0 1 0 9 4l-8 1ZM336 192a8 4.5 0 1 0 8 3.600l-7 1ZM330 158a7 4 0 1 0 7 3l-6 1Z" fill="#a9a873" stroke-width="1"/></g>
<g fill="none" stroke-linecap="round">${ROADS.map((r) => `<path d="${soft(r.p)}" stroke="${INK}" stroke-width="${r.w + 2.6}"/>`).join("")}${ROADS.map((r) => `<path d="${soft(r.p)}" stroke="#f0e2be" stroke-width="${r.w}"/>`).join("")}</g>
${PADDIES.map(paddy).join("")}
<g stroke="${INK}" stroke-width="1.8"><path d="M588 540h24v96h-24Z" fill="#d9bd88"/><path d="${Array.from({ length: 11 }, (_, i) => `M588 ${548 + i * 8}h24`).join("")}M582 536l6 6M618 536l-6 6M582 640l6-6M618 640l-6-6" stroke-width="1"/>
<path d="M1034 404h12v44h22v8h-34Z" fill="#d9bd88"/><path d="M1034 414h12M1034 424h12M1034 434h12M1046 448v8M1056 448v8" stroke-width="1"/></g>
<g stroke="${INK}" stroke-width="1.3" fill="#6d4a30">${HOUSES.map(([x, y, w, d, a], i) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="${-w / 2 + 2.5}" y="${-d / 2 + 3}" width="${w}" height="${d}" fill="${INK}" opacity=".3" stroke="none"/><rect x="${-w / 2}" y="${-d / 2}" width="${w}" height="${d}"${i === HOUSES.length - 1 ? ' fill="#efe3c6"' : ""}/><path d="M${-w / 2} 0h${w}" stroke="#e6d7b3" stroke-width=".9"/></g>`).join("")}</g>
<g stroke="${INK}" stroke-width="1.1" fill="none" stroke-linecap="round" stroke-linejoin="round">${trees.map((t) => `<use href="#${t.kind}" transform="translate(${n1(t.x)} ${n1(t.y)}) scale(${n1(0.8 + rnd() * 0.4)})"/>`).join("")}</g>
${rose(72, 408, 40)}
<path d="M9 9H1191V791H9ZM14 14H1186V786H14Z" fill="none" stroke="${INK}" stroke-width="1.5" opacity=".7"/>
</svg>
`;
assert.ok(trees.length > 150 && lines.length > 5000 && !svg.includes("NaN"), "the sheet has its trees and contours");
mkdirSync("public/art/map", { recursive: true });
writeFileSync("public/art/map/village.svg", svg);
console.log(`village.svg ${(svg.length / 1024).toFixed(0)} KB, ${trees.length} trees`);
