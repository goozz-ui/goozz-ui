# 1. A component's styles ship in `components.css`

Accepted, 2026-12-22 (0.34.0)

**Context.** The Game systems demos were styled by a `.gsys-demo` class in `docs.css`. The site looked right, while an app installing the kit got browser-default controls and could not see which team was selected.

**Decision.** Every look a component needs lives in `src/styles/components.css`. `docs.css` styles only the site around the demos.

**Consequences.** A demo shows what a user gets. `tests/game-css.test.mjs` guards it. Review a component without the docs' classes before judging its look.
