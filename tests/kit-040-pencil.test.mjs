import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { TARGETS } from "../src/pencil/painter.ts";

const listed = TARGETS.flatMap(([list]) => list.split(/,\s*(?![^(]*\))/));

test("the painter draws surfaces, not wrappers or labels", () => {
  for (const s of [".gz-timer", ".gz-rwd", ".gz-orders__time", ".gz-skill__name", ".gz-skill__node"]) assert.ok(!listed.includes(s), `${s} has no surface of its own`);
  for (const s of ['.gz-rwd:not([data-layout="stack"])', '.gz-timer[data-variant="chip"]', ".gz-team", ".gz-team__head", ".gz-team__seat", ".gz-pass__tile", ".gz-pass__node",
    ".gz-skill__legend li", ".gz-player__face", ".gz-player__ready[data-on]", ".gz-game-choice__art", ".gz-plate__face", ".gz-plate__level", ".gz-game-key", ".gz-ability__pill"]) assert.ok(listed.includes(s), `${s} is not drawn`);
});

test("a skill face keeps its own shape", () => {
  const css = readFileSync(new URL("../src/styles/pencil.css", import.meta.url), "utf8");
  assert.doesNotMatch(css, /\.gz-skill__face[^{}]*\{[^}]*border-radius/);
});
