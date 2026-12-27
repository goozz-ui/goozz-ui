var e=`import * as React from "react";
import * as THREE from "three";
import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";
import { useSpatialTime } from "./clock";
import { adjustColor, mixHexColors, type GoozzSpatialColors } from "./material";
import { useGoozzSpatialColors } from "./theme";
import { SpatialOrbitControls } from "./xr";
import {
  followView,
  worldBudget,
  worldMaterials,
  worldParticle,
  worldView,
  type WorldCamera,
  type WorldPoint,
  type WorldMood,
  type WorldQuality,
  type WorldWeather,
  type WorldMaterial,
} from "./world-state";

export const WorldContext = React.createContext<{
  quality: WorldQuality;
  material: WorldMaterial;
  comfort: boolean;
}>({ quality: "balanced", material: "clay", comfort: false });
function useBudget() {
  const { quality } = React.useContext(WorldContext);
  const small = useThree((s) => s.size.width < 600);
  const immersive = useThree((s) => s.gl.xr.isPresenting);
  return worldBudget(quality, small, immersive);
}
export function SpatialPerformance() {
  const { dpr } = useBudget();
  const { gl, setDpr } = useThree();
  React.useEffect(() => {
    const original = gl.getPixelRatio();
    if (gl.xr.isPresenting) return;
    const ceiling = Math.min(window.devicePixelRatio || 1, dpr);
    setDpr(ceiling);
    return () => {
      if (!gl.xr.isPresenting) setDpr(original);
    };
  }, [gl, dpr, setDpr]);
  const stats = React.useRef({ n: 0, sum: 0 });
  useFrame((_, dt) => {
    if (gl.xr.isPresenting || dt <= 0 || dt > 0.25) return;
    const m = stats.current;
    m.sum += dt;
    if (++m.n < 60) return;
    const ceiling = Math.min(window.devicePixelRatio || 1, dpr);
    const next = THREE.MathUtils.clamp(
      gl.getPixelRatio() + (m.sum > 1.45 ? -0.25 : m.sum < 1.08 ? 0.125 : 0),
      Math.min(0.75, ceiling),
      ceiling,
    );
    if (next !== gl.getPixelRatio()) setDpr(next);
    m.n = 0;
    m.sum = 0;
  });
  return null;
}
/**
 * The palette as a scene is painted and lit with it. A dark palette's surfaces are dark sheets for light ink: walls and
 * lamps in those colours would leave the scene black, so there they are taken from its light ink instead.
 */
export function useWorldColors(): GoozzSpatialColors {
  const c = useGoozzSpatialColors();
  return React.useMemo(() => {
    if (c.scheme !== "dark") return c;
    const lit = (color: string, share: number) => mixHexColors(c.text, color, share);
    return {
      ...c,
      surfaceTop: lit(c.surfaceTop, 0.9),
      surface: lit(c.surface, 0.74),
      surfaceBottom: lit(c.surfaceBottom, 0.66),
      surfaceSunken: lit(c.surfaceSunken, 0.56),
      surfaceWall: lit(c.surfaceWall, 0.4),
      tintInfo: lit(c.info, 0.6),
      iconAccent: lit(c.iconAccent, 0.6),
    };
  }, [c]);
}
const aim: WorldPoint = [0, 0.52, 0];
/** A fixed point, or a ref to an object that moves: the camera and the light go with it. */
export type WorldTarget = WorldPoint | React.RefObject<THREE.Object3D | null>;
const scratch = new THREE.Vector3();
function targetPoint(target: WorldTarget): WorldPoint {
  if (Array.isArray(target)) return target;
  return target.current ? target.current.getWorldPosition(scratch).toArray() : aim;
}
export function SpatialCamera({
  preset = "orbit",
  target = aim,
  t,
  transition = 0.45,
  distance = 4,
  height = 1.8,
  damping = 6,
}: {
  preset?: WorldCamera;
  /** With \`preset="follow"\`, a ref to an object keeps the camera behind it as it moves and turns. */
  target?: WorldTarget;
  t?: number;
  transition?: number;
  /** Behind a followed object, in metres. */
  distance?: number;
  /** Above a followed object, in metres. The camera looks at a point half as high. */
  height?: number;
  /** How fast the camera catches up with a followed object: higher is tighter. */
  damping?: number;
}) {
  const { comfort } = React.useContext(WorldContext);
  const aspect = useThree((s) => s.size.width / Math.max(1, s.size.height));
  const motion = preset === "slow-orbit" || preset === "cinematic";
  const time = useSpatialTime(t, { active: motion && !comfort });
  const view = (at: WorldPoint) => worldView(preset, comfort ? 0 : time, aspect, at);
  const previous = React.useRef<WorldCamera>(preset);
  const moving = React.useRef(false);
  // The point a following camera looks at, and the heading it keeps under comfort: null until the first frame.
  const look = React.useRef<THREE.Vector3 | null>(null);
  const heading = React.useRef(0);
  useFrame(({ gl, camera }, dt) => {
    if (gl.xr.isPresenting || preset === "orbit") {
      previous.current = preset;
      look.current = null;
      return;
    }
    if (previous.current !== preset) {
      previous.current = preset;
      moving.current = true;
    }
    const at = targetPoint(target);
    if (preset === "follow" && !Array.isArray(target)) {
      if (!target.current) return;
      const first = !look.current;
      const seen = (look.current ??= new THREE.Vector3());
      // Comfort holds the heading, so the world never swings round the viewer.
      if (first || !comfort) {
        const face = target.current.getWorldDirection(scratch);
        heading.current = Math.atan2(face.x, face.z);
      }
      const k = first || t !== undefined ? 1 : 1 - Math.exp(-damping * dt);
      camera.position.lerp(scratch.set(...followView(at, heading.current, distance, height)), k);
      camera.lookAt(seen.lerp(scratch.set(at[0], at[1] + height / 2, at[2]), k));
      return;
    }
    look.current = null;
    const dest = new THREE.Vector3(...view(at));
    if (moving.current && t === undefined && !comfort && transition > 0) {
      camera.position.lerp(dest, 1 - Math.exp((-6 * dt) / transition));
      if (camera.position.distanceToSquared(dest) < 0.0001)
        moving.current = false;
    } else camera.position.copy(dest);
    camera.lookAt(...at);
  });
  const still = Array.isArray(target) ? target : aim;
  return preset === "orbit" ? (
    <SpatialOrbitControls
      cameraPosition={view(still)}
      target={still}
      maxDistance={20}
    />
  ) : null;
}
/** Metres round the target that the shadows cover, and the fog starts and ends at. */
const REACH = 2.4;
const FOG: [near: number, far: number] = [10, 24];
export function SpatialLighting({
  preset = "morning",
  reach = REACH,
  target,
}: {
  preset?: WorldMood;
  /** Metres round the target that cast and take shadows. A wider reach spreads the same shadow map thinner. */
  reach?: number;
  /** What the shadows stay round: the middle of the scene when omitted. */
  target?: WorldTarget;
}) {
  const c = useWorldColors();
  const { shadow } = useBudget();
  const night = preset === "moonlight" || c.scheme === "dark",
    warm = preset === "golden-hour";
  const sun = React.useRef<THREE.DirectionalLight>(null);
  const far = reach / REACH;
  const [x, y, z] = [(warm ? -4 : 3.4) * far, (warm ? 3.1 : 4.8) * far, 3 * far];
  const turn = React.useMemo(
    () => new THREE.Quaternion().setFromRotationMatrix(
      new THREE.Matrix4().lookAt(new THREE.Vector3(x, y, z), new THREE.Vector3(), THREE.Object3D.DEFAULT_UP),
    ),
    [x, y, z],
  );
  const back = React.useMemo(() => turn.clone().invert(), [turn]);
  useFrame(() => {
    const light = sun.current;
    if (!light || !target) return;
    // Moves by whole texels of the shadow map, so the edges of the shadows hold still while the light travels.
    const texel = (reach * 2) / shadow;
    const at = scratch.set(...targetPoint(target)).applyQuaternion(back);
    at.set(Math.round(at.x / texel) * texel, Math.round(at.y / texel) * texel, at.z).applyQuaternion(turn);
    light.target.position.copy(at);
    light.target.updateMatrixWorld();
    light.position.set(at.x + x, at.y + y, at.z + z);
  });
  return (
    <>
      <hemisphereLight
        args={[night ? c.info : c.pageSky, night ? c.info : c.surfaceBottom, night ? 1.5 : 1.7]}
      />
      <directionalLight
        ref={sun}
        key={\`\${shadow}-\${reach}\`}
        color={night ? c.tintInfo : mixHexColors(c.surfaceTop, c.reward, warm ? 0.5 : 0.82)}
        position={[x, y, z]}
        intensity={night ? 1.8 : 2.5}
        castShadow
        shadow-mapSize-width={shadow}
        shadow-mapSize-height={shadow}
        shadow-normalBias={0.018 * far}
        shadow-camera-left={-reach}
        shadow-camera-right={reach}
        shadow-camera-top={reach}
        shadow-camera-bottom={-reach}
      />
      <directionalLight
        intensity={night ? 0.72 : 1.05}
        color={night ? c.tintInfo : warm ? c.surfaceTop : c.pageSky}
        position={[-2, 3, -4]}
      />
    </>
  );
}
export function SpatialEnvironment({
  mood = "morning",
  fog = true,
  reach = REACH,
  target,
}: {
  mood?: WorldMood;
  /** On by default; [near, far] sets where it starts and where it hides everything, in metres from the camera. */
  fog?: boolean | [near: number, far: number];
  /** Metres round the target that take shadows; the default fog moves out with it. */
  reach?: number;
  target?: WorldTarget;
}) {
  const c = useWorldColors();
  const sky =
    c.scheme === "dark"
      ? c.pageSky
      : mood === "moonlight"
      ? adjustColor(c.info, 0.5, 1.7)
      : mood === "golden-hour"
        ? mixHexColors(c.surfaceBottom, c.pageSky, 0.45)
        : c.pageSky;
  const { scene, gl } = useThree();
  const ar = gl.xr.getSession()?.environmentBlendMode === "alpha-blend";
  const [near, end] = Array.isArray(fog) ? fog : FOG.map((m) => (m * reach) / REACH);
  React.useLayoutEffect(() => {
    const before = scene.background,
      haze = scene.fog;
    const tone = gl.toneMapping;
    // The filmic curve burns the palette's soft colours; this one keeps them as they are.
    if (tone !== THREE.NoToneMapping) gl.toneMapping = THREE.NeutralToneMapping;
    scene.background = ar ? null : new THREE.Color(sky);
    scene.fog = ar || !fog ? null : new THREE.Fog(sky, near, end);
    return () => {
      gl.toneMapping = tone;
      scene.background = before;
      scene.fog = haze;
    };
  }, [scene, gl, sky, ar, !fog, near, end]);
  return <SpatialLighting preset={mood} reach={reach} target={target} />;
}
export function SpatialWeather({
  type = "leaves",
  seed = 1,
  t,
  at = 0,
}: {
  type?: WorldWeather;
  seed?: number;
  t?: number;
  at?: number;
}) {
  const c = useWorldColors();
  const { comfort } = React.useContext(WorldContext);
  const { count } = useBudget();
  const time = useSpatialTime(t, { active: !comfort && type !== "none" });
  const ref = React.useRef<THREE.InstancedMesh>(null);
  React.useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const obj = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const p = worldParticle(i, (comfort ? 0 : time) - at, type, seed);
      obj.position.set(p.x, p.y, p.z);
      obj.rotation.set(0, p.angle, type === "rain" ? 0 : p.angle);
      const k = p.size * 0.023;
      obj.scale.set(
        k * (type === "rain" ? 0.23 : 1),
        k * (type === "rain" ? 4 : type === "leaves" ? 0.49 : 1),
        k * 0.48,
      );
      obj.updateMatrix();
      mesh.setMatrixAt(i, obj.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [count, time, type, seed, comfort, at]);
  if (
    type === "none" ||
    time < at ||
    (type === "burst" && (comfort || time - at >= 0.95))
  )
    return null;
  return (
    <instancedMesh
      ref={ref}
      args={[undefined, undefined, count]}
      frustumCulled={false}
    >
      <octahedronGeometry />
      <meshBasicMaterial
        color={
          type === "rain" ? c.info : type === "snow" ? c.surfaceTop : c.reward
        }
        toneMapped={false}
      />
    </instancedMesh>
  );
}
/** Smooth 3D value noise, 0..1. */
export const worldNoiseGLSL = \`
  float gzHash(vec3 p) { p = fract(p * 0.3183099 + vec3(0.71, 0.113, 0.419)); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float gzNoise(vec3 x) {
    vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(gzHash(i), gzHash(i + vec3(1, 0, 0)), f.x), mix(gzHash(i + vec3(0, 1, 0)), gzHash(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(gzHash(i + vec3(0, 0, 1)), gzHash(i + vec3(1, 0, 1)), f.x), mix(gzHash(i + vec3(0, 1, 1)), gzHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
  }\`;
/**
 * What each hand-made surface does to its colour, as a share of it, at p metres on the piece. It is read in the space of
 * the piece, so it needs no UVs, never stretches and stays put when the piece moves.
 */
const TEXTURE: Partial<Record<WorldMaterial, string>> = {
  // plaster and fired clay: broad uneven patches and a fine tooth
  clay: "(gzNoise(p * 5.0) - 0.5) * 0.13 + (gzNoise(p * 38.0) - 0.5) * 0.06",
  // stone: patches, and a few darker pits
  stone: "(gzNoise(p * 7.0) - 0.5) * 0.2 + (gzNoise(p * 46.0) - 0.5) * 0.1 - smoothstep(0.74, 0.86, gzNoise(p * 24.0)) * 0.12",
  // wood: grain along the longer side
  wood: "(gzNoise(g * vec3(3.0, 34.0, 34.0)) - 0.5) * 0.24 + (gzNoise(g * vec3(1.6, 9.0, 9.0) + 4.0) - 0.5) * 0.16",
  // paper: short fibres
  paper: "(gzNoise(p * 4.0) - 0.5) * 0.07 + (gzNoise(p * vec3(26.0, 90.0, 26.0)) - 0.5) * 0.07",
  // fabric: threads over and under
  fabric: "sin(p.x * 260.0) * sin((p.y + p.z) * 260.0) * 0.07 + (gzNoise(p * 6.0) - 0.5) * 0.08",
};
export function SpatialSurface({
  kind,
  color,
}: {
  kind?: WorldMaterial;
  color?: string;
}) {
  const c = useGoozzSpatialColors();
  const ctx = React.useContext(WorldContext);
  const material = kind ?? ctx.material;
  const [roughness, metalness, opacity] = worldMaterials[material];
  const texture = TEXTURE[material];
  const compile = React.useMemo(
    () =>
      texture &&
      ((shader: THREE.WebGLProgramParametersWithUniforms) => {
        shader.vertexShader = shader.vertexShader
          .replace("#include <common>", "#include <common>\\nvarying vec3 vGrain; varying float vTall;")
          .replace(
            "#include <begin_vertex>",
            \`#include <begin_vertex>
            vec3 gzSize = vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz));
            vGrain = position * gzSize; vTall = step(gzSize.x, gzSize.y * 0.999);
            #ifdef USE_INSTANCING
              vGrain += instanceMatrix[3].xyz * 7.0;
            #endif\`,
          );
        shader.fragmentShader = shader.fragmentShader
          .replace("#include <common>", \`#include <common>\\nvarying vec3 vGrain; varying float vTall;\\n\${worldNoiseGLSL}\`)
          .replace("#include <map_fragment>", \`{ vec3 p = vGrain, g = mix(p, p.yxz, vTall); diffuseColor.rgb *= 1.0 + \${texture}; }\`);
      }),
    [texture],
  );
  const alpha = c.reducedTransparency ? 1 : opacity;
  return (
    <meshStandardMaterial
      key={material}
      color={color ?? c.primary}
      roughness={roughness}
      metalness={metalness}
      transparent={alpha < 1}
      opacity={alpha}
      depthWrite={alpha === 1}
      {...(compile && { onBeforeCompile: compile, customProgramCacheKey: () => \`goozzWorld-\${material}\` })}
    />
  );
}
export function SpatialModel({
  src,
  material,
  scale = 1,
  position,
}: {
  src: string;
  material?: WorldMaterial;
  scale?: number;
  position?: WorldPoint;
}) {
  const { scene } = useLoader(GLTFLoader, src);
  const object = React.useMemo(() => {
    const root = clone(scene);
    root.traverse((node) => {
      if (node instanceof THREE.Mesh) {
        node.castShadow = node.receiveShadow = true;
        if (material) {
          const [roughness, metalness, opacity] = worldMaterials[material];
          const cover = (m: THREE.MeshStandardMaterial) =>
            new THREE.MeshStandardMaterial({
              color: m.color,
              map: m.map,
              roughness,
              metalness,
              opacity,
              transparent: opacity < 1,
            });
          node.material = Array.isArray(node.material)
            ? node.material.map(cover)
            : cover(node.material);
        }
      }
    });
    return root;
  }, [scene, material]);
  React.useEffect(
    () => () => {
      if (material)
        object.traverse((node) => {
          if (node instanceof THREE.Mesh)
            for (const m of [node.material].flat()) m.dispose();
        });
    },
    [object, material],
  );
  return (
    <primitive
      object={object}
      position={position}
      scale={scale}
      dispose={null}
    />
  );
}

/** Fade a billboard or contact disc without a screen-space pass. */
export function SpatialGlow({
  position,
  color,
  size = 0.45,
  contact = false,
}: {
  position: WorldPoint;
  color?: string;
  size?: number;
  contact?: boolean;
}) {
  const c = useGoozzSpatialColors();
  const map = React.useMemo(() => {
    const bytes = new Uint8Array(64 * 64 * 4);
    for (let i = 0; i < 4096; i++) {
      const d = Math.hypot((i % 64) - 31.5, (i >> 6) - 31.5) / 32;
      bytes.fill(255, i * 4, i * 4 + 3);
      bytes[i * 4 + 3] = Math.max(0, 1 - d) ** 2 * 224;
    }
    const m = new THREE.DataTexture(bytes, 64, 64);
    m.magFilter = THREE.LinearFilter;
    m.needsUpdate = true;
    return m;
  }, []);
  React.useEffect(() => () => map.dispose(), [map]);
  return contact ? (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={position}>
      <planeGeometry args={[size, size]} />
      <meshBasicMaterial
        transparent
        map={map}
        color={color ?? c.outline}
        depthWrite={false}
      />
    </mesh>
  ) : (
    <sprite position={position} scale={[size, size, 1]}>
      <spriteMaterial
        transparent
        map={map}
        color={color ?? c.reward}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </sprite>
  );
}

/** Sample a path backwards instead of accumulating history between frames. */
export function SpatialTrail({
  path,
  t,
  duration = 0.55,
  color,
}: {
  path: (seconds: number) => WorldPoint;
  t?: number;
  duration?: number;
  color?: string;
}) {
  const { comfort } = React.useContext(WorldContext);
  const time = useSpatialTime(t, { active: !comfort });
  const { count } = useBudget();
  const c = useGoozzSpatialColors();
  const ref = React.useRef<THREE.InstancedMesh>(null);
  const n = Math.min(36, count);
  React.useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const obj = new THREE.Object3D();
    for (let i = 0; i < n; i++) {
      const u = i / n,
        at = time - duration * u;
      obj.position.set(...path(Math.max(0, at)));
      obj.scale.setScalar(at < 0 ? 0 : 0.045 * (1 - u));
      obj.updateMatrix();
      mesh.setMatrixAt(i, obj.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [path, n, duration, time, comfort]);
  return comfort ? null : (
    <instancedMesh
      ref={ref}
      args={[undefined, undefined, n]}
      frustumCulled={false}
    >
      <octahedronGeometry />
      <meshBasicMaterial color={color ?? c.reward} />
    </instancedMesh>
  );
}

export function SpatialLOD({
  near,
  far,
  distance = 5,
}: {
  near: React.ReactNode;
  far: React.ReactNode;
  distance?: number;
}) {
  const root = React.useRef<THREE.Group>(null);
  const p = React.useMemo(() => new THREE.Vector3(), []);
  const q = React.useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera }) => {
    const group = root.current;
    if (!group || group.children.length !== 2) return;
    const close =
      group.getWorldPosition(p).distanceTo(camera.getWorldPosition(q)) <
      distance;
    group.children[0].visible = close;
    group.children[1].visible = !close;
  });
  return (
    <group ref={root}>
      <group>{near}</group>
      <group>{far}</group>
    </group>
  );
}
`;export{e as default};