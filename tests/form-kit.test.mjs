// The logic of NumberField and of every accent-blind search. Run: pnpm test
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fold } from "../src/lib/fold.ts";
import { readNumber, stepNumber } from "../src/lib/number-step.ts";

test("a typed number reads with a comma or a point; an empty text is null and a word is not a number", () => {
  assert.deepEqual(["1.5", "1,5", " -3 ", "−3", ".5", "2."].map(readNumber), [1.5, 1.5, -3, -3, 0.5, 2]);
  assert.equal(readNumber("  "), null);
  for (const t of ["twelve", "1.2.3", "1,234,567", "-", "1e3", "Infinity"]) assert.equal(readNumber(t), undefined, t);
});

test("a step adds no rounding noise and stays in the range", () => {
  assert.equal(stepNumber(0.1, 0.2), 0.3);
  assert.equal(stepNumber(1.5, 0.25), 1.75);
  assert.equal(stepNumber(3e-7, 1e-7), 4e-7);
  assert.equal(stepNumber(98, 10, 0, 99), 99);
  assert.equal(stepNumber(-19, -10, -20, 45), -20);
});

test("an empty field starts at 0, or at the nearest edge when 0 is outside the range", () => {
  assert.equal(stepNumber(null, 1), 0);
  assert.equal(stepNumber(null, 1, 5, 10), 5);
  assert.equal(stepNumber(null, -1, -10, -5), -5);
});

test("search text loses its accents, Vietnamese đ included", () => {
  assert.equal(fold("Đơn hàng"), "don hang");
  assert.equal(fold("Jalapeño ẤM"), "jalapeno am");
});

test("all that floats shares one layer, so a menu lies over the dialog it is in", () => {
  const css = readFileSync(new URL("../src/styles/components.css", import.meta.url), "utf8");
  for (const rule of [".gz-tooltip", ".gz-overlay", ".gz-dialog", ".gz-popover, .gz-menu", ".gz-sheet"])
    assert.equal(css.split(`\n  ${rule} {`)[1]?.match(/z-index: (\d+)/)?.[1], "50", rule);
});
