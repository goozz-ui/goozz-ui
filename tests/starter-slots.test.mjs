// Slot times in a named time zone. Run: pnpm test
import assert from "node:assert/strict";
import { test } from "node:test";
import { formatSlotTime, groupSlots } from "../src/lib/time-slots.ts";

const space = (text) => text.replace(/\s/g, " "); // ICU writes a narrow no-break space before AM

test("the time zone decides both the text and the group", () => {
  const start = "2027-03-12T09:00:00Z";
  assert.equal(space(formatSlotTime(start)), "9:00 AM");
  assert.equal(space(formatSlotTime(start, "en-US", "Asia/Tokyo")), "6:00 PM");
  assert.match(formatSlotTime(start, "en-US", "UTC", false), /^0?9:00$/);
  assert.equal(groupSlots([{ start }])[0].title, "Morning");
  assert.equal(groupSlots([{ start }], "Asia/Tokyo")[0].title, "Evening");
});

test("midnight is morning, slots sort by instant, and a group of its own wins", () => {
  assert.equal(groupSlots([{ start: "2027-03-12T00:00:00Z" }])[0].title, "Morning");
  const groups = groupSlots([{ start: "2027-03-12T13:00:00Z" }, { start: "2027-03-12T12:00:00+02:00" }, { start: "2027-03-12T08:00:00Z", group: "Early" }]);
  assert.deepEqual(groups.map((g) => g.title), ["Early", "Morning", "Afternoon"]);
});

test("a start that is no date is shown as written", () => {
  assert.equal(formatSlotTime("after lunch"), "after lunch");
  assert.deepEqual(groupSlots([{ start: "after lunch" }]).map((g) => g.title), [""]);
});
