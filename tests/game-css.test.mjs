// The game systems must look finished for people who install them: every class their components write needs a rule in
// the stylesheets that ship, and the docs may not restyle those classes for the demo alone.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(`../src/${path}`, import.meta.url), "utf8");
const shipped = read("styles/components.css");
const docs = read("styles/docs.css");
const used = new Set(["combat", "flow", "economy", "input"].flatMap((name) => read(`components/ui/game-${name}.tsx`).match(/(?<=["` ])gz-[a-z][\w-]*/g)));

test("every class of the game systems is styled by the package", () => {
  assert.ok(used.size > 10);
  assert.deepEqual([...used].filter((name) => !new RegExp(`\\.${name}(?![\\w-])`).test(shipped)), []);
});

test("the docs do not style the game systems themselves", () => {
  const inDemo = docs.match(/^\.gsys-demo [^{]+/gm) ?? [];
  assert.deepEqual(inDemo.map((rule) => rule.trim()), [".gsys-demo div.gz-card.gsys-bar"]);
});
