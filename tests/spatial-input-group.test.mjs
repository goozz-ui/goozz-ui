// SpatialInputGroup: where the addons and the button stand in the one well. Run: pnpm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { plastic } from "./kit-css.mjs";
import { INPUT_GROUP, layoutInputGroup } from "../src/spatial/input-group-state.ts";

test("the numbers are .gz-input-group's", () => {
  plastic.declares(".gz-input.gz-input-group", "gap: var(--gz-space-2)");
  plastic.declares(".gz-input-group__addon svg", `width: ${INPUT_GROUP.icon}px`);
  plastic.declares(".gz-input-group > .gz-button--icon.gz-button--sm", `width: ${INPUT_GROUP.button}px`);
  plastic.declares(".gz-input-group > .gz-button", "margin-inline-end: calc(var(--gz-space-2) * -1)");
});

test("the text keeps a gap from each piece, and the button stands --gz-space-2 nearer the edge than the text would", () => {
  const all = layoutInputGroup({ width: 384, border: 3, padX: 16, before: 18, after: 60, button: 36 });
  assert.equal(all.beforeX, 19);
  assert.equal(all.inset.left, 26);
  assert.equal(all.buttonX + 36, 384 - 3 - 16 + 8);
  assert.equal(all.afterX + 60 + INPUT_GROUP.gap, all.buttonX);
  assert.equal(384 - 19 - all.inset.right + INPUT_GROUP.gap, all.afterX);
  assert.deepEqual(layoutInputGroup({ width: 384, border: 3, padX: 16, before: 0, after: 0, button: 0 }).inset, { left: 0, right: 0 });
});
