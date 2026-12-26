import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { CLIP, COVER, FRAG, VERT } from "./glsl";
import { LAKE, Land, SIZE } from "./land";
import { beds, crag, crags, dress, FALL, onPath, open, shape, steep } from "./places";
import { beside, carve, moss, water, waves, where, type Brook } from "./water";

export type Uniforms = Record<string, THREE.IUniform>;
type Mat = THREE.ShaderMaterial;

const rnd = (seed: number) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const hash = (x: number, z: number) => (Math.imul(x | 0, 73856093) ^ Math.imul(z | 0, 19349663)) | 0;
/** the black band a river leaves on its walls, up to where the water used to stand */
const TIDE = "void tide(inout vec3 c,vec3 w,float n){ if(w.z<230.||w.z>330.||w.x<236.||w.x>312.) return; float z=w.z, y=z<258.?mix(91.,84.6,(z-242.)/16.):z<282.?mix(84.6,75.6,(z-258.)/24.):z<304.?mix(75.6,62.4,(z-282.)/22.):mix(62.4,50.4,(z-304.)/22.), h=w.y-y+(n-.5)*.35; c*=mix(1.,.30,smoothstep(2.35,2.1,h)*smoothstep(-1.,.6,h)); }";
const spire = (h: number) => { const t = Math.min(Math.max((h - 0.5) / 0.5, 0), 1); return 1 - 0.7 * t * t * (3 - 2 * t); };
const cut = "vec4 col(vec2 uv){ vec4 c=texture2D(uMap,uv,FINE); c.a=cover(uMap,uv,c.a); if(c.a<.02) discard; return c; }";

/** One mesh drawn many times. The list is refilled whenever the camera moves enough. */
class Many {
  readonly mesh: THREE.Mesh; readonly cast?: THREE.Mesh; n = 0; private a: Float32Array; private b: Float32Array; private g: THREE.InstancedBufferGeometry; private ia: THREE.InstancedBufferAttribute; private ib: THREE.InstancedBufferAttribute;
  constructor(src: THREE.BufferGeometry, mat: Mat, readonly cap: number, depth?: Mat) {
    const g = (this.g = new THREE.InstancedBufferGeometry()); g.index = src.index; for (const k of Object.keys(src.attributes)) g.setAttribute(k, src.attributes[k]);
    this.a = new Float32Array(cap * 4); this.b = new Float32Array(cap * 4);
    this.ia = new THREE.InstancedBufferAttribute(this.a, 4).setUsage(THREE.DynamicDrawUsage); this.ib = new THREE.InstancedBufferAttribute(this.b, 4).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute("ia", this.ia); g.setAttribute("ib", this.ib); g.instanceCount = 0;
    this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; if (depth) { this.cast = new THREE.Mesh(g, depth); this.cast.frustumCulled = false; }
  }
  clear() { this.n = 0; }
  add(x: number, y: number, z: number, s: number, c: number, q: number, seed: number, fade: number) {
    if (this.n >= this.cap) return; const o = this.n++ * 4; this.a[o] = x; this.a[o + 1] = y; this.a[o + 2] = z; this.a[o + 3] = s; this.b[o] = c; this.b[o + 1] = q; this.b[o + 2] = seed; this.b[o + 3] = fade;
  }
  flush() { this.g.instanceCount = this.n; this.mesh.visible = this.n > 0; if (this.cast) this.cast.visible = this.n > 0; for (const t of [this.ia, this.ib]) { t.clearUpdateRanges(); t.addUpdateRange(0, this.n * 4); t.needsUpdate = true; } }
}

/** `keep`: the middle picture stays under the near model, which is too thin to stand alone */
export type Kind = { near: Many[]; mid: Many[]; far: Many[]; r: [number, number, number]; keep?: boolean };
/** something upright that stops a body; `thin` ones the camera may look past */
export type Solid = { x: number; z: number; r: number; thin?: boolean };
const BRUSH: Record<string, number> = { f: 0.45, b: 0.75, s: 0.2, g: 0.16, m: 0 };

/** triangles by the square of ground they lie over */
type Bins = { x: number; z: number; w: number; cells: Record<number, number[]> };
function sort(p: Float32Array, i: ArrayLike<number>): Bins {
  let x = 1e9, z = 1e9, X = -1e9, Z = -1e9; for (let k = 0; k < p.length; k += 3) { x = Math.min(x, p[k]); X = Math.max(X, p[k]); z = Math.min(z, p[k + 2]); Z = Math.max(Z, p[k + 2]); }
  const w = Math.max(X - x, Z - z) / 20, cells: Record<number, number[]> = {}, at = (k: number, o: number, f: (...n: number[]) => number) => f(p[i[k] * 3 + o], p[i[k + 1] * 3 + o], p[i[k + 2] * 3 + o]);
  for (let k = 0; k < i.length; k += 3) for (let a = Math.floor((at(k, 0, Math.min) - x) / w); a <= (at(k, 0, Math.max) - x) / w; a++) for (let b = Math.floor((at(k, 2, Math.min) - z) / w); b <= (at(k, 2, Math.max) - z) / w; b++) (cells[a * 1000 + b] ??= []).push(i[k], i[k + 1], i[k + 2]);
  return { x, z, w, cells };
}

export class World {
  readonly scene = new THREE.Scene(); readonly casters = new THREE.Scene(); readonly mirrorScene = new THREE.Scene(); readonly waters = new THREE.Scene();
  readonly u: Uniforms; land!: Land; solids: Solid[] = []; private solidCells = new Map<number, Solid[]>();
  private kinds: Record<string, Kind> = {}; private cells = new Map<number, number[]>(); private treeData: number[][] = []; private treeKind: string[] = [];
  private tiles = new Map<number, { k: string; v: number[] }[]>(); private last = new THREE.Vector4(1e9, 0, 0, 0); private props: { k: string; v: number[] }[] = [];
  quality = 1; loaded = 0; total = 1;
  /** the level of the still water that mirrors: the lake, or the pond when the ranger is up there */
  level = LAKE; mirrors = true; pond!: THREE.Mesh; drops!: THREE.Mesh; readonly waves = waves(); mended: THREE.Mesh[][] = [];
  /** how much of the dam has been put back: 0 to 3 */
  mend(n: number) { this.mended.forEach((g, i) => g.forEach((m) => { m.visible = i < n; })); }

  constructor(readonly base: string) {
    const v = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
    this.u = { uTime: { value: 0 }, uWind: { value: new THREE.Vector4(0.8, 0.6, 0.35, 0) }, uPush: { value: new THREE.Vector4(0, 0, 0, 0) }, uWake: { value: new THREE.Vector4(0, 0, 0, 0) }, uLegL: { value: new THREE.Vector4(0, 0, 0, 0) }, uLegR: { value: new THREE.Vector4(0, 0, 0, 0) }, uClipY: { value: -1e4 }, uSun: { value: v(1, 0.1, 0) }, uSunCol: { value: v() }, uSH: { value: Array.from({ length: 9 }, () => v()) }, uSky: { value: 1 }, uShade: { value: null }, uCanopy: { value: null }, uShadow: { value: null }, uShadowM: { value: new THREE.Matrix4() }, uShadowOn: { value: 0 }, uEye: { value: v() }, uSkyMap: { value: null }, uSkyTone: { value: new THREE.Vector4(1, 1, 1, 0) }, uWet: { value: 0.5 }, uMossy: { value: moss() }, uLake: { value: LAKE }, uRain: { value: 0 }, uZen: { value: new THREE.Vector4() }, uHor: { value: new THREE.Vector4() }, uCloud: { value: new THREE.Vector4() }, uLamp: { value: new THREE.Vector4() }, uLampC: { value: v(1, 0.62, 0.28) }, uSpray: { value: new THREE.Vector4() }, uTick: { value: 0 } };
  }

  private img(name: string, srgb = true, wrap = false) {
    this.total++;
    const t = new THREE.Texture(); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.flipY = false; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; if (wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    const done = new THREE.ImageBitmapLoader().setOptions({ imageOrientation: "none", premultiplyAlpha: "none", colorSpaceConversion: "none" }).loadAsync(this.base + name + ".webp").then((i) => { t.image = i; t.needsUpdate = true; this.loaded++; });
    this.jobs.push(done); return t;
  }
  private jobs: Promise<unknown>[] = [];
  private async layers(names: string[], srgb: boolean) {
    const S = matchMedia("(pointer: coarse)").matches ? 1024 : 2048, d = new Uint8Array(S * S * 4 * names.length);
    await Promise.all(names.map(async (n, i) => { const b = await createImageBitmap(await (await fetch(`${this.base}${n}.webp`)).blob(), { colorSpaceConversion: "none" }); const c = new OffscreenCanvas(S, S), g = c.getContext("2d", { willReadFrequently: true })!; g.drawImage(b, 0, 0, S, S); b.close(); d.set(g.getImageData(0, 0, S, S).data, i * S * S * 4); }));
    const t = new THREE.DataArrayTexture(d, S, S, names.length); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; t.onUpdate = () => { (t.image as { data: unknown }).data = null; }; return t;
  }

  mat(vert: string, frag: string, extra: Uniforms = {}, o: THREE.ShaderMaterialParameters = {}): Mat {
    return new THREE.ShaderMaterial({ vertexShader: VERT + vert, fragmentShader: FRAG + COVER + frag, uniforms: { ...this.u, ...extra }, ...o });
  }

  async load(onProgress: (p: number) => void) {
    const tick = window.setInterval(() => onProgress(this.loaded / this.total), 120);
    try {
      const glb = async (n: string) => { this.total++; const g = await new GLTFLoader().loadAsync(this.base + n + ".glb"); this.loaded++; const m = new Map<string, { g: THREE.BufferGeometry; m: string }[]>(); g.scene.traverse((o) => { if (o instanceof THREE.Mesh) { const k = (o.parent && o.parent !== g.scene && o.parent.type !== "Scene" ? o.parent.name : o.name) || o.name; (m.get(k) ?? m.set(k, []).get(k)!).push({ g: o.geometry, m: (o.material as THREE.Material).name }); } }); return m; };
      this.total += 3;
      const count = <T,>(p: Promise<T>) => p.then((x) => { this.loaded++; return x; });
      const [land, sky, alb, nrm, props, plants, sa, sb, sc, ya, yb, yc, ba, bb, bc, birch] = await Promise.all([count(Land.load(this.base)), fetch(this.base + "sky.json").then((r) => r.json() as Promise<{ sunU: number; sh: number[][] }>), count(this.layers(["g0", "g1", "g2", "g3", "g4"], true)), count(this.layers(["g0_n", "g1_n", "g2_n", "g3_n", "g4_n"], false)), glb("props"), glb("plants"), glb("spruce_a"), glb("spruce_b"), glb("spruce_c"), glb("young_a"), glb("young_b"), glb("young_c"), glb("baby_a"), glb("baby_b"), glb("baby_c"), glb("birch")]);
      this.land = land; shape(land); this.streams = carve(land); this.sky = sky; this.u.uShade.value = land.shade;
      const st = this.img("sky"); st.wrapS = THREE.RepeatWrapping; st.anisotropy = 1; this.u.uSkyMap.value = st;
      this.detail = { uAlb: { value: alb }, uNrm: { value: nrm } }; this.ground(alb, nrm); this.forest({ sa, sb, sc, ya, yb, yc, ba, bb, bc, birch }); this.plants(plants); this.rocks(props); this.plant(); this.u.uCanopy.value = land.canopy(this.treeData.map((v, i) => { const k = this.treeKind[i]; return [v[0], v[2], (k[0] === "b" && k !== "bi" ? 0.8 : k[0] === "s" ? 3.1 : 2.3) * v[3]]; })); dress(this); water(this, this.streams);
      await Promise.all(this.jobs);
    } finally { clearInterval(tick); }
    onProgress(1);
  }
  private detail!: Uniforms;
  sky!: { sunU: number; sh: number[][] };

  /* ---------- ground ---------- */
  private ground(alb: THREE.Texture, nrm: THREE.Texture) {
    const L = this.land;
    const mat = this.mat(/* glsl */ `void main(){ vW=position; vN=normal; vUv=position.xz; vC=vec4(0.); vI=vec4(0.); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`, /* glsl */ `
uniform sampler2DArray uAlb,uNrm; uniform sampler2D uMask,uZone; uniform float uRain;
${TIDE}
vec4 A(vec2 p,float l){ return vec4(texture(uAlb,vec3(p,l),FINE).rgb,0.); }
vec2 gx_,gy_; vec4 G(sampler2DArray t,vec2 p,float s,float o,float l){ return textureGrad(t,vec3(p*s+o,l),gx_*s*.6,gy_*s*.6); }
void main(){ ${CLIP}
  vec3 n=normalize(vN); vec2 m2=vW.xz/640.; vec4 mk=texture2D(uMask,m2), zn=texture2D(uZone,m2); bool out_=any(greaterThan(abs(m2-.5),vec2(.5)));
  float d=distance(vW,uEye), water=out_?12.:mk.r*12., trail=out_?8.:mk.b*8., trees=out_?.75:mk.g;
  float n1=fbm(vW.xz*.23), n2=fbm(vW.xz*1.7+4.), slope=1.-n.y;
  float wt=smoothstep(1.25+n2*.9,.35,trail); wt=max(wt,smoothstep(1.9,.9,water+n2*1.4-.5)*.8);
  float wp=smoothstep(1.1,.2,water+(n2-.5)*1.6), wr=smoothstep(.20,.34,slope+(n2-.5)*.12), wm=smoothstep(.46,.70,n1+.10*trees-.35*smoothstep(.05,.25,slope))*(1.-wt);
  vec2 p=vW.xz; float far=smoothstep(40.,130.,d);
  vec3 side=pow(abs(n),vec3(5.)); side/=side.x+side.y+side.z; float die=ign(gl_FragCoord.xy+uTick*5.588238); vec3 dx3=dFdx(vW),dy3=dFdy(vW); vec2 g=p; gx_=dx3.xz; gy_=dy3.xz; if(die>side.y){ if(die>side.y+side.x){ g=vec2(vW.x,vW.y); gx_=dx3.xy; gy_=dy3.xy; } else { g=vec2(vW.y,vW.z); gx_=dx3.yz; gy_=dy3.yz; } }
  vec4 a0=G(uAlb,g,.5,0.,0.),a1=G(uAlb,g,.42,.3,1.),a2=G(uAlb,g,.55,.7,2.),a3=G(uAlb,g,.5,.2,3.);
  vec4 q0=G(uNrm,g,.5,0.,0.),q1=G(uNrm,g,.42,.3,1.),q2=G(uNrm,g,.55,.7,2.),q3=G(uNrm,g,.5,.2,3.);
  /* the same floor again, larger, so the eye finds no tile */ float big=G(uNrm,g,.071,.37,0.).b;
  vec4 w=vec4((1.-.3*wm)*(1.-wt),wt,.3*wm*(1.-wt),0.); w.xyz*=1.-wp; w.w=wp; float mud=smoothstep(2.1,1.2,length((vW.xz-vec2(493.1,547.6))*vec2(1.,.8))+n2*.7); w=mix(w,vec4(0.,0.,1.,0.),mud); wm*=1.-mud;
  vec4 e=w*2.+vec4(q0.b,q1.b,q2.b,q3.b)*step(.001,w); float top=max(max(e.x,e.y),max(e.z,e.w))-.35; w=max(e-top,0.); w/=dot(w,vec4(1.));
  a1.rgb=mix(a1.rgb,vec3(dot(a1.rgb,vec3(.4,.5,.1))),.45); vec3 alb=a0.rgb*vec3(.30,.345,.345)*w.x+a1.rgb*vec3(.62,.66,.70)*w.y+a2.rgb*vec3(.38,.41,.36)*w.z+a3.rgb*.7*w.w; vec4 q=q0*w.x+q1*w.y+q2*w.z+q3*w.w; float hh=q.b;
  vec3 tn=vec3(q.xy*2.-1.,1.); tn.y=-tn.y; vec3 N=normalize(n+vec3(tn.x,0.,tn.y)*1.35*(1.-far*.7));
  alb*=.62+.76*big; float mm=wm*(.55+.45*smoothstep(.2,.75,n2+.25*hh))*(1.-wp); alb=mossy(alb,clamp(mm*(.25+.6*hh),0.,.55),p,hh*.75+n2*.35);
  if(wr>.01){ vec3 b=pow(abs(n),vec3(4.)); b/=b.x+b.y+b.z; float tilt=(fbm(vW.xz*.045)-.5)*9.; vec2 px=vec2(vW.z,-vW.y-tilt*.35)*.42,pz=vec2(vW.x,-vW.y-tilt*.35)*.42; vec4 rx=A(px,4.),rz=A(pz,4.),ry=A(p*.42,4.); vec4 nx=texture(uNrm,vec3(px,4.)),nz=texture(uNrm,vec3(pz,4.)),ny=texture(uNrm,vec3(p*.42,4.));
    /* the same scan four times larger underneath, so the cliff has big beds as well as small ones and the tile never shows */
    vec2 PX=px*.23+.37, PZ=pz*.23+.61; vec4 mx=texture(uNrm,vec3(PX,4.)),mz=texture(uNrm,vec3(PZ,4.)); float mb=(mx.b*b.x+mz.b*b.z+.5*b.y); nx.xy=mix(nx.xy,mx.xy,.45); nz.xy=mix(nz.xy,mz.xy,.45);
    vec3 r=(rx.rgb*b.x+rz.rgb*b.z+ry.rgb*b.y); r*=(.45+1.1*mb)*(.7+.6*tri(vW*.5,n));
    vec3 rn=normalize(n+vec3((nz.x*2.-1.)*b.z+(ny.x*2.-1.)*b.y,-(nx.y*2.-1.)*b.x-(nz.y*2.-1.)*b.z,(nx.x*2.-1.)*b.x-(ny.y*2.-1.)*b.y)*1.9); if(vW.x<400.&&vW.x>205.&&vW.z>140.&&vW.z<345.){ /* beds of rock and the stains that run down them */ float bed=vnoise(vec2(vW.y*1.5+n1*3.,vW.x*.02))*.6+vnoise(vec2(vW.y*5.3+n1*5.,vW.z*.05))*.4, run=vnoise(vec2(dot(vW.xz,vec2(1.1,-.9))+n2*.6,vW.y*.07)); r*=(.62+.76*bed)*mix(1.,.52,smoothstep(.56,.80,run)*smoothstep(.25,.5,slope)); r=mix(r,r*vec3(1.12,.98,.82),smoothstep(.45,.75,n1)); } float rh=nx.b*b.x+nz.b*b.z+ny.b*b.y; r=mossy(r,smoothstep(.55,.85,rn.y+.4*(n2-.5))*.85,p,rh); float k=smoothstep(.3,.7,wr+(rh-hh)*.4); alb=mix(alb,r,k); N=normalize(mix(N,rn,k)); hh=mix(hh,rh,k); }
  if(vW.z<486.&&vW.x<226.&&vW.x>90.&&vW.z>320.){ /* the bed of the lost pond: silt that dried and split */
    alb=mix(alb,mix(vec3(.105,.088,.040),vec3(.165,.130,.058),n2)*(.55+.6*hh),smoothstep(1.06,.86,length((vW.xz-vec2(157.,404.))/vec2(56.,74.))+(n2-.5)*.2)*(1.-wt*.6)*.85); float bog=smoothstep(1.12,.80,length((vW.xz-vec2(157.,444.))/vec2(47.,27.))+(n2-.5)*.22)*step(vW.y,31.4+n2); if(bog>0.){ vec2 cp=vW.xz*1.55+vec2(fbm(vW.xz*.9),fbm(vW.zx*.9+3.))*.9, ci=floor(cp), cf=cp-ci; float e1=9.,e2=9.; for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 g=vec2(i,j), o=g+vec2(h21(ci+g),h21(ci+g+17.))-cf; float l=dot(o,o); if(l<e1){ e2=e1; e1=l; } else if(l<e2) e2=l; } float ed=sqrt(e2)-sqrt(e1), damp_=clamp(uRain*1.2+smoothstep(.5,.0,vW.y-29.35),0.,1.), crack=smoothstep(.13,.02,ed)*(1.-damp_*.7)*smoothstep(34.,12.,d); vec3 silt=mix(vec3(.155,.128,.092),vec3(.225,.190,.140),n1*.6+hh*.4)*(.85+.3*smoothstep(.0,.35,ed)); silt=mix(silt,vec3(.040,.032,.024),damp_*.8); alb=mix(alb,silt*(1.-.86*crack),bog*.92); N=normalize(mix(N,n,bog*.55)); hh=mix(hh,1.-crack,bog*.8); wm*=1.-bog; } }
  tide(alb,vW,n2); vec3 forest=mix(mix(vec3(.105,.086,.036),vec3(.066,.068,.028),n1)*(.7+.6*n2),mix(vec3(.030,.036,.020),vec3(.058,.056,.028),n1),smoothstep(.05,.45,trees)); alb=mix(alb,forest,far*(1.-wr)*.75);
  if(out_&&d>250.){ /* a wooded hillside from afar: crowns with a lit and a dark side, thinning out on the steep and the high */ float o2=length(max(abs(vW.xz-320.)-320.,0.)), px=max(length(dFdx(vW)),length(dFdy(vW))), k=smoothstep(240.,330.,o2)*smoothstep(.30,.16,slope*.6+(n1-.5)*.25+max(vW.y-120.,0.)*.0022); vec2 cp=vW.xz*.21, ci=floor(cp); float best=9.; vec2 off=vec2(0.); for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 g=ci+vec2(i,j); vec2 e=g+.5+(vec2(h21(g),h21(g+31.))-.5)*.8-cp; float l=dot(e,e); if(l<best){ best=l; off=-e; } } float near_=smoothstep(3.2,1.,px); vec3 crownN=normalize(vec3(off.x*2.2,.75,off.y*2.2)); N=normalize(mix(N,normalize(crownN+n*.6),k*near_)); alb=mix(alb,mix(vec3(.022,.032,.017),vec3(.044,.052,.024),n2)*mix(.62,mix(.25,1.,smoothstep(.55,.05,best)),near_),k); hh=mix(hh,.75,k); alb=mix(alb,vec3(.085,.080,.072)*(.6+.7*n2),(1.-k)*smoothstep(.16,.30,slope)); }
  float wet=smoothstep(2.2,.0,water-uWet*.4)*.9+uWet*uWet*.45+wt*.2; alb*=mix(1.,.5,clamp(wet,0.,1.));
  // five animals went down to drink: pairs of cloven prints pressed into the mud
  float dent=0.; { vec2 q=vW.xz-vec2(493.1,547.6); q=vec2(dot(q,vec2(.86,-.51)),dot(q,vec2(.51,.86))); if(abs(q.x)<.8&&abs(q.y)<2.6) for(int k=0;k<4;k++){ float f=float(k), s=q.y+f*.137, i=floor(s/.44); vec2 e=vec2(q.x-(f-1.5)*.34-(mod(i,2.)-.5)*.12-.05*(h21(vec2(i,f))-.5),s-(i+.5)*.44); float a=(h21(vec2(f,i+9.))-.5)*.5; e=vec2(e.x*cos(a)-e.y*sin(a),e.x*sin(a)+e.y*cos(a)); e.x=abs(e.x)-.025-.008*e.y/.055; float l=length(e/vec2(.022,.056)); dent=max(dent,smoothstep(1.12,.72,l)); } } if(dent>0.){ alb*=1.-.6*dent; wet=max(wet,dent); hh*=1.-.7*dent; N=normalize(mix(N,n,dent*.8)); }
  float rough=mix(.95,mix(.75,.28,clamp(wet-hh*.4,0.,1.)),clamp(wet,0.,1.)); float ao=(.28+.72*hh)*mix(1.,.80,trees*(1.-far*.4)); if(!out_) under_(0.); stood_();
  gl_FragColor=pack(lit(alb,N,rough,ao,sunlight(vW,n,1.),.035),1.); }`, { uAlb: { value: alb }, uNrm: { value: nrm }, uMask: { value: L.maskTex }, uZone: { value: L.zoneTex } });
    const patch = (x0: number, z0: number, s: number, n: number) => {
      const w = n + 3, pos = new Float32Array(w * w * 3), nor = new Float32Array(w * w * 3), v = new THREE.Vector3(), idx: number[] = [], st = s / n, Y = new Float32Array(w * w); for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) Y[j * w + i] = L.height(x0 + (i - 1) * st, z0 + (j - 1) * st);
      for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) { const o = (j * w + i) * 3, skirt = i === 0 || j === 0 || i === w - 1 || j === w - 1, a = Math.min(Math.max(i, 1), n + 1), b = Math.min(Math.max(j, 1), n + 1), c = b * w + a; v.set(Y[c - 1] - Y[c + 1], 2 * st, Y[c - w] - Y[c + w]).normalize(); pos[o] = x0 + (a - 1) * st; pos[o + 1] = Y[c] - (skirt ? st * 0.8 : 0); pos[o + 2] = z0 + (b - 1) * st; nor[o] = v.x; nor[o + 1] = v.y; nor[o + 2] = v.z; }
      for (let j = 0; j < w - 1; j++) for (let i = 0; i < w - 1; i++) { const a = j * w + i; idx.push(a, a + w, a + 1, a + 1, a + w, a + w + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.BufferAttribute(nor, 3)); g.setIndex(idx); g.computeBoundingSphere(); return g;
    };
    this.piece = patch;
    this.cut = (x0, z0, s, n) => {
      if (n < 32 || !crags(x0, z0)) return patch(x0, z0, s, n);
      /* where rock stands steep the ground is no longer a sheet: every point is pushed out or in along its normal, bed by bed */
      if (n === 64) n = 128; const w = n + 3, st = s / n, g = new THREE.BufferGeometry(), pos = new Float32Array(w * w * 3), nor = new Float32Array(w * w * 3), Y = new Float32Array((w + 2) * (w + 2)), idx: number[] = [], W2 = w + 2;
      for (let j = 0; j < W2; j++) for (let i = 0; i < W2; i++) Y[j * W2 + i] = L.height(x0 + (i - 2) * st, z0 + (j - 2) * st);
      const P = new Float32Array(W2 * W2 * 3); for (let j = 0; j < W2; j++) for (let i = 0; i < W2; i++) { const x = x0 + (i - 2) * st, z = z0 + (j - 2) * st, y = Y[j * W2 + i], o = (j * W2 + i) * 3, k = crag(x, z); let gx = 0, gz = 0, d = 0; if (k > 0) { gx = (Y[j * W2 + Math.max(i - 1, 0)] - Y[j * W2 + Math.min(i + 1, W2 - 1)]) / (2 * st); gz = (Y[Math.max(j - 1, 0) * W2 + i] - Y[Math.min(j + 1, W2 - 1) * W2 + i]) / (2 * st); d = (k * beds(x, y, z)) / Math.hypot(gx, 1, gz); } P[o] = x + gx * d; P[o + 1] = y + d; P[o + 2] = z + gz * d; }
      for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) { const o = (j * w + i) * 3, ii = Math.min(Math.max(i, 1), w - 2) + 1, jj = Math.min(Math.max(j, 1), w - 2) + 1, c = (jj * W2 + ii) * 3, a = c - 3, b = c + 3, e = c - W2 * 3, f = c + W2 * 3, skirt = i === 0 || j === 0 || i === w - 1 || j === w - 1; const ax = P[b] - P[a], ay = P[b + 1] - P[a + 1], az = P[b + 2] - P[a + 2], bx = P[f] - P[e], by = P[f + 1] - P[e + 1], bz = P[f + 2] - P[e + 2]; let nx = by * az - bz * ay, ny = bz * ax - bx * az, nz = bx * ay - by * ax; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; pos[o] = P[c]; pos[o + 1] = P[c + 1] - (skirt ? 0.8 : 0); pos[o + 2] = P[c + 2]; nor[o] = nx; nor[o + 1] = ny; nor[o + 2] = nz; }
      for (let j = 0; j < w - 1; j++) for (let i = 0; i < w - 1; i++) { const a = j * w + i; idx.push(a, a + w, a + 1, a + 1, a + w, a + w + 1); }
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.BufferAttribute(nor, 3)); g.setIndex(idx); g.computeBoundingSphere(); return g;
    };
    for (let z = 0; z < SIZE; z += 32) for (let x = 0; x < SIZE; x += 32) { const e = new THREE.BufferGeometry(), m = new THREE.Mesh(e, mat), t = new THREE.Mesh(e, mat), c = new THREE.Mesh(e, this.solidDepth); this.scene.add(m); this.mirrorScene.add(t); this.casters.add(c); this.patches.push({ x, z, n: 0, m, t, c }); }
    this.focus(465, 530, true);
    for (let z = -2560; z < 3200; z += 320) for (let x = -2560; x < 3200; x += 320) if (x < 0 || z < 0 || x >= SIZE || z >= SIZE) { const near = x >= -320 && z >= -320 && x < 960 && z < 960, m = new THREE.Mesh(patch(x, z, 320, near ? 64 : 26), mat); this.scene.add(m); this.hills.push({ x, z, m, parts: [] }); }
  }
  /** the country round the map: big coarse squares, cut into small ones where someone walks */
  private hills: { x: number; z: number; m: THREE.Mesh; parts: { x: number; z: number; n: number; m: THREE.Mesh }[] }[] = []; private piece!: (x: number, z: number, s: number, n: number) => THREE.BufferGeometry;
  private cut!: (x: number, z: number, s: number, n: number) => THREE.BufferGeometry; private patches: { x: number; z: number; n: number; m: THREE.Mesh; t: THREE.Mesh; c: THREE.Mesh }[] = []; private eye = new THREE.Vector2(1e9, 0); private todo: (() => void)[] = [];
  /** Give the ground round this place its finest grain. In play it is cut one patch a frame, so nobody feels it. */
  focus(x: number, z: number, now = false) {
    if (now || Math.hypot(this.eye.x - x, this.eye.y - z) > 24) { this.eye.set(x, z); this.todo = this.patches.map((p) => ({ p, d: Math.hypot(p.x + 16 - x, p.z + 16 - z) })).sort((a, b) => a.d - b.d).flatMap(({ p, d }) => { p.c.visible = d < 85; const n = d < 95 ? 64 : d < 200 ? 32 : 16; return p.n === n ? [] : [() => { p.m.geometry.dispose(); p.n = n; p.m.geometry = p.t.geometry = p.c.geometry = this.cut(p.x, p.z, 32, n); }]; });
      const off = (h: { x: number; z: number }, s: number) => Math.hypot(Math.max(h.x - x, x - h.x - s, 0), Math.max(h.z - z, z - h.z - s, 0));
      for (const h of this.hills) { const d = off(h, 320), all = h.parts; if (d < 150 && !all.length) this.todo.push(() => { for (let k = 0; k < 16; k++) { const q = { x: h.x + (k % 4) * 80, z: h.z + (k >> 2) * 80, n: 16, m: h.m }; q.m = new THREE.Mesh(this.piece(q.x, q.z, 80, 16), h.m.material); this.scene.add(q.m); all.push(q); } h.m.visible = false; this.eye.x = 1e9; /* and look again which of them are close */ }); else if (d > 420 && all.length) this.todo.push(() => { for (const q of all.splice(0)) { this.scene.remove(q.m); q.m.geometry.dispose(); } h.m.visible = true; }); else for (const q of all) { const n = off(q, 80) < 45 ? 80 : off(q, 80) < 110 ? 32 : 16; if (n !== q.n) this.todo[n > 32 ? "unshift" : "push"](() => { q.m.geometry.dispose(); q.n = n; q.m.geometry = this.piece(q.x, q.z, 80, n); }); } }
    }
    if (now) { for (let f; (f = this.todo.shift()); ) f(); } else { this.todo.shift()?.(); this.spread(x, z); }
  }
  readonly solidDepth = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: "void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: "void main(){ gl_FragColor=vec4(1.); }", colorWrite: false });

  /* ---------- trees ---------- */
  private leafMat(sheet: string, tint: string, wood = false, wrap = false) {
    const map = this.img(sheet), nm = this.img(sheet + "_n", false); if (wood) map.wrapS = map.wrapT = nm.wrapS = nm.wrapT = THREE.RepeatWrapping;
    const vs = /* glsl */ `attribute vec4 ia,ib,color; varying vec2 vL; void main(){ vec3 p=spin(position,ib)*ia.w; vL=p.xz; vec3 w=p+ia.xyz; vN=spin(normal,ib); w=sway(w,ia.xyz,color.g*ia.w,color.b+ib.z,.0016); w=part(w,ia.xyz,color.g); vW=w; vUv=uv; vC=color; vI=vec4(ib.z,ib.w,ia.w,ia.y); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`;
    const fade = "if(faded(vI.y)) discard;";
    const fs = wood ? /* glsl */ `uniform sampler2D uMap,uNm; void main(){ ${CLIP} ${fade} vec3 n=normalize(vN); ${wrap ? "vec2 w2=abs(n.xz)+.02; w2*=w2*w2; w2/=w2.x+w2.y; vec2 ua=vW.zy*vec2(.9,.75),ub=vW.xy*vec2(.9,.75); vec3 c=texture2D(uMap,ua,FINE).rgb*w2.x+texture2D(uMap,ub,FINE).rgb*w2.y; vec3 qa=texture2D(uNm,ua,FINE).rgb*2.-1.,qb=texture2D(uNm,ub,FINE).rgb*2.-1.; c*=mix(.50,1.10,smoothstep(.62,.98,qa.z*w2.x+qb.z*w2.y)); vec3 N=normalize(n+vec3(qb.x*w2.y,-(qa.y*w2.x+qb.y*w2.y),qa.x*w2.x)*1.5);" : "vec3 c=keen(uMap,vUv,texture2D(uMap,vUv,FINE).rgb,.45); vec3 q=texture2D(uNm,vUv,FINE).rgb*2.-1.; c*=mix(.50,1.10,smoothstep(.62,.98,q.z)); q.xy*=1.7; vec3 N=bump(n,vW,vUv,q);"} float up=vW.y-vI.w; under_(up); stood_(); float b0=tri(vW*3.1,n), b1=tri(vW*30.,n); vec2 mp=vW.xz; float m=smoothstep(2.4,.0,up+2.6*b0-.7)*smoothstep(.30,.62,b0+.25*b1-.22*n.z); c=${tint}; c*=.72+.62*b1; c=mossy(c,m*.9,mp+vW.y*.8,b1); float lich=smoothstep(.50,.66,tri(vW*vec3(5.5,3.2,5.5)+vI.x*20.,n))*smoothstep(.25,.6,b1)*.55; c=mix(c,vec3(.22,.245,.19),lich*(1.-m)); gl_FragColor=pack(lit(c,N,.9,vC.r*mix(.55,.8,clamp(up/9.,0.,1.)),sunlight(vW,n,.5),.03),1.); }`
      : /* glsl */ `uniform sampler2D uMap,uNm; varying vec2 vL; ${cut} void main(){ ${CLIP} ${fade} if(inway(vW)) discard; vec4 t=col(vUv); vec3 n=normalize(vN); vec3 q=texture2D(uNm,vUv,FINE).rgb*2.-1.; vec3 N=normalize(n*.75+bump(n,vW,vUv,vec3(q.xy*1.3,.55))*.85); under_(vW.y-vI.w); vec3 c=keen(uMap,vUv,t.rgb,.6)*(.66+.62*fract(vC.b*7.7))*mix(.5,1.,smoothstep(.15,.8,t.a)); ${tint}
        float ao=pow(vC.r,2.6)*mix(.72,1.1,clamp((vW.y-vI.w)/14.,0.,1.)); vec3 v=normalize(uEye-vW); float s=sunlight(vW,vec3(0.,1.,0.),.35)*crown(vL,${sheet==="spruce"?"1.35":"1.05"}*vI.z); vec3 o=c*(shade(N,vC.r*vC.r)*ao+uSunCol*s*(max(dot(N,uSun),0.)*.80+.05*vC.r)); /* wax on the needles */ o+=uSunCol*s*max(dot(N,uSun),0.)*min(ggx(N,v,uSun,.42),1.4)*c*1.1*vC.r; float back=pow(max(dot(-v,uSun),0.),4.); o+=c*vec3(1.1,1.15,.45)*uSunCol*s*(back*${sheet==="birch"?"1.5":".8"}+.05)*vC.r; vec3 r=reflect(-v,N); o+=skylight(r)*.022*ao*leafy*leafy*(1.+1.5*uWet); gl_FragColor=pack(o,t.a); }`;
    const uni = { uMap: { value: map }, uNm: { value: nm } };
    return { m: this.mat(vs, fs, uni, wood ? {} : { side: THREE.DoubleSide, alphaToCoverage: true }), d: this.mat(vs, wood ? "void main(){ gl_FragColor=vec4(1.); }" : "uniform sampler2D uMap; void main(){ if(texture2D(uMap,vUv).a<.4) discard; gl_FragColor=vec4(1.); }", uni, { side: THREE.DoubleSide, colorWrite: false }) };
  }

  private forest(m: Record<string, Map<string, { g: THREE.BufferGeometry; m: string }[]>>) {
    const green = "c*=mix(vec3(.66,.74,.60),vec3(.90,.86,.62),fract(vI.x*7.3))*(.72+.5*fract(vI.x*13.7)); c*=LEAF;", gold = "float yl=fract(vI.x*3.7); c=mix(c*vec3(2.2,1.25,.42),c*vec3(2.7,1.0,.24),yl)*(.7+.3*fract(vI.x*13.7));", near_ = (t: string) => t.replace("LEAF", ".52"), far_ = (t: string) => t.replace("LEAF", ".72");
    const leaf = { spruce: this.leafMat("spruce", near_(green)), young: this.leafMat("young", near_(green).replace(".52", ".44*mix(vec3(.72,.86,.80),vec3(1.16,1.14,.82),vC.r*vC.r)")), birch: this.leafMat("birch", gold) }, W = (n: string, t = "c*.86") => this.leafMat(n, t, true);
    const wood: Record<string, ReturnType<typeof W>> = { trunk_a: W("b_trunk_a"), trunk_b: W("b_trunk_b"), trunk_c: this.leafMat("b_pine", "mix(c,vec3(dot(c,vec3(.33))),.5)*.8", true, true), bark: W("b_bark"), dead: W("b_bark", "c*vec3(.62,.62,.58)"), young: W("b_young"), birch: W("b_birch", "mix(c,vec3(dot(c,vec3(.33))),.7)*1.12") };
    // the scanned crowns are cut off blunt; a spruce ends in a spire
    for (const [src, H] of [[m.sa, 19.21], [m.sb, 14.24], [m.sc, 14.71]] as const) for (const p of new Set([...src.values()].flat().map((q) => q.g.getAttribute("position")))) for (let i = 0; i < p.count; i++) { const k = spire(p.getY(i) / H); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); }
    const pick = (n: string, fam: string) => n === "foliage" ? leaf[fam as "spruce"] : fam === "young" ? wood.young : fam === "birch" ? wood.birch : wood[n.includes("trunk_a") ? "trunk_a" : n.includes("trunk_b") ? "trunk_b" : n.includes("trunk_c") ? "trunk_c" : n.includes("dead") ? "dead" : "bark"];
    const flatTex: Record<string, { t: THREE.Texture; n: THREE.Texture }> = {}; for (const f of ["spruce", "young", "birch"]) flatTex[f] = { t: this.img(f + "_far"), n: this.img(f + "_far_n", false) };
    const quad = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0);
    const fam_ = (f: string) => f === "spruce" ? "1.-.7*smoothstep(.5,1.,vUv.y)" : "1.", far = (f: string, rows: number, row: number, half: number, H: number, tint: string) => new Many(quad, this.mat(/* glsl */ `attribute vec4 ia,ib; varying float vA; void main(){ vec3 e=ia.xyz-cameraPosition; float a=atan(e.x,e.z); vec3 r=vec3(cos(a),0.,-sin(a)); float s=ia.w; vec3 w=ia.xyz+r*position.x*2.*${half.toFixed(3)}*s*(ib.z<.5?1.:-1.)+vec3(0.,(position.y*${H.toFixed(3)}-.12)*s,0.); w=sway(w,ia.xyz,0.,0.,.0016); vA=(a+3.14159-atan(ib.y,ib.x)*(ib.z<.5?1.:-1.))/6.2831853*8.; vN=normalize(vec3(-e.x,0.,-e.z)); vC=vec4(r,position.x*2.*${half.toFixed(3)}*s*(ib.z<.5?1.:-1.)); vW=w; vUv=uv; vI=vec4(ib.z,ib.w,ia.w,ia.y); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`, /* glsl */ `uniform sampler2D uMap,uNm; varying float vA; void main(){ ${CLIP} if(faded(vI.y)) discard; float k=floor(vA+ign(gl_FragCoord.yx+7.)); k=mod(k,8.); float sp=${fam_(f)}; vec2 uv=vec2((k+clamp((vUv.x-.5)/sp+.5,.01,.99))/8.,(${row.toFixed(1)}+1.-clamp(vUv.y,.002,.998))/${rows.toFixed(1)}); vec2 tz=vec2(textureSize(uMap,0)); vec2 e1=dFdx(vUv*vec2(tz.x/8.,tz.y/${rows.toFixed(1)})),e2=dFdy(vUv*vec2(tz.x/8.,tz.y/${rows.toFixed(1)})); float lo=clamp(.5*log2(max(dot(e1,e1),dot(e2,e2)))-.9,0.,3.2); vec4 t=textureLod(uMap,uv,lo); t.a*=step(abs(vUv.x-.5),.49*sp); t.a=clamp((t.a*(1.+lo*.05)-.45)/max(fwidth(t.a),.001)+.5,0.,1.); if(t.a<.02) discard; vec3 q=textureLod(uNm,uv,lo).rgb*2.-1.; q.x*=vI.x<.5?1.:-1.; vec3 F=normalize(vN); vec3 N=normalize(vC.xyz*q.x+vec3(0.,1.,0.)*(q.y*.8+.35)+F*q.z*.8); under_(vW.y-vI.w); vec3 c=t.rgb; ${far_(tint)}
        float hh=vUv.y, dens=texture2D(uZoneM,vW.xz/640.).g; float ao=mix(.30,1.05,pow(hh,.8))*mix(1.,.82,dens); float th=${(half * 0.42).toFixed(2)}*vI.z; vec2 lp=vC.xz*vC.w+F.xz*sqrt(max(th*th*2.6*(1.15-hh)-vC.w*vC.w,0.))*(.35+.65*q.z); ao*=mix(.45,1.,smoothstep(.2,1.3,length(lp)/th)); float s=sunlight(vW,vec3(0.,1.,0.),.75*(1.-hh*.6))*crown(lp,th); vec3 v=normalize(uEye-vW); vec3 o=c*(shade(N,hh)*ao+uSunCol*s*(max(dot(N,uSun),0.)*1.02+.03)); o+=c*vec3(1.1,1.12,.5)*uSunCol*s*pow(max(dot(-v,uSun),0.),4.)*.45; gl_FragColor=pack(o,t.a); }`.replace("uniform sampler2D uMap,uNm;", "uniform sampler2D uMap,uNm,uZoneM;"), { uMap: { value: flatTex[f].t }, uNm: { value: flatTex[f].n }, uZoneM: { value: this.land.maskTex } }, { side: THREE.DoubleSide, alphaToCoverage: true }), 14000);
    const silver = this.leafMat("b_pine", "vec3(dot(c,vec3(.33)))*vec3(1.75,1.72,1.66)+.018", true, true);
    const add = (k: string, fam: string, src: Map<string, { g: THREE.BufferGeometry; m: string }[]>, name: string, r: [number, number, number], fr: Many | null, caps = [90, 700], bare: ReturnType<typeof W> | null = null) => {
      const mk = (l: number) => (src.get(`${name}_${l}`) ?? []).filter((p) => !bare || p.m !== "foliage").map((p) => { const w = bare ?? pick(p.m, fam); return new Many(p.g, w.m, caps[l], w.d); });
      const K: Kind = { near: mk(0), mid: mk(1), far: fr ? [fr] : [], r }; this.kinds[k] = K;
      for (const x of [...K.near, ...K.mid, ...K.far]) { this.scene.add(x.mesh); if (x.cast) this.casters.add(x.cast); const c = new THREE.Mesh(x.mesh.geometry, x.mesh.material); c.frustumCulled = false; this.mirrorScene.add(c); this.twins.push([x.mesh, c]); }
    };
    add("sa", "spruce", m.sa, "spruce_a", [19, 85, 900], far("spruce", 3, 0, 3.33, 19.21, green)); add("sb", "spruce", m.sb, "spruce_b", [19, 85, 900], far("spruce", 3, 1, 3.03, 14.24, green)); add("sc", "spruce", m.sc, "spruce_c", [19, 85, 900], far("spruce", 3, 2, 3.37, 14.71, green));
    add("ya", "young", m.ya, "young_a", [17, 60, 420], far("young", 2, 0, 2.716, 8.91, green)); add("yb", "young", m.yb, "young_b", [17, 60, 420], far("young", 2, 1, 2.152, 7.82, green)); add("yc", "young", m.yc, "young_c", [14, 70, 0], null);
    add("ba", "young", m.ba, "baby_a", [12, 60, 0], null, [160, 900]); add("bb", "young", m.bb, "baby_b", [12, 60, 0], null, [160, 900]); add("bc", "young", m.bc, "baby_c", [10, 40, 0], null, [200, 900]);
    add("bi", "birch", m.birch, "birch", [20, 75, 700], far("birch", 1, 0, 2.883, 4.62, gold));
    add("snag", "spruce", m.sc, "spruce_c", [26, 260, 0], null, [60, 60], silver); add("bit", "young", m.ba, "baby_a", [14, 60, 0], null, [40, 40], wood.young);
  }
  private twins: [THREE.Mesh, THREE.Mesh][] = [];

  /* ---------- undergrowth ---------- */
  private plants(src: Map<string, { g: THREE.BufferGeometry; m: string }[]>) {
    const tint: Record<string, string> = { fern: "c*=.8; float a=fract(vI.x*5.1); c=mix(c*vec3(1.1,1.05,.8),mix(c*vec3(3.4,1.5,.5),vec3(.20,.085,.022)*(.4+c.g*5.),.45),smoothstep(.42,.75,a));", grass: "c*=mix(vec3(.58,.66,.52),vec3(1.05,.86,.56),fract(vI.x*3.3));", sedge: "c*=mix(vec3(.42,.44,.32),vec3(.74,.64,.40),fract(vI.x*3.3));", berry: "float a=fract(vI.x*4.7); c=mix(c*vec3(.34,.46,.27),c*vec3(.80,.30,.20),smoothstep(.45,.85,a)*smoothstep(.15,.9,vC.g+.2));", moss: "c*=mix(vec3(.50,.62,.40),vec3(.74,.78,.44),fract(vI.x*3.3));" };
    const vs = /* glsl */ `attribute vec4 ia,ib,color; void main(){ vec3 p=spin(position,ib)*ia.w; vec3 w=p+ia.xyz; vN=normalize(spin(normal,ib)); w=sway(w,ia.xyz,color.g*1.1,color.b+ib.z,.06); w=part(w,ia.xyz,color.g); vW=w; vUv=uv; vC=color; vI=vec4(ib.z,ib.w,ia.w,ia.y); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`;
    const make = (t: string) => { const map = this.img("pl_" + t); return this.mat(vs, /* glsl */ `uniform sampler2D uMap; ${cut} void main(){ if(faded(vI.y)||inway(vW)) discard; vec4 t=col(vUv); vec3 n=normalize(vN),v=normalize(uEye-vW); if(!gl_FrontFacing&&vI.z<0.) n=-n; under_(0.); vec3 c=keen(uMap,vUv,t.rgb,.45); ${tint[t] ?? "float a=fract(vI.x*5.1);"} float ao=vC.r*.85; float s=sunlight(vW,n,.9); vec3 o=c*(shade(n,.35)*ao*(.35+.8*ao)*1.15+uSunCol*s*(max(dot(n,uSun),0.)*.75+.12*vC.g)); o+=c*vec3(1.3,1.15,.4)*uSunCol*s*pow(max(dot(-v,uSun),0.),3.)*1.1*vC.r; float rim=pow(1.-abs(dot(n,v)),4.); o+=skylight(reflect(-v,n))*(.018+.04*rim)*ao*leafy*leafy*(.6+uWet); gl_FragColor=pack(o,t.a); }`, { uMap: { value: map } }, { side: THREE.DoubleSide, alphaToCoverage: true }); };
    const shadow = this.mat(vs, "uniform sampler2D uMap; void main(){ if(texture2D(uMap,vUv).a<.4) discard; gl_FragColor=vec4(1.); }", { uMap: { value: null } }, { side: THREE.DoubleSide, colorWrite: false }), D: Record<string, Mat> = {}, M: Record<string, Mat> = {}; for (const t of ["fern", "grass", "sedge", "berry", "moss"]) { M[t] = make(t); D[t] = shadow.clone(); D[t].uniforms = { ...this.u, uMap: M[t].uniforms.uMap }; }
    const farMap = this.img("pl_far");
    for (const [k, v] of src) {
      if (!k.endsWith("_0")) continue; const n = k.slice(0, -2), t = v[0].m, f = src.get(n + "_1")![0];
      const fm = this.mat(vs, /* glsl */ `uniform sampler2D uMap; ${cut} void main(){ if(faded(vI.y)) discard; vec4 t=col(vUv); vec3 n=normalize(vN),v=normalize(uEye-vW); under_(0.); vec3 c=t.rgb; ${tint[t]} float s=sunlight(vW,n,.9); vec3 o=c*(shade(n,.35)*vC.r*vC.r*.95+uSunCol*s*(max(dot(n,uSun),0.)*.75+.1)); o+=c*vec3(1.3,1.15,.4)*uSunCol*s*pow(max(dot(-v,uSun),0.),3.)*1.2; gl_FragColor=pack(o,t.a); }`, { uMap: { value: farMap } }, { side: THREE.DoubleSide, alphaToCoverage: true });
      const K: Kind = { near: [new Many(v[0].g, M[t], 700, t === "moss" ? undefined : D[t])], mid: [new Many(f.g, fm, 6000)], far: [], keep: t === "sedge" || t === "grass", r: [t === "moss" ? 9 : t === "berry" ? 17 : 13, t === "moss" ? 26 : t === "sedge" || t === "grass" ? 76 : 46, 0] }; this.kinds[n] = K;
      for (const x of [...K.near, ...K.mid]) { this.scene.add(x.mesh); if (x.cast) this.casters.add(x.cast); }
    }
  }

  /* ---------- rocks, trunks, sticks ---------- */
  propMat!: (mat: string, moss: number, tint?: string) => { m: Mat; d: Mat };
  private rocks(src: Map<string, { g: THREE.BufferGeometry; m: string }[]>) {
    const cache = new Map<string, { m: Mat; d: Mat }>();
    this.propMat = (mat, moss, tint = "") => {
      const key = mat + moss; const had = cache.get(key); if (had) return had;
      const uni = { uMap: { value: this.img("pr_" + mat, true, true) }, uNm: { value: this.img("pr_" + mat + "_n", false, true) }, uMoss: { value: moss }, ...this.detail };
      const vs = /* glsl */ `attribute vec4 ia,ib,color; void main(){ vec3 p=spin(position,ib)*ia.w; vW=p+ia.xyz; vN=spin(normal,ib); vUv=uv; vC=color; vI=vec4(ib.z,ib.w,ia.w,ia.y); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`;
      const r = { m: this.mat(vs, /* glsl */ `uniform sampler2D uMap,uNm; uniform float uMoss; uniform sampler2DArray uAlb,uNrm; void main(){ ${CLIP} if(faded(vI.y)) discard; under_(vW.y-vI.w); vec3 n=normalize(vN); vec3 c=max(texture2D(uMap,vUv,FINE).rgb,vec3(.062,.056,.047)); vec3 N=bump(n,vW,vUv,texture2D(uNm,vUv,FINE).rgb*2.-1.); vec3 tb=n*n*n*n; tb/=tb.x+tb.y+tb.z; vec3 dx=texture(uNrm,vec3(vW.zy*1.1,uLayer)).rgb*tb.x+texture(uNrm,vec3(vW.xz*1.1,uLayer)).rgb*tb.y+texture(uNrm,vec3(vW.xy*1.1,uLayer)).rgb*tb.z; float det=dx.b; c*=mix(1.,.62+.7*det,.75)*(uLayer>3.5?.72:1.); N=normalize(N+vec3(dx.x-.5,0.,dx.y-.5)*.9); c=mix(c,vec3(dot(c,vec3(.33)))*vec3(1.,1.01,.98),uLayer>3.5?.55:0.); ${tint} float a=tri(vW*2.3,n), fine=tri(vW*38.,n); float m=uMoss*smoothstep(.38,.82,N.y*.8+a*.75-.25+(det-.5)*.5); tide(c,vW,a); float wash=step(1.2,vI.x)*smoothstep(.80,.42,vW.y-vI.w-.3*a); m*=1.-.9*wash; c=mossy(c,clamp(m,0.,.95),vW.xz+vW.y*vec2(.6,.8),fine*.9+.25*N.y); float dirt=smoothstep(.35,.0,vW.y-vI.w-.1*a); c=mix(c,vec3(.035,.028,.018),dirt*.6); float low=smoothstep(uLake+.25,uLake-.05,vW.y); c*=1.-.55*low; c*=1.-.45*wash; low=max(low,wash); vec2 mp=vW.xz+vW.y*vec2(.6,.8); float h0=cushion(mp); vec3 g=normalize(mix(n,N,.9)+vec3(h0-cushion(mp+vec2(.006,0.)),0.,h0-cushion(mp+vec2(0.,.006)))*2.6*m); gl_FragColor=pack(lit(c,g,mix(.82,.96,m)-.35*low,vC.r,sunlight(vW,n,.9),.035),1.); }`.replace("uniform float uMoss;", `${TIDE} uniform float uMoss,uLake; const float uLayer=${/rock|boulder/.test(mat) ? "4." : "0."};`), uni), d: this.mat(vs, "void main(){ gl_FragColor=vec4(1.); }", uni, { colorWrite: false, side: THREE.DoubleSide }) };
      cache.set(key, r); return r;
    };
    const conf: [RegExp, number, [number, number, number]][] = [[/^rock_moss/, 0.9, [12, 40, 170]], [/^boulder/, 0.6, [20, 60, 260]], [/^rock_face/, 0.35, [30, 80, 400]], [/^dead_tree/, 0.75, [16, 50, 180]], [/^tree_stump/, 0.8, [12, 40, 130]], [/^pine_roots/, 0.45, [12, 32, 70]], [/^bark/, 0.1, [7, 18, 32]], [/^dry/, 0.12, [9, 24, 48]]];
    for (const [k, v] of src) {
      if (!k.endsWith("_0")) continue; const n = k.slice(0, -2), c = conf.find((q) => q[0].test(n))!, W = this.propMat(v[0].m, c[1]);
      const mk = (l: number, cap: number) => [new Many(src.get(`${n}_${l}`)![0].g, W.m, cap, W.d)];
      const K: Kind = { near: mk(0, 120), mid: mk(1, 400), far: mk(2, 900), r: c[2] }; this.kinds[n] = K;
      for (const x of [...K.near, ...K.mid, ...K.far]) { this.scene.add(x.mesh); if (x.cast) this.casters.add(x.cast); }
    }
  }
  propList() { return this.props; }
  /** the fallen spruce across the trail; (nx, nz) points across it */
  trunk = { x: 469.2, z: 525.2, nx: 1, nz: 0 };
  streams!: Brook[];
  /** water level of the brook beside a point, or null */
  brookY(x: number, z: number) { for (const q of this.streams) if (beside(q, x, z, 8)) { const h = where(q, x, z); if (h.d < 3.4 * q.wide[h.i]) return h.y; } return null; }
  /** still water over this point: the lake, or the pond in its basin */
  still(x: number, z: number) { return x > 94 && x < 220 && z > 396 && z < 472.5 ? this.pond.position.y : LAKE; }
  /** where the brook sounds from: distance and side of its nearest water, and how hard it falls around there */
  listen(cam: THREE.Camera) { const e = cam.matrixWorld.elements; let q = this.streams[0], h = where(q, e[12], e[14]); for (const s of this.streams) { if (!beside(s, e[12], e[14], h.d)) continue; const k = where(s, e[12], e[14]); if (k.d < h.d) { h = k; q = s; } } const roar = Math.hypot(e[12] - FALL.x, e[13] - 100, e[14] - FALL.z - 4), dx = q.x[h.i] - e[12], dz = q.z[h.i] - e[14], l = Math.hypot(dx, dz) || 1; let fall = 0; for (const f of q.falls) fall += (f.from - f.to) * Math.exp(-(((f.s - h.s) / 2.6) ** 2)); return { d: Math.hypot(h.d, e[13] - h.y - 1), side: (dx * e[0] + dz * e[2]) / l, fall: Math.min(1, fall * 0.9), roar }; }
  /** a point some metres down the brook, riding just over its pools */
  along(d: number) { const q = this.streams[0], t = Math.min(Math.max(d / 0.12, 0), q.x.length - 1.001), i = Math.floor(t), f = t - i, m = (a: Float32Array) => a[i] + (a[i + 1] - a[i]) * f; return new THREE.Vector3(m(q.x), m(q.ride), m(q.z)); }
  geometryOf(k: string) { return this.kinds[k].near[0].mesh.geometry; }

  /* ---------- lake and brook ---------- */
  mirror = { value: null as THREE.Texture | null }; mirrorM = { value: new THREE.Matrix4() };
  /** the picture behind the water, its depth, and the lens it was taken with */
  behind = { value: null as THREE.Texture | null }; behindZ = { value: null as THREE.Texture | null }; proj = { value: new THREE.Matrix4() }; lens = { value: new THREE.Vector4() }; air = { value: new THREE.Vector4(1, 1, 5, 0) };
  rings = { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, -99, 0)) }; private ring = 0;
  /** a ring on still water */
  drop(x: number, z: number, k = 1) { this.rings.value[this.ring++ % 6].set(x, z, this.u.uTime.value as number, k); }

  /* ---------- where everything grows ---------- */
  private solid(x: number, z: number, r: number, thin = false) { const s = { x, z, r, thin }; this.solids.push(s); for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const k = Math.floor(x / 8 + i) * 1000 + Math.floor(z / 8 + j); (this.solidCells.get(k) ?? this.solidCells.set(k, []).get(k)!).push(s); } }
  near(x: number, z: number) { return this.solidCells.get(Math.floor(x / 8) * 1000 + Math.floor(z / 8)) ?? []; }
  block(x: number, z: number, r: number) { this.solid(x, z, r); }
  private tops?: Map<number, { v: number[]; p: Float32Array; b: Bins; r: number }[]>;
  /** the top of the rock, stump or log over this point, or -1e9. Rock whose underside is higher than `head` hangs over it and does not count */
  topAt(x: number, z: number, head = Infinity) {
    if (!this.tops) { this.tops = new Map(); const bins = new Map<string, Bins>(); for (const o of this.props) { if (!/^(rock_moss|rock_face|boulder|tree_stump|dead_tree)/.test(o.k)) continue; const g = this.kinds[o.k].mid[0].mesh.geometry; g.computeBoundingSphere(); const s = g.boundingSphere!, p = g.getAttribute("position").array as Float32Array, b = bins.get(o.k) ?? bins.set(o.k, sort(p, g.index!.array)).get(o.k)!, e = { v: o.v, p, b, r: (s.radius + Math.hypot(s.center.x, s.center.z)) * o.v[3] }, n = Math.ceil(e.r / 8); for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) { const k = Math.floor(o.v[0] / 8 + i) * 1000 + Math.floor(o.v[2] / 8 + j); (this.tops.get(k) ?? this.tops.set(k, []).get(k)!).push(e); } } }
    let best = -1e9; for (const { v, p, b: B, r } of this.tops.get(Math.floor(x / 8) * 1000 + Math.floor(z / 8)) ?? []) {
      const dx = x - v[0], dz = z - v[2]; if (dx * dx + dz * dz > r * r) continue; const X = (dx * v[4] - dz * v[5]) / v[3], Z = (dx * v[5] + dz * v[4]) / v[3];
      const i = B.cells[Math.floor((X - B.x) / B.w) * 1000 + Math.floor((Z - B.z) / B.w)]; if (!i) continue; const ups: number[] = [], downs: number[] = []; for (let t = 0; t < i.length; t += 3) { const a = i[t] * 3, b = i[t + 1] * 3, c = i[t + 2] * 3, ax = p[a] - X, az = p[a + 2] - Z, bx = p[b] - X, bz = p[b + 2] - Z, cx = p[c] - X, cz = p[c + 2] - Z, u = bx * cz - cx * bz, w = cx * az - ax * cz, q = ax * bz - bx * az; if ((u < 0 || w < 0 || q < 0) && (u > 0 || w > 0 || q > 0)) continue; const S = u + w + q; if (S !== 0) (S < 0 ? ups : downs).push(v[1] + ((u * p[a + 1] + w * p[b + 1] + q * p[c + 1]) / S) * v[3]); }
      for (const h of ups) if (h > best && (head === Infinity || /* an open shell ends at its foot */ downs.reduce((m, d) => (d < h ? Math.max(m, d) : m), v[1]) <= head)) best = h;
    } return best;
  }
  /** how thick the growth is round a body here: 0 = open ground, 1 = as thick as it gets */
  brush(x: number, z: number) {
    let k = 0; for (let j = Math.floor((z - 0.8) / 6); j <= (z + 0.8) / 6; j++) for (let i = Math.floor((x - 0.8) / 6); i <= (x + 0.8) / 6; i++) for (const o of this.tile(i, j)) { const d = Math.hypot(o.v[0] - x, o.v[2] - z); if (d < 0.8 && (o.k[0] !== "b" || o.v[3] > 0.6)) k += BRUSH[o.k[0]] * o.v[3] * (1 - d / 0.8); }
    for (let j = -1; j <= 1; j += 2) for (let i = -1; i <= 1; i += 2) for (const t of this.cells.get(Math.floor((x + i * 1.2 + 3200) / 20) * 1000 + Math.floor((z + j * 1.2 + 3200) / 20)) ?? []) { const n = this.treeKind[t]; if (!/^(b[abc]|y.)$/.test(n)) continue; const v = this.treeData[t], d = Math.hypot(v[0] - x, v[2] - z), r = (n[0] === "b" ? 0.95 : 1.3) * v[3]; if (d < r) k += 0.45 * (1 - d / r); }
    return Math.min(1, k);
  }
  set(k: string, x: number, y: number, z: number, s: number, a: number, seed = 0.3) { this.props.push({ k, v: [x, y, z, s, Math.cos(a), Math.sin(a), seed] }); }
  /** the forest goes on wherever the walk does: the nearest squares without trees yet are planted, a few at a time */
  private wood!: (i: number, j: number) => void; private wooded = new Set<number>(); private woodAt = new THREE.Vector2(1e9, 0); private bare: [number, number][] = [];
  private spread(x: number, z: number) {
    if (Math.max(Math.abs(x - 320), Math.abs(z - 320)) < 180) return; const W = 40, R = 440; if (Math.hypot(this.woodAt.x - x, this.woodAt.y - z) > 20) { this.woodAt.set(x, z); this.bare = []; for (let j = Math.floor((z - R) / W); j <= (z + R) / W; j++) for (let i = Math.floor((x - R) / W); i <= (x + R) / W; i++) if (!this.wooded.has(i * 4096 + j) && (i < -7 || j < -7 || i > 22 || j > 22)) this.bare.push([i, j]); const d = ([i, j]: [number, number]) => Math.hypot((i + 0.5) * W - x, (j + 0.5) * W - z); this.bare.sort((a, b) => d(b) - d(a)); }
    for (let n = 0; n < 3; n++) { const q = this.bare.pop(); if (!q) return; this.wooded.add(q[0] * 4096 + q[1]); this.wood(...q); }
  }
  /** one more tree, after the forest stands */
  grow!: (k: string, x: number, z: number, s: number) => void;
  put(k: string, x: number, z: number, s: number, a: number, dy = 0, seed = 0.3) { this.props.push({ k, v: [x, this.land.height(x, z) + dy, z, s, Math.cos(a), Math.sin(a), seed] }); }

  private plant() {
    const L = this.land; let r = rnd(77);
    const tree = (k: string, x: number, z: number, s: number, by = false) => { const a = r() * 6.283, q = r(); if (!by && open(x, z)) return; if (!by && x > 440 && x < 600 && z > 290 && z < 436) s *= 1.28; const i = this.treeData.length; this.treeData.push([x, L.height(x, z) - 0.12, z, s, Math.cos(a), Math.sin(a), q]); this.treeKind.push(k); const c = Math.floor((x + 3200) / 20) * 1000 + Math.floor((z + 3200) / 20); (this.cells.get(c) ?? this.cells.set(c, []).get(c)!).push(i); if (k[0] === "s") this.solid(x, z, 0.34 * s); else if (k[0] === "y" || k === "bi") this.solid(x, z, 0.16); else if (/^b[abc]$/.test(k)) this.solid(x, z, 0.1 * s, true); };
    this.grow = (k, x, z, s) => tree(k, x, z, s, true);
    // frames of the first shot, by hand
    for (const [k, x, z, s] of [["sa", 509.6, 555.2, 1.02], ["sb", 510.4, 563.8, 1.1], ["sa", 499.4, 566.4, 0.95], ["sc", 497.2, 551.6, 1.05], ["bi", 488.4, 566.2, 1.5], ["bi", 473.5, 551.5, 1.25], ["ya", 494.6, 569.6, 0.9]] as [string, number, number, number][]) tree(k, x, z, s);
    const spot = [505, 560];
    // four pictures must stay open: the lake from the start, the herd from the ferns, and lake and sunrise from the lookout
    const shut = (x: number, z: number, top: number) => { const cone = (ex: number, ez: number, ey: number, tx: number, tz: number, w: number, len: number, dip: number) => { const dx = x - ex, dz = z - ez, l = Math.hypot(dx, dz), t = Math.hypot(tx - ex, tz - ez), dot = (dx * (tx - ex) + dz * (tz - ez)) / (l * t); return l < len && dot > Math.cos(w) && top > ey - l * dip; };
      return cone(507, 562.5, 19.6, 420, 566, 0.24, 90, -0.02) || cone(455.5, 510.5, 15.6, 447.5, 540.5, 0.36, 42, 0.1) || cone(424, 500, 27.4, 372, 580, 0.95, 110, 0.03) || cone(424, 500, 27.4, 640, 542, 0.2, 130, -0.06); };
    for (let z = -300; z < SIZE + 300; z += 3.3) for (let x = -300; x < SIZE + 300; x += 3.3) {
      const px = x + r() * 3.3, pz = z + r() * 3.3, q = r(), t = r(), inside = px > 0 && pz > 0 && px < SIZE && pz < SIZE, d = inside ? L.trees(px, pz) : L.height(px, pz) > LAKE + 2 ? 0.8 : 0; if (!inside && r() > 0.6) continue;
      if (q > d * 0.7 || Math.hypot(px - spot[0], pz - spot[1]) < 7 || Math.hypot(px - 460, pz - 519) < 7 || Math.hypot(px - 466.6, pz - 524.6) < 4.5 || Math.hypot(px - 452.5, pz - 516.5) < 4) continue;
      if (shut(px, pz, L.height(px, pz) + 13)) { if (r() < 0.25 && !shut(px, pz, L.height(px, pz) + 2.6)) tree(["ba", "bb", "bc"][(r() * 3) | 0], px, pz, 0.7 + r() * 0.4); continue; }
      const wat = inside ? L.water(px, pz) : 12, edge = wat < 9 ? 0.3 : 0.06;
      if (t < edge) tree("bi", px, pz, 1.1 + r() * 0.9); else if (t < edge + 0.52) tree(["sa", "sb", "sc"][(r() * 3) | 0], px, pz, 0.72 + r() * 0.5); else if (t < edge + 0.78) tree(["ya", "yb"][(r() * 2) | 0], px, pz, 0.6 + r() * 0.5); else tree(["ba", "bb", "bc", "yc"][(r() * 4) | 0], px, pz, 0.7 + r() * 0.5);
    }
    // the same forest further out, one square of 40 m at a time; what grows in a square never depends on the way there
    this.wood = (i, j) => { r = rnd(hash(i, j)); for (let z = j * 40; z < j * 40 + 39; z += 3.3) for (let x = i * 40; x < i * 40 + 39; x += 3.3) { const px = x + r() * 3.3, pz = z + r() * 3.3, q = r(), t = r(); if (r() > 0.6 || q > 0.56 || (Math.min(px, pz) > -300 && Math.max(px, pz) < 942) || L.height(px, pz) < LAKE + 2 || steep(L, px, pz) > 1.6) continue; tree(t < 0.06 ? "bi" : t < 0.58 ? ["sa", "sb", "sc"][(r() * 3) | 0] : t < 0.84 ? ["ya", "yb"][(r() * 2) | 0] : ["ba", "bb", "bc", "yc"][(r() * 4) | 0], px, pz, t < 0.06 ? 1.1 + r() * 0.9 : 0.68 + r() * 0.5); } };
    // rocks and wood
    const rocks = ["rock01", "rock02", "rock03", "rock04", "rock05", "rock06"].map((n) => "rock_moss_set_01_" + n).concat(["07", "08", "09", "10", "11", "12", "13"].map((n) => "rock_moss_set_02_rock" + n));
    const strew = (r: () => number, x0: number, x1: number, z0: number, z1: number, bed = 0) => { for (let z = z0; z < z1; z += 4.4) for (let x = x0; x < x1; x += 4.4) {
      const px = x + r() * 4.4, pz = z + r() * 4.4, w = L.water(px, pz), tr = L.trail(px, pz), q = r(); const y = L.height(px, pz); if (y < LAKE - 0.7 || Math.hypot(px - 451.5, pz - 520) < 7) continue;
      const wet = w < 2.4; if (z0 < 440 && ((open(px, pz) && tr < 2.4) || Math.hypot(px - 321, pz - 72) < 13 || Math.hypot(px - 410, pz - 242) < 10 || steep(L, px, pz) > 0.9)) continue; if (q < (wet ? 0.62 : 0.10 + bed) && tr > 1.3) { const s = wet ? 0.35 + r() * 0.8 : 0.5 + r() * 1.1; this.put(rocks[(r() * rocks.length) | 0], px, pz, s, r() * 6.3, -0.12 * s); }
      else if (q > 0.965 && tr > 2.4 && w > 3) { const k = r() < 0.5 ? "tree_stump_01" : "tree_stump_02"; this.put(k, px, pz, 0.8 + r() * 0.4, r() * 6.3, -0.06); }
      else if (q > 0.94 && tr > 3 && w > 4) { this.put(r() < 0.5 ? "dead_tree_trunk" : "dead_tree_trunk_02", px, pz, 0.9 + r() * 0.5, r() * 6.3, -0.08); }
      if (r() < 0.3 && w > 1.5 && (z0 > 439 || steep(L, px + 1, pz + 1) < 0.8)) this.put(["dry_branches_medium_01_a", "dry_branches_medium_01_b", "dry_branches_medium_01_c"][(r() * 3) | 0], px + r() * 2, pz + r() * 2, 0.8 + r() * 0.6, r() * 6.3);
      if (r() < 0.16 && w > 2) this.put(["bark_debris_01_a", "bark_debris_01_b", "bark_debris_01_c", "bark_debris_01_d"][(r() * 4) | 0], px + r() * 3, pz + r() * 3, 0.9, r() * 6.3);
    } };
    strew(r, 380, 560, 440, 632);
    for (let i = 0; i < 26; i++) { const t = L.data.trail[(i * 3) % L.data.trail.length], a = r() * 6.3; this.put(r() < 0.5 ? "pine_roots_a" : "pine_roots_b", t[0] + Math.cos(a) * 0.9, t[1] + Math.sin(a) * 0.9, 0.8 + r() * 0.4, r() * 6.3, -0.02); }
    // the picture of the first shot: mossy blocks at the path, stones in the brook mouth
    for (const [k, x, z, s, a] of [["rock_moss_set_01_rock05", 498.2, 564.6, 0.8, 0.6], ["rock_moss_set_01_rock02", 499.4, 557, 0.62, 2.2], ["rock_moss_set_02_rock07", 502.4, 565.9, 0.7, 1.1], ["rock_moss_set_01_rock04", 495, 561.5, 0.6, 4]] as [string, number, number, number, number][]) { this.put(k, x, z, s, a, -0.15); }
    const T = L.data.trail, ti = T.reduce((b, p, i) => (Math.hypot(p[0] - 469.2, p[1] - 525.2) < Math.hypot(T[b][0] - 469.2, T[b][1] - 525.2) ? i : b), 0), tx = T[ti + 1][0] - T[ti - 1][0], tz = T[ti + 1][1] - T[ti - 1][1], tl = Math.hypot(tx, tz); this.trunk = { x: T[ti][0], z: T[ti][1], nx: tx / tl, nz: tz / tl };
    this.put("dead_tree_trunk_02", this.trunk.x, this.trunk.z, 1.75, Math.atan2(-this.trunk.nx, this.trunk.nz) * -1 + Math.PI, -0.28);
    this.put("dead_tree_trunk", 455.5, 523.5, 1.3, 0.5, -0.05);
    // the climb: scanned rock face over the knoll's step
    this.put("rock_face_01", 433.4, 500.4, 2.35, Math.PI / 2, -1.3); this.put("rock_face_01", 431.4, 507.6, 2.1, Math.PI / 2 - 0.75, -1.9); this.put("rock_face_01", 431.6, 493.4, 2.1, Math.PI / 2 + 0.7, -1.7); this.put("rock_face_02", 436.4, 504.4, 1.1, 1.4, -0.7); this.put("boulder_01", 437.2, 494.8, 1.2, 0.4, -0.3);
    const r2 = rnd(1811); strew(r2, 440, 590, 296, 440); strew(r2, 200, 330, 204, 352, 0.16); strew(r2, 96, 200, 322, 352); strew(r2, 200, 236, 352, 480); strew(r2, 240, 430, 352, 430); strew(r2, 330, 430, 226, 352); strew(r2, 296, 410, 30, 176, 0.1);
    // rock is solid, so none of it may lie across the way of a level
    this.props = this.props.filter(({ k, v }) => !(/^(rock_moss|dead_tree)/.test(k) && v[3] > 0.45 && onPath(v[0], v[2], (k[0] === "d" ? 1.9 : 1.2) * v[3] + 0.4)));
  }

  private tile(tx: number, tz: number) {
    const id = tx * 4096 + tz, had = this.tiles.get(id); if (had) return had;
    if (this.tiles.size > 1600) this.tiles.clear();
    const L = this.land, r = rnd(hash(tx, tz)), out: { k: string; v: number[] }[] = [], T = 6;
    for (let i = 0; i < 190; i++) {
      const x = (tx + r()) * T, z = (tz + r()) * T, w = L.water(x, z), tr = L.trail(x, z), d = L.trees(x, z), q = r(), a = r() * 6.283, y = L.height(x, z), v = (s: number, dy = 0) => [x, y + dy, z, s, Math.cos(a), Math.sin(a), r()];
      if ((z < 440 || x < 380) && Math.abs(L.height(x + 0.7, z) - L.height(x - 0.7, z)) + Math.abs(L.height(x, z + 0.7) - L.height(x, z - 0.7)) > 1.5) continue; // too steep to hold soil
      const patch = Math.sin(x * 0.31 + Math.sin(z * 0.23) * 1.7) * Math.cos(z * 0.27 - x * 0.09), rare = tr < 0.75 ? 0 : tr < 1.6 ? 0.45 : 1; if (y < LAKE - 0.45 || r() > rare) continue;
      if (Math.hypot(x - 452.5, z - 516) < 4.2 && q < 0.7) { out.push({ k: "fern_" + "abcd"[(r() * 4) | 0], v: v(1 + r() * 0.7, -0.03) }); continue; }
      if (Math.hypot(x - 448.6, z - 540) < 5 && q > 0.06) continue; // the herd stands clear of the reeds
      if (w < 6 && y > LAKE + 0.1) { const b = this.brookY(x, z); if (b !== null && y < b + 0.03) continue; } // nothing roots in running water
      if (z < 470 && x < 214 && x > 96 && z > 336 && (((x - 157) / 58) ** 2 + ((z - 404) / 76) ** 2 < 1)) { // the wet meadow: sedge gone yellow, thin on the dried silt
        const e = Math.hypot((x - 157) / 47, (z - 444) / 27); if (e < 0.98 ? q < 0.045 && patch > 0 : q < 0.8) { const o = v(e < 1 ? 0.8 + r() * 0.6 : 1.7 + r() * 1.3); o[6] = 0.85 + 0.052 * o[6]; out.push({ k: (q < 0.5 ? "sedge_" : "grass_") + "abc"[(r() * 3) | 0], v: o }); } continue; }
      if (y > 181 && z < 100 && q > 0.3) continue;
      if (z < 370 && z > 344 && x > 505 && x < 523 && q < 0.5) { out.push({ k: "fern_" + "abcd"[(r() * 4) | 0], v: v(0.9 + r() * 0.7, -0.03) }); continue; }
      if (y < LAKE + 0.35 || w < 1.1) { if (y < LAKE - 0.02 ? q < 0.42 && patch > -0.2 : q < 0.5) out.push({ k: q < 0.24 ? "grass_" + "abc"[(r() * 3) | 0] : "sedge_" + "bcd"[(r() * 3) | 0], v: v(y < LAKE ? 2.2 + r() * 1.6 : 1.5 + r()) }); continue; }
      if (w < 4 || d < 0.2) { if (q < 0.62) out.push({ k: q < 0.4 ? "grass_" + "abc"[(r() * 3) | 0] : "sedge_" + "abcd"[(r() * 4) | 0], v: v(1.1 + r() * 0.9) }); else if (q < 0.74) out.push({ k: "berry_" + "abc"[(r() * 3) | 0], v: v(0.7 + r() * 0.5, -0.11) }); continue; }
      if (z > 228 && z < 350 && x > 200 && x < 330 && tr > 0.9 && q < 0.6 && (patch < 0.3 || q > 0.4)) { out.push({ k: (q < 0.3 ? "grass_" : "sedge_") + "abc"[(r() * 3) | 0], v: v(1.2 + r() * 1.1) }); continue; } // the spray keeps the floor of the gorge in grass
      if (patch > 0.05) { if (q < 0.42) out.push({ k: "berry_" + "abc"[(r() * 3) | 0], v: v(0.65 + r() * 0.6, -0.11) }); else if (q < 0.52) out.push({ k: "grass_" + "bc"[(r() * 2) | 0], v: v(0.7 + r() * 0.5) }); else if (q < 0.6) out.push({ k: "moss_" + "ab"[(r() * 2) | 0], v: v(1 + r(), -0.02) }); }
      else if (patch < -0.32) { if (q < 0.17) out.push({ k: "fern_" + "abcd"[(r() * 4) | 0], v: v(0.9 + r() * 0.7, -0.03) }); else if (q < 0.45) out.push({ k: "moss_" + "ab"[(r() * 2) | 0], v: v(1 + r(), -0.02) }); }
      else if (q < 0.3) out.push({ k: "moss_" + "ab"[(r() * 2) | 0], v: v(1 + r() * 0.8, -0.02) }); else if (q < 0.38) out.push({ k: "sedge_" + "abcd"[(r() * 4) | 0], v: v(0.8 + r() * 0.6) }); else if (q < 0.41) out.push({ k: "fern_" + "ad"[(r() * 2) | 0], v: v(0.7 + r() * 0.5, -0.03) });
    }
    // between them a low carpet: young bilberry and sprigs, thicker away from the feet of the trees
    for (let i = 0; i < 84; i++) { const x = (tx + r()) * T, z = (tz + r()) * T, q = r(), a = r() * 6.283, s = r(), c = r(), y = L.height(x, z); if ((L.trees(x, z) < 0.2 && !(z > 228 && z < 350 && x > 200 && x < 330)) || L.trail(x, z) < 1.15 + s || L.water(x, z) < 4 || y < LAKE + 0.4 || y > 150 || steep(L, x, z) > 1.6 || Math.hypot(x - 448.6, z - 540) < 5) continue; const thick = 0.5 + 0.5 * Math.sin(x * 0.9 + Math.sin(z * 0.7) * 2) * Math.cos(z * 0.8 - x * 0.3); if (q > 0.35 + 0.6 * thick) continue; out.push({ k: "berry_" + "abc"[(q * 1000) % 3 | 0], v: [x, y - 0.13, z, 0.30 + 0.26 * s, Math.cos(a), Math.sin(a), c] }); }
    this.tiles.set(id, out); return out;
  }

  private lake?: number[][];
  /** can any of the lake be seen from here? Where it cannot, nobody misses its mirror, and that is a third of the work */
  lakeSeen(cam: THREE.PerspectiveCamera) {
    const L = this.land, p = cam.position, f = cam.getWorldDirection(new THREE.Vector3()), l = Math.hypot(f.x, f.z) || 1; this.lake ??= Array.from({ length: 1024 }, (_, i) => [(i % 32) * 20 + 10, (i >> 5) * 20 + 10]).filter(([x, z]) => L.height(x, z) < LAKE);
    const open_ = Math.cos(Math.min(Math.atan(Math.tan((cam.fov * Math.PI) / 360) * cam.aspect) + 0.35, 3)); return this.lake.some(([x, z]) => { const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz); if (d < 25) return true; if (l > 0.5 && (dx * f.x + dz * f.z) / (d * l) < open_) return false; for (let i = 1; i < 16; i++) { const t = (i / 16) ** 1.5; if (L.height(p.x + dx * t, p.z + dz * t) > p.y + (LAKE - p.y) * t + 1.5) return false; } return true; });
  }

  /** Choose what is drawn and how fine, for this camera. */
  see(cam: THREE.PerspectiveCamera, force = false) {
    const f = new THREE.Vector3(); cam.getWorldDirection(f); const p = cam.position, q = this.last; if (!force && Math.hypot(q.x - p.x, q.y - p.z) < 0.5 && Math.abs(q.z - f.x) + Math.abs(q.w - f.z) < 0.04) return; q.set(p.x, p.z, f.x, f.z);
    for (const k of Object.values(this.kinds)) for (const m of [...k.near, ...k.mid, ...k.far]) m.clear();
    const flat = Math.hypot(f.x, f.z), wide = flat < 0.75, fx = f.x / flat, fz = f.z / flat, half = Math.atan(Math.tan((cam.fov * Math.PI) / 360) * cam.aspect) + 0.16, ch = Math.cos(half), sh = Math.sin(half), Q = this.quality;
    const seen = (x: number, z: number, r: number) => { if (wide) return true; const dx = x - p.x, dz = z - p.z, a = dx * fx + dz * fz, b = Math.abs(dx * fz - dz * fx); return b * ch - a * sh < r; };
    const place = (K: Kind, v: number[], d: number, vis: boolean, sc = 1) => {
      const [r0, r1, r2] = K.r, a = r0 * Q * sc, b = r1 * Q * sc, c = r2 * sc, put = (M: Many[], fade: number) => { for (const m of M) m.add(v[0], v[1], v[2], v[3], v[4], v[5], v[6], fade); };
      if (!vis) { if (d < 34 && K.mid[0]?.cast) put(K.mid, 1); return; }
      const band = (e: number) => Math.min(Math.max((e * 1.08 - d) / (e * 0.16), 0), 1), n = band(a), m = band(b);
      if (n > 0) put(K.near, n); if ((K.keep || n < 1) && m > 0) put(K.mid, n > 0 && !K.keep ? -n : m); if (m < 1 && K.far.length && d < c) put(K.far, m > 0 ? -m : Math.min(1, (c - d) / (c * 0.12)));
    };
    for (const [c, list] of this.cells) { const cx = Math.floor(c / 1000) * 20 - 3190, cz = (c % 1000) * 20 - 3190, d = Math.hypot(cx - p.x, cz - p.z); if (d > 950 || (d > 60 && !seen(cx, cz, 24))) continue; for (const i of list) { const v = this.treeData[i], e = Math.hypot(v[0] - p.x, v[2] - p.z); place(this.kinds[this.treeKind[i]], v, e, seen(v[0], v[2], 6)); } }
    for (const o of this.props) { const d = Math.hypot(o.v[0] - p.x, o.v[2] - p.z); place(this.kinds[o.k], o.v, d, seen(o.v[0], o.v[2], 6), o.k[5] === "f" ? Math.min(1.2, Math.max(1, o.v[3])) : Math.max(1, o.v[3])); }
    const R = (p.x > 60 && p.x < 240 && p.z > 300 && p.z < 500 ? 76 : 46) * Math.min(1, Q + 0.2), T = 6; for (let tz = Math.floor((p.z - R) / T); tz <= (p.z + R) / T; tz++) for (let tx = Math.floor((p.x - R) / T); tx <= (p.x + R) / T; tx++) { const cx = (tx + 0.5) * T, cz = (tz + 0.5) * T; if (Math.hypot(cx - p.x, cz - p.z) > R + 5 || !seen(cx, cz, 5)) continue; for (const o of this.tile(tx, tz)) { const d = Math.hypot(o.v[0] - p.x, o.v[2] - p.z), K = this.kinds[o.k]; if (d < K.r[1] * 1.08) place(K, o.v, d, true, 1); } }
    for (const k of Object.values(this.kinds)) for (const m of [...k.near, ...k.mid, ...k.far]) m.flush();
    for (const [a, b] of this.twins) b.visible = a.visible;
  }

  /** Turn the scanned sky so its sunrise stands where our sun does. */
  setSun(dir: THREE.Vector3, col: THREE.Color, sky: number, tone: THREE.Color) {
    (this.u.uSun.value as THREE.Vector3).copy(dir); (this.u.uSunCol.value as THREE.Vector3).set(col.r, col.g, col.b); this.u.uSky.value = sky;
    const turn = this.sky.sunU - Math.atan2(dir.z, dir.x) / (2 * Math.PI); (this.u.uSkyTone.value as THREE.Vector4).set(tone.r, tone.g, tone.b, turn);
    const a = turn * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a), c2 = Math.cos(2 * a), s2 = Math.sin(2 * a), H = this.sky.sh, o = this.u.uSH.value as THREE.Vector3[];
    // world direction d looks up the scan at angle +a, so each band turns back by a
    const set = (i: number, f: (k: number) => number) => o[i].set(f(0), f(1), f(2)); set(0, (k) => H[0][k]); set(1, (k) => H[1][k]); set(6, (k) => H[6][k]);
    set(3, (k) => H[3][k] * c + H[2][k] * s); set(2, (k) => H[2][k] * c - H[3][k] * s); set(4, (k) => H[4][k] * c + H[5][k] * s); set(5, (k) => H[5][k] * c - H[4][k] * s); set(8, (k) => H[8][k] * c2 + 0.5 * H[7][k] * s2 * 2); set(7, (k) => H[7][k] * c2 - H[8][k] * s2);
  }
}
