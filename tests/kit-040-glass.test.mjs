import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { glass, plastic } from "./kit-css.mjs";

const { palettes } = JSON.parse(readFileSync(new URL("../src/tokens/tokens.json", import.meta.url)));

test("Liquid Glass reskins the parts it had left in Plastic", () => {
  glass.declares(".gz-gauge", "box-shadow: var(--gz-glass-rim), 0 18px 36px -16px rgb(0 0 0 / 0.3), 0 2px 6px rgb(0 0 0 / 0.06)");
  glass.declares('.gz-gauge[data-error="true"]', "box-shadow: var(--gz-glass-rim), 0 0 0 2px var(--gz-danger)");
  for (const part of [".gz-team", ".gz-team__head", ".gz-team__seat", ".gz-pass__tile", ".gz-pass__node", ".gz-skill__legend.gz-skill__legend li", ".gz-skill__points", ".gz-skill__zoom", ".gz-skill__stage"]) {
    assert.ok(glass.declaration(part, "background"), `${part} has no glass fill`);
  }
});

const mix = (a, b, t) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * t + parseInt(b.slice(i, i + 2), 16) * (1 - t)).toString(16).padStart(2, "0")).join("");
const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

test("today's number and a falling rank on your own row read in every palette", () => {
  plastic.declares(".gz-cal__day[data-today]", "background: color-mix(in srgb, var(--gz-reward) 30%, var(--gz-surface-top))");
  plastic.declares('.gz-ranks__row[data-mine] .gz-ranks__delta[data-dir="down"]', "color: color-mix(in srgb, var(--gz-danger) 50%, var(--gz-text))");
  for (const [name, { colors: c }] of Object.entries(palettes)) {
    assert.ok(ratio(c.text, mix(c.reward, c["surface-top"], 0.3)) >= 4.5, `${name}: today`);
    const ink = mix(c.danger, c.text, 0.5);
    // the row in the list (14% primary) and the pinned one (16%)
    for (const share of [0.14, 0.16]) assert.ok(ratio(ink, mix(c.primary, c["surface-top"], share)) >= 4.5, `${name}: down delta on ${share}`);
  }
});
