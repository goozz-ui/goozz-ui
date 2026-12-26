import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { TARGETS } from "../src/pencil/painter.ts";
import { sortFiles } from "../src/lib/file-accept.ts";

const read = (p) => readFileSync(new URL(p, import.meta.url), "utf8");

test("a photo tile is framed in Paper without covering the picture", () => {
  assert.ok(TARGETS.some(([list]) => list.split(", ").includes(".gz-photos__thumb")));
  assert.match(read("../src/styles/pencil.css"), /\.gz-photos__thumb \{ overflow: visible; padding: \d+px; \}/);
});

test("the big view never scales in: the carousel measures its slides as it opens", () => {
  assert.match(read("../src/styles/components.css"), /\.gz-dialog\.gz-photos__view:not\(\[data-state="closed"\]\) \{ animation-name: gz-fade-in; \}/);
});

test("the gallery's uploader turns files away as File Upload does", () => {
  const file = (name, type, size = 1) => ({ name, type, size });
  const { kept, rejected } = sortFiles([file("a.png", "image/png"), file("b.txt", "text/plain"), file("c.jpg", "image/jpeg", 9), file("d.png", "image/png")], { accept: "image/*", maxSize: 5, multiple: false });
  assert.deepEqual(kept.map((f) => f.name), ["a.png"]);
  assert.deepEqual(rejected.map((r) => r.reason), ["type", "size", "count"]);
});
