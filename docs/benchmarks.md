# Benchmarks

Compare the same controls across four materials. Local runs stay in this browser; keep this tab visible during measurement. [Measure motion by profile →](https://www.goozz.io/docs/motion/#studio)

## Rendering on v0.38.1

Ready

### 500 buttons · median mount time

Lower is faster · synchronous React mount

plastic22.7 ms

glass16.1 ms

paper16.9 ms

business19.5 ms

**60.01 FPS**: during button transform

**0 / 60**: frames over 25 ms

**All component timings (36 rows)**

| Control | Material | Count | Mount ms | Resize ms |
|---|---|---|---|---|
| Button | plastic | 100 | 4.5 | 0.2 |
| Button | plastic | 500 | 22.7 | 0.5 |
| Button | plastic | 1000 | 39.4 | 0.7 |
| Card | plastic | 100 | 2.1 | 0 |
| Card | plastic | 500 | 9.4 | 0.3 |
| Card | plastic | 1000 | 20.2 | 0.5 |
| Input | plastic | 100 | 3.1 | 0.1 |
| Input | plastic | 500 | 12.8 | 0.3 |
| Input | plastic | 1000 | 26.9 | 0.6 |
| Button | glass | 100 | 3.5 | 0.1 |
| Button | glass | 500 | 16.1 | 0.3 |
| Button | glass | 1000 | 33 | 0.6 |
| Card | glass | 100 | 2.1 | 0.1 |
| Card | glass | 500 | 9.8 | 0.3 |
| Card | glass | 1000 | 25.2 | 0.6 |
| Input | glass | 100 | 2.6 | 0.1 |
| Input | glass | 500 | 12.6 | 0.3 |
| Input | glass | 1000 | 26.8 | 0.7 |
| Button | paper | 100 | 3.7 | 0.2 |
| Button | paper | 500 | 16.9 | 0.3 |
| Button | paper | 1000 | 34.5 | 0.8 |
| Card | paper | 100 | 2.4 | 0.2 |
| Card | paper | 500 | 11.3 | 0.4 |
| Card | paper | 1000 | 22.9 | 0.7 |
| Input | paper | 100 | 3.3 | 0.1 |
| Input | paper | 500 | 17.5 | 0.4 |
| Input | paper | 1000 | 35.1 | 0.7 |
| Button | business | 100 | 4.3 | 0.1 |
| Button | business | 500 | 19.5 | 0.4 |
| Button | business | 1000 | 39.8 | 0.7 |
| Card | business | 100 | 2.6 | 0.1 |
| Card | business | 500 | 20.7 | 0.4 |
| Card | business | 1000 | 24.4 | 0.6 |
| Input | business | 100 | 3.6 | 0.1 |
| Input | business | 500 | 15.9 | 0.4 |
| Input | business | 1000 | 33.1 | 0.7 |

## Business grids

On a desktop, [enable large grids](?grids=1) and run the test. Each table holds up to 100,000 records in memory; scroll timing ends when the final row enters the DOM.

1,000 records**42.7 ms**: mount · 7.5 ms scroll · 21 DOM rows

10,000 records**14.4 ms**: mount · 19.9 ms scroll · 21 DOM rows

100,000 records**125.2 ms**: mount · 19.9 ms scroll · 21 DOM rows

## Sizes and checks on v0.38.1

Measured on 2026-12-23, [download the JSON](https://www.goozz.io/benchmarks/current.json). Only the newest release is shown here; past releases are in the [changelog](https://www.goozz.io/docs/changelog/).

linux-dev · linux · arm64 · unknown · Chromium 161.0.8219.4 · 1280×900 headless

Accessibility & keyboard**0 violations**: Keyboard activation: passed

Server render (100 buttons)**1.47 ms**: Median of 7 warm runs

Heap delta after GC**325.1 kB**: Single run · not leak proof

WebGL spatial**44.44 ms**: 57 draw calls · 44330 tris

### Bundle sizes

| Asset | Minified | Gzip | Brotli |
|---|---|---|---|
| `Button` | 48.4 kB | 13.1 kB | 11.3 kB |
| `Card` | 40.5 kB | 10.3 kB | 8.8 kB |
| `Input` | 40.5 kB | 10.3 kB | 8.8 kB |
| `Knob` | 45.5 kB | 12.2 kB | 10.5 kB |
| `All` | 958.5 kB | 247.0 kB | 195.6 kB |
| `Styles` | 445.3 kB | 67.4 kB | 52.1 kB |

### Interaction to next animation callback

Hover**15.1 ms**

Click**15.1 ms**

Input**11.5 ms**

Drag**11.5 ms**

## Method

After one warm-up, each cell reports the median of three fresh React mounts through synchronous layout, then a CSS grid resize from 640 to 320 px (excluding paint). Paper uses its CSS skin. Frame intervals above 25 ms proxy missed frames at 60 Hz.

Run `pnpm benchmark` for the full production suite. Bundle sizes exclude React and React DOM. Compare timings on matching hardware only.

### Interaction samples

30Speed

Docs: https://www.goozz.io/docs/benchmarks/
