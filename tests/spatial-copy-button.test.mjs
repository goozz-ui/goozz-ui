// SpatialCopyButton: what the clipboard answers, and the 2D one's numbers and words. Run: pnpm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { plastic } from "./kit-css.mjs";
import { COPY, COPY_LABELS, copyText } from "../src/spatial/copy-button-state.ts";

test("a write says copied; a refused write and a page with no clipboard say failed", async () => {
  const written = [];
  assert.equal(await copyText({ writeText: async (value) => void written.push(value) }, "rice"), "copied");
  assert.deepEqual(written, ["rice"]);
  assert.equal(await copyText({ writeText: async () => Promise.reject(new Error("no")) }, "rice"), "failed");
  assert.equal(await copyText(undefined, "rice"), "failed");
});

test("the time, the words and the hidden glyph are the 2D one's", () => {
  const source = readFileSync(new URL("../src/components/ui/copy-button.tsx", import.meta.url), "utf8");
  assert.ok(source.includes(`setState("idle"), ${COPY.resetMs})`));
  for (const [name, words] of Object.entries(COPY_LABELS)) assert.ok(source.includes(`${name}: "${words}"`), name);
  plastic.says(`opacity: 0; scale: ${COPY.hidden};`);
});
