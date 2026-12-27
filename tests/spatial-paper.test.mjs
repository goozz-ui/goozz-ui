import assert from "node:assert/strict";
import { test } from "node:test";
import { foldTile, paperColors, paperTokens, TEAR_OUT, tornOutline } from "../src/spatial/paper.ts";
import { contrastRatio, SPATIAL_FALLBACK_COLORS } from "../src/spatial/material.ts";
import { SPATIAL_TOKEN_DEFAULTS } from "../src/spatial/tokens.ts";
import { WATER_SHORES, waterShores } from "../src/spatial/water-state.ts";

test("a tear closes, stays outside the box it holds and never reaches past its margin", () => {
  for (const [w, h] of [[640, 420], [300, 90], [120, 120], [90, 700]]) {
    const points = tornOutline(w, h, 16);
    let longest = 0;
    points.forEach(([x, y], i) => {
      const [nx, ny] = points[(i + 1) % points.length];
      longest = Math.max(longest, Math.hypot(nx - x, ny - y));
      assert.ok(x >= -TEAR_OUT - 1e-6 && x <= w + TEAR_OUT + 1e-6 && y >= -TEAR_OUT - 1e-6 && y <= h + TEAR_OUT + 1e-6);
      // Along the straight sides the sheet covers the box: the words never lie outside it.
      if (x > 45 && x < w - 45) assert.ok(y <= 0 || y >= h, `${w}x${h}: ${x},${y}`);
      if (y > 45 && y < h - 45) assert.ok(x <= 0 || x >= w, `${w}x${h}: ${x},${y}`);
    });
    assert.ok(longest < 9, `no step in the outline of ${w}x${h}: ${longest}`);
  }
});

test("words and notes stay readable on the sheet, its washes and its patches", () => {
  const c = paperColors(SPATIAL_FALLBACK_COLORS);
  for (const face of ["surface", "surfaceSunken", "secondary"]) {
    assert.ok(contrastRatio(c.text, c[face]) >= 7, face);
    assert.ok(contrastRatio(c.textMuted, c[face]) >= 4.5, face);
  }
  assert.equal(paperTokens(SPATIAL_TOKEN_DEFAULTS).border.thick, 1);
});

test("the folds are a seamless tile round the middle grey", () => {
  const size = 60, tile = foldTile(size);
  const step = (a, b) => Math.abs(tile[a] - tile[b]);
  for (let i = 0; i < size; i++) assert.ok(step(i * size, i * size + size - 1) < 24 && step(i, (size - 1) * size + i) < 24);
  assert.ok(Math.abs(tile.reduce((a, b) => a + b, 0) / tile.length - 128) < 6);
});

test("water draws the widest shores it has room for and skips what is no circle", () => {
  assert.deepEqual(waterShores([[0, 0, 1], [1, NaN, 1], [2, 2, 0]]), [[0, 0, 1]]);
  const many = Array.from({ length: WATER_SHORES + 4 }, (_, i) => [i, 0, i + 1]);
  const kept = waterShores(many);
  assert.equal(kept.length, WATER_SHORES);
  assert.equal(Math.min(...kept.map((s) => s[2])), 5);
  assert.equal(many[0][2], 1, "the caller's list is left in its order");
});
