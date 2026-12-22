var e=`// The arithmetic of .gz-field (src/components/ui/field.tsx, drawn in 3D by SpatialFormField): a grid of its
// label, its control, its hint and its message, --gz-space-2 apart, from the top (align-content: start).
// Dependency-free: the PR workflow runs the tests without node_modules.

/** Where each row of a field starts, in design px from its top, and how tall the field is. A row of no height is not there. */
export function formFieldRows(heights: readonly number[], gap: number): { tops: number[]; height: number } {
  let at = 0;
  const tops = heights.map((height) => {
    const top = at;
    if (height > 0) at += height + gap;
    return top;
  });
  return { tops, height: Math.max(0, at - gap) };
}

/** .gz-field__error: the animation the message comes in with. */
export const FORM_FIELD_ERROR_ANIMATION = "gz-rise var(--gz-motion-enter) var(--gz-motion-ease-out)";
`;export{e as default};