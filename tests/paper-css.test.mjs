// Paper: the sheet is drawn from generated pictures, by CSS alone, and stays inside its own material.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = () => readFileSync(new URL("../src/styles/paper.css", import.meta.url), "utf8");
const css = read();

test("the pictures in paper.css are the ones build-paper.mjs draws", () => {
  execFileSync("node", ["scripts/build-paper.mjs"], { cwd: new URL("..", import.meta.url) });
  assert.equal(read(), css);
});

test("every rule is held inside Paper, and a nested material ends it", () => {
  assert.match(css, /@scope \(\[data-material="paper"\]\) to \(\[data-material\]:not\(\[data-material="paper"\]\)\)/);
  const outside = css.slice(0, css.indexOf("@layer components")).replace(/\/\*[\s\S]*?\*\//g, "");
  for (const [, selector] of outside.matchAll(/(?:^|})\s*([^{}@]+)\{/g)) assert.match(selector, /data-material="paper"/, selector);
});

test("a browser that cannot cut the torn edge still gets a filled sheet", () => {
  const cut = css.indexOf("@supports (-webkit-mask-box-image: none)");
  assert.ok(cut > 0);
  assert.doesNotMatch(css.slice(0, cut), /-webkit-mask-box-image:|background: none; box-shadow: none/);
  assert.match(css.slice(0, cut), /background: var\(--sheet, var\(--gz-sheet\)\);/);
});
