# Benchmarks

Compare the same controls across five materials. Local runs stay in this browser; keep this tab visible during measurement. [Measure motion by profile →](https://www.goozz.io/docs/motion/#studio)

## Rendering on v0.43.0

Ready

### 500 buttons · median mount time

Lower is faster · synchronous React mount

plastic60 ms

glass54.8 ms

paper58 ms

pencil53.8 ms

business54.3 ms

**60 FPS**: during button transform

**0 / 60**: frames over 25 ms

**All component timings (45 rows)**

| Control | Material | Count | Mount ms | Resize ms |
|---|---|---|---|---|
| Button | plastic | 100 | 17 | 0.1 |
| Button | plastic | 500 | 60 | 0.6 |
| Button | plastic | 1000 | 129.9 | 4.5 |
| Card | plastic | 100 | 9.7 | 0.2 |
| Card | plastic | 500 | 37.3 | 0.5 |
| Card | plastic | 1000 | 71.5 | 1.1 |
| Input | plastic | 100 | 11.2 | 0.2 |
| Input | plastic | 500 | 44.5 | 0.6 |
| Input | plastic | 1000 | 90.5 | 1.2 |
| Button | glass | 100 | 12.9 | 0.2 |
| Button | glass | 500 | 54.8 | 0.7 |
| Button | glass | 1000 | 109.8 | 1.2 |
| Card | glass | 100 | 9.8 | 0.2 |
| Card | glass | 500 | 36.4 | 0.5 |
| Card | glass | 1000 | 71.5 | 1.1 |
| Input | glass | 100 | 11.6 | 0.1 |
| Input | glass | 500 | 46.7 | 0.5 |
| Input | glass | 1000 | 96.4 | 4.6 |
| Button | paper | 100 | 14 | 0.1 |
| Button | paper | 500 | 58 | 0.5 |
| Button | paper | 1000 | 114.5 | 1 |
| Card | paper | 100 | 13.9 | 0.2 |
| Card | paper | 500 | 56.2 | 0.6 |
| Card | paper | 1000 | 111.4 | 1.1 |
| Input | paper | 100 | 12.7 | 0.2 |
| Input | paper | 500 | 49.5 | 0.6 |
| Input | paper | 1000 | 95.5 | 1.1 |
| Button | pencil | 100 | 14.6 | 0.2 |
| Button | pencil | 500 | 53.8 | 0.7 |
| Button | pencil | 1000 | 112.5 | 1.2 |
| Card | pencil | 100 | 9.6 | 0.1 |
| Card | pencil | 500 | 36.1 | 0.6 |
| Card | pencil | 1000 | 70.3 | 1 |
| Input | pencil | 100 | 11.7 | 0.1 |
| Input | pencil | 500 | 48.7 | 0.6 |
| Input | pencil | 1000 | 98.4 | 1.1 |
| Button | business | 100 | 13.4 | 0.2 |
| Button | business | 500 | 54.3 | 0.6 |
| Button | business | 1000 | 108.2 | 1 |
| Card | business | 100 | 10.2 | 0.1 |
| Card | business | 500 | 38.8 | 0.5 |
| Card | business | 1000 | 82.3 | 1.1 |
| Input | business | 100 | 11.6 | 0.1 |
| Input | business | 500 | 47.1 | 0.5 |
| Input | business | 1000 | 93.6 | 1 |

## Business grids

On a desktop, [enable large grids](?grids=1) and run the test. Each table holds up to 100,000 records in memory; scroll timing ends when the final row enters the DOM.

1,000 records**28.3 ms**: mount · 6.7 ms scroll · 21 DOM rows

10,000 records**33.1 ms**: mount · 22.3 ms scroll · 21 DOM rows

100,000 records**187.8 ms**: mount · 19.5 ms scroll · 21 DOM rows

## Sizes and checks on v0.43.0

Measured on 2026-12-27, [download the JSON](https://www.goozz.io/benchmarks/current.json). Only the newest release is shown here; past releases are in the [changelog](https://www.goozz.io/docs/changelog/).

cloud · linux · x64 · Intel(R) Xeon(R) Processor @ 2.10GHz · Chromium 159.0.8154.112 · 1280×900 headless

Accessibility & keyboard**0 violations**: Keyboard activation: passed

Server render (100 buttons)**6.58 ms**: Median of 7 warm runs

Heap delta after GC**332.6 kB**: Single run · not leak proof

WebGL spatial**171.66 ms**: 57 draw calls · 44330 tris

### Bundle sizes

| Asset | Minified | Gzip | Brotli |
|---|---|---|---|
| `Button` | 48.4 kB | 13.1 kB | 11.3 kB |
| `Card` | 40.5 kB | 10.3 kB | 8.8 kB |
| `Input` | 40.5 kB | 10.3 kB | 8.8 kB |
| `Knob` | 45.5 kB | 12.2 kB | 10.5 kB |
| `All` | 1059.6 kB | 273.1 kB | 215.2 kB |
| `Styles` | 490.3 kB | 75.1 kB | 57.9 kB |

### Interaction to next animation callback

Hover**16 ms**

Click**13.9 ms**

Input**6.3 ms**

Drag**7.9 ms**

## Method

After one warm-up, each cell reports the median of three fresh React mounts through synchronous layout, then a CSS grid resize from 640 to 320 px (excluding paint). Paper and Pencil use their CSS skins. Frame intervals above 25 ms proxy missed frames at 60 Hz.

Run `pnpm benchmark` for the full production suite. Bundle sizes exclude React and React DOM. Compare timings on matching hardware only.

### Interaction samples

30Speed

Docs: https://www.goozz.io/docs/benchmarks/
