import type { ComponentDoc } from "../content";

export const doc: ComponentDoc = {
  "slug": "game-flow",
  "title": "Game flow and multiplayer",
  "file": "game-flow",
  "description": "Local lobby, team and ready controls, chat, friends, menus, character and level selection, tutorials, saves and results.",
  "extraFiles": [
    "button",
    "input",
    "game-core"
  ],
  "dependencies": [],
  "examples": [
    {
      "id": "game-flow-demo",
      "description": "Local lobby, team and ready controls, chat, friends, menus, character and level selection, tutorials, saves and results."
    }
  ],
  "usage": "import { ReadyCheck } from \"@/components/ui/game-flow\"\n\n<ReadyCheck ready={false} onChange={ready => console.log(ready)} />",
  "props": [
    {
      "name": "onChange",
      "type": "(ready: boolean) => void",
      "description": "All events are local. Supply authenticated actions, remote state, matchmaking, persistence and message moderation in your application.",
      "default": ""
    }
  ],
  "notes": [
    "All events are local. Supply authenticated actions, remote state, matchmaking, persistence and message moderation in your application."
  ]
};
