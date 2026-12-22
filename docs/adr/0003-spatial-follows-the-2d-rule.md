# 3. A Spatial component follows the 2D rule, depth included

Accepted, 2026-12-22 (0.34.1)

**Context.** Spatial Game Map built its search, chips and zoom keys from the kit's full-depth buttons and trays. They crowded each other and hid the places on the map. The 2D map draws them as thin pieces.

**Decision.** The 2D rule decides a Spatial piece's layout, outline and depth, not only its colours. What floats over content (a HUD) stands about 3px deep. The full block is for controls that stand alone.

**Consequences.** Controls carry the 2D names ("Zoom in", not "+"). A demo's board never passes through the stage's wall: a board that leans back stands further forward. See `src/spatial/PLAYBOOK.md`.
