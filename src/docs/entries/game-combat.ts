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
    {"name":"effect","type":"GameEffect","description":"Use damage, hit, health-loss, critical, flash, shake, xp, coin, loot, level, combo or rarity. Give each game event a unique React key."},
    {"name":"combo","type":"number","description":"Combo text grows to a maximum of 1.5em."},
    {"name":"lowPower","type":"boolean","description":"Suppress decorative animation and vibration but keep text and audio."},
    {"name":"haptics","type":"boolean","description":"Opt into one short vibration on supported devices."},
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
