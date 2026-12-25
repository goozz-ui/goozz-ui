# Benchmarks

Compare the same controls across four materials. Local runs stay in this browser; keep this tab visible during measurement. [Measure motion by profile →](https://www.goozz.io/docs/motion/#studio)

## Rendering on v0.42.0

Ready

### 500 buttons · median mount time

Lower is faster · synchronous React mount

plastic22.3 ms

glass17.9 ms

paper18.6 ms

business17.5 ms

**60.01 FPS**: during button transform

**0 / 60**: frames over 25 ms

**All component timings (36 rows)**

| Control | Material | Count | Mount ms | Resize ms |
|---|---|---|---|---|
| Button | plastic | 100 | 6.6 | 0.2 |
| Button | plastic | 500 | 22.3 | 0.4 |
| Button | plastic | 1000 | 34.2 | 0.7 |
| Card | plastic | 100 | 2.3 | 0.1 |
| Card | plastic | 500 | 15.8 | 0.4 |
| Card | plastic | 1000 | 35.4 | 0.8 |
| Input | plastic | 100 | 3.3 | 0.1 |
| Input | plastic | 500 | 13.8 | 0.4 |
| Input | plastic | 1000 | 27.1 | 0.7 |
| Button | glass | 100 | 3.6 | 0.1 |
| Button | glass | 500 | 17.9 | 0.5 |
| Button | glass | 1000 | 34.5 | 0.7 |
| Card | glass | 100 | 2.2 | 0.2 |
| Card | glass | 500 | 10.9 | 0.3 |
| Card | glass | 1000 | 20.8 | 0.6 |
| Input | glass | 100 | 3 | 0.1 |
| Input | glass | 500 | 13 | 0.3 |
| Input | glass | 1000 | 28.4 | 0.7 |
| Button | paper | 100 | 4.1 | 0.1 |
| Button | paper | 500 | 18.6 | 0.3 |
| Button | paper | 1000 | 36.7 | 0.8 |
| Card | paper | 100 | 2.2 | 0.1 |
| Card | paper | 500 | 11.3 | 0.3 |
| Card | paper | 1000 | 25.2 | 0.7 |
| Input | paper | 100 | 3.2 | 0.1 |
| Input | paper | 500 | 15.1 | 0.3 |
| Input | paper | 1000 | 32.1 | 0.7 |
| Button | business | 100 | 3.7 | 0.1 |
| Button | business | 500 | 17.5 | 0.3 |
| Button | business | 1000 | 39.7 | 0.6 |
| Card | business | 100 | 2.8 | 0.1 |
| Card | business | 500 | 12.1 | 0.3 |
| Card | business | 1000 | 24.1 | 0.6 |
| Input | business | 100 | 3.6 | 0.1 |
| Input | business | 500 | 15.7 | 0.5 |
| Input | business | 1000 | 32 | 0.7 |

## Business grids

On a desktop, [enable large grids](?grids=1) and run the test. Each table holds up to 100,000 records in memory; scroll timing ends when the final row enters the DOM.

1,000 records**40.1 ms**: mount · 10.6 ms scroll · 21 DOM rows

10,000 records**14.5 ms**: mount · 22.1 ms scroll · 21 DOM rows

100,000 records**119.1 ms**: mount · 5.2 ms scroll · 21 DOM rows

## Sizes and checks on v0.42.0

Measured on 2026-12-25, [download the JSON](https://www.goozz.io/benchmarks/current.json). Only the newest release is shown here; past releases are in the [changelog](https://www.goozz.io/docs/changelog/).

linux-dev · linux · arm64 · unknown · Chromium 161.0.8219.4 · 1280×900 headless

Accessibility & keyboard**0 violations**: Keyboard activation: passed

Server render (100 buttons)**1.74 ms**: Median of 7 warm runs

Heap delta after GC**316.7 kB**: Single run · not leak proof

WebGL spatial**50.55 ms**: 57 draw calls · 44330 tris

### Bundle sizes

| Asset | Minified | Gzip | Brotli |
|---|---|---|---|
| `Button` | 48.4 kB | 13.1 kB | 11.3 kB |
| `Card` | 40.5 kB | 10.3 kB | 8.8 kB |
| `Input` | 40.5 kB | 10.3 kB | 8.8 kB |
| `Knob` | 45.5 kB | 12.2 kB | 10.5 kB |
| `All` | 1037.6 kB | 267.8 kB | 211.3 kB |
| `Styles` | 473.1 kB | 72.4 kB | 55.7 kB |

### Interaction to next animation callback

Hover**13.1 ms**

Click**7.9 ms**

Input**8.2 ms**

Drag**9.2 ms**

## Method

After one warm-up, each cell reports the median of three fresh React mounts through synchronous layout, then a CSS grid resize from 640 to 320 px (excluding paint). Paper uses its CSS skin. Frame intervals above 25 ms proxy missed frames at 60 Hz.

Run `pnpm benchmark` for the full production suite. Bundle sizes exclude React and React DOM. Compare timings on matching hardware only.

### Interaction samples

30Speed

Docs: https://www.goozz.io/docs/benchmarks/
