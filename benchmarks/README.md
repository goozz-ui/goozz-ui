# Goozz UI benchmarks

Install the locked dependencies with `pnpm install --frozen-lockfile` and Chromium with `pnpm exec playwright install chromium`. Run `pnpm benchmark` on an idle machine. The command builds the package and production docs, starts a loopback preview on port 4497, runs Chromium and writes `benchmarks/latest.json`. Use `BENCH_MACHINE` for a public machine label. No results are uploaded by the browser.

## Reading the numbers

- The consumer build exports one symbol from the package root, or every symbol for All. Vite minifies the JS with React and React DOM external. Styles is the separately shipped styles.css. Each byte triple gives uncompressed, gzip and Brotli sizes.
- Button, Input and Card each mount at 100, 500 and 1,000 instances in a CSS grid. Each material gets one warm-up and three measured iterations. Mount includes React and synchronous layout. Resize measures a forced layout at 320px after a 640px mount. These offscreen workloads exclude paint and the optional Paper pencil runtime.
- The transform loop samples 60 animation callbacks on one offscreen Business button. Intervals over 25 ms estimate missed frames at 60 Hz. This measures scheduler cadence, not displayed GPU frames.
- Input latency is the median of five Playwright events to the next animation callback. The drag samples Knob pointer moves. Heap is the signed change in JS bytes after forced GC between two full passes. Repeat before investigating leaks.
- Keyboard checks Enter on Apply. Axe checks the benchmark controls including colour contrast. Use the full accessibility audit for wider coverage.
- Spatial counts WebGL2 draw calls and TRIANGLES primitives across the Spatial Button page, averaged over 30 animation callbacks. A null sample means no draws. Headless Chromium may use software rendering. No XR device is implied.

## Releases

The page, the README and `current.json` always show the newest release and nothing older. Past releases are in the [changelog](../CHANGELOG.md).

`pnpm ship` measures each new version with `pnpm benchmark --publish`, which rewrites `current.json` and the README line. `tests/benchmarks.test.mjs` fails when the sample is not of the version in `packages/goozz-ui/package.json`, so a bump without a measurement can neither be committed nor published. After a manual bump run the same command on an idle machine and rebuild.

The CI job archives every run. It fails on an accessibility violation, broken Button tree shaking, an absolute gzip limit in budgets.json or growth above 15% from the published sample. Timings remain informational across different hardware.

The reference machine is `linux-dev`. Its timings vary between runs, so each run keeps the middle of three passes.

### Studio quality checks

After `pnpm build` and `pnpm build:package`, run `pnpm quality` with
Playwright Chromium installed. Inspect the screenshots in `quality-output/`.
Only matching OS, architecture and Chromium versions enforce pixel hashes.
Review changes before updating references with `pnpm quality --record`.
On GitHub Actions a missing reference fails the check. Other local environments run the interaction, accessibility and export checks
and emit images for review.

### Motion profiles

Open [Motion Studio](https://www.goozz.io/docs/motion/#studio) in a visible
tab. Measure frames estimates the refresh interval from ten warm-up
intervals, then samples 60 intervals during entry and reordering.
Each gap contributes max(0, round(gap / baseline) - 1) missed frames.
These numbers describe requestAnimationFrame callbacks on this device.
The spatial preset here uses DOM elements. Use the WebGL benchmark for
scene timing and a physical headset for immersive frame pacing.

`pnpm quality` writes results for the four profiles to
`quality-output/motion.json` and checks stagger, exit, reordering,
number updates and reduced motion. Compare measurements on the same
hardware and refresh rate.

### Server rendering and Business tables

Run `pnpm benchmark` to time 100 server-rendered buttons. The report records the median of seven runs after one warm-up. This figure excludes network and browser hydration.

Open `/docs/benchmarks/?grids=1` on a desktop for large tables. The test mounts 1,000, 10,000 and 100,000 records, jumps to the final row and records the time until it appears. CI checks that the final record is reachable and the body stays within 22 DOM rows. All records remain in memory. Use server-side paging for data sets that exceed the device's memory budget.

### Component accessibility

After building docs, run `node scripts/component-audit.mjs` for the mobile Chromium sweep and add `--rtl` for a 320px right-to-left viewport with forced colors. Results are written under `quality-output/`. These tests inspect rendered demo stages. Keyboard paths, assistive technology and physical devices need separate verification.
