var e=`import * as React from "react";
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
`;export{e as default};