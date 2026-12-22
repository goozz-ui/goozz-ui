import type { ComponentDoc } from "../content";

export const doc: ComponentDoc = {
  "slug": "game-economy",
  "title": "Trading and season rewards",
  "file": "game-economy",
  "description": "Split or drag stacks between two bags, compare upgrades, view item durability and loot weights, and claim seasonal rewards.",
  "extraFiles": [
    "button",
    "input",
    "item-info",
    "game-core"
  ],
  "dependencies": [
    "@goozz-ui/icons"
  ],
  "examples": [
    {
      "id": "game-economy-demo",
      "description": "Click or drag stacks between Bag and Chest, upgrade the blade to level up, inspect drop rates and claim season rewards."
    }
  ],
  "usage": "import { TradingPanel } from \"@/components/ui/game-economy\"\n\n<TradingPanel bags={[[null],[null]]} onBagsChange={bags => console.log(bags)} />",
  "props": [
    {"name":"progress","type":"number","description":"BattlePass: how far the player is from level to the next one, 0 to 1. It fills the line between the two."},
    {"name":"entries","type":"{ name, weight, icon?, rarity? }[]","description":"LootTable: the chance is worked out from the weights and drawn behind each row."},
    {"name":"season","type":"string","description":"Accessible label for the current BattlePass reward list."},
    {"name":"rewards","type":"{ name, level, claimed, icon?, rarity? }[]","description":"Use one entry per level and update claimed after confirmation. rarity colours the tile border; without an icon the tile shows a gift."},
    {"name":"onClaim","type":"(level:number) => void","description":"Request the reward for an unlocked level."},
    {"name":"durability","type":"number","description":"Remaining equipment durability from 0 to 100."},
    {
      "name": "bags",
      "type": "TradeBags",
      "description": "Choose the source, quantity and destination with touch or keyboard. Drag moves the full stack. Incompatible merges leave both bags unchanged. Validate all transfers and reward claims on the server. Controlled only: pass bags and update it in onBagsChange.",
      "default": ""
    },
    {"name":"onBagsChange","type":"(next: TradeBags) => void","description":"TradingPanel: called with the new bags after a transfer (renamed from onChange in 0.32.0)."},
    {"name":"labels","type":"Partial<TradingPanelLabels> | Partial<ItemUpgradeLabels> | Partial<BattlePassLabels>","description":"Override built-in text. TradingPanel, ItemUpgrade and BattlePass each take their own label keys (see the exported *Labels types)."},
    {"name":"className","type":"string","description":"Added to the root element of TradingPanel, ItemUpgrade, LootTable and BattlePass. Other props spread onto that root."}
  ],
  "notes": [
    "Choose the source, quantity and destination with touch or keyboard. Drag moves the full stack. Incompatible merges leave both bags unchanged. Validate all transfers and reward claims on the server."
  ]
};
