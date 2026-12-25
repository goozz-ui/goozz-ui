# Benchmarks

Compare the same controls across four materials. Local runs stay in this browser; keep this tab visible during measurement. [Measure motion by profile →](https://www.goozz.io/docs/motion/#studio)

## Rendering on v0.41.0

Ready

### 500 buttons · median mount time

Lower is faster · synchronous React mount

plastic43.1 ms

glass28.9 ms

paper28.2 ms

business31.3 ms

**60.01 FPS**: during button transform

**0 / 60**: frames over 25 ms

**All component timings (36 rows)**

| Control | Material | Count | Mount ms | Resize ms |
|---|---|---|---|---|
| Button | plastic | 100 | 6.8 | 0.3 |
| Button | plastic | 500 | 43.1 | 1.3 |
| Button | plastic | 1000 | 75.2 | 1.5 |
| Card | plastic | 100 | 3.5 | 0.2 |
| Card | plastic | 500 | 20 | 0.7 |
| Card | plastic | 1000 | 43.6 | 0.9 |
| Input | plastic | 100 | 4.5 | 0.2 |
| Input | plastic | 500 | 26.6 | 0.5 |
| Input | plastic | 1000 | 50.6 | 1.3 |
| Button | glass | 100 | 6.5 | 0.2 |
| Button | glass | 500 | 28.9 | 0.7 |
| Button | glass | 1000 | 65.7 | 1 |
| Card | glass | 100 | 4.8 | 0.1 |
| Card | glass | 500 | 20 | 0.5 |
| Card | glass | 1000 | 34.5 | 0.9 |
| Input | glass | 100 | 4.6 | 0.1 |
| Input | glass | 500 | 20.4 | 0.5 |
| Input | glass | 1000 | 62.9 | 1 |
| Button | paper | 100 | 8.2 | 0.2 |
| Button | paper | 500 | 28.2 | 0.7 |
| Button | paper | 1000 | 64.8 | 1.3 |
| Card | paper | 100 | 4.3 | 0.2 |
| Card | paper | 500 | 18.8 | 0.6 |
| Card | paper | 1000 | 47.4 | 1 |
| Input | paper | 100 | 5.5 | 0.1 |
| Input | paper | 500 | 26.2 | 0.5 |
| Input | paper | 1000 | 52.3 | 1.2 |
| Button | business | 100 | 5.8 | 0.2 |
| Button | business | 500 | 31.3 | 0.5 |
| Button | business | 1000 | 56.2 | 1 |
| Card | business | 100 | 4.3 | 0.2 |
| Card | business | 500 | 18 | 0.7 |
| Card | business | 1000 | 41 | 1 |
| Input | business | 100 | 6.4 | 0.2 |
| Input | business | 500 | 24.8 | 0.6 |
| Input | business | 1000 | 49.7 | 1.1 |

## Business grids

On a desktop, [enable large grids](?grids=1) and run the test. Each table holds up to 100,000 records in memory; scroll timing ends when the final row enters the DOM.

1,000 records**41 ms**: mount · 14.5 ms scroll · 21 DOM rows

10,000 records**24.2 ms**: mount · 8.6 ms scroll · 21 DOM rows

100,000 records**175.2 ms**: mount · 15.7 ms scroll · 21 DOM rows

## Sizes and checks on v0.41.0

Measured on 2026-12-25, [download the JSON](https://www.goozz.io/benchmarks/current.json). Only the newest release is shown here; past releases are in the [changelog](https://www.goozz.io/docs/changelog/).

cloud · linux · x64 · Intel(R) Xeon(R) Processor @ 2.30GHz · Chromium 159.0.8154.112 · 1280×900 headless

Accessibility & keyboard**0 violations**: Keyboard activation: passed

Server render (100 buttons)**4.75 ms**: Median of 7 warm runs

Heap delta after GC**323.7 kB**: Single run · not leak proof

WebGL spatial**141.66 ms**: 57 draw calls · 44330 tris

### Bundle sizes

| Asset | Minified | Gzip | Brotli |
|---|---|---|---|
| `Button` | 48.4 kB | 13.1 kB | 11.3 kB |
| `Card` | 40.5 kB | 10.3 kB | 8.8 kB |
| `Input` | 40.5 kB | 10.3 kB | 8.8 kB |
| `Knob` | 45.5 kB | 12.2 kB | 10.5 kB |
| `All` | 1027.7 kB | 264.7 kB | 209.0 kB |
| `Styles` | 470.4 kB | 71.8 kB | 55.2 kB |

### Interaction to next animation callback

Hover**13.4 ms**

Click**12 ms**

Input**3.1 ms**

Drag**6.4 ms**

## Method

After one warm-up, each cell reports the median of three fresh React mounts through synchronous layout, then a CSS grid resize from 640 to 320 px (excluding paint). Paper uses its CSS skin. Frame intervals above 25 ms proxy missed frames at 60 Hz.

Run `pnpm benchmark` for the full production suite. Bundle sizes exclude React and React DOM. Compare timings on matching hardware only.

### Interaction samples

30Speed

Docs: https://www.goozz.io/docs/benchmarks/
