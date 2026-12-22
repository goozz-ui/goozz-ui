var e=`import * as React from "react";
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
`;export{e as default};