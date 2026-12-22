# Radio Group

Marbles dropped into sunken cups. Works as plain rows or as choice cards.

Docs: https://www.goozz.io/docs/components/radio-group/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/radio-group`

### Usage

```tsx
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| value / defaultValue | `string` | – | Choose a RadioGroupItem by value. |
| onValueChange | `(value: string) => void` | – | Handle selection by mouse or keyboard. |
| orientation | `horizontal or vertical` | – | Match arrow navigation to the visual layout. |
| RadioGroupItem · pending | `boolean` | – | Block interaction during an update. |
| RadioGroupItem · error | `boolean or string` | – | Mark a failed update. |
| RadioGroupItem · sound | `boolean` | – | Enable feedback inside the sound provider. |

### Example

```tsx
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="normal" aria-label="Difficulty">
      <Label className="cursor-pointer"><RadioGroupItem value="relaxed" /> Relaxed: crops never wilt</Label>
      <Label className="cursor-pointer"><RadioGroupItem value="normal" /> Normal</Label>
      <Label className="cursor-pointer"><RadioGroupItem value="busy" /> Busy farmer: more orders, more weather</Label>
    </RadioGroup>
  );
}
```

### Source (components/ui/radio-group.tsx)

```tsx
import * as React from "react";
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";
import { useOptionalGoozzSound } from "./sound";

function RadioGroup({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return <RadioGroupPrimitive.Root data-slot="radio-group" className={cn("grid gap-3", className)} {...props} />;
}
type RadioGroupItemProps = React.ComponentProps<typeof RadioGroupPrimitive.Item> & {
  /** Blocks interaction with a busy indicator while an async action resolves. */
  pending?: boolean;
  /** Marks the control in an error state (danger rim + shake). A string is the tooltip. */
  error?: boolean | string;
  /** Play a tactile cue when toggled inside GoozzSoundProvider (default true). */
  sound?: boolean;
};

function RadioGroupItem({ className, pending = false, error = false, sound = true, disabled, onClick, ...props }: RadioGroupItemProps) {
  const sfx = useOptionalGoozzSound();
  const hasError = Boolean(error);
  // the landing animation is for a hand's move, not for the option that is already chosen when it first shows
  const [acted, setActed] = React.useState(false);
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      data-acted={acted || undefined}
      data-pending={pending || undefined}
      data-error={hasError || undefined}
      aria-busy={pending || undefined}
      aria-invalid={hasError || undefined}
      title={typeof error === "string" ? error : props.title}
      disabled={disabled || pending}
      onClick={(event) => {
        setActed(true);
        if (sound) sfx?.play("press");
        onClick?.(event);
      }}
      className={cn("gz-radio", className)}
      {...props}
    >
      <RadioGroupPrimitive.Indicator data-slot="radio-group-indicator">
        <span className="gz-radio__dot" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
}

export { RadioGroup, RadioGroupItem };
```

npm: `import { RadioGroup, RadioGroupItem } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
