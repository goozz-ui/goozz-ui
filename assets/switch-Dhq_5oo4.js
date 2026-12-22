var e=`import * as React from "react";
import { Switch as SwitchPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";
import { useOptionalGoozzSound } from "./sound";

type SwitchProps = React.ComponentProps<typeof SwitchPrimitive.Root> & {
  /** Blocks interaction with a busy indicator while an async action resolves. */
  pending?: boolean;
  /** Marks the switch in an error state (danger rim + shake). */
  error?: boolean | string;
  /** Play a tactile cue when toggled inside GoozzSoundProvider (default true). */
  sound?: boolean;
};

function Switch({ className, pending = false, error = false, sound = true, disabled, onCheckedChange, ...props }: SwitchProps) {
  const sfx = useOptionalGoozzSound();
  const hasError = Boolean(error);
  // the landing animation is for a hand's move, not for a control that is already on when it first shows
  const [acted, setActed] = React.useState(false);
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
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
      className={cn("gz-switch", className)}
      {...props}
    >
      <SwitchPrimitive.Thumb data-slot="switch-thumb" className="gz-switch__thumb" />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
export type { SwitchProps };
`;export{e as default};