# Benchmarks

Compare the same controls across four materials. Local runs stay in this browser; keep this tab visible during measurement. [Measure motion by profile →](https://www.goozz.io/docs/motion/#studio)

## Rendering on v0.40.0

Ready

### 500 buttons · median mount time

Lower is faster · synchronous React mount

plastic32.2 ms

glass25.5 ms

paper26.6 ms

business26.4 ms

**60 FPS**: during button transform

**0 / 60**: frames over 25 ms

**All component timings (36 rows)**

| Control | Material | Count | Mount ms | Resize ms |
|---|---|---|---|---|
| Button | plastic | 100 | 10.2 | 0.2 |
| Button | plastic | 500 | 32.2 | 0.6 |
| Button | plastic | 1000 | 61.6 | 1.6 |
| Card | plastic | 100 | 4 | 0.2 |
| Card | plastic | 500 | 15.7 | 0.4 |
| Card | plastic | 1000 | 34.4 | 0.9 |
| Input | plastic | 100 | 5.9 | 0.1 |
| Input | plastic | 500 | 22.6 | 0.6 |
| Input | plastic | 1000 | 42.5 | 1.3 |
| Button | glass | 100 | 5.7 | 0.2 |
| Button | glass | 500 | 25.5 | 0.7 |
| Button | glass | 1000 | 69.5 | 1.4 |
| Card | glass | 100 | 4.1 | 0.1 |
| Card | glass | 500 | 15.6 | 0.5 |
| Card | glass | 1000 | 32.8 | 0.8 |
| Input | glass | 100 | 4.4 | 0.1 |
| Input | glass | 500 | 20 | 0.6 |
| Input | glass | 1000 | 46.8 | 0.9 |
| Button | paper | 100 | 6.4 | 0.1 |
| Button | paper | 500 | 26.6 | 0.5 |
| Button | paper | 1000 | 54.1 | 1.1 |
| Card | paper | 100 | 4 | 0.1 |
| Card | paper | 500 | 15 | 0.4 |
| Card | paper | 1000 | 44.4 | 1.1 |
| Input | paper | 100 | 5.9 | 0.2 |
| Input | paper | 500 | 27.3 | 0.5 |
| Input | paper | 1000 | 52.1 | 1.1 |
| Button | business | 100 | 5.5 | 0.1 |
| Button | business | 500 | 26.4 | 0.5 |
| Button | business | 1000 | 57.9 | 0.8 |
| Card | business | 100 | 3.7 | 0.1 |
| Card | business | 500 | 18.3 | 0.4 |
| Card | business | 1000 | 37.3 | 0.9 |
| Input | business | 100 | 4.7 | 0.1 |
| Input | business | 500 | 22.8 | 0.6 |
| Input | business | 1000 | 46.8 | 1 |

## Business grids

On a desktop, [enable large grids](?grids=1) and run the test. Each table holds up to 100,000 records in memory; scroll timing ends when the final row enters the DOM.

1,000 records**18.6 ms**: mount · 14.4 ms scroll · 21 DOM rows

10,000 records**23.2 ms**: mount · 10.4 ms scroll · 21 DOM rows

100,000 records**176.7 ms**: mount · 28.2 ms scroll · 21 DOM rows

## Sizes and checks on v0.40.0

Measured on 2026-12-24, [download the JSON](https://www.goozz.io/benchmarks/current.json). Only the newest release is shown here; past releases are in the [changelog](https://www.goozz.io/docs/changelog/).

cloud · linux · x64 · Intel(R) Xeon(R) Processor @ 2.30GHz · Chromium 159.0.8154.112 · 1280×900 headless

Accessibility & keyboard**0 violations**: Keyboard activation: passed

Server render (100 buttons)**5.38 ms**: Median of 7 warm runs

Heap delta after GC**324.5 kB**: Single run · not leak proof

WebGL spatial**139.99 ms**: 57 draw calls · 44330 tris

### Bundle sizes

| Asset | Minified | Gzip | Brotli |
|---|---|---|---|
| `Button` | 48.4 kB | 13.1 kB | 11.3 kB |
| `Card` | 40.5 kB | 10.3 kB | 8.8 kB |
| `Input` | 40.5 kB | 10.3 kB | 8.8 kB |
| `Knob` | 45.5 kB | 12.2 kB | 10.5 kB |
| `All` | 1024.1 kB | 263.9 kB | 208.3 kB |
| `Styles` | 473.4 kB | 72.0 kB | 55.3 kB |

### Interaction to next animation callback

Hover**13.1 ms**

Click**12.5 ms**

Input**6.5 ms**

Drag**2.9 ms**

## Method

After one warm-up, each cell reports the median of three fresh React mounts through synchronous layout, then a CSS grid resize from 640 to 320 px (excluding paint). Paper uses its CSS skin. Frame intervals above 25 ms proxy missed frames at 60 Hz.

Run `pnpm benchmark` for the full production suite. Bundle sizes exclude React and React DOM. Compare timings on matching hardware only.

### Interaction samples

30Speed

Docs: https://www.goozz.io/docs/benchmarks/
