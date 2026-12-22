# Toggle Group

A tray of keys: pressed keys stay pressed. Single or multiple choice, plus a standalone Toggle.

Docs: https://www.goozz.io/docs/components/toggle-group/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/toggle-group`

### Usage

```tsx
import { Toggle, ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| type | `single or multiple` | – | Choose exclusive or independent selection. |
| value / defaultValue | `string or string[]` | – | Use an array in multiple mode. |
| onValueChange | `(value) => void` | – | Handle an empty selection when toggled off. |
| Toggle · pending | `boolean` | – | Block interaction during an update. |
| Toggle · error | `boolean or string` | – | Mark a failed update. |
| Toggle · sound | `boolean` | – | Enable feedback inside the sound provider. |

### Example

```tsx
import { Toggle, ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { CloudRain } from "@goozz-ui/icons";

export default function ToggleGroupDemo() {
  return (
    <div className="grid justify-items-center gap-5">
      <ToggleGroup type="single" defaultValue="day" aria-label="Time of day">
        <ToggleGroupItem value="dawn">Dawn</ToggleGroupItem>
        <ToggleGroupItem value="day">Day</ToggleGroupItem>
        <ToggleGroupItem value="dusk">Dusk</ToggleGroupItem>
        <ToggleGroupItem value="night">Night</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="multiple" defaultValue={["chickens", "fish"]} aria-label="Show on map">
        <ToggleGroupItem value="chickens">Chickens</ToggleGroupItem>
        <ToggleGroupItem value="fish">Fish</ToggleGroupItem>
        <ToggleGroupItem value="friends">Friends</ToggleGroupItem>
      </ToggleGroup>
      <Toggle aria-label="Rain forecast"><CloudRain /> Rain forecast</Toggle>
    </div>
  );
}
```

### Source (components/ui/toggle-group.tsx)

```tsx
import * as React from "react";
import { ToggleGroup as ToggleGroupPrimitive, Toggle as TogglePrimitive } from "radix-ui";
import { cn } from "@/lib/utils";
import { useOptionalGoozzSound } from "./sound";

type ToggleProps = React.ComponentProps<typeof TogglePrimitive.Root> & {
  /** Blocks interaction with a busy indicator while an async action resolves. */
  pending?: boolean;
  /** Marks the control in an error state (danger rim + shake). A string is the tooltip. */
  error?: boolean | string;
  /** Play a tactile cue when toggled inside GoozzSoundProvider (default true). */
  sound?: boolean;
};

function Toggle({ className, pending = false, error = false, sound = true, disabled, onPressedChange, ...props }: ToggleProps) {
  const sfx = useOptionalGoozzSound();
  const hasError = Boolean(error);
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      data-pending={pending || undefined}
      data-error={hasError || undefined}
      aria-busy={pending || undefined}
      aria-invalid={hasError || undefined}
      title={typeof error === "string" ? error : props.title}
      disabled={disabled || pending}
      onPressedChange={(pressed) => {
        if (sound) sfx?.play(pressed ? "press" : "release");
        onPressedChange?.(pressed);
      }}
      className={cn("gz-toggle", className)}
      {...props}
    />
  );
}
function ToggleGroup({ className, ...props }: React.ComponentProps<typeof ToggleGroupPrimitive.Root>) {
  return <ToggleGroupPrimitive.Root data-slot="toggle-group" className={cn("gz-toggle-group", className)} {...props} />;
}
function ToggleGroupItem({ className, sound = true, onClick, ...props }: React.ComponentProps<typeof ToggleGroupPrimitive.Item> & Pick<ToggleProps, "sound">) {
  const sfx = useOptionalGoozzSound();
  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      className={cn("gz-toggle", className)}
      onClick={(e) => {
        if (sound) sfx?.play("press", e.currentTarget);
        onClick?.(e);
      }}
      {...props}
    />
  );
}

export { Toggle, ToggleGroup, ToggleGroupItem };
```

npm: `import { Toggle, ToggleGroup, ToggleGroupItem } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
