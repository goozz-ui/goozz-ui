# 7. Targeted tests while working, the full suite at a release

Accepted, 2026-12-22

**Context.** The full gates (93 pointer proofs, XR, audits of 161 pages) take far longer than most changes, and starve each other when run side by side.

**Decision.** While working, run the tests, proofs and pages the diff touches, and name them in the PR. `pnpm release` runs its full set before it publishes.

**Consequences.** `SPATIAL_POINTER_ONLY` and `XR_ONLY` pick proofs and pages. Compare a failing proof with released `main` before blaming a change: on 2026-12-22 nine of ten failures were there too.
