var e=`// The arithmetic of the kit's stepper (src/components/ui/stepper.tsx, drawn by .gz-stepper): where each step's
// marker, words and line stand, in a row or in a column. Dependency-free: pnpm test.
import type { SpatialBox } from "./frame";

export const STEPPER = {
  /** @container gz-stepper (min-width: 32rem): in a row from here. */
  rowFrom: 512,
  marker: 34,
  line: 3,
  /** The line's inset: 16px from the left in a column, 16px from the top in a row. */
  lineAt: 16,
  /** .gz-stepper__text: padding-top 6px, gap 2px. */
  textTop: 6,
  textGap: 2,
  /** button.gz-stepper__row:active .gz-stepper__marker: scale 0.9. */
  pressed: 0.9,
  /** text-underline-offset 4px on a hovered title. */
  underline: 4,
} as const;

export const STEPPER_DONE = "done";

export type StepState = "done" | "current" | "next";
export const stepState = (index: number, step: number): StepState => (index < step ? "done" : index === step ? "current" : "next");

/** What a step is called on the mirror: "Delivery, done, Where the cart goes". */
export const stepName = (title: string, done: string | null, description?: string) => [title, done, description].filter(Boolean).join(", ");

/** The --gz-space tokens the rule pads by: 1, 2, 3 and 5. */
export type StepperSpace = { column: number; side: number; row: number; below: number };

export type StepperStep = {
  /** The row of the step (marker and words): what a press lands on. */
  box: SpatialBox;
  marker: SpatialBox;
  /** Where the words begin: their left edge in a column, their centre in a row. */
  text: { x: number; y: number; width: number };
  /** The line on to the next step; none after the last. */
  line: SpatialBox | null;
};

export function stepperLayout(
  width: number,
  count: number,
  space: StepperSpace,
  heights: (index: number, textWidth: number) => { title: number; description: number },
): { row: boolean; height: number; steps: StepperStep[] } {
  const row = width >= STEPPER.rowFrom;
  const { marker, textTop, textGap, line, lineAt } = STEPPER;
  const words = (index: number, textWidth: number) => {
    const at = heights(index, textWidth);
    return textTop + at.title + (at.description ? textGap + at.description : 0);
  };
  const column = count ? width / count : 0;
  const textWidth = row ? column - 2 * space.side : width - marker - space.row;
  const tall = Array.from({ length: count }, (_, i) => (row ? marker + space.column + words(i, textWidth) : Math.max(marker, words(i, textWidth))));
  let y = 0;
  const steps = tall.map((height, i): StepperStep => {
    const last = i === count - 1;
    if (row) {
      const x = i * column;
      return {
        box: { x: x + space.side, y: 0, width: textWidth, height },
        marker: { x: x + (column - marker) / 2, y: 0, width: marker, height: marker },
        text: { x: x + column / 2, y: marker + space.column + textTop, width: textWidth },
        line: last ? null : { x: x + column / 2, y: lineAt, width: column, height: line },
      };
    }
    const top = y;
    const whole = height + (last ? 0 : space.below);
    y += whole;
    return {
      box: { x: 0, y: top, width, height },
      marker: { x: 0, y: top, width: marker, height: marker },
      text: { x: marker + space.row, y: top + textTop, width: textWidth },
      line: last ? null : { x: lineAt, y: top + marker, width: line, height: whole - marker },
    };
  });
  return { row, height: row ? Math.max(0, ...tall) : y, steps };
}
`;export{e as default};