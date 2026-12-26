import * as THREE from "three";

/* The valley. x runs east, z runs south, both 0..640 m; y is metres above 600. */
export const SIZE = 640;
export const LAKE = 11.2;
const N = 641;

const h2 = (x: number, z: number) => { let n = Math.imul(x, 1597334673) ^ Math.imul(z, 3812015801 | 0); n = Math.imul(n ^ (n >>> 15), 2246822519); return ((n ^ (n >>> 13)) >>> 0) / 4294967296; };
const noise = (x: number, z: number) => { const i = Math.floor(x), j = Math.floor(z), a = x - i, b = z - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b), p = h2(i, j), q = h2(i, j + 1); return (p + (h2(i + 1, j) - p) * u) * (1 - v) + (q + (h2(i + 1, j + 1) - q) * u) * v; };
/** the country round the valley: ridges with spurs and gullies, higher the further out they stand */
const ranges = (x: number, z: number, o: number) => { const wx = x + (noise(x * 0.0021, z * 0.0021) - 0.5) * 420, wz = z + (noise(x * 0.0021 + 7, z * 0.0021 + 3) - 0.5) * 420; let s = 0, a = 0.5, f = 0.00165, w = 1; for (let i = 0; i < 6; i++) { const n = noise(wx * f + i * 19.7, wz * f - i * 7.3); let r = i ? 1 - Math.abs(n * 2 - 1) : 0.25 + 0.75 * n; r *= r * w; w = Math.min(1, r * 1.9); s += r * a; a *= 0.47; f *= 2.07; } return 18 + s * (128 + 78 * Math.min(1, Math.max(0, (o - 300) / 1500))); };

export type LandData = { trail: number[][]; brook: number[][]; river: number[][] };

async function pixels(url: string) {
  const img = await createImageBitmap(await (await fetch(url)).blob(), { colorSpaceConversion: "none", premultiplyAlpha: "none" });
  const c = new OffscreenCanvas(img.width, img.height);
  const g = c.getContext("2d", { willReadFrequently: true })!;
  g.drawImage(img, 0, 0);
  return { data: g.getImageData(0, 0, img.width, img.height).data, w: img.width, h: img.height };
}

export class Land {
  readonly h: Float32Array;
  readonly mask: Uint8ClampedArray;
  readonly zone: Uint8ClampedArray;
  readonly data: LandData;
  readonly maskTex: THREE.DataTexture;
  readonly zoneTex: THREE.DataTexture;
  /** x: height at which the sun clears the ground; y: the same with the tree tops on it */
  readonly shade: THREE.DataTexture;
  private readonly shadeData: Uint16Array;

  private constructor(h: Float32Array, mask: Uint8ClampedArray, zone: Uint8ClampedArray, data: LandData) {
    this.h = h; this.mask = mask; this.zone = zone; this.data = data;
    const tex = (d: Uint8ClampedArray) => {
      const t = new THREE.DataTexture(new Uint8Array(d.buffer.slice(0) as ArrayBuffer), SIZE, SIZE);
      t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
    };
    this.maskTex = tex(mask); this.zoneTex = tex(zone);
    this.shadeData = new Uint16Array(SIZE * SIZE * 2);
    this.shade = new THREE.DataTexture(this.shadeData, SIZE, SIZE, THREE.RGFormat, THREE.HalfFloatType);
    this.shade.minFilter = this.shade.magFilter = THREE.LinearFilter;
  }

  static async load(base: string) {
    const [a, m, z, data] = await Promise.all([pixels(base + "height.png"), pixels(base + "mask.png"), pixels(base + "zone.png"), fetch(base + "land.json").then((r) => r.json() as Promise<LandData>)]);
    const h = new Float32Array(N * N);
    for (let i = 0; i < h.length; i++) h[i] = ((a.data[i * 4] * 256 + a.data[i * 4 + 1]) / 65535) * 256;
    return new Land(h, m.data, z.data, data);
  }

  /** Smooth (cubic) ground height; hills roll on past the edge of the map. */
  height(x: number, z: number): number {
    const cx = Math.min(Math.max(x, 0.001), SIZE - 0.001), cz = Math.min(Math.max(z, 0.001), SIZE - 0.001);
    const i = Math.floor(cx), j = Math.floor(cz), a = cx - i, b = cz - j;
    const w = (t: number) => [(-t + 2 * t * t - t * t * t) / 2, (2 - 5 * t * t + 3 * t * t * t) / 2, (t + 4 * t * t - 3 * t * t * t) / 2, (-t * t + t * t * t) / 2];
    const u = w(a), v = w(b); let s = 0;
    for (let q = 0; q < 4; q++) {
      const r = Math.min(Math.max(j + q - 1, 0), N - 1) * N;
      for (let p = 0; p < 4; p++) s += this.h[r + Math.min(Math.max(i + p - 1, 0), N - 1)] * u[p] * v[q];
    }
    const o = Math.hypot(x - cx, z - cz);
    if (o > 0) {
      const f = Math.min(o / 260, 1), e = f * f * (3 - 2 * f);
      const roll = ranges(x, z, o);
      const east = Math.exp(-(((z - 600) / 170) ** 2)) * (x > SIZE ? 1 : 0);
      s = s + (roll * (1 - 0.72 * east) - s) * e + (z > SIZE ? Math.min(o * 0.35, 22) * (1 - e) : 0);
    }
    return s;
  }

  normal(x: number, z: number, out = new THREE.Vector3(), e = 0.6) {
    return out.set(this.height(x - e, z) - this.height(x + e, z), 2 * e, this.height(x, z - e) - this.height(x, z + e)).normalize();
  }

  /* past the edge of the map there is no mask: dry woodland without a trail, as the ground is painted there */
  private at(d: Uint8ClampedArray, x: number, z: number, c: number) {
    return x < 0 || z < 0 || x >= SIZE || z >= SIZE ? (c === 1 ? 0.75 : 1) : d[(Math.min(Math.max(z | 0, 0), SIZE - 1) * SIZE + Math.min(Math.max(x | 0, 0), SIZE - 1)) * 4 + c] / 255;
  }
  /** metres to open water, up to 12 */
  water(x: number, z: number) { return this.at(this.mask, x, z, 0) * 12; }
  trees(x: number, z: number) { return this.at(this.mask, x, z, 1); }
  /** metres to the trail, up to 8 */
  trail(x: number, z: number) { return this.at(this.mask, x, z, 2) * 8; }

  /** How much sky the ground sees between the crowns, and from which side it comes: r = open, gb = the bright side. `t` = x, z, reach of each crown. */
  canopy(t: number[][]) {
    const S = SIZE, D = new Float32Array(S * S), d = new Uint8Array(S * S * 4);
    for (const [x, z, r] of t) { const R = r * 1.7; for (let j = Math.max(0, Math.ceil(z - R)); j <= Math.min(S - 1, z + R); j++) for (let i = Math.max(0, Math.ceil(x - R)); i <= Math.min(S - 1, x + R); i++) { const q = 1 - ((i - x) ** 2 + (j - z) ** 2) / (R * R); if (q > 0) D[j * S + i] += q * q; } }
    const at = (i: number, j: number) => D[Math.min(Math.max(j, 0), S - 1) * S + Math.min(Math.max(i, 0), S - 1)];
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const o = (j * S + i) * 4, gx = at(i - 2, j) - at(i + 2, j), gz = at(i, j - 2) - at(i, j + 2), l = Math.max(1, Math.hypot(gx, gz)); d[o] = 255 * Math.exp(-0.85 * D[o / 4]); d[o + 1] = 127.5 + (127.5 * gx) / l; d[o + 2] = 127.5 + (127.5 * gz) / l; d[o + 3] = 255; }
    const x = new THREE.DataTexture(d, S, S); x.minFilter = x.magFilter = THREE.LinearFilter; x.needsUpdate = true; return x;
  }

  /** One sweep over the map towards the sun: how high does the shadow reach over every square metre? */
  castShade(sun: THREE.Vector3) {
    const d = this.shadeData, half = THREE.DataUtils.toHalfFloat, S = SIZE;
    const flat = Math.hypot(sun.x, sun.z), drop = (Math.max(sun.y, 0.002) / flat) * (flat / Math.max(Math.abs(sun.x), 0.2)), slip = sun.z / Math.max(Math.abs(sun.x), 0.2);
    let ga = new Float32Array(S).fill(-50), gb = new Float32Array(S).fill(-50);
    const right = sun.x > 0;
    for (let q = 0; q < S; q++) {
      const x = right ? S - 1 - q : q; const na = new Float32Array(S), nb = new Float32Array(S);
      for (let z = 0; z < S; z++) {
        const s = Math.min(Math.max(z + slip, 0), S - 1.001), k = s | 0, f = s - k, i = (z * S + x), g = this.h[z * N + x];
        const a = Math.max(g, ga[k] * (1 - f) + ga[k + 1] * f - drop), top = this.mask[i * 4 + 1] / 255, b = Math.max(g + (top > 0.25 ? 4 + top * 8 : 0), gb[k] * (1 - f) + gb[k + 1] * f - drop);
        na[z] = a; nb[z] = b; d[i * 2] = half(sun.y <= 0 ? 400 : a); d[i * 2 + 1] = half(sun.y <= 0 ? 400 : b);
      }
      ga = na; gb = nb;
    }
    this.shade.needsUpdate = true;
  }
}
