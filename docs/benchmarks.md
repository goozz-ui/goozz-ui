# Benchmarks

Compare the same controls across five materials. Local runs stay in this browser; keep this tab visible during measurement. [Measure motion by profile →](https://www.goozz.io/docs/motion/#studio)

## Rendering on v0.44.0

Ready

### 500 buttons · median mount time

Lower is faster · synchronous React mount

plastic63.4 ms

glass55.3 ms

paper60.5 ms

pencil55.5 ms

business59.7 ms

**60.01 FPS**: during button transform

**0 / 60**: frames over 25 ms

**All component timings (45 rows)**

| Control | Material | Count | Mount ms | Resize ms |
|---|---|---|---|---|
| Button | plastic | 100 | 17.4 | 0.3 |
| Button | plastic | 500 | 63.4 | 0.8 |
| Button | plastic | 1000 | 143.9 | 1.5 |
| Card | plastic | 100 | 9.9 | 0.2 |
| Card | plastic | 500 | 38.2 | 0.9 |
| Card | plastic | 1000 | 76.7 | 1.3 |
| Input | plastic | 100 | 11.9 | 0.1 |
| Input | plastic | 500 | 45.2 | 0.6 |
| Input | plastic | 1000 | 90.6 | 1.1 |
| Button | glass | 100 | 14.5 | 0.1 |
| Button | glass | 500 | 55.3 | 0.9 |
| Button | glass | 1000 | 132.2 | 5.3 |
| Card | glass | 100 | 9.9 | 0.2 |
| Card | glass | 500 | 38.8 | 0.6 |
| Card | glass | 1000 | 76.1 | 1.1 |
| Input | glass | 100 | 12 | 0.1 |
| Input | glass | 500 | 47.6 | 0.9 |
| Input | glass | 1000 | 94.2 | 1.1 |
| Button | paper | 100 | 14.9 | 0.2 |
| Button | paper | 500 | 60.5 | 0.6 |
| Button | paper | 1000 | 130.4 | 1.3 |
| Card | paper | 100 | 15.8 | 0.2 |
| Card | paper | 500 | 59.6 | 0.8 |
| Card | paper | 1000 | 121 | 1.1 |
| Input | paper | 100 | 13.2 | 0.2 |
| Input | paper | 500 | 51 | 0.6 |
| Input | paper | 1000 | 104.6 | 1.1 |
| Button | pencil | 100 | 14 | 0.1 |
| Button | pencil | 500 | 55.5 | 0.6 |
| Button | pencil | 1000 | 121 | 1.4 |
| Card | pencil | 100 | 10.1 | 0.1 |
| Card | pencil | 500 | 37.3 | 0.5 |
| Card | pencil | 1000 | 74.6 | 1.1 |
| Input | pencil | 100 | 12 | 0.2 |
| Input | pencil | 500 | 52.1 | 0.7 |
| Input | pencil | 1000 | 105.1 | 2.1 |
| Button | business | 100 | 13.8 | 0.2 |
| Button | business | 500 | 59.7 | 0.6 |
| Button | business | 1000 | 113.9 | 1.1 |
| Card | business | 100 | 10.6 | 0.2 |
| Card | business | 500 | 42 | 0.8 |
| Card | business | 1000 | 84.4 | 1.4 |
| Input | business | 100 | 12.4 | 0.1 |
| Input | business | 500 | 53.9 | 0.7 |
| Input | business | 1000 | 98.8 | 1.2 |

## Business grids

On a desktop, [enable large grids](?grids=1) and run the test. Each table holds up to 100,000 records in memory; scroll timing ends when the final row enters the DOM.

1,000 records**53.4 ms**: mount · 12.7 ms scroll · 21 DOM rows

10,000 records**39.2 ms**: mount · 10.1 ms scroll · 21 DOM rows

100,000 records**213.3 ms**: mount · 24.4 ms scroll · 21 DOM rows

## Sizes and checks on v0.44.0

Measured on 2026-12-27, [download the JSON](https://www.goozz.io/benchmarks/current.json). Only the newest release is shown here; past releases are in the [changelog](https://www.goozz.io/docs/changelog/).

cloud · linux · x64 · Intel(R) Xeon(R) Processor @ 2.10GHz · Chromium 159.0.8154.112 · 1280×900 headless

Accessibility & keyboard**0 violations**: Keyboard activation: passed

Server render (100 buttons)**6.38 ms**: Median of 7 warm runs

Heap delta after GC**326.4 kB**: Single run · not leak proof

WebGL spatial**177.77 ms**: 57 draw calls · 44330 tris

### Bundle sizes

| Asset | Minified | Gzip | Brotli |
|---|---|---|---|
| `Button` | 48.4 kB | 13.1 kB | 11.3 kB |
| `Card` | 40.5 kB | 10.3 kB | 8.8 kB |
| `Input` | 40.5 kB | 10.3 kB | 8.8 kB |
| `Knob` | 45.5 kB | 12.2 kB | 10.5 kB |
| `All` | 1062.0 kB | 273.5 kB | 215.4 kB |
| `Styles` | 493.9 kB | 75.7 kB | 58.3 kB |

### Interaction to next animation callback

Hover**14.4 ms**

Click**12.4 ms**

Input**1.7 ms**

Drag**6 ms**

## Method

After one warm-up, each cell reports the median of three fresh React mounts through synchronous layout, then a CSS grid resize from 640 to 320 px (excluding paint). Paper and Pencil use their CSS skins. Frame intervals above 25 ms proxy missed frames at 60 Hz.

Run `pnpm benchmark` for the full production suite. Bundle sizes exclude React and React DOM. Compare timings on matching hardware only.

### Interaction samples

30Speed

Docs: https://www.goozz.io/docs/benchmarks/
