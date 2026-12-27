var e=`// Illustrated water for a miniature scene: pale and warm where it is shallow, deep blue further out, with a web of light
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
`;export{e as default};