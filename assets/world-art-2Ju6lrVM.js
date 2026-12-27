var e=`import * as THREE from "three";
import * as React from "react";
import { useSpatialTime } from "./clock";
import { SpatialWater } from "./components/spatial-water";
import { adjustColor, mixHexColors } from "./material";
import type { WaterShore } from "./water-state";
import { worldSolid, type WorldSolid } from "./world-shapes";
import { SpatialGlow, SpatialSurface, useWorldColors, WorldContext } from "./world-render";
import { SpatialGrab } from "./world-input";
import { worldBudget, type WorldPoint, type WorldMaterial } from "./world-state";
export type WorldPreset =
  "forest-cottage" | "paper-kingdom" | "toy-workshop" | "tea-room";
type PartProps = {
  p: WorldPoint;
  s: WorldPoint;
  c: string;
  shape?: WorldSolid;
  kind?: WorldMaterial;
  roll?: number;
  turn?: number;
  /** Segments round a curve, as a multiple of what the quality gives. */
  fine?: number;
};
/** A steady number from 0 to 1 for a place. */
const chance = (x: number, y: number, z: number) => {
  const v = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return v - Math.floor(v);
};
/** A palette colour as paint on a model: calmer than on a button, and never quite the same twice. */
function usePaint() {
  const c = useWorldColors();
  return (color: string, [x, y, z]: WorldPoint, spread = 0.1) => {
    const n = chance(x, y, z);
    return mixHexColors(adjustColor(mixHexColors(color, c.surfaceBottom, 0.86), 1, 0.86), n > 0.5 ? c.surfaceTop : c.scheme === "dark" ? c.page : c.outline, 1 - Math.abs(n - 0.5) * 2 * spread);
  };
}
function Part({ p, s, c, shape = "box", kind, roll = 0, turn = 0, fine = 1 }: PartProps) {
  const { quality } = React.useContext(WorldContext);
  const n = worldBudget(quality).segments * fine;
  const paint = usePaint();
  const geometry = React.useMemo(() => worldSolid(shape, s, n), [shape, s[0], s[1], s[2], n]);
  React.useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <mesh position={p} scale={s} rotation={[0, turn, roll]} geometry={geometry} castShadow receiveShadow>
      <SpatialSurface kind={kind} color={paint(c, p)} />
    </mesh>
  );
}
type Piece = { p: WorldPoint; turn?: WorldPoint; scale?: number };
/** Many pieces of one shape in one draw call, each with a colour of its own. */
function Pieces({ at, s, c, shape = "box", kind, spread = 0.26 }: { at: Piece[]; s: WorldPoint; c: string; shape?: WorldSolid; kind?: WorldMaterial; spread?: number }) {
  const ref = React.useRef<THREE.InstancedMesh>(null);
  const paint = usePaint();
  const geometry = React.useMemo(() => worldSolid(shape, s, 12, 0.02), [shape, s[0], s[1], s[2]]);
  React.useEffect(() => () => geometry.dispose(), [geometry]);
  React.useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const obj = new THREE.Object3D(), tint = new THREE.Color();
    at.forEach(({ p, turn = [0, 0, 0], scale = 1 }, i) => {
      obj.position.set(...p);
      obj.rotation.set(...turn);
      obj.scale.set(s[0] * scale, s[1] * scale, s[2] * scale);
      obj.updateMatrix();
      mesh.setMatrixAt(i, obj.matrix);
      mesh.setColorAt(i, tint.set(paint(c, p, spread)));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, at.length]} geometry={geometry} castShadow receiveShadow frustumCulled={false}>
      <SpatialSurface kind={kind} color="#ffffff" />
    </instancedMesh>
  );
}
export function SpatialGround({ color }: { color?: string }) {
  const c = useWorldColors();
  return (
    <>
      <Part p={[0, -0.18, 0]} s={[3.48, 0.28, 3.48]} c={c.surfaceWall} shape="cylinder" kind="wood" fine={3} />
      <Part p={[0, -0.05, 0]} s={[3.54, 0.11, 3.54]} c={color ?? c.success} shape="cylinder" fine={3} />
    </>
  );
}
const SEA = -0.2;
/** Stones round the foot of the island and a few that stand alone in the water: [x, z, radius]. */
const ROCKS = [[2.5, 0.75, 0.2], [2.75, 0.45, 0.12], [-2.75, -0.55, 0.17], [-1.1, -2.6, 0.24]] as const;
const SHORES: WaterShore[] = [[0, 0, 1.78], ...ROCKS];
const SHORE_STONES: Piece[] = [
  ...Array.from({ length: 40 }, (_, i): Piece => {
    const a = (i / 40) * Math.PI * 2, n = chance(i, 3, 1);
    return { p: [Math.sin(a) * (1.73 + n * 0.09), SEA + 0.02 + n * 0.04, Math.cos(a) * (1.73 + n * 0.09)], turn: [n * 0.5, a + n, n * 0.4], scale: 0.72 + chance(i, 9, 4) * 0.62 };
  }),
  ...ROCKS.map(([x, z, r], i): Piece => ({ p: [x, SEA + r * 0.25, z], turn: [0.2, i, 0.15], scale: r * 6.4 })),
];
/** Lotus leaves on the water: [x, z, size, whether a flower stands by it]. */
const LOTUS = [[-2.15, 0.45, 0.42, 1], [-2.5, 0.15, 0.3, 0], [-1.85, 0.95, 0.27, 0], [1.75, -1.75, 0.38, 1], [2.1, -1.5, 0.27, 0], [0.75, 2.35, 0.3, 0], [1.05, 2.1, 0.22, 0]] as const;
const PETALS: Piece[] = [0, 1].flatMap((ring) =>
  Array.from({ length: 6 }, (_, i): Piece => {
    const a = (i / 6) * Math.PI * 2 + ring * 0.5, r = ring ? 0.028 : 0.055;
    return { p: [Math.sin(a) * r, 0.055 + ring * 0.018, Math.cos(a) * r], turn: [ring ? 0.32 : 0.72, a, 0] };
  }),
);
function Pond({ children }: { children?: React.ReactNode }) {
  const c = useWorldColors();
  return (
    <>
      <SpatialWater position={[0, SEA, 0]} shores={SHORES} />
      <Pieces at={SHORE_STONES} s={[0.24, 0.17, 0.2]} c={c.surfaceSunken} shape="ball" kind="stone" />
      {LOTUS.map(([x, z, size, flower]) => (
        <group key={x} position={[x, SEA + 0.012, z]}>
          <Part p={[0, 0, 0]} s={[size, 0.018, size]} c={c.successBright} shape="cylinder" />
          {flower === 1 && (
            <group position={[0.13, 0, 0.09]}>
              <Pieces at={PETALS} s={[0.06, 0.13, 0.03]} c={mixHexColors(c.iconAccent, c.surfaceTop, 0.8)} shape="ball" spread={0.06} />
              <Part p={[0, 0.06, 0]} s={[0.045, 0.05, 0.045]} c={c.reward} shape="cylinder" />
            </group>
          )}
        </group>
      ))}
      {children}
    </>
  );
}
/** The one thing that moves by itself: a small boat at its mooring. */
function Boat() {
  const c = useWorldColors();
  const { comfort } = React.useContext(WorldContext);
  const t = useSpatialTime(undefined, { active: !comfort });
  const hull = React.useMemo(() => {
    const at = (x: number, w: number) => new THREE.Vector2(x, w);
    const side = new THREE.Shape([at(-0.3, 0), at(-0.24, 0.075), at(-0.05, 0.12), at(0.14, 0.1), at(0.34, 0), at(0.14, -0.1), at(-0.05, -0.12), at(-0.24, -0.075)]);
    return new THREE.ExtrudeGeometry(side, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.03, bevelSegments: 3 }).rotateX(-Math.PI / 2);
  }, []);
  React.useEffect(() => () => hull.dispose(), [hull]);
  const paint = usePaint();
  return (
    <group position={[-0.85, SEA + 0.02 + Math.sin(t * 1.1) * 0.012, 2.3]} rotation={[Math.sin(t * 0.8) * 0.035, 0.5 + Math.sin(t * 0.35) * 0.08, Math.sin(t * 1.1 + 1) * 0.03]}>
      <mesh geometry={hull} castShadow receiveShadow>
        <SpatialSurface kind="wood" color={paint(c.surfaceWall, [0, 0, 0])} />
      </mesh>
      <mesh geometry={hull} position-y={0.055} scale={[0.82, 0.55, 0.74]}>
        <SpatialSurface kind="wood" color={paint(c.outlineSoft, [0, 0, 0])} />
      </mesh>
      <Part p={[-0.06, 0.1, 0]} s={[0.07, 0.025, 0.23]} c={c.surfaceWall} kind="wood" />
      <Part p={[0.12, 0.1, 0]} s={[0.07, 0.025, 0.19]} c={c.surfaceWall} kind="wood" />
    </group>
  );
}
/** One slope of a tiled roof, in its own plane: courses that lap over the one below, no tile quite straight. */
const TILES: Piece[] = Array.from({ length: 7 * 10 }, (_, i) => {
  const row = Math.floor(i / 10), col = i % 10, n = chance(row, col, 2);
  return {
    p: [-0.5 + row * 0.158, 0.045 + n * 0.008, (col - 4.5) * 0.134 + (row % 2 ? 0.03 : -0.03)],
    turn: [(n - 0.5) * 0.09, (chance(col, row, 5) - 0.5) * 0.09, 0.09],
    scale: 0.95 + n * 0.1,
  };
});
function Gable({ color }: { color: string }) {
  const paint = usePaint();
  const shape = React.useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.68, 0);
    s.lineTo(0, 0.53);
    s.lineTo(0.68, 0);
    s.closePath();
    return s;
  }, []);
  return (
    <mesh position={[0, 0.78, -0.5]} castShadow receiveShadow>
      <extrudeGeometry args={[shape, { depth: 1, bevelEnabled: false }]} />
      <SpatialSurface color={paint(color, [0, 0.4, 0])} />
    </mesh>
  );
}
function Cottage({ castle }: { castle: boolean }) {
  const c = useWorldColors();
  const roof = castle ? c.accent : c.primary;
  return (
    <group position={[0, 0, -0.27]}>
      <Part
        p={[0, 0.4, 0]}
        s={[1.36, 0.8, 1]}
        c={castle ? c.surfaceBottom : c.surface}
      />
      <Gable color={c.surface} />
      {[-1, 1].map((side) => (
        <group key={side}>
          <SpatialGlow position={[side * 0.44, 0.47, 0.62]} size={0.72} />
          <Part
            p={[side * 0.4, 1.02, 0]}
            s={[1.08, 0.07, 1.3]}
            c={roof}
            roll={-side * 0.66}
          />
          <group position={[side * 0.4, 1.02, 0]} rotation={[0, side < 0 ? Math.PI : 0, -0.66]}>
            <Pieces at={TILES} s={[0.2, 0.045, 0.126]} c={roof} />
          </group>
          <Part
            p={[side * 0.44, 0.47, 0.52]}
            s={[0.29, 0.32, 0.055]}
            c={c.surfaceWall}
          />
          <Part
            p={[side * 0.44, 0.47, 0.56]}
            s={[0.24, 0.27, 0.03]}
            c={c.reward}
          />
          <Part
            p={[side * 0.44, 0.47, 0.59]}
            s={[0.022, 0.28, 0.03]}
            c={c.surface}
          />
          <Part
            p={[side * 0.44, 0.47, 0.59]}
            s={[0.25, 0.022, 0.03]}
            c={c.surface}
          />
          {!castle &&
            [-1, 1].map((leaf) => (
              <Part
                key={leaf}
                p={[side * 0.44 + leaf * 0.2, 0.47, 0.55]}
                s={[0.12, 0.33, 0.03]}
                turn={-leaf * (0.2 + chance(side, leaf, 1) * 0.5)}
                c={c.success}
                kind="wood"
              />
            ))}
          {castle && (
            <group position={[side * 0.77, 0, 0.05]}>
              <Part
                p={[0, 0.62, 0]}
                s={[0.48, 1.24, 0.48]}
                shape="cylinder"
                c={c.surface}
              />
              <Part
                p={[0, 1.59, 0]}
                s={[0.66, 0.91, 0.66]}
                shape="cone"
                c={roof}
              />
              <Part p={[0, 1, 0.24]} s={[0.075, 0.19, 0.03]} c={c.reward} />
              <Part
                p={[0, 2.05, 0]}
                s={[0.1, 0.1, 0.1]}
                shape="ball"
                c={c.reward}
              />
            </group>
          )}
        </group>
      ))}
      <Part
        p={[0, 0.28, 0.53]}
        s={[0.37, 0.56, 0.065]}
        c={c.primaryWall}
        kind="wood"
      />
      <Part
        p={[0.105, 0.29, 0.58]}
        s={[0.06, 0.06, 0.06]}
        shape="ball"
        c={c.reward}
      />
      <Part
        p={[0, 0.93, 0.53]}
        s={[0.2, 0.2, 0.07]}
        shape="ball"
        c={c.reward}
      />
      <Part p={[0, 1.36, 0]} s={[0.13, 0.09, 1.36]} c={roof} />
      {!castle && (
        <>
          <Part p={[-0.49, 1.2, -0.24]} s={[0.22, 0.62, 0.22]} c={c.surfaceSunken} kind="stone" />
          <Part p={[-0.49, 1.52, -0.24]} s={[0.29, 0.07, 0.29]} c={c.surfaceWall} kind="stone" />
          <Part p={[0, 0.05, 0]} s={[1.42, 0.14, 1.06]} c={c.surfaceSunken} kind="stone" />
        </>
      )}
      {Array.from({ length: 5 }, (_, i) => (
        <Part
          key={i}
          p={[Math.sin(i) * 0.14, 0.012, 0.96 + i * 0.24]}
          s={[0.4 + 0.1 * chance(i, 1, 1), 0.065, 0.24]}
          shape="ball"
          c={c.surfaceSunken}
          kind="stone"
        />
      ))}
    </group>
  );
}
function Table({ tea }: { tea: boolean }) {
  const c = useWorldColors();
  return (
    <>
      <Part
        p={[0, 0.4, -0.12]}
        s={[2.35, 0.14, 1.52]}
        c={c.surfaceBottom}
        kind="wood"
      />
      {[-1, 1].flatMap((x) =>
        [-1, 1].map((z) => (
          <Part
            key={x + ":" + z}
            p={[x * 0.95, 0.18, z * 0.59 - 0.12]}
            s={[0.14, 0.36, 0.14]}
            c={c.surfaceWall}
            kind="wood"
          />
        )),
      )}
      {tea ? (
        <group position={[-0.35, 0.49, -0.25]}>
          <Part
            p={[0, 0.29, 0]}
            s={[0.8, 0.62, 0.8]}
            shape="ball"
            c={c.primary}
          />
          <Part
            p={[0, 0.58, 0]}
            s={[0.45, 0.09, 0.45]}
            shape="cylinder"
            c={c.surfaceTop}
          />
          <Part
            p={[0, 0.66, 0]}
            s={[0.14, 0.14, 0.14]}
            shape="ball"
            c={c.reward}
          />
          <Part
            p={[0.4, 0.38, 0]}
            s={[0.21, 0.53, 0.21]}
            shape="cylinder"
            c={c.primary}
            roll={-0.97}
          />
          <mesh position={[-0.37, 0.32, 0]}>
            <torusGeometry args={[0.22, 0.05, 8, 20]} />
            <SpatialSurface color={c.primaryWall} />
          </mesh>
        </group>
      ) : (
        <group position={[-0.38, 0.48, -0.26]}>
          <Part p={[0, 0.23, 0]} s={[0.86, 0.19, 0.44]} c={c.primary} />
          <Part p={[-0.23, 0.52, 0]} s={[0.38, 0.44, 0.43]} c={c.info} />
          <Part p={[-0.23, 0.76, 0]} s={[0.52, 0.08, 0.51]} c={c.primary} />
          <Part
            p={[0.21, 0.44, 0]}
            s={[0.19, 0.3, 0.19]}
            shape="cylinder"
            c={c.reward}
          />
          {[-1, 1].flatMap((z) =>
            [-0.26, 0.07, 0.34].map((x) => (
              <Part
                key={z + ":" + x}
                p={[x, 0.15, z * 0.22]}
                s={[0.27, 0.27, 0.12]}
                shape="ball"
                c={c.outline}
              />
            )),
          )}
        </group>
      )}
    </>
  );
}
/** The balls of a leafy crown: [x, y, z, size]. */
const CROWN = [[0, 0.72, 0, 0.5], [0.16, 0.58, 0.08, 0.36], [-0.17, 0.6, 0.05, 0.34], [0.02, 0.56, -0.15, 0.36], [0.05, 0.9, 0.02, 0.32]] as const;
export function WorldArt({
  preset,
  itemX,
  onMove,
}: {
  preset: WorldPreset;
  itemX?: number;
  onMove?: (x: number) => void;
}) {
  const [local, setLocal] = React.useState(0.56);
  const c = useWorldColors();
  const tea = preset === "tea-room",
    table = tea || preset === "toy-workshop",
    castle = preset === "paper-kingdom";
  return (
    <>
      <SpatialGlow contact position={[0, 0.012, -0.18]} size={3.5} />
      <SpatialGround
        color={table ? c.tintInfo : castle ? c.surfaceBottom : mixHexColors(c.successBright, c.success, 0.6)}
      />
      {!table && (
        <Pond>
          <Boat />
        </Pond>
      )}
      {table ? <Table tea={tea} /> : <Cottage castle={castle} />}
      {table && (
        <SpatialGrab
          position={[itemX ?? local, 0.6, 0.29]}
          limit={0.93}
          onMove={([x]) => {
            setLocal(x);
            onMove?.(x);
          }}
        >
          <Part
            p={[0, 0, 0]}
            s={[0.29, 0.26, 0.29]}
            shape={tea ? "cylinder" : "box"}
            c={tea ? c.surface : c.reward}
          />
          {tea && (
            <>
              <Part
                p={[0, 0.13, 0]}
                s={[0.24, 0.012, 0.24]}
                shape="cylinder"
                c={c.surfaceWall}
              />
              <mesh position={[0.15, 0, 0]}>
                <torusGeometry args={[0.075, 0.022, 8, 16]} />
                <SpatialSurface color={c.surface} />
              </mesh>
            </>
          )}
        </SpatialGrab>
      )}
      {Array.from({ length: table ? 5 : 9 }, (_, i) => {
        const a = (i - (table ? 2 : 4)) * 0.56,
          r = 1.4,
          h =
            (0.6 + 0.45 * (1 + Math.cos(i * 4))) *
            (Math.abs(a) > 1.6 ? 0.57 : 1),
          leaf = castle ? c.info : i % 3 ? c.successBright : c.success;
        return (
          <group
            key={i}
            position={[r * Math.sin(a), 0, -r * Math.cos(a)]}
            scale={h}
          >
            <Part
              p={[0, 0.29, 0]}
              s={[0.13, 0.58, 0.13]}
              shape="cylinder"
              c={c.surfaceWall}
              kind="wood"
            />
            {castle || i % 2
              ? [0, 1, 2].map((tier) => (
                  <Part key={tier} p={[0, 0.42 + tier * 0.23, 0]} s={[0.62 - tier * 0.15, 0.42, 0.62 - tier * 0.15]} shape="cone" c={leaf} />
                ))
              : CROWN.map(([x, y, z, d], n) => <Part key={n} p={[x, y, z]} s={[d, d * 0.94, d]} shape="ball" c={leaf} />)}
          </group>
        );
      })}
      {Array.from({ length: 12 }, (_, i) => (
        <Part
          key={i}
          p={[Math.sin(i * 0.48) * 1.55, 0.059, Math.cos(i * 0.48) * 1.55]}
          s={[0.13, 0.12, 0.13]}
          shape="ball"
          c={i % 3 ? c.reward : c.iconAccent}
        />
      ))}
    </>
  );
}
`;export{e as default};