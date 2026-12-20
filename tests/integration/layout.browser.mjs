// Run against the built docs with node tests/integration/layout.browser.mjs [port].
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { chromium } from "playwright";
import { loadTokens } from "../../scripts/tokens.mjs";

const base = "http://localhost:" + (process.argv[2] ?? 4322);
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  for (const material of ["plastic", "glass", "business", "paper"]) {
    for (const width of [320, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(base + "/docs/components/layout/?material=" + material);
      const container = page.locator(".doc-stage .gz-container").first();
      const stack = container.locator(":scope > .gz-stack");
      const inline = stack.locator(":scope > .gz-inline");
      assert.equal(await stack.evaluate(el => getComputedStyle(el).flexDirection), "column");
      assert.equal(await inline.evaluate(el => getComputedStyle(el).flexWrap), "wrap");
      assert.equal(await inline.evaluate(el => getComputedStyle(el).gap), "8px");
      const grid = page.locator(".doc-stage .gz-grid").first();
      const columns = () => grid.evaluate(el => getComputedStyle(el).gridTemplateColumns.split(" ").length);
      assert.equal(await grid.evaluate(el => getComputedStyle(el).gap), "12px");
      assert.equal(await columns() > 1, width === 1280);
      await container.evaluate(el => {
        el.style.setProperty("--gz-layout-max", "240px");
        el.style.setProperty("--gz-layout-gutter", "10px");
        el.style.setProperty("--gz-space-3", "9px");
      });
      assert.ok(await container.evaluate(el => el.clientWidth <= 240));
      assert.equal(await container.evaluate(el => getComputedStyle(el).paddingLeft), "10px");
      assert.equal(await grid.evaluate(el => getComputedStyle(el).gap), "9px");
      assert.equal(await columns(), 1);
      // Paper strokes can extend into the gutter. Cards must fit the track and the container must not scroll.
      assert.ok(await grid.evaluate(el => Array.from(el.children).every(child => child.getBoundingClientRect().width <= el.clientWidth)));
      assert.ok(await container.evaluate(el => el.scrollWidth <= el.clientWidth));
    }
  }
  for (const palette of Object.keys(loadTokens().palettes)) {
    await page.goto(base + "/docs/fundamentals/?palette=" + palette);
    await page.waitForSelector(".fund-sample");
    assert.equal(await page.locator("html").getAttribute("data-palette"), palette);
    await page.addScriptTag({ path: createRequire(import.meta.url).resolve("axe-core/axe.min.js") });
    const errors = await page.evaluate(async () => {
      const report = await axe.run("article", { resultTypes: ["violations"] });
      return report.violations.map(v => [v.id, v.nodes[0].target]);
    });
    assert.deepEqual(errors, [], palette + JSON.stringify(errors));
  }
} finally {
  await browser.close();
}
