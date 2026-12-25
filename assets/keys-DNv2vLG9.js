var e=`/** Names of keys, mouse buttons and gamepad buttons, by the code a binding uses. */
const NAMES: Record<string, string> = {
  Space: "Space", Enter: "Enter", Escape: "Esc", Backspace: "⌫", Tab: "Tab", CapsLock: "Caps",
  ArrowUp: "↑", ArrowDown: "↓", ArrowLeft: "←", ArrowRight: "→",
  Minus: "-", Equal: "=", BracketLeft: "[", BracketRight: "]", Semicolon: ";", Quote: "'", Comma: ",", Period: ".", Slash: "/", Backslash: "\\\\", Backquote: "\`",
  Mouse0: "Left click", Mouse1: "Middle click", Mouse2: "Right click",
};
const PAD = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "L3", "R3", "↑", "↓", "←", "→"];

/** "KeyW" → "W", "ShiftLeft" → "Shift", "Mouse2" → "Right click", "Pad0" → "A". Anything else is returned as it is. */
export function keyLabel(code: string): string {
  const pad = /^Pad(\\d+)$/.exec(code);
  if (pad) return PAD[Number(pad[1])] ?? code;
  return NAMES[code] ?? code.replace(/^(Key|Digit)(?=.)/, "").replace(/^Numpad(?=.)/, "Num ").replace(/^Control(Left|Right)$/, "Ctrl").replace(/^(Shift|Alt|Meta)(Left|Right)$/, "$1");
}
`;export{e as default};