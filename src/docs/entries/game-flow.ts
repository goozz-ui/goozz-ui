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
      "description": "Switch tabs to try squad lobby, matchmaking, chat, menus, character and level select, save slots, tutorial and settings."
    }
  ],
  "usage": "import { ReadyCheck } from \"@/components/ui/game-flow\"\n\n<ReadyCheck ready={false} onReadyChange={ready => console.log(ready)} />",
  "props": [
    {
      "name": "className / rest props / ref",
      "type": "string / HTML attributes / ref",
      "description": "Every component: className is merged into its root element; other props, including ref, go to that root element.",
      "default": ""
    },
    {
      "name": "labels",
      "type": "Partial<XLabels>",
      "description": "Every component with built-in text. Override any string; each component exports its XLabels type and DEFAULT_X_LABELS (for example MainMenuLabels and DEFAULT_MAIN_MENU_LABELS).",
      "default": ""
    },
    {
      "name": "MainMenu / LevelSelect / CharacterSelect / TeamSelector: options / onSelect / selectedId",
      "type": "{ id, label, disabled?, detail? }[] / (id: string) => void / string",
      "description": "onSelect receives the chosen id. selectedId marks the pressed choice; the component keeps no selection state of its own.",
      "default": ""
    },
    {
      "name": "SettingsPanel: values / onValueChange",
      "type": "Record<string, boolean | number> / (key: string, value: boolean | number) => void",
      "description": "Replaces onChange.",
      "default": ""
    },
    {
      "name": "ReadyCheck: ready / onReadyChange",
      "type": "boolean / (ready: boolean) => void",
      "description": "All events are local. Supply authenticated actions, remote state, matchmaking, persistence and message moderation in your application. Replaces onChange.",
      "default": ""
    },
    {
      "name": "TutorialOverlay: index / onIndexChange",
      "type": "number / (index: number) => void",
      "description": "The current step is controlled by index. Replaces onStep.",
      "default": ""
    },
    {
      "name": "PartyPanel / KillFeed: aria-label",
      "type": "string",
      "description": "Native attribute on the list. Defaults to \"Party\" and \"Eliminations\".",
      "default": "Party / Eliminations"
    }
  ],
  "notes": [
    "All events are local. Supply authenticated actions, remote state, matchmaking, persistence and message moderation in your application."
  ]
};
