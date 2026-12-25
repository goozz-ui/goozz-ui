import * as THREE from "three";
import { LAKE, SIZE, type Land } from "./land";
import type { World } from "./world";

/* The brook and the lake. A brook this steep does not slide downhill: it stands in pools and falls from one to the next over stones. */
const { clamp, lerp, smoothstep } = THREE.MathUtils; const N = SIZE + 1, DS = 0.12;
const rnd = (s: number) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
/** smooth noise on a line, -1..1 */
const hum = (x: number, k = 0) => { const h = (i: number) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; }, i = Math.floor(x), f = x - i, e = f * f * (3 - 2 * f); return h(i) * (1 - e) + h(i + 1) * e; };

type Fall = { s: number; from: number; to: number };
/** ford: the trail crosses there, so that stretch stays one quiet pool. wide: how much wider than the first brook. fade: metres over which each end thins out. boil: where a waterfall lands, and how hard */
type Bed = { seed: number; ford?: [number, number]; wide?: (s: number) => number; fade?: [number, number]; boil?: [number, number] };
export type Brook = { x: Float32Array; z: Float32Array; tx: Float32Array; tz: Float32Array; bed: Float32Array; len: number; falls: Fall[]; ride: Float32Array; wide: Float32Array; box: number[]; o: Bed };

/** Every running water of the valley: the brook of the first level, the river in the gorge below and above its fall, and what is left of it in the meadow. */
export function carve(land: Land): Brook[] {
  const from = (P: number[][]) => { const cv = new THREE.CatmullRomCurve3(P.map((p) => new THREE.Vector3(p[0], 0, p[1]))), n = Math.round(cv.getLength() / 2.5), out: THREE.Vector3[] = []; let low = 1e9; for (let i = 0; i <= n; i++) { const p = cv.getPointAt(i / n), t = cv.getTangentAt(i / n); let y = 1e9; for (let a = -2; a <= 2; a++) y = Math.min(y, land.height(p.x - t.z * a, p.z + t.x * a)); low = Math.min(low - 0.004, y); out.push(p.setY(low)); } return out; };
  return [lay(land, land.data.brook.filter((b) => b[0] > 446).map((b) => new THREE.Vector3(b[0], b[2] - 600, b[1])), { seed: 41, ford: [117.7, 120.7] }),
    lay(land, from([[297.4, 228], [296, 232], [293, 239], [290, 246], [284, 258], [272, 282], [260, 304], [246, 326], [230, 341], [212, 355]]), { seed: 57, wide: (s) => 1.45 + 0.75 * Math.exp(-((s / 8) ** 2)), fade: [0.6, 8], boil: [4.4, 1.5] }),
    lay(land, from([[352, 166], [340, 176], [329, 186], [318, 196], [309, 209], [301, 219.6], [299.4, 222.6]]), { seed: 73, wide: () => 1.15, fade: [4, 0.5] }),
    lay(land, from([[188, 372], [172, 396], [161, 414], [158, 430], [163, 450], [171, 468], [178, 478], [192, 491], [208, 504]]), { seed: 91, wide: () => 0.8, fade: [6, 8] })];
}
/** Lay out one stream and press its channel into the land, before anything grows there. */
function lay(land: Land, B: THREE.Vector3[], o: Bed): Brook {
  const cv = new THREE.CatmullRomCurve3(B), FORD = o.ford ?? [-9, -9]; cv.arcLengthDivisions = 1200;
  const len = cv.getLength(), n = Math.floor(len / DS) + 1, f = () => new Float32Array(n), q: Brook = { x: f(), z: f(), tx: f(), tz: f(), bed: f(), len, falls: [], ride: f(), wide: f(), box: [1e9, 1e9, -1e9, -1e9], o }, P = new THREE.Vector3(), T = new THREE.Vector3();
  for (let i = 0; i < n; i++) { cv.getPointAt(i / (n - 1), P); cv.getTangentAt(i / (n - 1), T); const l = Math.hypot(T.x, T.z); q.x[i] = P.x; q.z[i] = P.z; q.bed[i] = P.y; q.tx[i] = T.x / l; q.tz[i] = T.z / l; q.wide[i] = o.wide?.(i * DS) ?? 1; q.box = [Math.min(q.box[0], P.x), Math.min(q.box[1], P.z), Math.max(q.box[2], P.x), Math.max(q.box[3], P.z)]; }
  const R = Math.ceil(6 * Math.max(...q.wide));
  const best = new Map<number, [number, number]>(); for (let i = 0; i < n; i += 4) for (let z = Math.floor(q.z[i]) - R; z <= q.z[i] + R; z++) for (let x = Math.floor(q.x[i]) - R; x <= q.x[i] + R; x++) { if (x < 0 || z < 0 || x >= N || z >= N) continue; const d = Math.hypot(x - q.x[i], z - q.z[i]), k = z * N + x, b = best.get(k); if (!b || d < b[0]) best.set(k, [d, i]); }
  for (const [k, [d, i]] of best) { const w = (1.55 + 0.4 * hum(i * DS * 0.22, 3)) * q.wide[i], t = q.bed[i] + (d < w ? -0.3 * (1 - (d / w) ** 2) : (d - w) * 0.46), m = (o.wide ? 1 - smoothstep(d, w * 0.96, w + 1.5) : smoothstep(6 - d, 0.6, 3.2)) * smoothstep(q.bed[i], LAKE + 0.02, LAKE + 0.5); land.h[k] = lerp(land.h[k], t, m); }
  const r = rnd(o.seed), at = (s: number) => q.bed[clamp(Math.round(s / DS), 0, n - 1)]; let s = 1, level = at(1) + 0.05;
  while (s < len - 4) { const slope = (at(s - 1.5) - at(s + 1.5)) / 3; if (slope < 0.045) { s += 1; continue; } const w = q.wide[clamp(Math.round(s / DS), 0, n - 1)]; let L = clamp((0.15 + r() * 0.2 + slope * 0.4) / slope, 0.9, 3.6) * w; if (s + L > FORD[0] && s + L < FORD[1]) L = FORD[1] - s; const to = Math.max(at(s + L) + 0.05, LAKE + 0.004); s += L; if (level - to > 0.06) { q.falls.push({ s, from: level, to }); level = to; } }
  // a gravel bar lies across the ford, so the water there reaches the knee and no higher
  if (o.ford) for (const [c, [, i]] of best) { const s = i * DS; if (s > FORD[0] - 0.4 && s < FORD[1] + 0.3) land.h[c] = Math.max(land.h[c], calm(q, s, q.falls.filter((v) => v.s < s).length) - 0.33); }
  let k = 0; const raw = f(); for (let i = 0; i < n; i++) { while (k < q.falls.length && q.falls[k].s < i * DS) k++; raw[i] = calm(q, i * DS, k); }
  for (let i = 0; i < n; i++) { let a = 0, w = 0; for (let j = -14; j <= 14; j++) { const o = clamp(i + j, 0, n - 1), g = 15 - Math.abs(j); a += Math.max(raw[o], raw[Math.max(o - 8, 0)]) * g; w += g; } q.ride[i] = a / w; }
  return q;
}
/** level of the pool that lies between fall k-1 and fall k; where the brook flattens it follows its bed down to the lake */
const calm = (q: Brook, s: number, k: number) => { const up = q.falls[k - 1], dn = q.falls[k], bed = q.bed[clamp(Math.round(s / DS), 0, q.bed.length - 1)]; const y = up ? up.to : dn ? dn.from : bed + 0.1; return Math.max(dn ? y : Math.min(y, bed + 0.24), LAKE + 0.004); };
const steep = (h: number) => 0.2 + 0.55 * h;

/** is this point near enough to the stream to ask more? */
export const beside = (q: Brook, x: number, z: number, m: number) => x > q.box[0] - m && z > q.box[1] - m && x < q.box[2] + m && z < q.box[3] + m;
/** place beside the brook: metres along it, metres across it, water level */
export function where(q: Brook, x: number, z: number) { let b = 1e9, i = 0; for (let j = 0; j < q.x.length; j += 4) { const d = (q.x[j] - x) ** 2 + (q.z[j] - z) ** 2; if (d < b) { b = d; i = j; } } const s = i * DS + (x - q.x[i]) * q.tx[i] + (z - q.z[i]) * q.tz[i]; let k = 0; while (k < q.falls.length && q.falls[k].s + 0.1 < s) k++; return { d: Math.sqrt(b), s, o: (z - q.z[i]) * q.tx[i] - (x - q.x[i]) * q.tz[i], y: calm(q, s, k), i }; }

/** One small tile that repeats without a seam: slope of the ripples in RG, lace of bubbles in B, height in A. */
export function waves() {
  const S = 256, H = new Float32Array(S * S), gx = new Float32Array(S * S), gz = new Float32Array(S * S), out = new Uint8Array(S * S * 4), r = rnd(9), tau = Math.PI * 2;
  for (let w = 0; w < 56; w++) { const k = 1.5 * 18 ** r(), a = r() * tau, kx = Math.round(Math.cos(a) * k), kz = Math.round(Math.sin(a) * k), K = Math.hypot(kx, kz); if (!K) continue; const amp = K ** -1.35, ph = r() * tau; for (let z = 0; z < S; z++) for (let x = 0; x < S; x++) { const p = ((kx * x + kz * z) / S) * tau + ph, i = z * S + x, c = Math.cos(p) * amp; H[i] += Math.sin(p) * amp; gx[i] += c * kx; gz[i] += c * kz; } }
  const rms = (a: Float32Array) => Math.sqrt(a.reduce((s, v) => s + v * v, 0) / a.length), hr = rms(H), gr = (rms(gx) + rms(gz)) / 2;
  const cells = (C: number) => { const p = Array.from({ length: C * C }, () => [r(), r(), 0.45 + r() * 1.1]); return (x: number, z: number) => { let a = 9, b = 9; const u = (x / S) * C, v = (z / S) * C, cx = Math.floor(u), cz = Math.floor(v); for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const q = p[((cz + j + C) % C) * C + ((cx + i + C) % C)], d = Math.hypot(cx + i + q[0] - u, cz + j + q[1] - v) * q[2]; if (d < a) { b = a; a = d; } else if (d < b) b = d; } return Math.max(0, 1 - (b - a) * 2.1); }; }, big = cells(17), small = cells(58);
  for (let z = 0; z < S; z++) for (let x = 0; x < S; x++) { const i = z * S + x, o = i * 4, u = (v: number) => clamp(v * 127.5 + 127.5, 0, 255), h = clamp(H[i] / hr / 2.6, -1, 1), wx = x + (gx[i] / gr) * 5, wz = z + (gz[i] / gr) * 5; out[o] = u(gx[i] / gr / 3); out[o + 1] = u(gz[i] / gr / 3); out[o + 2] = clamp(big(wx, wz) ** 1.6 * (0.62 + 0.5 * h) + small(wx, wz) ** 1.3 * (0.42 - 0.3 * h), 0, 1) * 255; out[o + 3] = u(h); }
  const t = new THREE.DataTexture(out, S, S); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}

/** Wind ripples on still water: a random sea in one square tile, built from its spectrum, wind along +x. Slopes in RG, 1 = three times their usual size. */
export function ripples() {
  const S = 512, r = rnd(77), tau = Math.PI * 2, gauss = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(tau * r()), n2 = S * S, xr = new Float32Array(n2), xi = new Float32Array(n2), zr = new Float32Array(n2), zi = new Float32Array(n2);
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const kx = i < S / 2 ? i : i - S, kz = j < S / 2 ? j : j - S, K = Math.hypot(kx, kz); if (K < 2 || K > 170) continue; const c = kx / K, a = (Math.exp(-((5.5 / K) ** 2)) * K ** -1.75 * (0.10 + Math.max(c, 0) ** 3 + 0.16 * Math.max(-c, 0) ** 3)), o = j * S + i, re = gauss() * a, im = gauss() * a; /* times i k */ xr[o] = -im * c; xi[o] = re * c; zr[o] = (-im * kz) / K; zi[o] = (re * kz) / K; }
  const co = Float32Array.from({ length: S / 2 }, (_, i) => Math.cos((tau * i) / S)), si = Float32Array.from({ length: S / 2 }, (_, i) => Math.sin((tau * i) / S)), a = new Float32Array(S), b = new Float32Array(S);
  const line = (R: Float32Array, I: Float32Array, o: number, st: number) => { for (let i = 0, j = 0; i < S; i++) { a[j] = R[o + i * st]; b[j] = I[o + i * st]; let m = S >> 1; while (m && j & m) { j ^= m; m >>= 1; } j |= m; } for (let L = 2; L <= S; L <<= 1) { const h = L >> 1, q = S / L; for (let s = 0; s < S; s += L) for (let k = 0; k < h; k++) { const u = s + k, v = u + h, c = co[k * q], d = si[k * q], x = a[v] * c - b[v] * d, y = a[v] * d + b[v] * c; a[v] = a[u] - x; b[v] = b[u] - y; a[u] += x; b[u] += y; } } for (let i = 0; i < S; i++) { R[o + i * st] = a[i]; I[o + i * st] = b[i]; } };
  for (const [R, I] of [[xr, xi], [zr, zi]]) { for (let j = 0; j < S; j++) line(R, I, j * S, 1); for (let i = 0; i < S; i++) line(R, I, i, S); }
  let q = 0; for (let i = 0; i < n2; i++) q += xr[i] ** 2 + zr[i] ** 2; const k = 127.5 / 3 / Math.sqrt(q / n2), out = new Uint8Array(n2 * 4); for (let i = 0; i < n2; i++) { out[i * 4] = clamp(127.5 + xr[i] * k, 0, 255); out[i * 4 + 1] = clamp(127.5 + zr[i] * k, 0, 255); out[i * 4 + 3] = 255; }
  const t = new THREE.DataTexture(out, S, S); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 16; t.needsUpdate = true; return t;
}

/** Cushion moss seen from above: thousands of small stars, the young ones on top. R = height and light, G = age. */
export function moss() {
  const S = 512, out = new Uint8Array(S * S * 4), top = new Float32Array(S * S), r = rnd(23);
  for (let i = 0; i < 5200; i++) { const cx = r() * S, cz = r() * S, R = 5 + r() * 8, h = (i / 5200) * 0.75 + r() * 0.25, n = 5 + ((r() * 4) | 0), a0 = r() * 6.283, age = r() * 255; for (let z = Math.ceil(-R); z <= R; z++) for (let x = Math.ceil(-R); x <= R; x++) { const d = Math.hypot(x, z) / R; if (d > 1) continue; const leaf = Math.abs(Math.cos((Math.atan2(z, x) + a0) * n * 0.5)), v = h * (1 - 0.55 * d) * (d < 0.3 || leaf > d * 0.95 ? 1 : 0); const o = (((cz + z) & (S - 1)) * S + ((cx + x) & (S - 1))); if (v > top[o]) { top[o] = v; out[o * 4 + 1] = age; } } }
  for (let i = 0; i < top.length; i++) { out[i * 4] = Math.min(top[i], 1) * 255; out[i * 4 + 3] = 255; }
  const t = new THREE.DataTexture(out, S, S); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}

const LIB = /* glsl */ `uniform sampler2D uCol,uDep,uWav,uMirror; uniform mat4 uP,uMirrorM; uniform vec4 uCam,uRing[6],uPush,uAir;
float lz(vec2 q){ float d=textureLod(uDep,q,0.).r; return uCam.x*uCam.y/(uCam.y-d*(uCam.y-uCam.x)); }
vec3 open(vec4 c){ return c.rgb/max(1.-max(c.r,max(c.g,c.b)),.012); }
vec4 wav(vec2 p){ vec4 c=texture2D(uWav,p); return vec4(c.rg*2.-1.,c.ba); }
/* what lies under the surface: bent by it, dimmed by the way through; w = depth of the water here */
vec4 under(vec3 n,vec3 g,vec3 v,float murk,float sun,float glow,float tea){ vec2 q=gl_FragCoord.xy*uCam.zw; float D=distance(uEye,vW), zw=-(viewMatrix*vec4(vW,1.)).z, t0=max(lz(q)/zw-1.,0.)*D; vec2 o=(viewMatrix*vec4(n-g,0.)).xy*vec2(uP[0][0],uP[1][1])*min(t0,.9)*.36/zw; float z=lz(q+o); if(z<zw+.01){ o=vec2(0.); z=lz(q); } float t=max(z/zw-1.,0.)*D;
  vec3 c=open(textureLod(uCol,clamp(q+o,.001,.999),0.)); c*=1.+glow*sun*smoothstep(0.,.25,t); c*=exp(-t*mix(vec3(.98,.46,.44),vec3(1.1,1.9,3.4),tea)*murk); c+=(skylight(vec3(0.,1.,0.))*mix(vec3(.020,.027,.019),vec3(.013,.009,.004),tea)+uSunCol*sun*vec3(.012,.018,.010)*(1.-.7*tea))*(1.-exp(-t*1.4*murk)); return vec4(c,t0*max(abs(v.y),.04)); }
`;

export function water(W: World, streams: Brook[]) {
  const uni = { uCol: W.behind, uDep: W.behindZ, uWav: { value: W.waves }, uRip: { value: ripples() }, uMirror: W.mirror, uMirrorM: W.mirrorM, uP: W.proj, uCam: W.lens, uRing: W.rings, uAir: W.air }, o: THREE.ShaderMaterialParameters = { transparent: true, depthWrite: true, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor };
  const lake = W.mat("void main(){ vW=(modelMatrix*vec4(position,1.)).xyz; vN=vec3(0.,1.,0.); vUv=vW.xz; vC=vI=vec4(0.); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }", /* glsl */ `${LIB}
uniform float uRain; uniform sampler2D uRip;
/* one train of ripples: tile size in metres, turned a little off the wind, running at the speed its waves really have */
vec2 train(vec2 p,float L,float a,float s){ vec2 e=vec2(.8*cos(a)-.6*sin(a),.6*cos(a)+.8*sin(a)); vec2 q=vec2(dot(p,e),dot(p,vec2(-e.y,e.x))); vec2 g=(texture2D(uRip,vec2(q.x-uTime*s,q.y)/L).rg*2.-1.)*3.; return e*g.x+vec2(-e.y,e.x)*g.y; }
/* drops: every cell of a drifting grid rings once in a while */
vec2 drops(vec2 p,float t){ vec2 g=vec2(0.); for(int k=0;k<2;k++){ vec2 q=p*(k==0?2.3:3.7)+float(k)*7.3, i=floor(q), f=fract(q)-.5; float h=h21(i+float(k)*31.), a=fract(t*(.75+.4*h)+h*17.); vec2 c=(vec2(h21(i+3.),h21(i+9.))-.5)*.5, d=f-c; float l=length(d), w=sin((l-a*.45)*46.)*exp(-pow((l-a*.45)*11.,2.))*(1.-a)*(1.-a); g+=d/max(l,.02)*w; } return g; }
void main(){ float t=uTime, D=distance(uEye,vW); vec2 p=vW.xz;
  float puff=smoothstep(.42,.74,fbm(p*.021-uWind.xy*t*.05)+uWind.z*.22-.08);
  /* breath of wind: ripples stand in patches with streaks of glass between them */
  float streak=smoothstep(.30,.72,fbm(vec2(dot(p,vec2(.8,.6))*.035-t*.012,dot(p,vec2(-.6,.8))*.16))), blow=mix(.22,1.,puff)*mix(.45,1.,streak)*(1.+.8*uWind.z);
  vec2 g=train(p,13.,.0,1.30)*.007+(train(p,5.3,.42,.98)*.020+train(p+3.1,2.3,-.36,.70)*.027+train(p+7.7,.86,.13,.45)*.034)*blow;
  float foot=max(length(dFdx(p)),length(dFdy(p))), lost=blow*blow*(.0004*smoothstep(.25,1.6,foot)+.0008*smoothstep(.1,.7,foot)+.0013*smoothstep(.04,.3,foot)); /* slopes too small to see still scatter the light */
  for(int i=0;i<6;i++){ vec4 r=uRing[i]; float k=t-r.z; if(k<0.||k>7.) continue; vec2 d=p-r.xy; float l=length(d), w=sin((l-k*.55)*22.)*exp(-pow((l-k*.55)*3.2,2.))*exp(-k*.55)*r.w; g+=d/max(l,.02)*w*.14; }
  if(uRain>0.) g+=drops(p,t)*uRain*.30*smoothstep(26.,4.,D);
  vec3 n=normalize(vec3(g.x,1.,g.y)), v=normalize(uEye-vW); float sh=sunlight(vW,vec3(0.,1.,0.),.9); vec4 u=under(n,vec3(0.,1.,0.),v,1.15,sh,clamp(-dot(g,vec2(.8,.6))*9.,-.6,1.2),step(20.,vW.y));
  vec4 P=uMirrorM*vec4(vW,1.); 
  /* a slope turned to the eye lifts the mirrored ray by twice its angle; sideways it hardly matters when looking low over the water */
  vec2 h2=normalize(v.xz+1e-5); float al=dot(g,h2), sd=dot(g,vec2(-h2.y,h2.x)), hid=max(v.y,.03); al=al<-hid*.6?-hid*.6-(al+hid*.6)*.35:al; vec2 s=P.xy/P.w*.5+.5+vec2(-sd*max(v.y,.06)*uP[0][0],al*uP[1][1]);
  float sg=sqrt(lost)*uP[1][1], soft=clamp(log2(1.+sg*180.),.0,4.); vec3 r=vec3(0.); for(int i=0;i<5;i++) r+=open(textureLod(uMirror,clamp(s+vec2(0.,(float(i)-1.6)*.75*sg),.002,.998),soft))*.2;
  vec3 d=reflect(-v,n); float air=exp(-min(.0065*uAir.x*uAir.z/max(d.y,.004),2.2)); r=mix(skylight(vec3(d.x*.6,.7,d.z*.6))*.92,r,air);
  float nv=max(dot(n,v),.015), f=.02+.98*pow(1.-nv,5.); f=mix(f,.02+.98*pow(1.-max(nv,sqrt(lost)*1.2+v.y),5.),.7); vec3 x=mix(u.rgb,r,f)+uSunCol*sh*ggx(n,v,uSun,clamp(.045+sqrt(lost)*2.4,.045,.3))*f*2.; gl_FragColor=pack(x,smoothstep(.0,.03,u.w)); }`, uni, o);
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(420, 300).rotateX(-Math.PI / 2).translate(330, LAKE, 610), lake); W.waters.add(pl);
  // the pond behind the beaver dam: the same water, at a height that changes
  W.pond = new THREE.Mesh(new THREE.PlaneGeometry(128, 78).rotateX(-Math.PI / 2).translate(157, 0, 434), lake); W.waters.add(W.pond);
  streams.forEach((q, i) => stream(W, q, i, uni, o));
}

function stream(W: World, q: Brook, order: number, uni: Record<string, THREE.IUniform>, o: THREE.ShaderMaterialParameters) {
  // stones hold every pool back; the water finds the gaps
  const r = rnd(1207 + order), L = W.land, kinds = ["rock_moss_set_01_rock01", "rock_moss_set_01_rock02", "rock_moss_set_01_rock03", "rock_moss_set_01_rock04", "rock_moss_set_01_rock05", "rock_moss_set_01_rock06", "rock_moss_set_02_rock07", "rock_moss_set_02_rock08", "rock_moss_set_02_rock09", "rock_moss_set_02_rock10", "rock_moss_set_02_rock11", "rock_moss_set_02_rock12", "rock_moss_set_02_rock13"], box = new Map<string, THREE.Box3>(); for (const k of kinds) { const g = W.geometryOf(k); g.computeBoundingBox(); box.set(k, g.boundingBox!); }
  const wide = (s: number) => q.wide[clamp(Math.round(s / DS), 0, q.wide.length - 1)], wild = order === 1 ? 2.6 : 1 /* the river breaks over its ledges far more raggedly than the brook */, lip = (k: number, a: number) => wild * (0.24 * hum(a * 0.8, k) + 0.12 * hum(a * 2.3, k + 40)) - (0.05 * a * a) / (q.falls[k] ? wide(q.falls[k].s) : 1);
  const spot = (s: number, a: number) => { const i = clamp(Math.round(s / DS), 0, q.x.length - 1); return [q.x[i] - q.tz[i] * a, q.z[i] + q.tx[i] * a]; };
  const set = (x: number, z: number, wide: number, top: number, wet: boolean) => { const k = kinds[(r() * kinds.length) | 0], b = box.get(k)!, g = L.height(x, z); if (Math.hypot(L.height(x + 1, z) - L.height(x - 1, z), L.height(x, z + 1) - L.height(x, z - 1)) > 5) return; const s = Math.max(wide / Math.max(b.max.x - b.min.x, b.max.z - b.min.z), ((top - g) * 1.08) / (b.max.y - b.min.y)); W.put(k, x, z, s, r() * 6.283, top - b.max.y * s - g, wet ? 1.5 : 0.3); };
  q.falls.forEach((f, k) => { const w = wide(f.s); for (let a = -3.4 * w; a < 3.4 * w; a += 0.42 + r() * 0.42 * w) { const s = f.s - lip(k, a) - 0.05 + (r() - 0.5) * 0.22, [x, z] = spot(s, a), g = L.height(x, z); if (g > f.from + 0.12 || L.trail(x, z) < 1.1) continue; const edge = g > f.from - 0.12; set(x, z, 0.42 + r() * 0.62 + (edge ? 0.3 : 0), f.from + (edge ? 0.08 + r() * 0.2 : r() < 0.34 ? 0.05 + r() * 0.14 : -0.03 - r() * 0.09), !edge || r() < 0.5); }
    for (let i = 0; i < 4; i++) { const a = (r() - 0.5) * 4.4 * w, s = f.s + 0.5 + r() * 1.5, [x, z] = spot(s, a), g = L.height(x, z); if (g < f.to + 0.1 && L.trail(x, z) > 1.1) set(x, z, 0.2 + r() * 0.4, Math.min(g + 0.1 + r() * 0.25, f.to + 0.1), true); } });
  // every stone that stands in the stream parts it
  // the opening film flies low over this stretch: no stone may stand in its way
  if (!order) for (const p of W.propList()) { if (!p.k.startsWith("rock_moss") || !beside(q, p.v[0], p.v[2], 8)) continue; const h = where(q, p.v[0], p.v[2]), g = box.get(p.k)!; if (h.s < 57 || h.s > 107 || h.d > 3) continue; const R = (Math.max(g.max.x - g.min.x, g.max.z - g.min.z) * p.v[3]) / 2, over = p.v[1] + g.max.y * p.v[3] - (q.ride[h.i] - 0.06); if (Math.abs(h.o) - R < 0.85 && over > 0) p.v[1] -= over; }
  type Stone = { s: number; o: number; r: number; up: number }; const near = new Map<number, Stone[]>();
  for (const p of W.propList()) { if (!p.k.startsWith("rock_moss") || !beside(q, p.v[0], p.v[2], 9)) continue; const h = where(q, p.v[0], p.v[2]), w = q.wide[h.i]; if (h.d > 3.6 * w) continue; const g = box.get(p.k); if (!g) continue; const R = (Math.min(g.max.x - g.min.x, g.max.z - g.min.z) * p.v[3]) / 2, top = p.v[1] + g.max.y * p.v[3]; if (top > h.y - 0.25 && h.d < 2.4 * w) p.v[6] = 1.5; const up = smoothstep(top, h.y - 0.1, h.y + 0.05); if (up > 0) for (let c = Math.floor(h.s - 1); c <= h.s + 5; c++) (near.get(c) ?? near.set(c, []).get(c)!).push({ s: h.s, o: h.o, r: R, up }); }
  const A = order === 1 ? 81 : 41, fine = order ? 0.075 : 0.04, rows: number[] = []; for (let s = 0, k = 0; s < q.len; ) { rows.push(s); while (k < q.falls.length && q.falls[k].s + 0.45 * wild + steep(q.falls[k].from - q.falls[k].to) < s) k++; const f = q.falls[k]; s += f && s > f.s - 0.62 * wild ? (order || s > 46 ? fine : 0.09) : order ? 0.18 : 0.13; }
  const n = rows.length, mid = (a: Float32Array, s: number) => { const t = clamp(s / DS, 0, a.length - 1.001), i = Math.floor(t); return lerp(a[i], a[i + 1], t - i); }, pos: number[] = [], uv: number[] = [], flow: number[] = [], dir: number[] = [], idx: number[] = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < A; j++) {
    const s = rows[i], w = wide(s), a = (j / (A - 1) - 0.5) * 7 * w, tx = mid(q.tx, s), tz = mid(q.tz, s), bed = mid(q.bed, s); let k = 0; while (k < q.falls.length && q.falls[k].s + steep(q.falls[k].from - q.falls[k].to) - lip(k, a) < s) k++;
    let y = calm(q, s, k), foam = 0, fall = 0, speed = 0.42; const f = q.falls[k], g = q.falls[k - 1];
    if (f) { const h = f.from - f.to, w = steep(h), e = s + lip(k, a) - f.s; if (e > 0) { const t = e / w; y = lerp(f.from, f.to, t ** 1.6 * (1.6 - 0.6 * t)) - 0.03 * Math.sin(Math.PI * t) * t; fall = smoothstep(t, 0.03, 0.35); foam = 0.35 + 0.55 * t; speed = 1.22 + 0.35 * Math.sin(Math.PI * t); } else speed += 0.8 * Math.exp(e / 0.4); }
    if (g) { const h = g.from - g.to, e = s + lip(k - 1, a) - g.s - steep(h); y += 0.022 * Math.exp(-((e - 0.3) ** 2) / 0.05); foam = Math.max(foam, Math.exp(-Math.max(e, 0) / (0.24 + 0.95 * h)) * (0.74 + h * 0.6)); if (!fall) speed += Math.max(0, 0.8 * Math.exp(-Math.max(e, 0) / 0.8) - (speed - 0.42)); }
    if (order === 1) y += 0.13 * hum(a * 0.55 + s * 0.16, 11) + 0.07 * hum(a * 1.4 - s * 0.5, 12);
    let side = 0; for (const m of near.get(Math.floor(s)) ?? []) { const ds = s - m.s, d = a - m.o, b = Math.abs(d); if (ds < -m.r * 2 || ds > m.r * 9) continue; side += Math.sign(d) * m.up * 0.55 * Math.exp(-(((ds + m.r) / (m.r * 1.1)) ** 2)) * Math.exp(-((d / (m.r * 1.6)) ** 2)); const lee = Math.exp(-(((ds - m.r * 1.3) / (m.r * 1.5)) ** 2) - (d / (m.r * 0.9)) ** 2); speed *= 1 - 0.75 * lee * m.up; if (ds > -m.r) foam += m.up * 0.42 * Math.exp(-(ds + m.r) / (m.r * 3)) * Math.exp(-(((b - m.r * 0.85 - Math.max(ds, 0) * 0.16) / 0.13) ** 2)); y += 0.018 * m.up * Math.exp(-(((ds + m.r * 1.2) / 0.16) ** 2) - (d / m.r) ** 2); }
    if (q.o.boil) foam = Math.max(foam, q.o.boil[1] * Math.exp(-(((s - q.o.boil[0]) / 2.6) ** 2) - (a / 3.4) ** 2)); speed *= 1 - 0.5 * smoothstep(Math.abs(a) / w, 1, 2.6); const [up, down] = q.o.fade ?? [3, 3], x = mid(q.x, s) - tz * a, z = mid(q.z, s) + tx * a, end = smoothstep(bed, LAKE - 0.12, LAKE + 0.03) * smoothstep(q.len - s, 0, down);
    pos.push(x, y, z); uv.push(a, s); flow.push(Math.min(foam, 1.2), speed, side, fall); dir.push(tx, tz, end * smoothstep(s, 0, up), 3.5 * w); if (i < n - 1 && j < A - 1) { const c = i * A + j; idx.push(c, c + 1, c + A, c + 1, c + A + 1, c + A); } }
  const g = new THREE.BufferGeometry(), at = (k: string, v: number[], c: number) => g.setAttribute(k, new THREE.Float32BufferAttribute(v, c)); at("position", pos, 3); at("uv", uv, 2); at("flow", flow, 4); at("dir", dir, 4); g.setIndex(idx); g.computeVertexNormals(); const nr = g.attributes.normal; if (nr.getY(A * 40 + 5) < 0) for (let i = 0; i < nr.count; i++) nr.setXYZ(i, -nr.getX(i), -nr.getY(i), -nr.getZ(i));
  const brook = new THREE.Mesh(g, W.mat("attribute vec4 flow,dir; void main(){ vW=position; vN=normal; vUv=uv; vC=flow; vI=dir; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }", /* glsl */ `${LIB}
/* the banks and trees in the water, walked out along the mirrored ray through what is already on screen */
vec4 bank(vec3 r){ vec3 p=(viewMatrix*vec4(vW,1.)).xyz, d=(viewMatrix*vec4(r,0.)).xyz; float j=ign(gl_FragCoord.xy), t0=0.; for(int i=0;i<16;i++){ float t=.07*pow(1.4,float(i)+j); vec3 q=p+d*t; if(q.z>-.12) break; vec4 c=uP*vec4(q,1.); vec2 s=c.xy/c.w*.5+.5; if(s.x<0.||s.x>1.||s.y<0.||s.y>1.) break; float e=-q.z-lz(s); if(e>0.&&e<(t-t0)*1.3+.12){ float a=t0,b=t; for(int k=0;k<4;k++){ float m=(a+b)*.5; q=p+d*m; c=uP*vec4(q,1.); s=c.xy/c.w*.5+.5; if(-q.z>lz(s)) b=m; else a=m; } vec2 f=smoothstep(vec2(0.),vec2(.08),s)*smoothstep(vec2(1.),vec2(.92),s); return vec4(open(textureLod(uCol,s,0.)),f.x*f.y); } t0=t; } return vec4(0.); }
void main(){ float t=uTime, foam=vC.x, speed=vC.y, fall=vC.w; vec2 p=vUv, fl=vec2(vC.z,speed);
  vec2 leg=vW.xz-uPush.xz; float wade=smoothstep(.62,.2,length(leg-vI.xy*clamp(dot(leg,vI.xy),0.,.9)*.8))*step(abs(vW.y-uPush.y-.2),.6); foam+=wade*.5;
  /* two copies of the ripples ride the current and hand over to each other, so nothing ever stretches */
  float k=t/1.15+vnoise(p*.45)*2., a=fract(k), b=fract(k+.5), m=abs(1.-2.*a), mm=inversesqrt(m*m+(1.-m)*(1.-m)); vec2 st=vec2(1.,.62), ua=(p-fl*(a-.5)*1.15)*st, ub=(p-fl*(b-.5)*1.15)*st+vec2(.37,.71);
  vec4 A=mix(wav(ua*.42),wav(ub*.42),m), B=mix(wav(ua.yx*1.27+.3),wav(ub.yx*1.27+.6),m), C=mix(wav(ua*3.1),wav(ub*3.1),m);
  float rough=clamp(speed*.42+foam*.8,0.,1.4); vec2 g=(A.xy*.075+B.yx*.075+C.xy*.05*(1.-fall))*mm*(.32+rough*1.5);
  vec3 N=normalize(vN), v=normalize(uEye-vW), n=normalize(N-vec3(-vI.y,0.,vI.x)*g.x-vec3(vI.x,0.,vI.y)*g.y); if(dot(n,v)<.02) n=normalize(n+v*(.04-dot(n,v)));
  float sh=sunlight(vW,vec3(0.,1.,0.),.9); vec4 u=under(n,vec3(0.,1.,0.),v,.9,sh,(B.w-.45)*(C.w+.4)*2.2,0.);
  vec3 r=reflect(-v,n); r.y=max(r.y,.02); vec3 env=mix(skylight(r)*.42,skycol(r,3.5),smoothstep(.22,.7,r.y)*.6); vec4 s=bank(normalize(r)); env=mix(env,s.rgb,s.a);
  float nv=max(dot(n,v),.02), F=.02+.98*pow(1.-nv,5.); vec3 c=mix(u.rgb,env,F*(1.-.6*fall))+uSunCol*sh*ggx(n,v,uSun,.1)*F*2.5;
  /* white only where air gets in: under a fall, behind a stone, along a hem */
  foam+=smoothstep(.09,.01,u.w)*.34*speed; float lace=mix(wav(ua*.8+A.xy*.05).z,wav(ub*.8+A.xy*.05).z,m)*.55+mix(wav(ua.yx*2.1+.5).z,wav(ub.yx*2.1+.2).z,m)*.5, body=mix(A.w,B.w,.5);
  float w=smoothstep(1.02-foam*.86,1.50-foam*.70,lace*.72+body*.46);
  float px=p.x+A.x*.05+B.y*.03, str=wav(vec2(px*.8,p.y*.12-t*.42)).w*.5+wav(vec2(px*1.5+.2,p.y*.3-t*.9)).w*.3+lace*.45; w=max(w,fall*smoothstep(.36,.74,str)*.92);
  vec3 up=normalize(N+vec3(0.,.6,0.)); vec3 white=(skylight(up)*.62+uSunCol*sh*(.3+.35*max(dot(up,uSun),0.)))*(.66+.4*body); c=mix(c,white,w*.86);
  float al=smoothstep(.0,.022,u.w)*vI.z*smoothstep(vI.w,vI.w-.3,abs(p.x)); if(al<.02) discard; gl_FragColor=pack(c,al); }`, uni, { ...o, side: THREE.DoubleSide })); brook.renderOrder = 1; W.waters.add(brook);
}
