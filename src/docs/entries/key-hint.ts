import type { ComponentDoc } from "../content";

export const doc: ComponentDoc = {
  slug: "key-hint",
  title: "Key Hint",
  file: "key-hint",
  extraFiles: ["lib/keys"],
  dependencies: [],
  description: "A key as it is printed on the keyboard, the mouse or the gamepad.",
  examples: [{ id: "key-hint-demo" }],
  usage: `import { KeyHint } from "@/components/ui/key-hint"\n\n<KeyHint code="ShiftLeft" /> to run`,
  props: [
    { name: "code", type: "string", description: 'A `KeyboardEvent.code` ("KeyE", "ShiftLeft"), "Mouse0" to "Mouse2", or "Pad0" to "Pad15". Any other text is shown as it is.' },
    { name: "children", type: "ReactNode", description: "Shown in place of the name, for a word in another language or an icon." },
    { name: "...props", type: "React.ComponentProps<\"kbd\">", description: "Passed to the kbd element." },
  ],
  notes: [
    "`keyLabel(code)` gives the name alone.",
    "Letters are named by their place on a US keyboard, because that is what a code is. On a French keyboard KeyW is the key marked Z.",
  ],
};
