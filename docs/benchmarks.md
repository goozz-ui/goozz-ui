# Benchmarks

Compare the same controls across four materials. Local runs stay in this browser. Keep this tab visible during the test. [Measure motion by profile](https://www.goozz.io/docs/motion/#studio).

## Rendering on v0.31.0

Ready

**500 buttons · median mount time**

**All component timings**

| Control | Material | Count | Mount ms | Resize ms |
|---|---|---|---|---|
| Button | plastic | 100 | 2.8 | 0.1 |
| Button | plastic | 500 | 13.2 | 0.2 |
| Button | plastic | 1000 | 26.5 | 0.5 |
| Card | plastic | 100 | 1.9 | 0 |
| Card | plastic | 500 | 8.5 | 0.2 |
| Card | plastic | 1000 | 17.9 | 0.4 |
| Input | plastic | 100 | 2.2 | 0.1 |
| Input | plastic | 500 | 10.8 | 0.3 |
| Input | plastic | 1000 | 29 | 0.7 |
| Button | glass | 100 | 2.7 | 0.1 |
| Button | glass | 500 | 12.6 | 0.3 |
| Button | glass | 1000 | 24.4 | 0.5 |
| Card | glass | 100 | 1.8 | 0.1 |
| Card | glass | 500 | 8.5 | 0.2 |
| Card | glass | 1000 | 17.3 | 0.5 |
| Input | glass | 100 | 2.2 | 0 |
| Input | glass | 500 | 11.7 | 0.3 |
| Input | glass | 1000 | 25.3 | 0.6 |
| Button | paper | 100 | 2.7 | 0 |
| Button | paper | 500 | 12.3 | 0.3 |
| Button | paper | 1000 | 27.3 | 0.7 |
| Card | paper | 100 | 1.8 | 0.1 |
| Card | paper | 500 | 8.7 | 0.3 |
| Card | paper | 1000 | 16.5 | 0.4 |
| Input | paper | 100 | 2.7 | 0.1 |
| Input | paper | 500 | 13.3 | 0.3 |
| Input | paper | 1000 | 28.8 | 0.6 |
| Button | business | 100 | 2.9 | 0.1 |
| Button | business | 500 | 13.5 | 0.2 |
| Button | business | 1000 | 27.5 | 0.5 |
| Card | business | 100 | 2.1 | 0.1 |
| Card | business | 500 | 10 | 0.3 |
| Card | business | 1000 | 21 | 0.4 |
| Input | business | 100 | 2.6 | 0 |
| Input | business | 500 | 12.9 | 0.2 |
| Input | business | 1000 | 27.1 | 0.5 |

## Business grids

On a desktop, [enable large grids](?grids=1) and run the test. Each table holds up to 100,000 records in memory. The scroll measurement ends when the final row enters the DOM.

1000 records · 7.3 ms mount · 29.8 ms scroll · 21 DOM rows

10000 records · 17.1 ms mount · 18.5 ms scroll · 21 DOM rows

100000 records · 172.2 ms mount · 17.6 ms scroll · 21 DOM rows

## Release history

[Download JSON](https://www.goozz.io/benchmarks/0.31.0.json) · 2026-12-20

[Download JSON](https://www.goozz.io/benchmarks/0.30.0.json) · 2026-12-20

gumpbox-dev · darwin · arm64 · Apple M3 Max (Virtual) · Chromium 161.0.8219.4 · 1280×900 headless

| Bytes | Minified | Gzip | Brotli |
|---|---|---|---|
| Button | 48470 | 13101 | 11165 |
| Card | 41437 | 10507 | 9039 |
| Input | 41463 | 10518 | 9030 |
| Knob | 46835 | 12560 | 10757 |
| All | 852453 | 221564 | 176402 |
| Styles | 411734 | 61404 | 47780 |

### Interaction to next animation callback

Hover · 17.2 ms

Click · 15.6 ms

Input · 9.7 ms

Drag · 11.4 ms

Retained heap change after forced GC · 365032 bytes. A single change cannot establish a leak.

Keyboard activation · passed · 0 axe violations in the test controls.

Server render · 1.21 ms for 100 buttons, median of seven warm runs.

WebGL · 57 draw calls · 44340 triangles · 55 ms per frame

## Method

After one warm-up, each cell reports the median of three fresh React mounts through synchronous layout, then a CSS grid resize from 640 to 320 px. This excludes paint. Paper uses its CSS skin. Frame intervals above 25 ms are a proxy for missed frames at 60 Hz.

Run `pnpm benchmark` for the full production suite. Bundle sizes exclude React and React DOM. Compare timings on matching hardware only. Headless WebGL is not a headset measurement.

### Interaction samples

30Speed

Docs: https://www.goozz.io/docs/benchmarks/
