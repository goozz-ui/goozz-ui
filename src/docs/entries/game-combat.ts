import type { ComponentDoc } from "../content";

export const doc: ComponentDoc = {
  "slug": "game-combat",
  "title": "Combat HUD",
  "file": "game-combat",
  "description": "Health, shield, resources, boss phases, abilities, cooldowns, targets, ammo, respawn, combat history and one-shot GameFX.",
  "extraFiles": [
    "button",
    "game-core",
    "motion",
    "sound"
  ],
  "dependencies": [],
  "examples": [
    {
      "id": "game-combat-demo",
      "description": "Health, shield, resources, boss phases, abilities, cooldowns, targets, ammo, respawn, combat history and one-shot GameFX."
    }
  ],
  "usage": "import { HealthBar } from \"@/components/ui/game-combat\"\n\n<HealthBar value={65} max={100} />",
  "props": [
    {
      "name": "value",
      "type": "number",
      "description": "Pass remaining and total cooldown time in milliseconds. Key GameFX by event ID. Haptics are opt-in. Low power mode suppresses decorative motion.",
      "default": ""
    }
  ],
  "notes": [
    "Pass remaining and total cooldown time in milliseconds. Key GameFX by event ID. Haptics are opt-in. Low power mode suppresses decorative motion."
  ]
};
