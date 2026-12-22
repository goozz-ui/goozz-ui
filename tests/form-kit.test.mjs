// The logic of the form kit: numbers, tags, dropped files, and every accent-blind search. Run: pnpm test
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileMatches, formatBytes, sortFiles } from "../src/lib/file-accept.ts";
import { fold } from "../src/lib/fold.ts";
import { readNumber, stepNumber } from "../src/lib/number-step.ts";
import { addTags } from "../src/lib/tags.ts";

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

test("typed or pasted text becomes tags: trimmed, without repeats, accents kept apart, up to the limit", () => {
  assert.deepEqual(addTags(["rice"], " corn,, RICE\nluffa ,corn"), ["rice", "corn", "luffa"]);
  assert.deepEqual(addTags(["ma"], "má"), ["ma", "má"]);
  assert.deepEqual(addTags(["a"], "b,c,d", 3), ["a", "b", "c"]);
});

test("a drop obeys accept, maxSize and multiple as the file dialog does, and says why a file was turned away", () => {
  const file = (name, type, size = 1) => ({ name, type, size });
  assert.ok(fileMatches(file("A.CSV", ""), ".csv, image/*"));
  assert.ok(fileMatches(file("a", "image/png"), ".csv, image/*"));
  assert.ok(!fileMatches(file("image.txt", "text/plain"), ".csv, image/*"));
  assert.ok(fileMatches(file("any.bin", "")));
  const { kept, rejected } = sortFiles([file("a.txt", "text/plain"), file("b.png", "image/png", 9), file("c.png", "image/png"), file("d.png", "image/png")], { accept: "image/*", maxSize: 5 });
  assert.deepEqual(kept.map((f) => f.name), ["c.png"]);
  assert.deepEqual(rejected.map((r) => [r.file.name, r.reason]), [["a.txt", "type"], ["b.png", "size"], ["d.png", "count"]]);
});

test("a file size reads in the language of the page", () => {
  assert.equal(formatBytes(1_240_000, "en"), "1.2 MB");
  assert.match(formatBytes(1_240_000, "vi"), /^1,2\sMB$/);
  assert.match(formatBytes(0, "en"), /^0 bytes?$/);
});

test("DataTable writes no English outside its default labels", () => {
  const source = readFileSync(new URL("../src/components/ui/data-table.tsx", import.meta.url), "utf8");
  const body = source.slice(source.indexOf("const LabelsContext"));
  assert.deepEqual(body.match(/(?:label|placeholder|valuetext)=(?:"|\{`)[A-Z][^"`]*|>\s*[A-Z][a-z]+[^<>{}()=;]*</g) ?? [], []);
  // The 3D table takes the same words: each one it has a place for is read from the labels.
  const spatial = readFileSync(new URL("../src/spatial/components/spatial-data-table.tsx", import.meta.url), "utf8");
  assert.deepEqual(spatial.match(/(?:label|placeholder|content|words|title)(?:=|: )\{?["`][A-Z][^"`]*/g) ?? [], []);
});

test("a pending Button keeps its width and the name of its label", () => {
  const source = readFileSync(new URL("../src/components/ui/button.tsx", import.meta.url), "utf8");
  assert.ok(source.includes("getComputedStyle(node.current).width"), "the width is held from the last frame with the old label");
  const css = readFileSync(new URL("../src/styles/components.css", import.meta.url), "utf8");
  assert.ok(css.includes('.gz-button[data-pending="true"]:has(> .gz-spinner) { overflow: clip; color: transparent; text-shadow: none; }'), "the label is unseen, not taken out");
});

test("a range of days reads the same from the server and in the browser", () => {
  const source = readFileSync(new URL("../src/components/ui/date-picker.tsx", import.meta.url), "utf8");
  assert.ok(source.includes('formatRange(from, range.to).replace(/\\u2009/g, " ")'), "the thin spaces only Node writes are made plain");
});

test("with reduced motion a closed layer has no exit animation to wait for", () => {
  const css = readFileSync(new URL("../src/styles/components.css", import.meta.url), "utf8");
  assert.ok(css.includes(':is([data-motion="reduced"],[data-motion="reduced"] *)[data-state="closed"] { animation: none !important; }'));
  assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{\n  \[class\*="gz-"\]\[data-state="closed"\] \{ animation: none !important; \}/);
});
