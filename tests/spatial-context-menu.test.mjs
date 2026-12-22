// SpatialContextMenu: how it is asked for, and that its board is the dropdown menu's. Run: pnpm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { plastic } from "./kit-css.mjs";
import { CONTEXT_MENU, holdsForMenu, isMenuKey } from "../src/spatial/context-menu-state.ts";

test("the menu key and Shift+F10 ask for it, a mouse does not have to hold", () => {
  assert.ok(isMenuKey("ContextMenu", false));
  assert.ok(isMenuKey("F10", true));
  assert.ok(!isMenuKey("F10", false));
  assert.ok(!isMenuKey("Enter", true));
  assert.equal(holdsForMenu("mouse"), false);
  for (const type of ["touch", "pen", undefined]) assert.equal(holdsForMenu(type), true);
  assert.equal(CONTEXT_MENU.longPressMs, 700);
});

test("its board and rows are the dropdown menu's", () => {
  plastic.declares(".gz-menu--context", "min-width: 160px");
  const source = readFileSync(new URL("../src/spatial/components/spatial-context-menu.tsx", import.meta.url), "utf8");
  assert.match(source, /<SpatialDropdownMenu [^>]*at=\{point\}/);
  assert.doesNotMatch(source, /MenuRow|SpatialList/);
});
