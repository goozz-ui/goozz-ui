// The Parchment sample's world: a tea house on a lotus pond, built from bevelled boxes with every tile and stone a little off.
import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

type V3 = [number, number, number];
const rnd = (i: number) => { const s = Math.sin(i * 127.1) * 43758.5453; return s - Math.floor(s); };
const tint = (hex: string, i: number, by = 0.09) => new THREE.Color(hex).offsetHSL((rnd(i) - 0.5) * 0.018, 0, (rnd(i + 9) - 0.5) * by);

function Box({ at, size, color, r = 0.03, rot }: { at: V3; size: V3; color: THREE.ColorRepresentation; r?: number; rot?: V3 }) {
  const geometry = React.useMemo(() => new RoundedBoxGeometry(...size, 3, Math.min(r, ...size.map((n) => n / 2.05))), [size, r]);
  return <mesh geometry={geometry} position={at} rotation={rot} castShadow receiveShadow><meshStandardMaterial color={color} roughness={0.92} /></mesh>;
}

/** A hip roof: four sloped faces, each laid with rows of round tiles that get shorter towards the ridge. */
function Roof({ y, w, d, h, color = "#c98566" }: { y: number; w: number; d: number; h: number; color?: string }) {
  const tiles = React.useMemo(() => {
    const list: { m: THREE.Matrix4; c: THREE.Color }[] = [];
    let id = 0;
    for (const [turn, width, ridge, out] of [[0, w, w - d, 0], [Math.PI, w, w - d, 0], [Math.PI / 2, d, 0, (w - d) / 2], [-Math.PI / 2, d, 0, (w - d) / 2]]) { // w >= d
      const slope = Math.atan2(h, d / 2), run = Math.hypot(h, d / 2), rows = Math.round(run / 0.13);
      for (let r = 0; r < rows; r++) {
        const k = (r + 0.35) / rows, half = (width * (1 - k) + ridge * k) / 2, n = Math.max(1, Math.round((half * 2) / 0.125));
        for (let j = 0; j < n; j++) {
          const x = -half + ((j + 0.5) * half * 2) / n;
          const m = new THREE.Matrix4().makeRotationY(turn)
            .multiply(new THREE.Matrix4().makeTranslation(x, y + h * k + 0.012, out + (d / 2) * (1 - k)))
            .multiply(new THREE.Matrix4().makeRotationX(slope + 0.07 + rnd(id) * 0.03))
            .multiply(new THREE.Matrix4().makeScale(((half * 2) / n) * 0.54, 0.042, 0.1));
          list.push({ m, c: tint(color, id++, 0.12) });
        }
      }
    }
    return list;
  }, [y, w, d, h, color]);
  const ref = React.useRef<THREE.InstancedMesh>(null);
  React.useLayoutEffect(() => {
    tiles.forEach((t, i) => { ref.current!.setMatrixAt(i, t.m); ref.current!.setColorAt(i, t.c); });
    ref.current!.instanceMatrix.needsUpdate = true;
    ref.current!.instanceColor!.needsUpdate = true;
  }, [tiles]);
  const under = React.useMemo(() => {
    const [a, b, r] = [w / 2, d / 2, Math.max(0, w - d) / 2];
    const p = [[-a, 0, b], [a, 0, b], [a, 0, -b], [-a, 0, -b], [-r, h, 0], [r, h, 0]], f = [0, 1, 5, 0, 5, 4, 1, 2, 5, 2, 3, 4, 2, 4, 5, 3, 0, 4, 0, 3, 2, 0, 2, 1];
    const g = new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(f.flatMap((i) => p[i]), 3));
    g.computeVertexNormals();
    return g;
  }, [w, d, h]);
  const hips = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([sx, sz]) => {
    const from = new THREE.Vector3((sx * w) / 2, y, (sz * d) / 2), to = new THREE.Vector3((sx * Math.max(0, w - d)) / 2, y + h, 0), dir = to.clone().sub(from);
    return { at: from.clone().add(to).multiplyScalar(0.5).toArray() as V3, len: dir.length(), q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()) };
  });
  return (
    <group>
      <mesh geometry={under} position-y={y} castShadow receiveShadow><meshStandardMaterial color="#8f5541" roughness={1} /></mesh>
      <instancedMesh key={tiles.length} ref={ref} args={[undefined, undefined, tiles.length]} castShadow receiveShadow><sphereGeometry args={[1, 12, 8]} /><meshStandardMaterial roughness={0.9} /></instancedMesh>
      {hips.map((q, i) => <mesh key={i} position={q.at} quaternion={q.q} castShadow><capsuleGeometry args={[0.042, q.len, 5, 10]} /><meshStandardMaterial color="#d79a78" roughness={0.9} /></mesh>)}
      <Box at={[0, y + h + 0.03, 0]} size={[Math.max(0.12, w - d + 0.16), 0.1, 0.1]} color="#d79a78" r={0.045} />
      <Box at={[0, y - 0.035, 0]} size={[w - 0.06, 0.07, d - 0.06]} color="#f0e4cd" />
    </group>
  );
}

/** A window with two shutters, each left open by its own amount. */
function Window({ at, rot = 0, lit, seed, w = 0.26, h = 0.42 }: { at: V3; rot?: number; lit?: boolean; seed: number; w?: number; h?: number }) {
  return (
    <group position={at} rotation-y={rot}>
      <Box at={[0, 0, 0]} size={[w + 0.08, h + 0.08, 0.05]} color="#f3e9d6" r={0.02} />
      <mesh position={[0, 0, 0.028]}><planeGeometry args={[w, h]} />{lit ? <meshBasicMaterial color="#ffd48a" /> : <meshStandardMaterial color="#5d6a70" />}</mesh>
      <Box at={[0, 0, 0.034]} size={[0.018, h, 0.018]} color="#f3e9d6" /><Box at={[0, 0.03, 0.034]} size={[w, 0.018, 0.018]} color="#f3e9d6" />
      <Box at={[0, -h / 2 - 0.05, 0.05]} size={[w + 0.14, 0.04, 0.1]} color="#e6d9c2" r={0.015} />
      {[-1, 1].map((s) => (
        <group key={s} position={[(s * w) / 2, 0, 0.045]} rotation-y={s * (0.25 + rnd(seed + s) * 0.75)}>
          <Box at={[(s * w) / 4, 0, 0]} size={[w / 2, h, 0.025]} color="#3f7a68" r={0.01} />
          {Array.from({ length: 6 }, (_, i) => <Box key={i} at={[(s * w) / 4, -h / 2 + 0.05 + (i * (h - 0.1)) / 5, 0.014]} size={[w / 2 - 0.035, 0.03, 0.014]} color="#56937e" r={0.006} rot={[0.4, 0, 0]} />)}
        </group>
      ))}
    </group>
  );
}

function Lantern({ at, color }: { at: V3; color: string }) {
  return (
    <group position={at}>
      <mesh scale={[1, 0.86, 1]}><sphereGeometry args={[0.085, 16, 12]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.55} roughness={0.8} /></mesh>
      <Box at={[0, 0.08, 0]} size={[0.07, 0.025, 0.07]} color="#6b4a33" /><Box at={[0, -0.08, 0]} size={[0.06, 0.02, 0.06]} color="#6b4a33" />
      <Box at={[0, -0.15, 0]} size={[0.015, 0.12, 0.015]} color={color} />
    </group>
  );
}

const waterVertex = /* glsl */ `varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
const waterFragment = /* glsl */ `
varying vec2 vP; uniform float uT;
vec2 h2(vec2 p){ p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453); }
float cell(vec2 p, float t){ vec2 i = floor(p), f = fract(p); float a = 9., b = 9.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g = vec2(x,y), o = .5 + .42 * sin(t + 6.2831 * h2(i + g)); float d = length(g + o - f); if(d < a){ b = a; a = d; } else if(d < b) b = d; } return b - a; }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i).x, h2(i+vec2(1,0)).x, f.x), mix(h2(i+vec2(0,1)).x, h2(i+vec2(1,1)).x, f.x), f.y); }
void main(){
  float d = length(vP * vec2(.9, 1.1)) + (n(vP * .7) - .5) * 1.5;
  vec3 c = mix(vec3(.50,.80,.72), vec3(.27,.62,.66), smoothstep(1.9, 3.2, d));
  c = mix(c, vec3(.13,.39,.56), smoothstep(2.9, 5.6, d));
  c = mix(c, vec3(.27,.53,.70), smoothstep(6., 15., d) * .7);
  c *= .93 + .14 * n(vP * vec2(.45, 1.5) + uT * .12);
  vec2 q = vP + .28 * vec2(n(vP * 1.6 + uT * .1), n(vP * 1.6 + 7. - uT * .1));
  float light = (1. - smoothstep(.0, .1, cell(q * 2.1, uT * .5))) * n(vP * .8 + 3.);
  c += vec3(.62,.66,.52) * light * (1. - smoothstep(2.2, 4.8, d)) * .75;
  float foam = smoothstep(2.12, 1.96, d + n(vP * 5. + uT * .2) * .22);
  c = mix(c, vec3(.92,.97,.92), foam * .4);
  vec2 g = vP * 5., id = floor(g); float s = h2(id).x;
  float glint = smoothstep(.17, .02, length(fract(g) - .5)) * step(.955, s) * (.5 + .5 * sin(uT * 2. + s * 90.)) * smoothstep(0., -5., vP.x) ;
  gl_FragColor = vec4(c + glint, 1.);
  #include <colorspace_fragment>
}`;
function Water({ still }: { still: boolean }) {
  const uniforms = React.useMemo(() => ({ uT: { value: 4 } }), []);
  useFrame((_, dt) => { if (!still) uniforms.uT.value += Math.min(dt, 0.05); });
  return <mesh rotation-x={-Math.PI / 2} position-y={-0.3}><planeGeometry args={[70, 70]} /><shaderMaterial uniforms={uniforms} vertexShader={waterVertex} fragmentShader={waterFragment} /></mesh>;
}

function Boat({ still }: { still: boolean }) {
  const ref = React.useRef<THREE.Group>(null);
  const hull = React.useMemo(() => {
    const g = new THREE.SphereGeometry(1, 28, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setY(i, p.getY(i) * 0.8 + x * x * 0.55); p.setZ(i, p.getZ(i) * (1 - x * x * 0.25)); }
    g.computeVertexNormals();
    return g.scale(0.85, 0.24, 0.25);
  }, []);
  useFrame(({ clock }) => { if (still || !ref.current) return; const t = clock.elapsedTime; ref.current.position.y = -0.16 + Math.sin(t * 0.9) * 0.018; ref.current.rotation.z = Math.sin(t * 0.7) * 0.025; });
  return (
    <group ref={ref} position={[-3.1, -0.16, 1.5]} rotation-y={0.75}>
      <mesh position-y={-0.075} scale={[2.7, 1, 0.8]}><cylinderGeometry args={[0.25, 0.25, 0.02, 24]} /><meshStandardMaterial color="#7d5236" roughness={1} /></mesh>
      <mesh geometry={hull} castShadow><meshStandardMaterial color="#9a6844" roughness={0.85} side={THREE.DoubleSide} /></mesh>
      {[-0.35, 0, 0.35].map((x) => <Box key={x} at={[x, 0.01, 0]} size={[0.1, 0.03, 0.42]} color="#c79a6b" />)}
      <mesh rotation={[-Math.PI / 2, 0, Math.PI / 2]} position={[0.02, 0.05, 0]} castShadow><cylinderGeometry args={[0.24, 0.24, 0.62, 20, 1, true, Math.PI, Math.PI]} /><meshStandardMaterial color="#d9b878" roughness={1} side={THREE.DoubleSide} /></mesh>
    </group>
  );
}

function Lotus({ at, s = 1, seed }: { at: [number, number]; s?: number; seed: number }) {
  return (
    <group position={[at[0], -0.275, at[1]]} scale={s} rotation-y={rnd(seed) * 6}>
      <mesh receiveShadow castShadow><cylinderGeometry args={[0.27, 0.25, 0.025, 26, 1, false, 0.2, 5.9]} /><meshStandardMaterial color={tint("#6d9c62", seed, 0.12)} roughness={0.8} /></mesh>
      {seed % 3 === 0 && Array.from({ length: 9 }, (_, i) => <mesh key={i} position={[Math.cos(i * 0.7) * 0.06, 0.09, Math.sin(i * 0.7) * 0.06]} rotation={[Math.sin(i * 0.7) * 0.6, 0, -Math.cos(i * 0.7) * 0.6]} scale={[0.036, 0.1, 0.036]} castShadow><sphereGeometry args={[1, 10, 8]} /><meshStandardMaterial color={tint("#eeb0b4", i, 0.1)} roughness={0.8} /></mesh>)}
    </group>
  );
}

const ROCKS = Array.from({ length: 38 }, (_, i) => { const a = (i / 38) * Math.PI * 2, r = 0.92 + rnd(i) * 0.1; return { at: [Math.cos(a) * 1.95 * r, -0.24 + rnd(i + 3) * 0.1, Math.sin(a) * 1.5 * r] as V3, s: [0.2 + rnd(i + 5) * 0.17, 0.17 + rnd(i + 6) * 0.15, 0.18 + rnd(i + 7) * 0.13] as V3, rot: [rnd(i) * 0.5, rnd(i + 1) * 6, rnd(i + 2) * 0.5] as V3 }; });
const PAVING = Array.from({ length: 13 * 9 }, (_, i) => ({ x: ((i % 13) - 6) * 0.27 + (Math.floor(i / 13) % 2) * 0.12, z: (Math.floor(i / 13) - 4) * 0.27, i })).filter(({ x, z }) => (x / 1.78) ** 2 + (z / 1.33) ** 2 < 1);

function House({ wall }: { wall: string }) {
  const trim = "#f3e9d6";
  return (
    <group>
      {/* the long house */}
      <group position={[-0.62, 0, -0.18]}>
        <Box at={[0, 0.1, 0]} size={[1.42, 0.24, 1.12]} color="#a9aaa6" />
        <Box at={[0, 0.72, 0]} size={[1.32, 1.1, 1.02]} color={wall} r={0.04} />
        <Box at={[0, 0.92, 0.0]} size={[1.37, 0.05, 1.07]} color={trim} r={0.02} />
        <Window at={[-0.36, 0.56, 0.52]} seed={3} /><Window at={[0.4, 0.56, 0.52]} seed={6} lit />
        <Box at={[0.02, 0.45, 0.52]} size={[0.32, 0.6, 0.05]} color={trim} /><Box at={[0.02, 0.43, 0.545]} size={[0.24, 0.54, 0.04]} color="#8a4f35" />
        <Window at={[0.67, 0.58, 0]} rot={Math.PI / 2} seed={8} lit />
        <Roof y={1.3} w={1.72} d={1.4} h={0.55} />
      </group>
      {/* the lantern tower */}
      <group position={[0.72, 0, -0.36]}>
        <Box at={[0, 0.12, 0]} size={[0.98, 0.28, 0.98]} color="#a4a6a4" />
        <Box at={[0, 1.02, 0]} size={[0.86, 1.62, 0.86]} color="#efe2c8" r={0.04} />
        {[0.98, 1.8].map((y) => <Box key={y} at={[0, y, 0]} size={[0.93, 0.06, 0.93]} color={trim} r={0.025} />)}
        <Window at={[0, 1.4, 0.44]} seed={11} lit /><Window at={[0.44, 1.4, 0]} rot={Math.PI / 2} seed={13} /><Window at={[0.44, 0.6, 0.1]} rot={Math.PI / 2} seed={15} />
        <Box at={[-0.05, 0.5, 0.44]} size={[0.36, 0.66, 0.05]} color={trim} /><Box at={[-0.05, 0.47, 0.465]} size={[0.28, 0.6, 0.04]} color="#3f7a68" />
        <Roof y={1.86} w={1.14} d={1.14} h={0.16} />
        <Box at={[0, 2.03, 0]} size={[0.7, 0.05, 0.7]} color="#c79a6b" />
        {[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([x, z]) => <Box key={`${x}${z}`} at={[x * 0.29, 2.27, z * 0.29]} size={[0.06, 0.5, 0.06]} color="#8a5a3c" r={0.02} />)}
        <Lantern at={[0, 2.38, 0]} color="#e08a4e" />
        <Roof y={2.52} w={0.98} d={0.98} h={0.46} />
      </group>
      <Lantern at={[-0.86, 1.1, 0.72]} color="#d9604a" /><Lantern at={[-0.42, 1.1, 0.74]} color="#e5a94c" /><Lantern at={[0.36, 1.12, 0.3]} color="#d9604a" />
    </group>
  );
}

export default function ParchmentIsland({ wall, still, phone }: { wall: string; still: boolean; phone: boolean }) {
  return (
      <Canvas shadows="soft" dpr={[1, 2]} camera={{ fov: phone ? 37 : 21.5, position: [5.6, 7.6, 12.4], near: 1, far: 60 }} onCreated={({ camera }) => camera.lookAt(phone ? 0 : -0.45, phone ? 0.2 : 0.62, 0)} gl={{ preserveDrawingBuffer: true }} aria-label="A tea house on a small island in a lotus pond">
        <hemisphereLight args={["#dcecf5", "#a99d8a", 1.45]} />
        <directionalLight position={[-5, 6.4, 5]} intensity={2.9} color="#ffe2b8" castShadow shadow-mapSize={[2048, 2048]} shadow-radius={5} shadow-normalBias={0.02} shadow-camera-left={-4} shadow-camera-right={4} shadow-camera-top={4} shadow-camera-bottom={-4} />
        <directionalLight position={[4, 3, -3]} intensity={0.5} color="#9fc4de" />
        <Water still={still} />
        <mesh position-y={-0.22} scale={[1.84, 1, 1.4]} receiveShadow><cylinderGeometry args={[1, 1.04, 0.4, 40]} /><meshStandardMaterial color="#b6b1a4" roughness={1} /></mesh>
        {PAVING.map(({ x, z, i }) => <Box key={i} at={[x, -0.015 + rnd(i) * 0.012, z]} size={[0.255, 0.06, 0.255]} color={tint("#cfc6b4", i, 0.08)} r={0.02} />)}
        {ROCKS.map((r, i) => <mesh key={i} position={r.at} rotation={r.rot} scale={r.s} castShadow receiveShadow><dodecahedronGeometry args={[1, 0]} /><meshStandardMaterial color={tint("#a29f98", i, 0.1)} roughness={1} /></mesh>)}
        <House wall={wall} />
        {/* signs of someone living here */}
        {([[-1.36, 0.52], [-1.2, 0.68], [0.28, 0.42], [1.36, 0.2]] as const).map(([x, z], i) => <group key={i} position={[x, 0.09, z]}><mesh castShadow><cylinderGeometry args={[0.085, 0.06, 0.14, 16]} /><meshStandardMaterial color={tint("#bd7350", i)} roughness={1} /></mesh>{[0, 1, 2, 3].map((k) => <mesh key={k} position={[Math.cos(k * 1.7) * 0.05, 0.12 + rnd(i + k) * 0.06, Math.sin(k * 1.7) * 0.05]} castShadow><sphereGeometry args={[0.07, 10, 8]} /><meshStandardMaterial color={tint("#6f9a58", i * 4 + k, 0.14)} roughness={1} /></mesh>)}</group>)}
        <Box at={[0.35, 0.18, 0.86]} size={[0.44, 0.05, 0.3]} color="#b07d53" />{[-0.16, 0.16].map((x) => <Box key={x} at={[0.35 + x, 0.09, 0.86]} size={[0.05, 0.16, 0.24]} color="#8a5a3c" />)}
        <mesh position={[0.3, 0.245, 0.86]} castShadow><sphereGeometry args={[0.055, 14, 10]} /><meshStandardMaterial color="#f2ead8" roughness={0.4} /></mesh><mesh position={[0.45, 0.225, 0.9]} castShadow><cylinderGeometry args={[0.028, 0.02, 0.04, 12]} /><meshStandardMaterial color="#f2ead8" roughness={0.4} /></mesh>
        {[0, 1, 2, 3].map((i) => <Box key={i} at={[-0.35, -0.13 - i * 0.045, 1.42 + i * 0.13]} size={[0.62, 0.09, 0.22]} color={tint("#c2bbab", i)} r={0.025} />)}
        {([[1.9, 1.75], [2.35, 1.35], [2.6, 1.95], [1.5, 2.2], [2.15, 2.4], [-2.6, -1.3], [-3, -0.8], [3.1, 1.5], [-2.2, -1.9], [2.75, 0.75]] as [number, number][]).map((p, i) => <Lotus key={i} at={p} seed={i} s={0.85 + rnd(i) * 0.5} />)}
        <Boat still={still} />
      </Canvas>
  );
}
