# Spatial Water

Lay a round sheet of water under an island, a pier or a few rocks. Name what stands in it as circles, and the shallows, the foam and the light on the bed follow them.

Docs: https://www.goozz.io/docs/components/spatial-water/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/spatial-water`

### Usage

```tsx
import { SpatialWater, SpatialWorld } from "@goozz-ui/ui/spatial"

<SpatialWorld>
  {/* an island of 1.2 m in the middle, and a rock */}
  <SpatialWater shores={[[0, 0, 1.2], [2.1, 0.4, 0.2]]} />
</SpatialWorld>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| shores | `[x, z, radius][]` | `[]` | Circles that stand in the water, in metres from its middle. The widest 16 are drawn. |
| radius | `number` | `6` | Metres from the middle to where the water has faded into the background. |
| reach | `number` | `1.5` | Metres from a shore to the deep. |
| position | `[x, y, z]` | `[0, 0, 0]` | Where the middle of the surface lies. |
| shallow, deep | `string` | `from the palette` | Hex colours of the shore and of the deep. |
| t | `number` | – | Seconds, for a fixed frame. Follows the nearest SpatialClock, then the live clock, when omitted. |

It is one mesh with no depth pass, so it also runs in VR and AR. It does not reflect or refract the scene, and it takes no shadows.

The water holds still under reduced motion and when the world's comfort setting is on.

### Example

```tsx
import * as React from "react";
import { SpatialDemoFrame } from "@/docs/spatial/demo-stage";
import { SpatialSurface, SpatialWater, SpatialWorld, useGoozzSpatialColors } from "@/spatial";
import { Button } from "@/components/ui/button";

const SPOTS = [[1.9, 0.5], [0.4, 2], [-1.9, 0.6]] as const;

function Island({ at: [x, z], radius }: { at: readonly [number, number]; radius: number }) {
  const c = useGoozzSpatialColors();
  return (
    <group position={[x, 0, z]}>
      <mesh position-y={0.02} scale={[radius, 0.2, radius]} castShadow receiveShadow>
        <sphereGeometry args={[1, 40, 20]} />
        <SpatialSurface color="#dfba70" />
      </mesh>
      <mesh position-y={0.1} scale={[radius * 0.78, 0.2, radius * 0.78]} castShadow receiveShadow>
        <sphereGeometry args={[1, 40, 20]} />
        <SpatialSurface color={c.successBright} />
      </mesh>
    </group>
  );
}

export default function SpatialWaterDemo() {
  const [spot, setSpot] = React.useState(0);
  const small = SPOTS[spot];
  return (
    <SpatialDemoFrame
      title="Water"
      phoneLayout
      camera={{ position: [1.6, 3.2, 4.6], fov: 42, fixedLens: true }}
      target={[0, 0.1, 0.3]}
      orbit={{ minDistance: 2, maxDistance: 10 }}
      status="Two islands and a rock"
      primary={<Button onClick={() => setSpot((spot + 1) % SPOTS.length)}>Move the small island</Button>}
    >
      <SpatialWorld camera={false}>
        <SpatialWater shores={[[0, 0, 0.98], [...small, 0.44], [0.9, -1.8, 0.2]]} />
        <Island at={[0, 0]} radius={1} />
        <Island at={small} radius={0.46} />
        <mesh position={[0.9, 0.03, -1.8]} scale={[0.22, 0.17, 0.19]} castShadow>
          <sphereGeometry args={[1, 16, 12]} />
          <SpatialSurface kind="stone" color="#c9bda6" />
        </mesh>
      </SpatialWorld>
    </SpatialDemoFrame>
  );
}
```

### Source (spatial/components/spatial-water.tsx)

```tsx
// Illustrated water for a miniature scene: pale and warm where it is shallow, deep blue further out, with a web of light
// on the bed and foam where it meets the shore. The shores are circles the caller names, so there is no depth pass and
// the same mesh runs in WebXR.
import * as React from "react";
import { useSpatialTime } from "../clock";
import { adjustColor, mixHexColors } from "../material";
import { waterShores, type WaterShore } from "../water-state";
import { useWorldColors, WorldContext } from "../world-render";
import { createWaterMaterial } from "../world-water";
import type { WorldPoint } from "../world-state";

export type SpatialWaterProps = {
  /** Metres from the middle to where the water has faded into the scene behind it. */
  radius?: number;
  position?: WorldPoint;
  /** What stands in the water, as [x, z, radius] in metres from its middle: the foam and the shallows follow these. At most 16. */
  shores?: readonly WaterShore[];
  /** Metres from a shore to the deep. */
  reach?: number;
  /** Colour at the shore. Default: the palette's sky with a little green. */
  shallow?: string;
  /** Colour of the deep. Default: the palette's info blue with a little sky. */
  deep?: string;
  /** Seconds. The nearest SpatialClock, then the live clock, when omitted. */
  t?: number;
};

function SpatialWater({ radius = 6, position = [0, 0, 0], shores, reach = 1.5, shallow, deep, t }: SpatialWaterProps) {
  const c = useWorldColors();
  const { comfort } = React.useContext(WorldContext);
  const time = useSpatialTime(t, { active: !comfort });
  const made = React.useMemo(createWaterMaterial, []);
  React.useEffect(() => () => made.material.dispose(), [made]);

  const u = made.uniforms;
  const stands = waterShores(shores);
  u.wTime.value = time;
  u.wRadius.value = radius;
  u.wReach.value = Math.max(0.01, reach);
  u.wCount.value = stands.length;
  stands.forEach((s, i) => u.wShores.value[i].set(...s));
  // A dark palette's sky is night: its water takes what light it has from the info blue.
  const sky = c.scheme === "dark" ? mixHexColors(c.info, c.pageSky, 0.6) : c.pageSky;
  u.wShallow.value.set(shallow ?? mixHexColors(sky, c.successBright, 0.78));
  u.wDeep.value.set(deep ?? adjustColor(mixHexColors(c.info, c.pageSky, 0.6), 1, 1.5));
  u.wFoam.value.set(c.surfaceTop);
  return (
    <mesh position={position} rotation-x={-Math.PI / 2} material={made.material}>
      <circleGeometry args={[radius, 64]} />
    </mesh>
  );
}

export { SpatialWater };
```

npm: `import { SpatialWater } from "@goozz-ui/ui/spatial"` (after `npm install @goozz-ui/ui three @react-three/fiber @react-three/xr`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
