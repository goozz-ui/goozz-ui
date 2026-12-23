# Benchmarks

Compare the same controls across four materials. Local runs stay in this browser; keep this tab visible during measurement. [Measure motion by profile →](https://www.goozz.io/docs/motion/#studio)

## Rendering on v0.39.0

Ready

### 500 buttons · median mount time

Lower is faster · synchronous React mount

plastic24.7 ms

glass18.6 ms

paper19.5 ms

business20.5 ms

**60 FPS**: during button transform

**0 / 60**: frames over 25 ms

**All component timings (36 rows)**

| Control | Material | Count | Mount ms | Resize ms |
|---|---|---|---|---|
| Button | plastic | 100 | 4.8 | 0.2 |
| Button | plastic | 500 | 24.7 | 0.5 |
| Button | plastic | 1000 | 43.9 | 0.8 |
| Card | plastic | 100 | 2.3 | 0.2 |
| Card | plastic | 500 | 11.1 | 0.4 |
| Card | plastic | 1000 | 28.9 | 0.7 |
| Input | plastic | 100 | 3.2 | 0.2 |
| Input | plastic | 500 | 14 | 0.4 |
| Input | plastic | 1000 | 34.5 | 0.6 |
| Button | glass | 100 | 3.6 | 0.1 |
| Button | glass | 500 | 18.6 | 0.4 |
| Button | glass | 1000 | 36.5 | 0.7 |
| Card | glass | 100 | 2.3 | 0.1 |
| Card | glass | 500 | 11 | 0.3 |
| Card | glass | 1000 | 25.3 | 0.7 |
| Input | glass | 100 | 2.9 | 0.1 |
| Input | glass | 500 | 14.9 | 0.5 |
| Input | glass | 1000 | 30.1 | 0.8 |
| Button | paper | 100 | 4.2 | 0.1 |
| Button | paper | 500 | 19.5 | 0.4 |
| Button | paper | 1000 | 40 | 0.8 |
| Card | paper | 100 | 2.6 | 0.1 |
| Card | paper | 500 | 11.1 | 0.3 |
| Card | paper | 1000 | 23.3 | 0.8 |
| Input | paper | 100 | 3.4 | 0 |
| Input | paper | 500 | 18.4 | 0.4 |
| Input | paper | 1000 | 36.5 | 0.6 |
| Button | business | 100 | 4.3 | 0.2 |
| Button | business | 500 | 20.5 | 0.4 |
| Button | business | 1000 | 40.9 | 0.7 |
| Card | business | 100 | 2.9 | 0.1 |
| Card | business | 500 | 21.2 | 0.3 |
| Card | business | 1000 | 26.2 | 0.6 |
| Input | business | 100 | 3.3 | 0.1 |
| Input | business | 500 | 16.8 | 0.3 |
| Input | business | 1000 | 34.2 | 0.7 |

## Business grids

On a desktop, [enable large grids](?grids=1) and run the test. Each table holds up to 100,000 records in memory; scroll timing ends when the final row enters the DOM.

1,000 records**16.4 ms**: mount · 15.5 ms scroll · 21 DOM rows

10,000 records**13.7 ms**: mount · 19.4 ms scroll · 21 DOM rows

100,000 records**127.2 ms**: mount · 15.4 ms scroll · 21 DOM rows

## Sizes and checks on v0.39.0

Measured on 2026-12-23, [download the JSON](https://www.goozz.io/benchmarks/current.json). Only the newest release is shown here; past releases are in the [changelog](https://www.goozz.io/docs/changelog/).

linux-dev · linux · arm64 · unknown · Chromium 161.0.8219.4 · 1280×900 headless

Accessibility & keyboard**0 violations**: Keyboard activation: passed

Server render (100 buttons)**2.53 ms**: Median of 7 warm runs

Heap delta after GC**340.7 kB**: Single run · not leak proof

WebGL spatial**63.88 ms**: 57 draw calls · 44330 tris

### Bundle sizes

| Asset | Minified | Gzip | Brotli |
|---|---|---|---|
| `Button` | 48.4 kB | 13.1 kB | 11.3 kB |
| `Card` | 40.5 kB | 10.3 kB | 8.8 kB |
| `Input` | 40.5 kB | 10.3 kB | 8.8 kB |
| `Knob` | 45.5 kB | 12.2 kB | 10.5 kB |
| `All` | 961.4 kB | 247.7 kB | 196.0 kB |
| `Styles` | 447.9 kB | 68.0 kB | 52.5 kB |

### Interaction to next animation callback

Hover**15.4 ms**

Click**13.5 ms**

Input**9 ms**

Drag**9.5 ms**

## Method

After one warm-up, each cell reports the median of three fresh React mounts through synchronous layout, then a CSS grid resize from 640 to 320 px (excluding paint). Paper uses its CSS skin. Frame intervals above 25 ms proxy missed frames at 60 Hz.

Run `pnpm benchmark` for the full production suite. Bundle sizes exclude React and React DOM. Compare timings on matching hardware only.

### Interaction samples

30Speed

Docs: https://www.goozz.io/docs/benchmarks/
