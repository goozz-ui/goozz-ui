var e=`// The shores of Spatial Water. Dependency-free: the tests load it.
/** How many shores the water shader reads. */
export const WATER_SHORES = 16;
/** A circle that stands in the water: [x, z, radius] in metres from its middle. */
export type WaterShore = readonly [x: number, z: number, radius: number];

/** The shores the shader can draw: those with a place and a size, the widest first when there are more than it reads. */
export function waterShores(shores: readonly WaterShore[] = []): WaterShore[] {
  const real = shores.filter((s) => s.every(Number.isFinite) && s[2] > 0);
  return real.length > WATER_SHORES ? real.sort((a, b) => b[2] - a[2]).slice(0, WATER_SHORES) : real;
}
`;export{e as default};