var e=`/** Where \`count\` round items sit on a ring: the first straight up, then clockwise, in px from the centre (y down).
 *  The ring grows past \`radius\` when the items would otherwise touch. */
export function radialPoints(count: number, radius: number, itemSize: number, gap = 8) {
  const r = count > 1 ? Math.max(radius, (itemSize + gap) / (2 * Math.sin(Math.PI / count))) : radius;
  return {
    radius: r,
    points: Array.from({ length: count }, (_, i) => {
      const angle = (i * 2 * Math.PI) / count;
      return { x: r * Math.sin(angle), y: -r * Math.cos(angle) };
    }),
  };
}
`;export{e as default};