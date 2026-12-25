import type { ComponentDoc } from "../content";

export const doc: ComponentDoc = {
  "slug": "game-input",
  "title": "Game controls",
  "file": "game-input",
  "description": "Keyboard, mouse, gamepad and touch controls: held ones for walking and running, single presses for menus, and keys the player can change.",
  "extraFiles": ["button", "key-hint", "lib/game-controls", "lib/keys"],
  "dependencies": [],
  "examples": [
    {
      "id": "game-controls-demo",
      "title": "Held controls",
      "description": "Click the field and walk with the keys, or use the stick. Push the stick past its edge to run."
    },
    {
      "id": "game-input-demo",
      "title": "Single presses",
      "description": "Drag the virtual joystick, press the D-pad, tap/hold/swipe Action, or click any key binding to remap it."
    }
  ],
  "usage": `import { defaultGameBindings, useGameControls, VirtualJoystick, ActionButton } from "@/components/ui/game-input"

const bindings = { ...defaultGameBindings, lamp: ["KeyF", "Pad3"] }

// The object never changes and never renders: read it in your game loop.
const controls = useGameControls(bindings, {
  enabled: !menuOpen,
  onAction: (action, pressed) => pressed && action === "lamp" && toggleLamp(),
})
useFrame((_, dt) => {
  const { x, y } = controls.move()
  walk(x, y, controls.held("run") ? 5 : 1.6, dt)
})

// Fingers feed the same controls.
<VirtualJoystick floating runAt={1.4} onMove={(x, y, run) => {
  controls.stick(x, y)
  if (run) controls.press("run")
  else controls.release("run")
}} />
<ActionButton onPress={() => controls.press("jump")} onRelease={() => controls.release("jump")}>Jump</ActionButton>`,
  "props": [
    {"name":"useGameControls(bindings, options)","type":"GameControls","description":"Controls that are held. `move()` and `look()` give a direction, `held(action)` a boolean, `press`, `release` and `stick` take on-screen buttons. Keep `bindings` the same object between renders."},
    {"name":"bindings","type":"Record<string, string[]>","default":"defaultGameBindings","description":"Your own action names, each with its codes: `KeyboardEvent.code`, \"Mouse0\" to \"Mouse2\", \"Pad0\" to \"Pad15\". `up`, `down`, `left` and `right` are what `move()` reads."},
    {"name":"options.enabled","type":"boolean","default":"true","description":"Off while a menu is open. Everything held is let go."},
    {"name":"options.root","type":"RefObject<HTMLElement>","description":"Only take presses that start inside this element. Default: the whole window."},
    {"name":"options.onAction","type":"(action, pressed) => void","description":"Called once when an action starts and once when it ends."},
    {"name":"useInputDevice()","type":"\"keyboard\" | \"touch\" | \"pad\"","description":"What the player used last."},
    {"name":"VirtualJoystick · onMove","type":"(x, y, run) => void","description":"x right and y down, length 0 to 1."},
    {"name":"VirtualJoystick · floating / deadZone / runAt","type":"boolean / number / number","description":"`floating` puts the middle where the thumb lands. `deadZone` is the part of the radius that does nothing. Past `runAt` radii, `run` is true."},
    {"name":"ActionButton · onPress / onRelease","type":"() => void","description":"The moment it goes down and the moment it is let go, also when the finger, the focus or the window is lost."},
    {"name":"ActionButton · onAction / onHold / onSwipe","type":"() => void / () => void / (direction) => void","description":"A tap, half a second down, or a swipe."},
    {
      "name": "DPad · onDirection",
      "type": "(direction: GameDirection) => void",
      "description": "Called once for each press of an arrow.",
      "default": ""
    },
    {"name":"onKeysChange","type":"(next: Record<GameAction, string>) => void","description":"InputMapper: called with the new key map after a rebind (renamed from onChange in 0.32.0)."},
    {"name":"labels","type":"Partial<VirtualJoystickLabels>","description":"VirtualJoystick: override the built-in accessible name (move)."},
    {"name":"className","type":"string","description":"Added to the root element of ControllerHint, KeyHint, InputMapper, DPad, VirtualJoystick and ActionButton. Other props spread onto that root."}
  ],
  "notes": [
    "Walking, running and aiming are held: use useGameControls. Menus, grids and dialogs take one press at a time: use useGameInput.",
    "Held keys are let go when the window loses focus, when the tab is hidden and when Cmd is released, so nobody keeps running on their own.",
    "`createGameControls` and `connectGameControls` do the same without React.",
    "Use useGameInput with a focusable root and a controlled key map. Remapping swaps duplicate bindings. InputMapper reserves Escape for back."
  ]
};
