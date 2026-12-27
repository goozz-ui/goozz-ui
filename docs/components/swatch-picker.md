# Swatch Picker

Pick one colour from a small set, such as a wall colour in a game or a colour of a product.

Docs: https://www.goozz.io/docs/components/swatch-picker/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/swatch-picker`

### Usage

```tsx
import { SwatchPicker } from "@/components/ui/swatch-picker"

<SwatchPicker aria-label="Wall colour" colors={[{ color: "#dcae5c", label: "Ochre" }]} onValueChange={setWall} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| colors | `Swatch[]` | – | color (any CSS colour, also the value), label, and optionally disabled. |
| value / defaultValue | `string \| null` | – | The chosen colour, or null. |
| onValueChange | `(color: string) => void` | – | Another colour was chosen. |

Name it with aria-label or aria-labelledby. Each colour is read by its label.

Arrow keys move between the colours. Pressing the chosen colour keeps it.

### Example

```tsx
import { useState } from "react";
import { SwatchPicker } from "@/components/ui/swatch-picker";

const WALLS = [
  { color: "#dcae5c", label: "Ochre" },
  { color: "#d08a6c", label: "Terracotta" },
  { color: "#dba49b", label: "Rose" },
  { color: "#ecdfc2", label: "Lime" },
  { color: "#93b39a", label: "Jade" },
  { color: "#9db7c4", label: "Sky", disabled: true },
];

export default function SwatchPickerDemo() {
  const [wall, setWall] = useState("#dcae5c");
  return (
    <div className="grid justify-items-center gap-4">
      <SwatchPicker aria-label="Wall colour" colors={WALLS} value={wall} onValueChange={setWall} />
      <p role="status">{WALLS.find((w) => w.color === wall)?.label} walls</p>
    </div>
  );
}
```

### Source (components/ui/swatch-picker.tsx)

```tsx
import * as React from "react";
import { cn } from "@/lib/utils";
import { useControllable } from "@/lib/controllable";
import { ToggleGroup, ToggleGroupItem } from "./toggle-group";

export type Swatch = {
  /** Any CSS colour. It is also the value. */
  color: string;
  /** Name for screen readers and the tooltip. */
  label: string;
  disabled?: boolean;
};

type SwatchPickerProps = Omit<React.ComponentProps<"div">, "onChange" | "defaultValue" | "children" | "dir"> & {
  colors: readonly Swatch[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (color: string) => void;
  dir?: "ltr" | "rtl";
};

/** Pick one colour from a small set. Name it with aria-label or aria-labelledby. */
function SwatchPicker({ colors, value: valueProp, defaultValue = null, onValueChange, className, ...props }: SwatchPickerProps) {
  const [value, setValue] = useControllable<string | null>(valueProp, defaultValue, onValueChange as (v: string | null) => void);
  return (
    <ToggleGroup type="single" value={value ?? ""} onValueChange={(next: string) => next && setValue(next)} className={cn("gz-swatches", className)} {...props} data-slot="swatch-picker">
      {colors.map(({ color, label, disabled }) => (
        <ToggleGroupItem key={color} value={color} aria-label={label} title={label} disabled={disabled} className="gz-swatch">
          <i style={{ background: color }} />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

export { SwatchPicker };
export type { SwatchPickerProps };
```

npm: `import { SwatchPicker } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { Swatch } from "@goozz-ui/ui"`
