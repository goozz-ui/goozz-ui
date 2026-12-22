# Button

A chunky pressable block. It lifts on hover and sinks into its own wall when pressed.

Docs: https://www.goozz.io/docs/components/button/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/button`

### Usage

```tsx
import { Button } from "@/components/ui/button"

<Button variant="reward">Claim reward</Button>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| variant | `"default" \| "primary" \| "secondary" \| "success" \| "reward" \| "outline" \| "ghost" \| "destructive"` | `"default"` | Face and wall colours, from the active palette. `primary` is the same face as `default`. |
| size | `"default" \| "md" \| "sm" \| "lg" \| "icon" \| "icon-sm"` | `"default"` | Every size keeps a 44 px touch target or more. `md` is the same as `default`. |
| pending | `boolean` | `false` | Spinner in place of the label, aria-busy, disabled while true. The width does not change. |
| error | `boolean \| string` | `false` | Danger ring; a string is the tooltip. |
| sound | `boolean` | `true` | Press cue inside the sound provider. |
| asChild | `boolean` | `false` | Render the child element (for example a link) with button styling. |

### Example

```tsx
import { Button } from "@/components/ui/button";

export default function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-3">
      <Button>Harvest</Button>
      <Button variant="secondary">Later</Button>
      <Button variant="success">Done</Button>
      <Button variant="reward">Claim reward</Button>
      <Button variant="outline">Details</Button>
      <Button variant="ghost">Skip</Button>
      <Button variant="destructive">Remove</Button>
    </div>
  );
}
```

### Source (components/ui/button.tsx)

```tsx
import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { useOptionalGoozzSound } from "./sound";

const buttonVariants = cva("gz-button", {
  variants: {
    variant: {
      default: "gz-button--primary",
      primary: "gz-button--primary",
      secondary: "gz-button--secondary",
      success: "gz-button--success",
      reward: "gz-button--reward",
      outline: "gz-button--outline",
      ghost: "gz-button--ghost",
      destructive: "gz-button--destructive",
    },
    size: {
      default: "",
      md: "",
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
    /** Shows a spinner in place of the label and blocks clicks while true. The button keeps its width, whatever the label says meanwhile. */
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

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button({ className, variant, size, asChild = false, pending = false, error = false, sound = true, disabled, onPointerDown, onKeyDown, children, ...props }, ref) {
  const Comp = asChild ? Slot.Root : "button";
  const sfx = useOptionalGoozzSound();
  const busy = pending;
  const blocked = disabled || busy;
  const hasError = Boolean(error);
  // a disabled button drops the keyboard focus: give it back when the work ends, unless it has gone elsewhere
  const node = React.useRef<HTMLButtonElement>(null);
  React.useImperativeHandle(ref, () => node.current!, []);
  const held = React.useRef(false);
  React.useLayoutEffect(() => {
    if (busy) held.current = document.activeElement === node.current;
    else if (held.current) {
      held.current = false;
      if (document.activeElement === document.body) node.current?.focus({ preventScroll: true });
    }
  }, [busy]);
  // read while the old label is still on the page: a label that changes with `pending` would move what stands beside it
  const width = React.useMemo(() => (busy && node.current ? getComputedStyle(node.current).width : undefined), [busy]);
  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (sound && !disabled && !busy && e.button === 0) sfx?.play("press", e.currentTarget);
    onPointerDown?.(e);
  };
  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (sound && !disabled && !busy && (e.key === "Enter" || e.key === " ")) sfx?.play("press", e.currentTarget);
    onKeyDown?.(e);
  };
  return (
    <Comp ref={node}
      data-slot="button"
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
      style={width ? { ...props.style, width } : props.style}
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
export type { ButtonProps };
```

npm: `import { Button, buttonVariants } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
