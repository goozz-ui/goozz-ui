// Hero and Pricing are mostly CSS: these keep the promises a browser test would otherwise hold.
// Run: pnpm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const css = read("../src/styles/components.css");
const block = css.slice(css.indexOf("/* ---------- Hero ---------- */"), css.indexOf("/* ---------- Prose ---------- */"));

test("both fold by their own width, not the window's", () => {
  assert.match(block, /container: gz-hero \/ inline-size/);
  assert.match(block, /@container gz-hero \(min-width: 48rem\)/);
  assert.match(block, /container: gz-pricing \/ inline-size/);
  assert.match(block, /@container gz-pricing \(min-width: 44rem\)/);
  assert.doesNotMatch(block, /@media[^{]*width/);
});

test("the two are exported", () => {
  const index = read("../src/index.ts");
  for (const name of ["hero", "pricing"]) assert.ok(index.includes(`"./components/ui/${name}"`), name);
});
