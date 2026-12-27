// Proof that each starter is one command away: pack the two packages, create a project from the built registry item,
// `next build` it and visit every route. Needs `pnpm build && pnpm build:package` first, and the network.
// Run: node scripts/check-starters.mjs [--shots]   (--shots rewrites public/starters/ and .github/screenshots/starters/)
import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { chromium } from "playwright";
import { STARTERS } from "../src/docs/starters.ts";

const PORT = 4414;
const url = `http://127.0.0.1:${PORT}`;
const shots = process.argv.includes("--shots");
const tmp = mkdtempSync(join(tmpdir(), "goozz-starters-"));
const run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, stdio: ["ignore", "inherit", "inherit"], env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" } });
const pack = (dir) => join(tmp, JSON.parse(execFileSync("npm", ["pack", "--ignore-scripts", "--json", "--pack-destination", tmp], { cwd: dir }))[0].filename);

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || "/opt/pw-browsers/chromium" });
try {
  const tarballs = [pack("packages/goozz-ui"), pack("packages/goozz-ui-icons")];
  if (shots) for (const dir of ["public/starters", ".github/screenshots/starters"]) mkdirSync(dir, { recursive: true });
  for (const { name, routes } of STARTERS) {
    const item = JSON.parse(readFileSync(`public/r/${name}.json`, "utf8"));
    writeFileSync(join(tmp, `${name}.json`), JSON.stringify({ ...item, dependencies: tarballs }));
    run("npx", ["-y", "shadcn@4", "init", join(tmp, `${name}.json`), "-t", "next", "-n", name, "-y"], tmp);
    const app = join(tmp, name);
    for (const file of item.files.map((f) => f.target).filter((f) => /(layout|page)\.tsx$/.test(f))) {
      assert.equal(readFileSync(join(app, file), "utf8").trim(), readFileSync(resolve("starters", name, file), "utf8").trim(), `${name}: ${file} is ours`);
    }
    const css = readFileSync(join(app, "app/globals.css"), "utf8");
    for (const line of ['@import "tailwindcss";', '@import "@goozz-ui/ui/fonts.css";', '@import "@goozz-ui/ui/goozz.css";', '@source "../node_modules/@goozz-ui/ui/dist";', "background: var(--gz-page);"]) {
      assert.ok(css.includes(line), `${name}: globals.css has ${line}`);
    }
    run("npm", ["run", "build"], app);

    const server = spawn(process.execPath, [join(app, "node_modules/next/dist/bin/next"), "start", "-H", "127.0.0.1", "-p", String(PORT)], { cwd: app, stdio: "inherit" });
    try {
      let up = false;
      for (let i = 0; i < 100 && !up; i++) {
        assert.equal(server.exitCode, null, "Next stopped");
        up = await fetch(url).then((r) => r.ok).catch(() => false);
        if (!up) await new Promise((r) => setTimeout(r, 200));
      }
      assert.ok(up, `${name}: no answer on ${url}`);
      for (const width of [390, 1280]) {
        for (const scheme of ["light", "dark"]) {
          const page = await browser.newPage({ viewport: { width, height: 844 }, colorScheme: scheme });
          const errors = [];
          page.on("pageerror", (e) => errors.push(e.message));
          page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
          for (const route of routes) {
            await page.goto(url + route, { waitUntil: "networkidle" });
            await page.waitForTimeout(800); // the Paper pencil draws after load
            const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
            assert.ok(over <= 0, `${name} ${route} at ${width}: scrolls sideways by ${over}px`);
            assert.deepEqual(errors, [], `${name} ${route} at ${width}`);
            if (shots && route === "/") {
              const palette = scheme === "light" ? "village" : "lantern";
              await page.screenshot({ path: `.github/screenshots/starters/${name}-${width}-${palette}.jpg`, type: "jpeg", quality: 80, fullPage: true });
              if (width === 1280 && scheme === "light") await page.screenshot({ path: `public/starters/${name}.jpg`, type: "jpeg", quality: 80 });
            }
          }
          await page.close();
        }
      }
    } finally {
      server.kill();
      await new Promise((r) => (server.exitCode === null ? server.once("exit", r) : r()));
    }
    console.log(`ok ${name}: created, built, ${routes.length} routes`);
  }
} finally {
  await browser.close();
  rmSync(tmp, { recursive: true, force: true });
}
