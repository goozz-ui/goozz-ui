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
    }
  ],
  "notes": [
    "Use useGameInput with a focusable root and a controlled key map. Remapping swaps duplicate bindings. InputMapper reserves Escape for back."
  ]
};
