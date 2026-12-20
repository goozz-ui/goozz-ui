import type { ComponentDoc } from "../content";

export const doc: ComponentDoc = {
  "slug": "game-input",
  "title": "Game controls",
  "file": "game-input",
  "description": "Unified keyboard, gamepad and touch controls. Drag the joystick, tap, hold or swipe, then select a key and press its replacement.",
  "extraFiles": [
    "button"
  ],
  "dependencies": [],
  "examples": [
    {
      "id": "game-input-demo",
      "description": "Unified keyboard, gamepad and touch controls. Drag the joystick, tap, hold or swipe, then select a key and press its replacement."
    }
  ],
  "usage": "import { DPad } from \"@/components/ui/game-input\"\n\n<DPad onDirection={direction => console.log(direction)} />",
  "props": [
    {
      "name": "onDirection",
      "type": "(direction: GameDirection) => void",
      "description": "Use useGameInput with a focusable root and a controlled key map. Remapping swaps duplicate bindings. InputMapper reserves Escape for back.",
      "default": ""
    },
    {"name":"onKeysChange","type":"(next: Record<GameAction, string>) => void","description":"InputMapper: called with the new key map after a rebind (renamed from onChange in 0.32.0)."},
    {"name":"labels","type":"Partial<VirtualJoystickLabels>","description":"VirtualJoystick: override the built-in accessible name (move)."},
    {"name":"className","type":"string","description":"Added to the root element of ControllerHint, KeyHint, InputMapper, DPad, VirtualJoystick and ActionButton. Other props spread onto that root."}
  ],
  "notes": [
    "Use useGameInput with a focusable root and a controlled key map. Remapping swaps duplicate bindings. InputMapper reserves Escape for back."
  ]
};
