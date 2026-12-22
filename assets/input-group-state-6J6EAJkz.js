var e=`// The arithmetic of .gz-input-group (components.css, drawn in 3D by SpatialInputGroup): an addon before the text,
// one after it and a small button at the end, all in the one well. Dependency-free: pnpm test.

/**
 * --gz-space-2 between the pieces; an addon's icon is 18px; a small icon button is 36px wide. The button's end
 * margin is -var(--gz-space-2). In depth it stands \`clear\` px inside the border, where the 2D one stretches to it.
 */
export const INPUT_GROUP = { gap: 8, icon: 18, button: 36, buttonEnd: 8, clear: 3 } as const;

export function layoutInputGroup({ width, border, padX, before, after, button }: {
  width: number;
  border: number;
  /** .gz-input's side padding, --gz-space-4. */
  padX: number;
  /** The width of each piece, 0 when there is none. */
  before: number;
  after: number;
  button: number;
}): { beforeX: number; afterX: number; buttonX: number; inset: { left: number; right: number } } {
  const edge = border + padX;
  const buttonX = width - border - padX + INPUT_GROUP.buttonEnd - button;
  const end = button ? buttonX - INPUT_GROUP.gap : width - edge;
  const afterX = end - after;
  const textEnd = after ? afterX - INPUT_GROUP.gap : end;
  return {
    beforeX: edge,
    afterX,
    buttonX,
    inset: { left: before ? before + INPUT_GROUP.gap : 0, right: Math.max(0, width - edge - textEnd) },
  };
}
`;export{e as default};