import assert from "node:assert/strict";
import test from "node:test";
import { radialPoints } from "../src/lib/radial.ts";

const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} is not ${b}`);

test("the first item of a ring is straight up", () => {
  for (const n of [1, 4]) {
    const { radius, points } = radialPoints(n, 88, 64);
    assert.equal(radius, 88);
    near(points[0].x, 0);
    near(points[0].y, -88);
  }
  near(radialPoints(4, 88, 64).points[1].x, 88); // then clockwise
});

test("eight items do not overlap: the ring grows", () => {
  const { radius, points } = radialPoints(8, 88, 64);
  assert.ok(radius > 88);
  points.forEach((p, i) => {
    const q = points[(i + 1) % 8];
    assert.ok(Math.hypot(p.x - q.x, p.y - q.y) >= 72 - 1e-9);
  });
});
