// Site Header, Site Footer and Prose are mostly CSS: these keep the two promises a browser test would otherwise hold.
// Run: pnpm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const css = read("../src/styles/components.css");
const header = css.slice(css.indexOf("/* ---------- Site header ---------- */"), css.indexOf("/* ---------- Site footer ---------- */"));

test("the header collapses by its own width, not the window's", () => {
  assert.match(header, /container: gz-site-header \/ inline-size/);
  assert.match(header, /@container gz-site-header \(max-width: 48rem\)/);
  assert.doesNotMatch(header, /@media[^{]*width/);
});

test("prose sets its own list style, so it reads the same without Tailwind's preflight", () => {
  assert.match(css, /\.gz-prose :where\(ul:not\(\[class\]\)\) \{ list-style: disc; \}/);
  assert.match(css, /\.gz-prose :where\(ol:not\(\[class\]\)\) \{ list-style: decimal; \}/);
});

test("the three are exported", () => {
  const index = read("../src/index.ts");
  for (const name of ["site-header", "site-footer", "prose"]) assert.ok(index.includes(`"./components/ui/${name}"`), name);
});
