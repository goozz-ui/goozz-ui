// SpatialNumberField: its arithmetic is the 2D one's, and its look .gz-number's. Run: pnpm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { plastic } from "./kit-css.mjs";
import * as kit from "../src/lib/number-step.ts";
import { clampNumber, NUMBER_FIELD, numberKeyStep, readNumber, stepNumber } from "../src/spatial/number-field-state.ts";

const source = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

test("the copy reads, clamps and steps as src/lib/number-step.ts does", () => {
  for (const text of ["", " 1,5 ", "1.5", "−2", "+.5", "3.", "abc", "1e3", "-"]) assert.equal(readNumber(text), kit.readNumber(text), text);
  for (const [value, by, min, max] of [[null, 1, 2, 9], [null, -1], [0.1, 0.2], [99, 1, 0, 99], [1e-7, 1e-7], [-2, -5, -4, 45]]) {
    assert.equal(stepNumber(value, by, min, max), kit.stepNumber(value, by, min, max), `${value} ${by}`);
    assert.equal(clampNumber(by, min, max), kit.clampNumber(by, min, max));
  }
});

test("arrows step once, Page Up and Down ten times, other keys are the text's", () => {
  assert.deepEqual(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "a"].map((key) => numberKeyStep(key, 0.25)), [0.25, -0.25, 2.5, -2.5, undefined, undefined]);
});

test("a held button waits and repeats as the 2D one does, and the field is .gz-number's", () => {
  const flat = source("../src/components/ui/number-field.tsx");
  assert.ok(flat.includes(`window.setTimeout(again, ${NUMBER_FIELD.holdDelayMs})`));
  assert.ok(flat.includes(`window.setTimeout(again, ${NUMBER_FIELD.holdEveryMs})`));
  plastic.declares(".gz-number", "gap: var(--gz-space-2)");
  plastic.declares(".gz-number .gz-input", "padding-inline: var(--gz-space-2)", "text-align: center");
  plastic.declares(".gz-button--icon::before", `left: ${NUMBER_FIELD.glintLeft}px`);
  plastic.declares(".gz-button svg", `width: ${NUMBER_FIELD.iconEm}em`);
  const field = source("../src/spatial/components/spatial-number-field.tsx");
  assert.match(field, /role: "spinbutton"/);
  assert.match(field, /skipTab: true/);
});
