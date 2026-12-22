var e=`import * as React from "react";
import { Check, Copy } from "@goozz-ui/icons";
import { Button, type ButtonProps } from "./button";

export type CopyButtonLabels = { copy: string; copied: string; failed: string };
export const DEFAULT_COPY_BUTTON_LABELS: CopyButtonLabels = { copy: "Copy", copied: "Copied", failed: "Could not copy" };

type CopyButtonProps = Omit<ButtonProps, "value" | "asChild" | "error" | "pending"> & {
  /** The text that goes to the clipboard. */
  value: string;
  /** Built-in strings (localisation). */
  labels?: Partial<CopyButtonLabels>;
};

/** Copies a text and says so. With children it is a button with a label, without them an icon. */
const CopyButton = React.forwardRef<HTMLButtonElement, CopyButtonProps>(function CopyButton(
  { value, labels, variant = "outline", size, onClick, children, ...props }, ref,
) {
  const L = { ...DEFAULT_COPY_BUTTON_LABELS, ...labels };
  const [state, setState] = React.useState<"idle" | "copied" | "failed">("idle");
  React.useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(timer);
  }, [state]);
  return (
    <>
      <Button
        ref={ref}
        type="button"
        variant={variant}
        size={size ?? (children ? "sm" : "icon-sm")}
        aria-label={children ? undefined : L.copy}
        data-copied={state === "copied" || undefined}
        error={state === "failed" && L.failed}
        onClick={async (e) => {
          onClick?.(e);
          if (e.defaultPrevented) return;
          try {
            await navigator.clipboard.writeText(value); // absent on an insecure origin: that fails too
            setState("copied");
          } catch {
            setState("failed");
          }
        }}
        {...props}
      >
        <span className="gz-copy" aria-hidden><Copy tint={false} /><Check tint={false} /></span>
        {children}
      </Button>
      <span role="status" className="gz-sr-only">{state !== "idle" && L[state]}</span>
    </>
  );
});

export { CopyButton };
export type { CopyButtonProps };
`;export{e as default};