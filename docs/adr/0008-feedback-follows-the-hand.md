# 8. Feedback follows the hand

Accepted, 2026-12-22

**Context.** Hover rules also matched after a tap, so pieces stayed raised on a touch screen. Pieces that rise on hover slipped out from under a pointer at their foot and flickered. Checkboxes, switches, radios and calendar days played their landing as a page or dialog opened. Several controls showed nothing until the press was released.

**Decision.**
- A hover look sits in `@media (hover: hover)`.
- The wall of a raised core control belongs to it: an `::after` reaches down by `--foot`, which grows with the wall on hover.
- A landing animation needs `data-acted`, which the component sets on the first change made by a hand. The rule reads it through `:where()`, so its weight in the cascade stays the same.
- Every core control has an `:active` look. A wall that changes height does so through `--drop`, so a material that draws its own shadow is left alone.

**Consequences.** `tests/core-feedback.test.mjs` fails on a loose hover rule, a control without a press or a landing without `data-acted`. A value changed by code alone lands without the animation. The Spatial controls keep the same `acted` state (ADR 3).
