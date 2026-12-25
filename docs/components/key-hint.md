# Key Hint

A key as it is printed on the keyboard, the mouse or the gamepad.

Docs: https://www.goozz.io/docs/components/key-hint/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/key-hint`

### Usage

```tsx
import { KeyHint } from "@/components/ui/key-hint"

<KeyHint code="ShiftLeft" /> to run
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| code | `string` | – | A `KeyboardEvent.code` ("KeyE", "ShiftLeft"), "Mouse0" to "Mouse2", or "Pad0" to "Pad15". Any other text is shown as it is. |
| children | `ReactNode` | – | Shown in place of the name, for a word in another language or an icon. |
| ...props | `React.ComponentProps<"kbd">` | – | Passed to the kbd element. |

`keyLabel(code)` gives the name alone.

Letters are named by their place on a US keyboard, because that is what a code is. On a French keyboard KeyW is the key marked Z.

### Example

```tsx
import { KeyHint } from "@/components/ui/key-hint";

export default function Demo() {
  return (
    <dl className="grid grid-cols-[auto_auto] items-center gap-x-6 gap-y-3 text-sm">
      <dt className="flex gap-1">{["KeyW", "KeyA", "KeyS", "KeyD"].map((code) => <KeyHint key={code} code={code} />)}</dt><dd className="m-0">Walk</dd>
      <dt><KeyHint code="ShiftLeft" /></dt><dd className="m-0">Run</dd>
      <dt><KeyHint code="Mouse2" /></dt><dd className="m-0">Aim</dd>
      <dt className="flex items-center gap-1"><KeyHint code="Pad2" /> <span className="text-[var(--gz-text-muted)]">or</span> <KeyHint code="Pad7" /></dt><dd className="m-0">Use, on a gamepad</dd>
    </dl>
  );
}
```

### Source (components/ui/key-hint.tsx)

```tsx
import * as React from "react";
import { keyLabel } from "@/lib/keys";
import { cn } from "@/lib/utils";

export type KeyHintProps = React.ComponentProps<"kbd"> & {
  /** A `KeyboardEvent.code` ("KeyE", "ShiftLeft"), "Mouse0" to "Mouse2", "Pad0" to "Pad15", or the text to show. */
  code: string;
};

/** A key as it is printed on the keyboard, the mouse or the gamepad. */
export function KeyHint({ code, className, children, ...props }: KeyHintProps) {
  return <kbd data-slot="key-hint" className={cn("gz-game-key", className)} {...props}>{children ?? keyLabel(code)}</kbd>;
}
```

npm: `import { KeyHint } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
