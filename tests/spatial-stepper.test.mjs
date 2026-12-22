// SpatialStepper: a row from 32rem and a column below, and .gz-stepper's numbers. Run: pnpm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { plastic } from "./kit-css.mjs";
import { mirrorMarks } from "../src/spatial/mirror-state.ts";
import { STEPPER, stepName, stepperLayout, stepState } from "../src/spatial/stepper-state.ts";

const space = { column: 4, side: 8, row: 12, below: 20 };
const heights = (i) => ({ title: 20, description: i === 0 ? 18 : 0 });

test("from 512px the steps stand in equal columns, each line from a marker to the next", () => {
  const { row, height, steps } = stepperLayout(600, 3, space, heights);
  assert.equal(row, true);
  assert.equal(height, 34 + 4 + 6 + 20 + 2 + 18);
  assert.deepEqual(steps.map((s) => s.marker.x), [83, 283, 483]);
  assert.deepEqual(steps[0].line, { x: 100, y: 16, width: 200, height: 3 });
  assert.equal(steps[2].line, null);
});

test("below it they stand under each other, --gz-space-5 apart, the line down the markers", () => {
  const { row, height, steps } = stepperLayout(511, 3, space, heights);
  assert.equal(row, false);
  assert.deepEqual(steps.map((s) => s.box.y), [0, 66, 120]);
  assert.equal(height, 154);
  assert.deepEqual(steps[0].line, { x: 16, y: 34, width: 3, height: 32 });
  assert.equal(steps[0].text.x, 46);
});

test("states and names", () => {
  assert.deepEqual(mirrorMarks({ kind: "group", current: "step" }), { "aria-current": "step" });
  assert.deepEqual([0, 1, 2].map((i) => stepState(i, 1)), ["done", "current", "next"]);
  assert.equal(stepName("Delivery", "done", "By cart"), "Delivery, done, By cart");
});

test("the numbers are .gz-stepper's", () => {
  plastic.declares(".gz-stepper__marker", `width: ${STEPPER.marker}px`, `height: ${STEPPER.marker}px`);
  plastic.declares(".gz-stepper__step:not(:last-child)::after", `inset: ${STEPPER.marker}px auto 0 ${STEPPER.lineAt}px`, `width: ${STEPPER.line}px`, "background: var(--gz-outline-soft)");
  plastic.declares(".gz-stepper__step:not(:last-child)::after", `inset: ${STEPPER.lineAt}px auto auto 50%`, `height: ${STEPPER.line}px`);
  plastic.declares(".gz-stepper__text", `gap: ${STEPPER.textGap}px`, `padding-top: ${STEPPER.textTop}px`);
  plastic.declares(".gz-stepper__step", "padding-bottom: var(--gz-space-5)");
  plastic.declares("button.gz-stepper__row:active .gz-stepper__marker", `scale: ${STEPPER.pressed}`);
  plastic.says(`@container gz-stepper (min-width: ${STEPPER.rowFrom / 16}rem)`, `text-underline-offset: ${STEPPER.underline}px`);
});
