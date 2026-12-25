// Game Map by mouse, keys and touch. Run against the built docs with node tests/integration/map.browser.mjs [port].
import assert from "node:assert/strict";
import { chromium } from "playwright";

const url = `http://localhost:${process.argv[2] ?? 4322}/docs/components/game-map/`;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const open = async (options) => {
  const page = await browser.newPage({ reducedMotion: "reduce", ...options });
  page.setDefaultTimeout(5000);
  await page.goto(url, { waitUntil: "networkidle" });
  const map = page.locator(".gz-map").first();
  await map.scrollIntoViewIfNeeded();
  await map.locator(".gz-map__marker").first().waitFor();
  return { page, map, panel: map.locator(".gz-map__panel"), title: map.locator(".gz-map__panel-title h3"), flag: map.locator(".gz-map__waypoint") };
};
try {
  {
    const { page, map, panel, title, flag } = await open({ viewport: { width: 1280, height: 900 } });
    // The Index: steps into a kind, hides it, finds a place.
    const index = map.getByRole("button", { name: "Index" });
    await index.click();
    assert.equal(await panel.getAttribute("aria-label"), "Index");
    const counts = (await panel.locator(".gz-map__index small").allTextContents()).map(Number);
    const count = Math.max(...counts);
    const row = panel.locator(".gz-map__index > li").nth(counts.indexOf(count));
    await row.locator(".gz-map__index-eye").click();
    assert.equal(await row.locator(".gz-map__index-eye").getAttribute("aria-pressed"), "false");
    await row.locator(".gz-map__index-go").click();
    const first = await title.textContent();
    // The place sheet steps through every place of its kind and comes back to the first; a hidden kind shows again.
    const names = new Set([first]);
    for (let i = 1; i < count; i++) {
      await map.locator(".gz-map__steps > button").last().click();
      names.add(await title.textContent());
    }
    assert.equal(names.size, count);
    await map.locator(".gz-map__steps > button").last().click();
    assert.equal(await title.textContent(), first);
    await page.keyboard.press("Escape");
    assert.equal(await panel.count(), 0);

    // Keys: focus is back on the map; I opens the Index, a search picks a place, Enter sets a waypoint and clears it.
    await page.keyboard.press("i");
    await panel.getByRole("combobox").fill("market");
    await page.keyboard.press("Enter");
    assert.match(await title.textContent(), /market/i);
    await page.keyboard.press("Escape");
    await page.keyboard.press("0");
    // Away from every pin, up to the far corner of the sheet: the reticle reaches it.
    for (let i = 0; i < 40; i++) { await page.keyboard.press("ArrowLeft"); await page.keyboard.press("ArrowDown"); }
    assert.equal(await flag.count(), 0);
    const routes = await map.locator(".gz-map__path").count();
    await page.keyboard.press("Enter");
    assert.equal(await flag.count(), 1);
    assert.equal(await map.locator(".gz-map__path").count(), routes + 1, "a line joins the player and the waypoint");
    const at = await flag.evaluate((el) => [parseFloat(el.style.left), parseFloat(el.style.top)]);
    assert.deepEqual(at, [0, 800], "the corner of the 1200 x 800 map");
    await page.keyboard.press("Enter");
    assert.equal(await flag.count(), 0);
    // A click on a pin lands on it although the map was aimed past its edge.
    await page.keyboard.press("0");
    for (let i = 0; i < 8; i++) await page.keyboard.press("ArrowRight");
    await map.getByRole("button", { name: /^Bao/ }).click();
    assert.match(await title.textContent(), /^Bao/);
    await page.close();
  }
  {
    // A phone: the sheet comes from the bottom, every key is 44px, and nothing scrolls the page sideways.
    const { page, map, panel, title } = await open({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    await map.locator(".gz-map__marker").first().tap();
    assert.ok(await title.textContent());
    assert.ok(await map.locator(".gz-map__scale").isVisible());
    const [frame, sheet] = [await map.boundingBox(), await panel.boundingBox()];
    assert.ok(sheet.width > frame.width - 8 && sheet.height < frame.height * 0.6);
    for (const key of await map.locator(".gz-map__bar > button, .gz-map__steps > button").all()) {
      const box = await key.boundingBox();
      assert.ok(box.width >= 44 && box.height >= 44, `${box.width} x ${box.height}`);
    }
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.close();
  }
  console.log("game map: ok");
} finally {
  await browser.close();
}
