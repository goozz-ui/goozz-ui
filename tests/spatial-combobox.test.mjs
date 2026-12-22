// SpatialCombobox: what a typed text leaves and which option the arrows light. Run: pnpm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { plastic } from "./kit-css.mjs";
import { fold } from "../src/lib/fold.ts";
import { foldMenuText } from "../src/spatial/menu-state.ts";
import { COMBOBOX, comboboxNext, comboboxRows, comboboxSearch } from "../src/spatial/combobox-state.ts";

const source = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const options = [
  { value: "corn", label: "Corn", keywords: ["maize"], group: "Fields" },
  { value: "chilli", label: "Jalapeño", group: "Garden" },
  { value: "gone", label: "Đậu xanh", group: "Garden", disabled: true },
];

test("the folding is src/lib/fold.ts's", () => {
  for (const text of ["Jalapeño", "Đơn hàng", "Crème brûlée", "TRÚC"]) assert.equal(foldMenuText(text), fold(text), text);
});

test("a word finds an option by its label or its keywords, with or without accents, and every word must be there", () => {
  const found = (query) => comboboxSearch(options, query).map((option) => option.value);
  assert.deepEqual(found("MAIZE"), ["corn"]);
  assert.deepEqual(found("jalapeno"), ["chilli"]);
  assert.deepEqual(found("dau xanh"), ["gone"]);
  assert.deepEqual(found("corn zzz"), []);
  assert.equal(found("  ").length, 3);
});

test("the arrows go round and pass over what is disabled", () => {
  assert.equal(comboboxNext(options, -1, 1), 0);
  assert.equal(comboboxNext(options, 1, 1), 0);
  assert.equal(comboboxNext(options, 0, -1), 1);
  assert.equal(comboboxNext([options[2]], -1, 1), -1);
  assert.deepEqual(comboboxRows(options).map((row) => row.group ?? row.index), ["Fields", 0, "Garden", 1, 2]);
});

test("the numbers are .gz-combobox's, and the field keeps the focus while the list is open", () => {
  plastic.declares(".gz-combobox__toggle", "width: var(--gz-size-touch)");
  plastic.declares(".gz-combobox__toggle svg", `width: ${COMBOBOX.chevron}px`, `rotate: ${COMBOBOX.turn}deg`);
  plastic.declares(".gz-combobox__toggle:active:not(:disabled) svg", `scale: ${COMBOBOX.pressed}`);
  plastic.declares(".gz-menu--combobox", `width: max(var(--radix-popover-trigger-width), ${COMBOBOX.minWidth}px)`, `max-height: min(var(--radix-popover-content-available-height), ${COMBOBOX.maxHeight}px)`);
  const combobox = source("../src/spatial/components/spatial-combobox.tsx");
  assert.match(combobox, /autoFocus=\{false\}\s+keepFocus/);
  assert.match(combobox, /"aria-activedescendant"/);
});
