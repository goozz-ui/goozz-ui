import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");

test("layout gaps and the published theme follow the design scale", () => {
  const { base } = JSON.parse(read("src/tokens/tokens.json"));
  const gaps = read("src/components/ui/layout.tsx").match(/type LayoutGap = ([^;]+)/)[1];
  assert.deepEqual(gaps.split(" | "), ["0", ...Object.keys(base.space)]);
  const css = read("public/r/goozz.css");
  for (const group of ["radius", "space", "layout", "motion", "font", "depth"]) {
    for (const [key, token] of Object.entries(base[group])) {
      const name = "--gz-" + group + "-" + key;
      assert.ok(css.includes(name + ": " + token.value + ";"), name);
    }
  }
});

test("each published palette carries every colour role from the token source", () => {
  const { palettes } = JSON.parse(read("src/tokens/tokens.json"));
  const css = read("public/r/goozz.css");
  const roles = Object.keys(palettes.village.colors).sort();
  for (const [name, { colors }] of Object.entries(palettes)) {
    assert.deepEqual(Object.keys(colors).sort(), roles, name);
    const block = css.split(`[data-palette="${name}"] {`)[1].split("}")[0];
    for (const role of roles) assert.ok(block.includes(`--gz-${role}: ${colors[role]};`), name + " " + role);
  }
});
