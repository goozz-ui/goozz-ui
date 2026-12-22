# 4. One scene tree on desktop, in VR and in AR

Accepted, 2026-12-22 (0.34.1)

**Context.** `SpatialArPlacementRig` returned a different tree in AR. Entering AR mounted the scene again, and its invisible hit plane wrote depth and cut off the foot of a board.

**Decision.** The rig keeps one tree in every mode and changes only its properties. Helpers nobody sees do not write depth.

**Consequences.** State should survive entering AR. The behaviour proof of that is still to be written; `tests/spatial-boundary.test.mjs` holds the rig's source to it.
