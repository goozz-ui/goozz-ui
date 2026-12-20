# Progress

A rounded tube that fills with a springy ease and rolling stripes. It glints when full.

Docs: https://www.goozz.io/docs/components/progress/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/progress`

### Usage

```tsx
import { Progress } from "@/components/ui/progress"

<Progress value={64} tone="success" />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| value | `number` | – | Current value, 0 to max. |
| tone | `"reward" \| "success" \| "primary" \| "danger"` | `"reward"` | Fill colour. `danger` is what `error` sets. |
| size | `"default" \| "md" \| "sm"` | `"default"` | Small is 14 px tall. `md` is the same as `default`. |
| pending | `boolean` | `false` | Indeterminate pulse while awaiting telemetry or an async job. |
| error | `boolean \| string` | `false` | Danger tone and rim. A string is the tooltip. |

### Example

```tsx
import { useEffect, useState } from "react";
import { Progress } from "@/components/ui/progress";

export default function ProgressDemo() {
  const [value, setValue] = useState(18);
  useEffect(() => {
    const id = setInterval(() => setValue((v) => (v >= 100 ? 12 : Math.min(100, v + 22))), 1200);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="grid w-full max-w-sm gap-1">
      <span className="text-sm">Experience · {value}%</span>
      <Progress value={value} aria-label="Experience" />
    </div>
  );
}
```

### Source (components/ui/progress.tsx)

```tsx
import * as React from "react";
import { Progress as ProgressPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

type ProgressProps = React.ComponentProps<typeof ProgressPrimitive.Root> & {
  tone?: "reward" | "success" | "primary" | "danger";
  size?: "default" | "md" | "sm";
  /** Indeterminate pending pulse while awaiting telemetry or an async job. */
  pending?: boolean;
  /** Marks the progress bar in an error state (danger tone + rim). A string is the tooltip. */
  error?: boolean | string;
};

function Progress({ className, value, max = 100, tone = "reward", size = "default", pending = false, error = false, ...props }: ProgressProps) {
  const pct = Math.min(100, Math.max(0, ((value ?? 0) / max) * 100));
  const hasError = Boolean(error);
  const resolvedTone = hasError ? "danger" : tone;
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      data-complete={!pending && pct >= 100 ? true : undefined}
      data-pending={pending || undefined}
      data-error={hasError || undefined}
      aria-busy={pending || undefined}
      aria-invalid={hasError || undefined}
      title={typeof error === "string" ? error : props.title}
      value={pending ? null : value == null ? value : Math.min(max, Math.max(0, value))}
      max={max}
      className={cn("gz-progress", resolvedTone !== "reward" && `gz-progress--${resolvedTone}`, size === "sm" && "gz-progress--sm", className)}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className="gz-progress__fill"
        style={pending ? undefined : { transform: `translateX(-${100 - pct}%)` }}
      />
    </ProgressPrimitive.Root>
  );
}

export { Progress };
export type { ProgressProps };
```

npm: `import { Progress } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
