var e=`import * as React from "react";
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
`;export{e as default};