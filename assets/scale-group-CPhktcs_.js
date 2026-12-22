var e=`// A group that glides to a scale on the frame loop, as a rule's \`scale\` with its transition does: a star or a
// marker giving way under a press. What it holds is laid out about its origin.
import * as React from "react";
import type * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import type { Bezier } from "./units";
import { useSpatialTween } from "./use-motion";

export type SpatialScaleGroupProps = { to: number; durationMs: number; ease: Bezier; children?: React.ReactNode };

function SpatialScaleGroup({ to, durationMs, ease, children }: SpatialScaleGroupProps) {
  const ref = React.useRef<THREE.Group>(null);
  const value = useSpatialTween(to, durationMs, ease);
  useFrame(() => ref.current?.scale.setScalar(value.current));
  return <group ref={ref}>{children}</group>;
}

export { SpatialScaleGroup };
`;export{e as default};