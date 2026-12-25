# 11. Game controls are held, and one object holds them

Accepted, 2026-12-25

**Context.** All five keyboard games in Play listened to `keydown` themselves, because `useGameInput` only knows single presses. Each had its own version of the same faults: a Shift that stays down, a walk that goes on after the window loses focus, arrow keys that scroll the page. Understory also had its own stick, its own dialog and its own captions.

**Decision.**
- Two ways in, by what the action is. Menus and grids take one press at a time: `useGameInput`. Walking, running and aiming last while held: `useGameControls`.
- The held state is a plain object with no React and no DOM. A game loop reads it each frame, so walking never renders a component. Keys, mouse, gamepad and fingers all write to the same object.
- A binding is a code (`KeyW`, `Mouse2`, `Pad0`), the same one for the logic and for the hint on screen. `KeyHint` and `keyLabel` are the only place that turns a code into a word.
- Everything is let go on blur, on a hidden tab and when Cmd is released. Both Shifts go when a keyup says that no Shift is down.
- What stands over a photo or a 3D scene says so with `data-on-picture`. Loose words get an edge; raised blocks keep their own face.

**Consequences.** Understory and Honeyhill use the kit's controls. The other keyboard games still listen for themselves until someone works on them.
