var e=`import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { useOptionalGoozzSound } from "./sound";

const buttonVariants = cva("gz-button", {
  variants: {
    variant: {
      default: "gz-button--primary",
      secondary: "gz-button--secondary",
      success: "gz-button--success",
      reward: "gz-button--reward",
      outline: "gz-button--outline",
      ghost: "gz-button--ghost",
      destructive: "gz-button--destructive",
    },
    size: {
      default: "",
      sm: "gz-button--sm",
      lg: "gz-button--lg",
      icon: "gz-button--icon",
      "icon-sm": "gz-button--icon gz-button--sm",
    },
  },
  defaultVariants: { variant: "default", size: "default" },
});

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    /** Shows a spinner and blocks clicks while true. */
    loading?: boolean;
    /** Alias for \`loading\` (shared across simulation/game controls). */
    pending?: boolean;
    /** Marks the control as failed / invalid with a danger ring and optional tooltip/title hint. */
    error?: boolean | string;
    /** Play the Goozz press sound cue when mounted inside GoozzSoundProvider (default true). */
    sound?: boolean;
  };

function blockActivation(event: React.SyntheticEvent) {
  event.preventDefault();
  event.stopPropagation();
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button({ className, variant, size, asChild = false, loading = false, pending = false, error = false, sound = true, disabled, onPointerDown, onKeyDown, children, ...props }, ref) {
  const Comp = asChild ? Slot.Root : "button";
  const sfx = useOptionalGoozzSound();
  const busy = loading || pending;
  const blocked = disabled || busy;
  const hasError = Boolean(error);
  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (sound && !disabled && !busy && e.button === 0) sfx?.play("press", e.currentTarget);
    onPointerDown?.(e);
  };
  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (sound && !disabled && !busy && (e.key === "Enter" || e.key === " ")) sfx?.play("press", e.currentTarget);
    onKeyDown?.(e);
  };
  return (
    <Comp ref={ref}
      data-slot="button"
      data-loading={busy || undefined}
      data-pending={busy || undefined}
      data-error={hasError || undefined}
      aria-busy={busy || undefined}
      aria-invalid={hasError || undefined}
      title={typeof error === "string" ? error : props.title}
      disabled={blocked}
      onPointerDown={handlePointerDown}
      onKeyDown={handleKeyDown}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
      {...(asChild && blocked && {
        "aria-disabled": true,
        tabIndex: -1,
        onClickCapture: blockActivation,
        onAuxClickCapture: blockActivation,
        onKeyDownCapture: (event: React.KeyboardEvent) => {
          if (event.key === "Enter" || event.key === " ") blockActivation(event);
        },
      })}
    >
      {asChild ? (
        blocked && React.isValidElement<React.ComponentProps<"a">>(children) && children.type === "a"
          ? React.cloneElement(children, { href: undefined, role: children.props.role ?? "link", tabIndex: -1 })
          : children
      ) : (
        <>
          {busy && <span className="gz-spinner" aria-hidden />}
          {children}
        </>
      )}
    </Comp>
  );
});

export { Button, buttonVariants };
`;export{e as default};