import assert from "node:assert/strict";
import { test } from "node:test";
import { moveCard } from "../src/lib/board.ts";

const cards = Object.freeze([
  { id: "a", column: "todo" }, { id: "x", column: "doing" }, { id: "b", column: "todo" }, { id: "c", column: "todo" },
]);
const column = (list, name) => list.filter((c) => c.column === name).map((c) => c.id);

test("moveCard moves down and up in a column: the index is counted without the moved card", () => {
  assert.deepEqual(column(moveCard(cards, { id: "a", to: "todo", index: 1 }), "todo"), ["b", "a", "c"]);
  assert.deepEqual(column(moveCard(cards, { id: "c", to: "todo", index: 0 }), "todo"), ["c", "a", "b"]);
  assert.deepEqual(column(moveCard(cards, { id: "a", to: "todo", index: 2 }), "todo"), ["b", "c", "a"]);
});

test("moveCard moves across columns and into an empty one, and clamps the index", () => {
  const moved = moveCard(cards, { id: "b", to: "doing", index: 0 });
  assert.deepEqual([column(moved, "todo"), column(moved, "doing")], [["a", "c"], ["b", "x"]]);
  assert.deepEqual(column(moveCard(cards, { id: "b", to: "doing", index: 99 }), "doing"), ["x", "b"]);
  assert.deepEqual(column(moveCard(cards, { id: "b", to: "done", index: -3 }), "done"), ["b"]);
});

test("moveCard returns the same array when nothing changes, and never mutates", () => {
  for (const move of [{ id: "a", to: "todo", index: 0 }, { id: "c", to: "todo", index: 9 }, { id: "nobody", to: "done", index: 0 }]) assert.equal(moveCard(cards, move), cards);
  moveCard(cards, { id: "a", to: "done", index: 0 }); // the input is frozen: a write would throw
  assert.equal(cards[0].column, "todo");
});
