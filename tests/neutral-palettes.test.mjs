// White and Black: no tint anywhere except the state colours and the soft tints behind them.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const { palettes } = JSON.parse(readFileSync(new URL("../src/tokens/tokens.json", import.meta.url), "utf8"));
const STATE = /^(success|reward|danger|info|warning|tint)/;

test("White and Black carry colour in their states only", () => {
  assert.equal(palettes.white.colors.page, "#FFFFFF");
  assert.equal(palettes.black.colors.page, "#000000");
  for (const name of ["white", "black"]) for (const [role, value] of Object.entries(palettes[name].colors)) {
    if (!STATE.test(role)) assert.match(value, /^(#(..)\2\2|rgb\(0 0 0 \/ [\d.]+\))$/i, `${name}: ${role} ${value} has a tint`);
  }
});

test("the look boot script of index.html knows every palette", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  for (const name of Object.keys(palettes)) assert.ok(html.includes(`"${name}"`), name);
});

test("a palette with no tint gets a grey outline pencil in 3D Paper too", async () => {
  const { lineColor } = await import("../src/pencil/spatial-pencil-math.ts");
  const [r, g, b] = lineColor([127, 127, 127]);
  assert.ok(r === g && g === b && r < 127);
});
