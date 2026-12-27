# Spatial World

Build a miniature world from a preset or supply your own meshes. SpatialStage owns the canvas, accessible control mirror and optional XR session. SpatialWorld and SpatialDiorama run inside an existing canvas. The demos share the docs XR host.

Docs: https://www.goozz.io/docs/components/spatial-world/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/spatial-world`

### Usage

```tsx
import { SpatialStage, SpatialDiorama } from "@goozz-ui/ui/spatial"

<SpatialStage mode="auto">
  <SpatialDiorama preset="forest-cottage" mood="golden-hour" weather="leaves" />
</SpatialStage>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| preset | `forest-cottage \| paper-kingdom \| toy-workshop \| tea-room` | – | SpatialDiorama defaults to the cottage. Omit on SpatialWorld for an empty stage with lighting. |
| camera | `orbit \| slow-orbit \| cinematic \| isometric \| follow \| false` | `orbit` | Disable for an external camera. Isometric uses a perspective lens at an isometric angle. With follow and a target ref, the camera stays behind the object as it moves and turns. |
| target | `[x, y, z] \| RefObject<Object3D>` | – | What the camera and the shadows stay round. A ref follows a moving object. SpatialCamera also takes distance, height and damping for the follow view. |
| reach | `number` | `2.4` | Metres round the target that cast and take shadows. The fog moves out with it. A wider reach spreads the same shadow map thinner. SpatialEnvironment takes fog={[near, far]} to set the fog alone. |
| teleport | `boolean \| number` | `false` | SpatialStage, in VR: point a controller at the floor and select to stand there. A number is how far from the middle one may go, in metres. True is 6. |
| material | `paper \| clay \| stone \| plastic \| metal \| fabric \| glass \| wood` | `clay` | Default SpatialSurface finish. Explicit part finishes override it. |
| weather | `leaves \| snow \| rain \| fireflies \| burst \| none` | `none` | Instanced field. Set time in seconds to seek, or use SpatialWeather with seed and at. |
| mood | `morning \| golden-hour \| moonlight` | `morning` | Palette lighting, fog and shadows: a low warm sun, and shade the colour of the sky. A dark palette is always a night scene. Enable shadows on a custom canvas. |
| quality | `low \| balanced \| high` | `balanced` | Caps geometry, particles, shadows and adaptive pixel ratio. Small screens and immersive sessions use low. |
| mode | `desktop \| vr \| ar \| auto` | `auto` | SpatialStage offers supported entry buttons. In AR aim at a tracked surface and select to place. Select again to reposition. |
| comfort | `boolean` | – | Freeze automatic motion. Defaults on in immersive sessions. Pass time for deterministic desktop frames. |

The cottage and the castle stand in Spatial Water. SpatialEnvironment sets the canvas to neutral tone mapping, which keeps the palette's soft colours as they are, and puts yours back when it unmounts.

SpatialStage requires a secure WebXR context and a user gesture to enter XR. The desktop canvas remains available when XR is unavailable. Test on your target headset.

Use SpatialGrab with a controlled position and onMove to drag on a horizontal plane. Supply a keyboard alternative. SpatialBillboard faces the camera.

Wrap SpatialModel in Suspense while loading a GLB. Its optional material replaces PBR response and retains base colour and texture.

### Example

```tsx
import * as React from "react";
import { SpatialDiorama } from "@/spatial";
import { SpatialDemoFrame } from "@/docs/spatial/demo-stage";
import { Button } from "@/components/ui/button";
const scenes = [
  ["forest-cottage", "Cozy Cottage", "golden-hour", "leaves", "clay"],
  ["paper-kingdom", "Paper Kingdom", "moonlight", "snow", "paper"],
  ["toy-workshop", "Toy Workshop", "morning", "none", "plastic"],
  ["tea-room", "VR Tea Room", "golden-hour", "fireflies", "wood"],
] as const;
export default function SpatialWorldDemo() {
  const [index, setIndex] = React.useState(0);
  const [preset, title, mood, weather, material] = scenes[index];
  const [x, setX] = React.useState(0.56);
  const [moving, setMoving] = React.useState(false);
  return (
    <SpatialDemoFrame
      title={title}
      phoneLayout
      camera={{ position: [1.8, 2.8, 4.65], fov: 42, fixedLens: true }}
      target={[0, 0.52, 0]}
      orbit={{ enabled: !moving, minDistance: 2, maxDistance: 14 }}
      status={title + " · " + material}
      primary={
        <Button onClick={() => setIndex((index + 1) % 4)}>Next scene</Button>
      }
      controls={
        <div className="flex flex-wrap gap-2">
          {scenes.map((s, i) => (
            <Button
              key={s[0]}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              {s[1]}
            </Button>
          ))}
          <Button onClick={() => setMoving(!moving)}>
            {moving ? "Manual camera" : "Slow orbit"}
          </Button>
          {index >= 2 && (
            <Button onClick={() => setX(-x)}>
              {index === 2 ? "Move block" : "Move cup"}
            </Button>
          )}
        </div>
      }
    >
      <SpatialDiorama
        preset={preset}
        mood={mood}
        material={material}
        weather={weather}
        camera={moving ? "slow-orbit" : false}
        itemX={x}
        onMove={setX}
      />
    </SpatialDemoFrame>
  );
}
```

### Source (spatial/components/spatial-world.tsx)

```tsx
import { SpatialLabel } from "./spatial-label";
import { SpatialWindow } from "../window";
import { useGoozzSpatialTheme } from "../theme";
import type { WorldPoint } from "../world-state";
import * as React from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { SpatialProvider, SpatialA11yMirror } from "../input";
import { XR, useGoozzXR } from "../xr";
import { SpatialSessionContext } from "../layer";
import { SpatialClock } from "../clock";
import { prefersReducedMotion } from "../material";
import { WorldArt, SpatialGround, type WorldPreset } from "../world-art";
import {
  SpatialGrab,
  SpatialBillboard,
  WorldHit, WorldLight,
  WorldOrigin,
} from "../world-input";
import {
  SpatialCamera,
  SpatialGlow,
  SpatialTrail,
  SpatialLOD,
  SpatialEnvironment,
  SpatialLighting,
  SpatialModel,
  SpatialPerformance,
  SpatialSurface,
  SpatialWeather,
  WorldContext,
  type WorldTarget,
} from "../world-render";
import {
  worldBudget,
  worldView,
  worldParticle,
  snapWorld,
  worldMaterials,
  type WorldQuality,
  type WorldCamera,
  type WorldMaterial,
  type WorldMood,
  type WorldWeather,
} from "../world-state";
import { Button } from "@/components/ui/button";

export type SpatialWorldProps = {
  preset?: WorldPreset | "cozy-village";
  quality?: WorldQuality;
  material?: WorldMaterial;
  mood?: WorldMood;
  camera?: WorldCamera | false;
  /** What the camera and the shadows stay round: a point, or a ref to a moving object. */
  target?: WorldTarget;
  /** Metres round the target that take shadows; the fog moves out with it. */
  reach?: number;
  weather?: WorldWeather;
  comfort?: boolean;
  time?: number;
  adaptive?: boolean;
  children?: React.ReactNode;
  itemX?: number;
  onMove?: (x: number) => void;
};
function SpatialWorld({
  preset,
  quality = "balanced",
  material = preset === "paper-kingdom" ? "paper" : "clay",
  mood = preset === "paper-kingdom" ? "moonlight" : "morning",
  camera = "orbit",
  target,
  reach,
  weather = "none",
  comfort,
  adaptive = true,
  time,
  children,
  itemX,
  onMove,
}: SpatialWorldProps) {
  const immersive = React.useContext(SpatialSessionContext);
  const width = useThree((s) => s.size.width);
  const quiet =
    comfort ?? (immersive || (time === undefined && prefersReducedMotion()));
  const content = (
    <WorldContext.Provider
      value={{
        quality: width < 600 || immersive ? "low" : quality,
        material,
        comfort: quiet,
      }}
    >
      {adaptive && time === undefined && <SpatialPerformance />}
      <SpatialEnvironment mood={mood} reach={reach} target={target} />
      {camera && !immersive && <SpatialCamera preset={camera} target={target} />}
      {preset && (
        <WorldArt
          preset={preset === "cozy-village" ? "forest-cottage" : preset}
          itemX={itemX}
          onMove={onMove}
        />
      )}
      {children}
      {weather !== "none" && <SpatialWeather type={weather} />}
    </WorldContext.Provider>
  );
  return time === undefined ? (
    content
  ) : (
    <SpatialClock time={time}>{content}</SpatialClock>
  );
}
function SpatialDiorama({
  preset = "forest-cottage",
  ...props
}: SpatialWorldProps) {
  return <SpatialWorld preset={preset} {...props} />;
}

function StageMonitor({ report, setLost }: {
  report: SpatialStageProps["onPerformance"];
  setLost: (lost: boolean) => void;
}) {
  const gl = useThree(s => s.gl);
  const invalidate = useThree(s => s.invalidate);
  const suspended = React.useRef(false);
  const stats = React.useRef({ frames: 0, elapsed: 0 });
  React.useEffect(() => {
    const canvas = gl.domElement;
    const lost = (event: Event) => {
      event.preventDefault();
      suspended.current = true;
      setLost(true);
    };
    const restored = () => {
      stats.current = { frames: 0, elapsed: 0 };
      suspended.current = false;
      setLost(false);
      invalidate();
    };
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);
    return () => {
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
    };
  }, [gl, invalidate, setLost]);
  useFrame((_, dt) => {
    if (!report || dt <= 0 || document.hidden || suspended.current) return;
    const sample = stats.current;
    sample.elapsed += dt;
    if (++sample.frames < 60) return;
    report({ frameMs: sample.elapsed * 1000 / sample.frames, calls: gl.info.render.calls,
      triangles: gl.info.render.triangles, dpr: gl.getPixelRatio() });
    stats.current = { frames: 0, elapsed: 0 };
  });
  return null;
}

export type SpatialStageProps = {
  /** Mean frame interval over 60 frames and renderer counters from the last frame. */
  onPerformance?: (sample: {frameMs:number; calls:number; triangles:number; dpr:number}) => void;
  mode?: "auto" | "desktop" | "vr" | "ar";
  children: React.ReactNode;
  fallback?: React.ReactNode;
  height?: React.CSSProperties["height"];
  /** VR: point a controller at the floor and select to stand there. A number is how far from the middle, in metres (6). */
  teleport?: boolean | number;
  /** VR yaw in discrete degrees. The host maps controller buttons to changes. */
  snapTurn?: number;
  posture?: "seated"|"standing";
  arScale?: number;
  /** Opt into optional anchor, estimated lighting and GPU depth capabilities. */
  environment?:boolean;
  arYaw?: number;
  profileBase?: string;
};
function SpatialStage({
  mode = "auto",
  height = 480,
  children,
  environment=false, teleport = false, snapTurn=0, posture="standing", arScale=.16, arYaw=0,
  profileBase,
  onPerformance,
  fallback = "WebGL is unavailable.",
}: SpatialStageProps) {
  const { store, xrState, enterAR, enterVR, exitXR } = useGoozzXR(profileBase,environment);
  const session = xrState.sessionMode;
  const ar = session === "immersive-ar",
    vr = session === "immersive-vr";
  const root = React.useRef<THREE.Group>(null);
  const [reset, setReset] = React.useState(0);
  const [lost, setLost] = React.useState(false);
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => setReady(true), []);
  return (
    <SpatialProvider mode={ar ? "ar" : vr ? "vr" : "desktop"}>
      <div style={{ height, width: "100%", touchAction: "none" }}>
        {ready && (
          <Canvas
            shadows
            dpr={[1, 1.5]}
            gl={{ alpha: true }}
            camera={{ position: [2, 3, 5], fov: 42 }}
            fallback={fallback}
          >
            <StageMonitor report={onPerformance} setLost={setLost} />
            <XR store={store}>
              <SpatialSessionContext.Provider value={ar || vr}>
                {vr && <WorldOrigin reset={reset} teleport={teleport} yaw={snapTurn} />}
                {ar && <WorldHit root={root} reset={reset} anchorEnabled={environment} />}
                {ar&&environment&&<WorldLight/>}
                <group
                  ref={root}
                  visible={!ar}
                  position={[0, vr ? (posture==="seated"?.45:.75) : 0, 0]}
                  rotation-y={ar?arYaw*Math.PI/180:0}
                  scale={ar ? Math.max(.01,Math.min(2,arScale)) : vr ? 0.65 : 1}
                >
                  {children}
                </group>
              </SpatialSessionContext.Provider>
            </XR>
          </Canvas>
        )}
      </div>
      {lost && <div role="status">{fallback}</div>}
      <SpatialA11yMirror />
      {ar || vr ? (
        <>
          <Button onClick={() => setReset((n) => n + 1)}>
            {ar ? "Reposition" : "Recenter"}
          </Button>
          <Button onClick={() => void exitXR()}>Exit XR</Button>
        </>
      ) : (
        <>
          {(mode === "auto" || mode === "vr") && xrState.supportedVR && (
            <Button onClick={() => void enterVR()}>Enter VR</Button>
          )}
          {(mode === "auto" || mode === "ar") && xrState.supportedAR && (
            <Button onClick={() => void enterAR()}>Enter AR</Button>
          )}
          {xrState.error && <span role="status">{xrState.error}</span>}
        </>
      )}
    </SpatialProvider>
  );
}
function SpatialAnchor({
  position,
  children,
  rotation,
}: {
  position: WorldPoint;
  rotation?: WorldPoint;
  children: React.ReactNode;
}) {
  return (
    <group position={position} rotation={rotation}>
      {children}
    </group>
  );
}
function SpatialDock({
  children,
  spacing = 0.28,
}: {
  children: React.ReactNode;
  spacing?: number;
}) {
  const items = React.Children.toArray(children);
  return (
    <group>
      {items.map((item, i) => (
        <group
          key={React.isValidElement(item) ? item.key ?? i : i}
          position={[(i - (items.length - 1) / 2) * spacing, 0, 0]}
        >
          {item}
        </group>
      ))}
    </group>
  );
}
function SpatialInteractionHint({
  text,
  position,
}: {
  text: string;
  position: WorldPoint;
}) {
  return (
    <SpatialBillboard position={position}>
      <SpatialLabel text={text} facing="fixed" occlusion="fade" />
    </SpatialBillboard>
  );
}
function SpatialWorkspace({
  position = [0, 1.3, -1.6],
  children,
  dock,
  ...windowProps
}: React.ComponentProps<typeof SpatialWindow> & {
  position?: WorldPoint;
  dock?: React.ReactNode;
}) {
  const each = useGoozzSpatialTheme().px(1);
  return (
    <SpatialAnchor position={position}>
      <SpatialWindow {...windowProps}>{children}</SpatialWindow>
      {dock && (
        <group
          position={[
            0,
            (-windowProps.size.height * (windowProps.unit ?? each)) / 2 - 0.15,
            0.05,
          ]}
        >
          <SpatialDock>{dock}</SpatialDock>
        </group>
      )}
    </SpatialAnchor>
  );
}

export { SpatialWorld, SpatialWorkspace, SpatialDock, SpatialAnchor, SpatialInteractionHint, SpatialStage, SpatialDiorama, SpatialCamera, SpatialEnvironment, SpatialLighting, SpatialPerformance, SpatialModel, SpatialSurface, SpatialWeather, SpatialGrab, SpatialBillboard, SpatialGround, SpatialGlow, SpatialTrail, SpatialLOD, worldView, worldBudget, worldParticle, worldMaterials, snapWorld };
export type {
  WorldPreset,
  WorldQuality,
  WorldCamera,
  WorldMaterial,
  WorldMood,
  WorldWeather,
  WorldTarget,
};
```

npm: `import { SpatialWorld, SpatialWorkspace, SpatialDock, SpatialAnchor, SpatialInteractionHint, SpatialStage, SpatialDiorama, SpatialCamera, SpatialEnvironment, SpatialLighting, SpatialPerformance, SpatialModel, SpatialSurface, SpatialWeather, SpatialGrab, SpatialBillboard, SpatialGround, SpatialGlow, SpatialTrail, SpatialLOD, worldView, worldBudget, worldParticle, worldMaterials, snapWorld } from "@goozz-ui/ui/spatial"` (after `npm install @goozz-ui/ui three @react-three/fiber @react-three/xr`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
