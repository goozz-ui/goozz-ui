# Benchmarks

Reproducible performance suite

Compare the same controls across four materials. Local runs stay in this browser; keep this tab visible during measurement. [Measure motion by profile →](https://www.goozz.io/docs/motion/#studio)

## Rendering on v0.31.0

Ready

### 500 buttons · median mount time

Lower is faster · synchronous React mount

plastic13.2 ms

glass12.6 ms

paper12.3 ms

business13.5 ms

**60 FPS**: during button transform

**0 / 60**: frames over 25 ms

**All component timings (36 rows)**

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

On a desktop, [enable large grids](?grids=1) and run the test. Each table holds up to 100,000 records in memory; scroll timing ends when the final row enters the DOM.

1,000 records**7.3 ms**: mount · 29.8 ms scroll · 21 DOM rows

10,000 records**17.1 ms**: mount · 18.5 ms scroll · 21 DOM rows

100,000 records**172.2 ms**: mount · 17.6 ms scroll · 21 DOM rows

## Release history

2026-12-20[JSON](https://www.goozz.io/benchmarks/0.31.0.json)

2026-12-20[JSON](https://www.goozz.io/benchmarks/0.30.0.json)

gumpbox-dev · darwin · arm64 · Apple M3 Max (Virtual) · Chromium 161.0.8219.4 · 1280×900 headless

Accessibility & keyboard**0 violations**: Keyboard activation: passed

Server render (100 buttons)**1.21 ms**: Median of 7 warm runs

Heap delta after GC**356.5 kB**: Single run · not leak proof

WebGL spatial**55 ms**: 57 draw calls · 44340 tris

### Bundle sizes

| Asset | Minified | Gzip | Brotli |
|---|---|---|---|
| `Button` | 47.3 kB | 12.8 kB | 10.9 kB |
| `Card` | 40.5 kB | 10.3 kB | 8.8 kB |
| `Input` | 40.5 kB | 10.3 kB | 8.8 kB |
| `Knob` | 45.7 kB | 12.3 kB | 10.5 kB |
| `All` | 832.5 kB | 216.4 kB | 172.3 kB |
| `Styles` | 402.1 kB | 60.0 kB | 46.7 kB |

### Interaction to next animation callback

Hover**17.2 ms**

Click**15.6 ms**

Input**9.7 ms**

Drag**11.4 ms**

## Method

After one warm-up, each cell reports the median of three fresh React mounts through synchronous layout, then a CSS grid resize from 640 to 320 px (excluding paint). Paper uses its CSS skin. Frame intervals above 25 ms proxy missed frames at 60 Hz.

Run `pnpm benchmark` for the full production suite. Bundle sizes exclude React and React DOM. Compare timings on matching hardware only.

### Interaction samples

30Speed

Docs: https://www.goozz.io/docs/benchmarks/
