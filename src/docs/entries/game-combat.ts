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
      "description": "Fight the Forest Guardian: a boss plate with phase marks, a player plate with shield and mana, ability tiles with key, cost and cooldown, floating damage and a combat log."
    }
  ],
  "usage": "import { HealthBar } from \"@/components/ui/game-combat\"\n\n<HealthBar value={65} max={100} />",
  "props": [
    {"name":"BossBar: icon","type":"ReactNode","description":"A portrait. It turns the bar into a boss plate with the name, phase marks and a notched bar. Without it BossBar stays a plain bar."},
    {"name":"TargetFrame: icon / level / shield / side / children","type":"ReactNode / number / number / \"enemy\" | \"ally\" / ReactNode","description":"side=\"ally\" makes the player's own plate. Children are extra bars, such as a mana ResourceBar."},
    {"name":"HealthBar: shield","type":"number","description":"Drawn as a striped length after the health. At a quarter or less the bar takes --gz-game-low."},
    {"name":"AbilityBar: abilities","type":"{ id, label, icon?, hotkey?, cost?, charges?, color?, remaining?, total?, disabled? }[]","description":"With an icon each ability is a square tile. total draws the cooldown as a sweep. hotkey is only a label: bind the key yourself. Set --gz-ability-size to change the tile size (60px)."},
    {"name":"DamageNumber: floating","type":"boolean","description":"Rises and fades once. Give each hit its own React key and place it over the target. With reduced motion it stays still, so remove it yourself."},
    {"name":"CombatLog: events","type":"(string | { text, icon? })[]","description":"Newest first or last, in the order you pass them."},
    {"name":"effect","type":"GameEffect","description":"Use damage, hit, health-loss, critical, flash, shake, xp, coin, loot, level, combo or rarity. Give each game event a unique React key."},
    {"name":"combo","type":"number","description":"Combo text grows to a maximum of 1.5em."},
    {"name":"lowPower","type":"boolean","description":"Suppress decorative animation and vibration but keep text and audio."},
    {"name":"haptics","type":"boolean","description":"Opt into one short vibration on supported devices."},
    {"name":"className","type":"string","description":"Added to the root element of every component (on HealthBar and ShieldBar it goes to the inner bar)."},
    {"name":"...props","type":"ComponentProps of the root element","description":"Every component forwards its remaining props and ref to the root element."},
    {"name":"labels","type":"Partial<XLabels>","default":"English","description":"BossBar: phase. Cooldown: ready. AbilityBar: seconds. DamageNumber: critical. AmmoCounter: reload, reloading. RespawnTimer: respawn, respawnIn."},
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
