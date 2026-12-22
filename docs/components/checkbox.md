# Checkbox

Ticks with a little jelly wobble and a stamped check mark.

Docs: https://www.goozz.io/docs/components/checkbox/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/checkbox`

### Usage

```tsx
import { Checkbox } from "@/components/ui/checkbox"

<Checkbox defaultChecked />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| checked / defaultChecked | `boolean or indeterminate` | – | Use indeterminate for partially selected groups. |
| onCheckedChange | `(state) => void` | – | Handle both boolean and mixed states. |
| disabled | `boolean` | – | Prevent keyboard and pointer changes. |
| pending | `boolean` | – | Block interaction during an update. |
| error | `boolean or string` | – | Mark a failed update. |
| sound | `boolean` | – | Enable feedback inside the sound provider. |

### Example

```tsx
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export default function CheckboxDemo() {
  return (
    <div className="grid gap-3">
      <Label className="cursor-pointer"><Checkbox defaultChecked /> Water the seedlings</Label>
      <Label className="cursor-pointer"><Checkbox /> Let neighbours help with watering</Label>
      <Label><Checkbox disabled /> Unlocks at level 5</Label>
    </div>
  );
}
```

### Source (components/ui/checkbox.tsx)

```tsx
import * as React from "react";
import { Checkbox as CheckboxPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";
import { CheckGlyph } from "./glyphs";
import { useOptionalGoozzSound } from "./sound";

type CheckboxProps = React.ComponentProps<typeof CheckboxPrimitive.Root> & {
  /** Blocks interaction with a busy indicator while an async action resolves. */
  pending?: boolean;
  /** Marks the control in an error state (danger rim + shake). A string is the tooltip. */
  error?: boolean | string;
  /** Play a tactile cue when toggled inside GoozzSoundProvider (default true). */
  sound?: boolean;
};

function Checkbox({ className, pending = false, error = false, sound = true, disabled, onCheckedChange, ...props }: CheckboxProps) {
  const sfx = useOptionalGoozzSound();
  const hasError = Boolean(error);
  // the landing animation is for a hand's move, not for a control that is already on when it first shows
  const [acted, setActed] = React.useState(false);
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      data-acted={acted || undefined}
      data-pending={pending || undefined}
      data-error={hasError || undefined}
      aria-busy={pending || undefined}
      aria-invalid={hasError || undefined}
      title={typeof error === "string" ? error : props.title}
      disabled={disabled || pending}
      onCheckedChange={(checked) => {
        setActed(true);
        if (sound) sfx?.play(checked ? "press" : "release");
        onCheckedChange?.(checked);
      }}
      className={cn("gz-checkbox", className)}
      {...props}
    >
      <CheckboxPrimitive.Indicator data-slot="checkbox-indicator">
        <CheckGlyph />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
```

npm: `import { Checkbox } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
