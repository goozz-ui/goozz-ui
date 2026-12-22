// SpatialTagInput: how tags and the text wrap, and how tall the well grows. Run: pnpm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { plastic } from "./kit-css.mjs";
import { layoutTags, TAGS } from "../src/spatial/tag-input-state.ts";

const lay = (texts, more = {}) => layoutTags({ width: 300, inset: 19, border: 3, tagBorder: 1, texts, removable: true, inputMin: 54, ...more });

test("the numbers are .gz-tags'", () => {
  plastic.declares(".gz-input.gz-tags", `row-gap: ${TAGS.rowGap}px`, `padding-block: ${TAGS.paddingY}px`);
  plastic.declares(".gz-tags__tag", `min-height: ${TAGS.row}px`, "max-width: 100%");
  plastic.declares(".gz-tags__remove", `width: ${TAGS.remove}px`);
  plastic.declares(".gz-tags__remove svg", `width: ${TAGS.glyph}px`);
});

test("an empty well is one field tall and the text has all of it", () => {
  assert.deepEqual(lay([]), { tags: [], input: { x: 19, y: 9, width: 262 }, rows: 1, height: 48 });
});

test("tags wrap, never wider than the well, and the text takes a row of its own when too little is left", () => {
  const { tags, input, rows, height } = lay([60, 60, 1000]);
  assert.equal(tags[0].y, tags[1].y);
  assert.equal(tags[1].x, tags[0].x + tags[0].width + TAGS.gap);
  assert.equal(tags[2].y, tags[0].y + TAGS.row + TAGS.rowGap);
  assert.equal(tags[2].width, 262);
  assert.ok(tags[2].textWidth < 262);
  assert.equal(rows, 3);
  assert.equal(input.width, 262);
  assert.equal(height, 2 * 9 + 3 * 30 + 2 * 6);
});

test("it makes its tags by the 2D rule", () => {
  const source = readFileSync(new URL("../src/spatial/components/spatial-tag-input.tsx", import.meta.url), "utf8");
  assert.match(source, /from "@\/lib\/tags"/);
  assert.match(source, /spatial\?\.announce\(L\.added/);
});
