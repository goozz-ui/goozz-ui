# Benchmarks

Compare the same controls across five materials. Local runs stay in this browser; keep this tab visible during measurement. [Measure motion by profile →](https://www.goozz.io/docs/motion/#studio)

## Rendering on v0.45.0

Ready

### 500 buttons · median mount time

Lower is faster · synchronous React mount

plastic59.6 ms

glass51.4 ms

paper59.3 ms

pencil53.2 ms

business54.8 ms

**59.99 FPS**: during button transform

**0 / 60**: frames over 25 ms

**All component timings (45 rows)**

| Control | Material | Count | Mount ms | Resize ms |
|---|---|---|---|---|
| Button | plastic | 100 | 16.5 | 0.2 |
| Button | plastic | 500 | 59.6 | 0.6 |
| Button | plastic | 1000 | 132.4 | 4.5 |
| Card | plastic | 100 | 8.8 | 0.2 |
| Card | plastic | 500 | 33.6 | 0.4 |
| Card | plastic | 1000 | 64.7 | 0.9 |
| Input | plastic | 100 | 10.8 | 0.1 |
| Input | plastic | 500 | 43.9 | 0.5 |
| Input | plastic | 1000 | 83.2 | 1.3 |
| Button | glass | 100 | 12.2 | 0.2 |
| Button | glass | 500 | 51.4 | 0.6 |
| Button | glass | 1000 | 108.4 | 1.1 |
| Card | glass | 100 | 8.9 | 0.1 |
| Card | glass | 500 | 35.7 | 0.5 |
| Card | glass | 1000 | 68.7 | 1 |
| Input | glass | 100 | 10.7 | 0.2 |
| Input | glass | 500 | 42.4 | 0.6 |
| Input | glass | 1000 | 88.7 | 1.1 |
| Button | paper | 100 | 14.5 | 0.1 |
| Button | paper | 500 | 59.3 | 0.5 |
| Button | paper | 1000 | 124 | 1.1 |
| Card | paper | 100 | 12.9 | 0.1 |
| Card | paper | 500 | 51.5 | 0.5 |
| Card | paper | 1000 | 102.8 | 1.1 |
| Input | paper | 100 | 11.7 | 0.2 |
| Input | paper | 500 | 48 | 0.7 |
| Input | paper | 1000 | 92.9 | 1 |
| Button | pencil | 100 | 14.3 | 0.2 |
| Button | pencil | 500 | 53.2 | 0.6 |
| Button | pencil | 1000 | 108.1 | 1.1 |
| Card | pencil | 100 | 10.8 | 0.2 |
| Card | pencil | 500 | 37.3 | 0.6 |
| Card | pencil | 1000 | 69.6 | 1 |
| Input | pencil | 100 | 11.6 | 0.2 |
| Input | pencil | 500 | 52.6 | 0.6 |
| Input | pencil | 1000 | 93.3 | 1.2 |
| Button | business | 100 | 14.1 | 0.2 |
| Button | business | 500 | 54.8 | 0.5 |
| Button | business | 1000 | 108.4 | 0.9 |
| Card | business | 100 | 9.9 | 0.2 |
| Card | business | 500 | 36.6 | 0.5 |
| Card | business | 1000 | 73 | 1 |
| Input | business | 100 | 10.9 | 0.1 |
| Input | business | 500 | 45.2 | 0.5 |
| Input | business | 1000 | 86.6 | 1 |

## Business grids

On a desktop, [enable large grids](?grids=1) and run the test. Each table holds up to 100,000 records in memory; scroll timing ends when the final row enters the DOM.

1,000 records**28 ms**: mount · 7.7 ms scroll · 21 DOM rows

10,000 records**32.5 ms**: mount · 17 ms scroll · 21 DOM rows

100,000 records**164.9 ms**: mount · 11.3 ms scroll · 21 DOM rows

## Sizes and checks on v0.45.0

Measured on 2026-12-27, [download the JSON](https://www.goozz.io/benchmarks/current.json). Only the newest release is shown here; past releases are in the [changelog](https://www.goozz.io/docs/changelog/).

cloud · linux · x64 · Intel(R) Xeon(R) Processor @ 2.10GHz · Chromium 159.0.8154.112 · 1280×900 headless

Accessibility & keyboard**0 violations**: Keyboard activation: passed

Server render (100 buttons)**5.42 ms**: Median of 7 warm runs

Heap delta after GC**325.7 kB**: Single run · not leak proof

WebGL spatial**158.88 ms**: 57 draw calls · 44330 tris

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

Hover**15.5 ms**

Click**13.7 ms**

Input**6.6 ms**

Drag**7.8 ms**

## Method

After one warm-up, each cell reports the median of three fresh React mounts through synchronous layout, then a CSS grid resize from 640 to 320 px (excluding paint). Paper and Pencil use their CSS skins. Frame intervals above 25 ms proxy missed frames at 60 Hz.

Run `pnpm benchmark` for the full production suite. Bundle sizes exclude React and React DOM. Compare timings on matching hardware only.

### Interaction samples

30Speed

Docs: https://www.goozz.io/docs/benchmarks/
