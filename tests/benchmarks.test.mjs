import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

// The bug this holds: four releases went out while the docs still showed the numbers of 0.36.1.
test("the one published benchmark is of the version being released, on the page and in the README", () => {
  const { version } = JSON.parse(read("packages/goozz-ui/package.json"));
  const sample = JSON.parse(read("benchmarks/current.json"));
  assert.equal(sample.version, version, "measure the new version: pnpm benchmark --publish");
  const n = (name) => sample.sizes[name][1].toLocaleString("en-US");
  assert.ok(read("README.md").includes(`The v${version} production consumer build measured ${n("Button")} bytes gzip for Button, ${n("All")} bytes for the full JS entry and ${n("Styles")} bytes`));
  assert.deepEqual(readdirSync(new URL("../benchmarks", import.meta.url)).filter((f) => f.endsWith(".json") && f !== "latest.json").sort(), ["budgets.json", "current.json"], "older samples stay in git history");
});
