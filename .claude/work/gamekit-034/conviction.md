# Conviction: Game Combat, Flow and Economy look like a real game

_Slug: gamekit-034 · Opened: 2026-12-22 · Owner confirmed: yes, 2026-12-22 ("go bruh! make this great!")_

## Goal
- Owner: "visually review the core components of game kit of the goozz, then show me what we can do for the next upgrade", then "go".
- Restated: carry out the four steps shown: fix, combat, flow and economy, prove it in a game.

## Non-negotiables
- New props are optional; code written for 0.33 compiles unchanged. No new dependencies, components, skins or 3D work.
- Styles ship in `components.css`; `docs.css` only sets demo scenes.
- "Go" covers building. Merge, publish and deploy need their own yes.

## Decisions
- Implemented inline by the main session: the owner's rule keeps UI scopes away from Haiku.
- Bloomguard keeps its own skill orbs, because they need drag-to-aim. Its hero plate is a TargetFrame.

## Outcome
- `wt/gamekit-fixes`: step 1, can ship alone as 0.33.2. `wt/gamekit-034`: steps 2 to 4, on top of it.
- Guards: `tests/game-css.test.mjs` (every class has a shipped style) and a `scripts/game-quality.mjs` block that removes the docs styles.
- Left: the 3D Item Card and Skill Tree keep the old layout. On a 390 px phone the Skill Tree zoom buttons cover one node until you pan.
- Found, not fixed here: three 0.188 removed SSAOPass, which `src/spatial/world-effects.tsx` imports.
