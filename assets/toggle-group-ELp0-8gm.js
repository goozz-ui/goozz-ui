var e=`import * as React from "react";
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
`;export{e as default};