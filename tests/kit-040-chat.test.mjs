import assert from "node:assert/strict";
import { test } from "node:test";
import { traceSummary } from "../src/lib/trace-summary.ts";

test("a trace names the running step, else the failed one, else only counts", () => {
  const steps = (...all) => all.map((status, i) => ({ id: String(i), status }));
  assert.equal(traceSummary(steps("done", "failed", "running")).current.id, "2");
  assert.equal(traceSummary(steps("done", "failed", "pending")).current.id, "1");
  assert.deepEqual(traceSummary(steps("done", "done", "pending")), { done: 2, total: 3, current: undefined });
  assert.deepEqual(traceSummary([]), { done: 0, total: 0, current: undefined });
});
