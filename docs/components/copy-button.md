# Copy Button

Copies a text and says so: the icon turns into a check for two seconds, and a screen reader hears it.

Docs: https://www.goozz.io/docs/components/copy-button/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/copy-button`

### Usage

```tsx
import { CopyButton } from "@/components/ui/copy-button"

<CopyButton value={inviteCode} />
<CopyButton value={link}>Copy link</CopyButton>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| value | `string` | – | The text that goes to the clipboard. |
| children | `ReactNode` | – | A label beside the icon. Without it the button is an icon named by labels.copy. |
| labels | `Partial<CopyButtonLabels>` | – | copy, copied and failed, for other languages. |

When the browser refuses, the button turns red and says so. Browsers allow copying on https and localhost only.

variant and size work as on Button.

### Example

```tsx
import { CopyButton } from "@/components/ui/copy-button";

export default function CopyButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <span className="flex items-center gap-3"><code>CLOUD-VALE-2026</code><CopyButton value="CLOUD-VALE-2026" /></span>
      <CopyButton value="https://www.goozz.io">Copy link</CopyButton>
    </div>
  );
}
```

### Source (components/ui/copy-button.tsx)

```tsx
import * as React from "react";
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
```

npm: `import { CopyButton, DEFAULT_COPY_BUTTON_LABELS } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
