# Number Field

A number in a well between two keys. Press a key for one step or hold it to keep going, type the number, or use the arrows.

Docs: https://www.goozz.io/docs/components/number-field/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/number-field`

### Usage

```tsx
import { NumberField } from "@/components/ui/number-field"

<NumberField aria-label="Sacks" defaultValue={3} min={0} max={99} onValueChange={(n) => setSacks(n)} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| value / defaultValue | `number \| null` | – | The number, or null while the field is empty. |
| onValueChange | `(value: number \| null) => void` | – | Called by a step at once, and by typing on Enter or when the field is left. |
| min / max | `number` | – | The range. A typed number outside it moves to the nearest edge. |
| step | `number` | – | Size of one step. Default 1. Page Up and Page Down take ten. |
| labels | `Partial<NumberFieldLabels>` | – | Names of the two buttons, for other languages. |

A comma or a point both work as the decimal mark.

Name it with Field, a Label, or aria-label.

### Example

```tsx
import { useState } from "react";
import { Field, FieldControl, FieldDescription, FieldLabel } from "@/components/ui/field";
import { NumberField } from "@/components/ui/number-field";

export default function NumberFieldDemo() {
  const [sacks, setSacks] = useState<number | null>(3);
  return (
    <div className="w-full max-w-60">
      <Field>
        <FieldLabel>Sacks of rice</FieldLabel>
        <FieldControl><NumberField value={sacks} onValueChange={setSacks} min={0} max={99} /></FieldControl>
        <FieldDescription>{sacks ? `${sacks * 40} coins at the market.` : "Nothing to sell yet."}</FieldDescription>
      </Field>
    </div>
  );
}
```

### Source (components/ui/number-field.tsx)

```tsx
import * as React from "react";
import { Minus, Plus } from "@goozz-ui/icons";
import { cn } from "@/lib/utils";
import { useControllable } from "@/lib/controllable";
import { clampNumber, readNumber, stepNumber } from "@/lib/number-step";
import { Button } from "./button";
import { Input } from "./input";

export type NumberFieldLabels = { decrease: string; increase: string };
export const DEFAULT_NUMBER_FIELD_LABELS: NumberFieldLabels = { decrease: "Decrease", increase: "Increase" };

type NumberFieldProps = Omit<React.ComponentPropsWithoutRef<"input">, "value" | "defaultValue" | "type" | "min" | "max" | "step"> & {
  /** The number, or null while the field is empty. */
  value?: number | null;
  defaultValue?: number | null;
  /** Called by a step at once, and by typing on Enter or when the field is left. */
  onValueChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  /** Size of one step. Default 1. Page Up and Page Down take ten. */
  step?: number;
  /** Button names (localisation). */
  labels?: Partial<NumberFieldLabels>;
};

/** Repeats `run` while a button is held, until it changes nothing. The click that ends a hold does not step again. */
function useHold(run: (dir: 1 | -1) => boolean) {
  const timer = React.useRef(0);
  const held = React.useRef(false);
  const latest = React.useRef(run);
  latest.current = run;
  const stop = React.useCallback(() => window.clearTimeout(timer.current), []);
  React.useEffect(() => stop, [stop]);
  return (dir: 1 | -1) => ({
    onPointerDown: (e: React.PointerEvent) => {
      if (e.button !== 0) return;
      held.current = false;
      const again = () => {
        held.current = latest.current(dir);
        if (held.current) timer.current = window.setTimeout(again, 80);
      };
      timer.current = window.setTimeout(again, 450);
    },
    onPointerUp: stop,
    onPointerLeave: stop,
    onPointerCancel: stop,
    onContextMenu: (e: React.MouseEvent) => { if (held.current) e.preventDefault(); },
    onClick: () => {
      stop();
      if (!held.current) latest.current(dir);
      held.current = false;
    },
  });
}

/** A number with a button on each side. Hold a button to keep going, type a number, or use the arrow keys. */
const NumberField = React.forwardRef<HTMLInputElement, NumberFieldProps>(function NumberField(
  { value: valueProp, defaultValue = null, onValueChange, min, max, step = 1, labels, disabled, readOnly, className, onBlur, onKeyDown, onChange, ...props }, ref,
) {
  const L = { ...DEFAULT_NUMBER_FIELD_LABELS, ...labels };
  const [value, setValue] = useControllable<number | null>(valueProp, defaultValue, onValueChange);
  const [draft, setDraft] = React.useState<string | null>(null);
  const current = React.useRef(value);
  current.current = value;

  const commit = (next: number | null) => {
    setDraft(null);
    if (next === current.current) return false;
    current.current = next;
    setValue(next);
    return true;
  };
  /** The number in the box now: what is being typed when it reads as one, the value otherwise. */
  const typed = () => {
    const read = draft === null ? undefined : readNumber(draft);
    return read === undefined ? current.current : read;
  };
  const settle = () => {
    if (draft === null) return;
    const next = typed();
    commit(next === null ? null : clampNumber(next, min, max));
  };
  const move = (by: number) => !disabled && !readOnly && commit(stepNumber(typed(), by, min, max));
  const hold = useHold((dir) => move(dir * step));

  const keys = (e: React.KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented || e.nativeEvent.isComposing || readOnly) return;
    if (e.key === "Enter") return settle(); // the form still submits
    const by = ({ ArrowUp: step, ArrowDown: -step, PageUp: step * 10, PageDown: -step * 10 } as Record<string, number>)[e.key];
    if (by === undefined) return;
    e.preventDefault();
    move(by);
  };

  const off = disabled || readOnly;
  return (
    <div data-slot="number-field" data-disabled={disabled || undefined} className={cn("gz-number", className)}>
      <Button type="button" variant="outline" size="icon" tabIndex={-1} aria-label={L.decrease} disabled={off || (value !== null && min !== undefined && value <= min)} {...hold(-1)}><Minus tint={false} /></Button>
      <Input
        ref={ref}
        autoComplete="off"
        inputMode={Number.isInteger(step) && (min ?? -1) >= 0 ? "numeric" : "decimal"}
        {...props}
        role="spinbutton"
        aria-valuenow={value ?? undefined}
        aria-valuemin={min}
        aria-valuemax={max}
        disabled={disabled}
        readOnly={readOnly}
        value={draft ?? (value === null ? "" : String(value))}
        onChange={(e) => { onChange?.(e); setDraft(e.target.value); }}
        onKeyDown={keys}
        onBlur={(e) => { settle(); onBlur?.(e); }}
      />
      <Button type="button" variant="outline" size="icon" tabIndex={-1} aria-label={L.increase} disabled={off || (value !== null && max !== undefined && value >= max)} {...hold(1)}><Plus tint={false} /></Button>
    </div>
  );
});

export { NumberField };
export type { NumberFieldProps };
```

npm: `import { NumberField, DEFAULT_NUMBER_FIELD_LABELS } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
