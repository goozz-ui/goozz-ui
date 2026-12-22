// SpatialDatePicker: what its trigger says. Run: pnpm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { plastic } from "./kit-css.mjs";
import { DATE_PICKER, datePickerText } from "../src/spatial/date-picker-state.ts";

test("the icon is the select's size", () => {
  plastic.declares(".gz-select svg", `width: ${DATE_PICKER.icon}px`);
});

test("the text is the 2D picker's", () => {
  const from = new Date(2026, 11, 2);
  const to = new Date(2026, 11, 5);
  assert.equal(datePickerText(undefined, false, "Pick a date", "en"), "Pick a date");
  assert.equal(datePickerText(from, false, "-", "en-US"), "Dec 2, 2026");
  assert.equal(datePickerText({}, true, "Pick", "en"), "Pick");
  assert.equal(datePickerText({ from }, true, "-", "en-US"), "Dec 2, 2026 –");
  const range = datePickerText({ from, to }, true, "-", "en-US");
  assert.ok(!range.includes("\u2009"), range);
  assert.match(range, /Dec 2 . 5, 2026/);
});

test("the range band under the calendar is a colour the canvas can read", () => {
  const calendar = readFileSync(new URL("../src/spatial/components/spatial-calendar.tsx", import.meta.url), "utf8");
  assert.match(calendar, /cssColorText\(glass \? CALENDAR\.cellGlassInRange : CALENDAR\.cellInRange, read\)/);
});
