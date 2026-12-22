# Benchmarks

Compare the same controls across four materials. Local runs stay in this browser; keep this tab visible during measurement. [Measure motion by profile →](https://www.goozz.io/docs/motion/#studio)

## Rendering on v0.36.1

Ready

### 500 buttons · median mount time

Lower is faster · synchronous React mount

plastic21.3 ms

glass15.3 ms

paper15.9 ms

business18.4 ms

**60 FPS**: during button transform

**0 / 60**: frames over 25 ms

**All component timings (36 rows)**

| Control | Material | Count | Mount ms | Resize ms |
|---|---|---|---|---|
| Button | plastic | 100 | 6.9 | 0.2 |
| Button | plastic | 500 | 21.3 | 0.4 |
| Button | plastic | 1000 | 35.4 | 0.8 |
| Card | plastic | 100 | 2 | 0.1 |
| Card | plastic | 500 | 9.2 | 0.2 |
| Card | plastic | 1000 | 18.8 | 0.7 |
| Input | plastic | 100 | 2.6 | 0.1 |
| Input | plastic | 500 | 12 | 0.3 |
| Input | plastic | 1000 | 29.9 | 0.6 |
| Button | glass | 100 | 3.2 | 0.1 |
| Button | glass | 500 | 15.3 | 0.3 |
| Button | glass | 1000 | 30.8 | 0.6 |
| Card | glass | 100 | 2 | 0.1 |
| Card | glass | 500 | 9.6 | 0.2 |
| Card | glass | 1000 | 23.7 | 0.6 |
| Input | glass | 100 | 2.5 | 0.1 |
| Input | glass | 500 | 12.4 | 0.3 |
| Input | glass | 1000 | 29 | 0.7 |
| Button | paper | 100 | 3.5 | 0.1 |
| Button | paper | 500 | 15.9 | 0.3 |
| Button | paper | 1000 | 31.7 | 0.7 |
| Card | paper | 100 | 2 | 0.1 |
| Card | paper | 500 | 9.5 | 0.3 |
| Card | paper | 1000 | 20.1 | 0.6 |
| Input | paper | 100 | 2.7 | 0.1 |
| Input | paper | 500 | 14.7 | 0.3 |
| Input | paper | 1000 | 30.4 | 0.5 |
| Button | business | 100 | 3.4 | 0 |
| Button | business | 500 | 18.4 | 0.4 |
| Button | business | 1000 | 33.6 | 0.6 |
| Card | business | 100 | 2.2 | 0 |
| Card | business | 500 | 19.7 | 0.4 |
| Card | business | 1000 | 22.1 | 0.5 |
| Input | business | 100 | 3 | 0.1 |
| Input | business | 500 | 13.7 | 0.2 |
| Input | business | 1000 | 27.9 | 0.5 |

## Business grids

On a desktop, [enable large grids](?grids=1) and run the test. Each table holds up to 100,000 records in memory; scroll timing ends when the final row enters the DOM.

1,000 records**37.3 ms**: mount · 11 ms scroll · 21 DOM rows

10,000 records**21.1 ms**: mount · 7.8 ms scroll · 21 DOM rows

100,000 records**120.5 ms**: mount · 4.4 ms scroll · 21 DOM rows

## Release history

2026-12-22[JSON](https://www.goozz.io/benchmarks/0.36.1.json)

2026-12-20[JSON](https://www.goozz.io/benchmarks/0.31.0.json)

2026-12-20[JSON](https://www.goozz.io/benchmarks/0.30.0.json)

linux-dev · linux · arm64 · unknown · Chromium 161.0.8219.4 · 1280×900 headless

Accessibility & keyboard**0 violations**: Keyboard activation: passed

Server render (100 buttons)**1.66 ms**: Median of 7 warm runs

Heap delta after GC**329.4 kB**: Single run · not leak proof

WebGL spatial**44.44 ms**: 57 draw calls · 44330 tris

### Bundle sizes

| Asset | Minified | Gzip | Brotli |
|---|---|---|---|
| `Button` | 48.3 kB | 13.1 kB | 11.2 kB |
| `Card` | 40.5 kB | 10.3 kB | 8.8 kB |
| `Input` | 40.5 kB | 10.3 kB | 8.8 kB |
| `Knob` | 45.5 kB | 12.2 kB | 10.5 kB |
| `All` | 958.1 kB | 246.9 kB | 195.7 kB |
| `Styles` | 437.5 kB | 66.0 kB | 51.2 kB |

### Interaction to next animation callback

Hover**13.5 ms**

Click**10.5 ms**

Input**8 ms**

Drag**9.1 ms**

## Method

After one warm-up, each cell reports the median of three fresh React mounts through synchronous layout, then a CSS grid resize from 640 to 320 px (excluding paint). Paper uses its CSS skin. Frame intervals above 25 ms proxy missed frames at 60 Hz.

Run `pnpm benchmark` for the full production suite. Bundle sizes exclude React and React DOM. Compare timings on matching hardware only.

### Interaction samples

30Speed

Docs: https://www.goozz.io/docs/benchmarks/
