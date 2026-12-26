import assert from "node:assert/strict";
import { test } from "node:test";
import { formatEventDate, sortEvents } from "../src/lib/timeline-events.ts";

const events = Object.freeze([
  { id: "late", date: "2026-05-01" }, { id: "bad", date: "soon" }, { id: "one", date: "2026-01-01" }, { id: "two", date: "2026-01-01" },
]);
const ids = (list) => list.map((e) => e.id);

test("sortEvents orders by date, keeps ties in order, puts unreadable dates last and leaves the input alone", () => {
  assert.deepEqual(ids(sortEvents(events)), ["one", "two", "late", "bad"]);
  assert.deepEqual(ids(sortEvents(events, "desc")), ["late", "one", "two", "bad"]);
  assert.deepEqual(ids(events), ["late", "bad", "one", "two"]);
});

test("formatEventDate: a date without a time does not shift with the time zone, a bad one is shown as written", () => {
  assert.equal(formatEventDate("2026-03-12", "en-US", "America/Los_Angeles"), "Mar 12, 2026");
  assert.equal(formatEventDate("2026-03-12T02:00:00Z", "en-US", "America/Los_Angeles"), "Mar 11, 2026");
  assert.equal(formatEventDate("soon"), "soon");
});
