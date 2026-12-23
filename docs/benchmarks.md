# Benchmarks

Compare the same controls across four materials. Local runs stay in this browser; keep this tab visible during measurement. [Measure motion by profile →](https://www.goozz.io/docs/motion/#studio)

## Rendering on v0.38.1

Ready

### 500 buttons · median mount time

Lower is faster · synchronous React mount

plastic21.7 ms

glass17.8 ms

paper18.2 ms

business19.2 ms

**60.01 FPS**: during button transform

**0 / 60**: frames over 25 ms

**All component timings (36 rows)**

| Control | Material | Count | Mount ms | Resize ms |
|---|---|---|---|---|
| Button | plastic | 100 | 5.4 | 0.1 |
| Button | plastic | 500 | 21.7 | 0.5 |
| Button | plastic | 1000 | 39.3 | 1.3 |
| Card | plastic | 100 | 2.3 | 0.1 |
| Card | plastic | 500 | 10.6 | 0.3 |
| Card | plastic | 1000 | 25.2 | 0.7 |
| Input | plastic | 100 | 3.3 | 0.2 |
| Input | plastic | 500 | 14.3 | 0.4 |
| Input | plastic | 1000 | 34.7 | 0.6 |
| Button | glass | 100 | 3.9 | 0.1 |
| Button | glass | 500 | 17.8 | 0.7 |
| Button | glass | 1000 | 38.4 | 0.8 |
| Card | glass | 100 | 2.5 | 0.1 |
| Card | glass | 500 | 10.2 | 0.4 |
| Card | glass | 1000 | 22.5 | 0.7 |
| Input | glass | 100 | 3.1 | 0.1 |
| Input | glass | 500 | 15.9 | 0.5 |
| Input | glass | 1000 | 28.7 | 0.7 |
| Button | paper | 100 | 4 | 0.1 |
| Button | paper | 500 | 18.2 | 0.4 |
| Button | paper | 1000 | 38.8 | 0.9 |
| Card | paper | 100 | 2.4 | 0.1 |
| Card | paper | 500 | 11 | 0.3 |
| Card | paper | 1000 | 25.6 | 0.8 |
| Input | paper | 100 | 3.3 | 0.1 |
| Input | paper | 500 | 17.2 | 0.4 |
| Input | paper | 1000 | 35.7 | 0.8 |
| Button | business | 100 | 4.4 | 0.1 |
| Button | business | 500 | 19.2 | 0.4 |
| Button | business | 1000 | 41.2 | 0.7 |
| Card | business | 100 | 2.7 | 0.1 |
| Card | business | 500 | 12.1 | 0.3 |
| Card | business | 1000 | 26.2 | 0.6 |
| Input | business | 100 | 3.6 | 0.1 |
| Input | business | 500 | 16.1 | 0.3 |
| Input | business | 1000 | 33.4 | 0.7 |

## Business grids

On a desktop, [enable large grids](?grids=1) and run the test. Each table holds up to 100,000 records in memory; scroll timing ends when the final row enters the DOM.

1,000 records**31.2 ms**: mount · 19.8 ms scroll · 21 DOM rows

10,000 records**19.6 ms**: mount · 10.3 ms scroll · 21 DOM rows

100,000 records**99 ms**: mount · 12.3 ms scroll · 21 DOM rows

## Release history

2026-12-23[JSON](https://www.goozz.io/benchmarks/0.38.1.json)

2026-12-22[JSON](https://www.goozz.io/benchmarks/0.36.1.json)

2026-12-20[JSON](https://www.goozz.io/benchmarks/0.31.0.json)

2026-12-20[JSON](https://www.goozz.io/benchmarks/0.30.0.json)

linux-dev · linux · arm64 · unknown · Chromium 161.0.8219.4 · 1280×900 headless

Accessibility & keyboard**0 violations**: Keyboard activation: passed

Server render (100 buttons)**2.2 ms**: Median of 7 warm runs

Heap delta after GC**308.8 kB**: Single run · not leak proof

WebGL spatial**50 ms**: 57 draw calls · 44330 tris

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

Hover**12.5 ms**

Click**12.9 ms**

Input**9.1 ms**

Drag**9.3 ms**

## Method

After one warm-up, each cell reports the median of three fresh React mounts through synchronous layout, then a CSS grid resize from 640 to 320 px (excluding paint). Paper uses its CSS skin. Frame intervals above 25 ms proxy missed frames at 60 Hz.

Run `pnpm benchmark` for the full production suite. Bundle sizes exclude React and React DOM. Compare timings on matching hardware only.

### Interaction samples

30Speed

Docs: https://www.goozz.io/docs/benchmarks/
