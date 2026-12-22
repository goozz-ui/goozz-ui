# 2. JavaScript reads CSS values through the kit's helpers

Accepted, 2026-12-22 (0.34.1)

**Context.** The production build minifies `220ms` to `.22s` and `rgb(… / a)` to `#rrggbbaa`. Bare `parseFloat` readers then ran DataTable's row glide and `MotionNumber` for 0.22 ms, so neither was ever seen. In dev both looked right.

**Decision.** Read a duration with `motionMs()` (2D) or `parseMs` (3D), and a colour with `readCssVar` (3D). Never `parseFloat` a custom property that holds a time.

**Consequences.** Motion is checked on the built site, not in dev. `scripts/quality-lab.mjs` asserts the glide's duration there.
