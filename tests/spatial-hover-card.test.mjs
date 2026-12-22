// SpatialHoverCard: when the card opens and closes. Run: pnpm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { HOVER_CARD, HOVER_CARD_CLOSED, hoverCardWait, reduceHoverCard } from "../src/spatial/hover-card-state.ts";

const after = (...events) => events.reduce(reduceHoverCard, HOVER_CARD_CLOSED);
const on = (type) => ({ type, on: true });
const off = (type) => ({ type, on: false });
const due = { type: "due" };

test("the delays are the 2D one's", () => {
  const source = readFileSync(new URL("../src/components/ui/hover-card.tsx", import.meta.url), "utf8");
  assert.ok(source.includes(`openDelay = ${HOVER_CARD.openDelay}, closeDelay = ${HOVER_CARD.closeDelay}`));
});

test("a pointer or the keyboard opens it after 300 ms", () => {
  for (const type of ["trigger", "focus"]) {
    const coming = after(on(type));
    assert.equal(coming.open, false);
    assert.equal(hoverCardWait(coming), 300);
    assert.equal(reduceHoverCard(coming, due).open, true);
  }
});

test("it stays while the pointer is on the card, and closes 150 ms after both are left", () => {
  const open = after(on("trigger"), due);
  assert.equal(hoverCardWait(reduceHoverCard(open, off("trigger"))), 150);
  const onCard = [off("trigger"), on("card")].reduce(reduceHoverCard, open);
  assert.equal(hoverCardWait(onCard), null);
  const left = reduceHoverCard(onCard, off("card"));
  assert.equal(hoverCardWait(left), 150);
  assert.equal(reduceHoverCard(left, due).open, false);
});

test("Escape closes it at once, and it stays shut until something comes to it again", () => {
  const shut = after(on("focus"), due, { type: "dismiss" });
  assert.equal(shut.open, false);
  assert.equal(hoverCardWait(shut), null);
  assert.equal(hoverCardWait(reduceHoverCard(shut, on("trigger"))), 300);
});
