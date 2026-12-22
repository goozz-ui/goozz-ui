# 5. Goozz carries its own SSAO pass

Accepted, 2026-12-22 (0.34.0)

**Context.** three 0.188 removed `SSAOPass`. Our peer range is open (`three >=0.159`), so a fresh install could not build `@goozz-ui/ui/spatial`.

**Decision.** Keep our own pass in `src/spatial/ssao-pass.ts` instead of capping the peer range.

**Consequences.** Users may upgrade three freely, and we maintain the pass. 0.33 and older still break with three 0.188.
