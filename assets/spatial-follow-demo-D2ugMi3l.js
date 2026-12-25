var e=`import { useRef } from "react";
import type { Group } from "three";
import { useFrame } from "@react-three/fiber";
import { SpatialDemoFrame } from "@/docs/spatial/demo-stage";
import { SpatialSurface, SpatialWorld } from "@/spatial";

const POSTS = Array.from({ length: 40 }, (_, i) => [Math.sin(i * 2.4) * (3 + (i % 5) * 2), Math.cos(i * 2.4) * (3 + (i % 7) * 1.7)] as const);

/** Walks a figure of eight, facing where it goes. In a game this ref is your character. */
function Walker({ body }: { body: React.RefObject<Group | null> }) {
  useFrame(({ clock }) => {
    if (!body.current) return;
    const at = (t: number) => [Math.sin(t) * 6, Math.sin(t * 2) * 2.4] as const;
    const t = clock.elapsedTime * 0.35, [x, z] = at(t), [nx, nz] = at(t + 0.02);
    body.current.position.set(x, 0, z);
    body.current.rotation.y = Math.atan2(nx - x, nz - z);
  });
  return (
    <group ref={body}>
      <mesh position={[0, 0.55, 0]} castShadow><capsuleGeometry args={[0.24, 0.6, 8, 20]} /><SpatialSurface color="#b8432f" /></mesh>
      <mesh position={[0, 0.8, 0.22]} castShadow><sphereGeometry args={[0.1, 16, 12]} /><SpatialSurface color="#f2c14e" /></mesh>
    </group>
  );
}

export default function Demo() {
  const body = useRef<Group>(null);
  return (
    <SpatialDemoFrame title="Follow" phoneLayout camera={{ position: [0, 1.8, -4], fov: 42 }} target={[0, 0.9, 0]} orbit={{ enabled: false, minDistance: 1, maxDistance: 20 }} status="The camera stays behind the walker">
      <SpatialWorld camera="follow" target={body} reach={9}>
        <mesh rotation-x={-Math.PI / 2} receiveShadow><circleGeometry args={[24, 64]} /><SpatialSurface color="#8fae6b" /></mesh>
        {POSTS.map(([x, z], i) => (
          <mesh key={i} position={[x, 0.35, z]} castShadow receiveShadow><coneGeometry args={[0.3, 0.7 + (i % 3) * 0.3, 7]} /><SpatialSurface color="#4f7a4a" /></mesh>
        ))}
        <Walker body={body} />
      </SpatialWorld>
    </SpatialDemoFrame>
  );
}
`;export{e as default};