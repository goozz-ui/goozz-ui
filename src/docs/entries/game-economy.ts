import type { ComponentDoc } from "../content";

export const doc: ComponentDoc = {
  "slug": "game-economy",
  "title": "Trading and season rewards",
  "file": "game-economy",
  "description": "Split or drag stacks between two bags, compare upgrades, view item durability and loot weights, and claim seasonal rewards.",
  "extraFiles": [
    "button",
    "item-info",
    "game-core"
  ],
  "dependencies": [],
  "examples": [
    {
      "id": "game-economy-demo",
      "description": "Split or drag stacks between two bags, compare upgrades, view item durability and loot weights, and claim seasonal rewards."
    }
  ],
  "usage": "import { TradingPanel } from \"@/components/ui/game-economy\"\n\n<TradingPanel bags={[[null],[null]]} onChange={bags => console.log(bags)} />",
  "props": [
    {
      "name": "bags",
      "type": "TradeBags",
      "description": "Choose the source, quantity and destination with touch or keyboard. Drag moves the full stack. Incompatible merges leave both bags unchanged. Validate all transfers and reward claims on the server.",
      "default": ""
    }
  ],
  "notes": [
    "Choose the source, quantity and destination with touch or keyboard. Drag moves the full stack. Incompatible merges leave both bags unchanged. Validate all transfers and reward claims on the server."
  ]
};
