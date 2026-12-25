var e=`import { SpatialLabel } from "./spatial-label";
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
`;export{e as default};