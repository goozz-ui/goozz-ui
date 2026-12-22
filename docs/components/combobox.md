# Combobox

A select you can type in, for lists too long to scan. Accents do not matter: jalapeno finds Jalapeño.

Docs: https://www.goozz.io/docs/components/combobox/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/combobox`

### Usage

```tsx
import { Combobox } from "@/components/ui/combobox"

<Combobox
  aria-label="Crop"
  placeholder="Type a crop"
  options={[{ value: "rice", label: "Rice", keywords: ["paddy"] }, { value: "corn", label: "Corn" }]}
  onValueChange={(value) => setCrop(value)}
/>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| options | `ComboboxOption[]` | – | Each has a unique value and a label, with optional keywords, group and disabled. |
| value / defaultValue | `string \| null` | – | The value of the chosen option. |
| onValueChange | `(value: string \| null) => void` | – | Receives the chosen value, or null when the text is cleared. |
| name | `string` | – | Sends the chosen value, not the text, with a form. |
| labels | `Partial<ComboboxLabels>` | – | The name of the chevron button and the text shown when nothing matches. |

Text that matches no option is not kept: leaving the field brings the last choice back.

For up to about ten options, Select is quicker.

### Example

```tsx
import { useState } from "react";
import { Combobox, type ComboboxOption } from "@/components/ui/combobox";
import { Field, FieldControl, FieldDescription, FieldLabel } from "@/components/ui/field";

const crops: ComboboxOption[] = [
  { value: "rice", label: "Rice", group: "Fields", keywords: ["paddy"] },
  { value: "corn", label: "Corn", group: "Fields", keywords: ["maize"] },
  { value: "sweet-potato", label: "Sweet potato", group: "Fields" },
  { value: "peanut", label: "Peanut", group: "Fields" },
  { value: "luffa", label: "Luffa gourd", group: "Garden" },
  { value: "spinach", label: "Water spinach", group: "Garden", keywords: ["rau muống"] },
  { value: "jalapeno", label: "Jalapeño", group: "Garden", keywords: ["pepper"] },
  { value: "pumpkin", label: "Pumpkin (level 9)", group: "Garden", disabled: true },
];

export default function ComboboxDemo() {
  const [crop, setCrop] = useState<string | null>(null);
  return (
    <div className="w-full max-w-xs">
      <Field>
        <FieldLabel>Crop to plant</FieldLabel>
        <FieldControl><Combobox options={crops} value={crop} onValueChange={setCrop} placeholder="Type a crop" /></FieldControl>
        <FieldDescription>Try “maize”, or “jalapeno” without its accent.</FieldDescription>
      </Field>
    </div>
  );
}
```

### Source (components/ui/combobox.tsx)

```tsx
import { PortalTheme } from "./portal-theme";
import * as React from "react";
import { Popover as PopoverPrimitive } from "radix-ui";
import { Check, ChevronRight } from "@goozz-ui/icons";
import { cn } from "@/lib/utils";
import { useControllable } from "@/lib/controllable";
import { fold } from "@/lib/fold";
import { Input } from "./input";

export type ComboboxOption = {
  value: string;
  label: string;
  /** Other words that find it. */
  keywords?: readonly string[];
  /** Options with the same group sit under its name. Keep them next to each other. */
  group?: string;
  disabled?: boolean;
};

export type ComboboxLabels = { toggle: string; empty: string };
export const DEFAULT_COMBOBOX_LABELS: ComboboxLabels = { toggle: "Show options", empty: "No matches" };

type ComboboxProps = Omit<React.ComponentPropsWithoutRef<"input">, "value" | "defaultValue" | "type" | "onChange"> & {
  options: readonly ComboboxOption[];
  /** The value of the chosen option, or null. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  /** Built-in strings (localisation). */
  labels?: Partial<ComboboxLabels>;
};

/** The options whose label or keywords hold every typed word. */
function search(options: readonly ComboboxOption[], query: string) {
  const words = fold(query.trim()).split(/\s+/);
  return options.filter((o) => {
    const text = fold([o.label, ...(o.keywords ?? [])].join(" "));
    return words.every((w) => text.includes(w));
  });
}

/** A select you can type in. The text finds an option with or without its accents; only an option can be chosen. */
const Combobox = React.forwardRef<HTMLInputElement, ComboboxProps>(function Combobox(
  { options, value: valueProp, defaultValue = null, onValueChange, labels, name, disabled, className, onBlur, onKeyDown, onClick, ...props }, ref,
) {
  const L = { ...DEFAULT_COMBOBOX_LABELS, ...labels };
  const [value, setValue] = useControllable<string | null>(valueProp, defaultValue, onValueChange);
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState<string | null>(null);
  const [cursor, setCursor] = React.useState(-1);
  const anchor = React.useRef<HTMLDivElement>(null);
  const list = React.useId();

  const chosen = options.find((o) => o.value === value);
  const matches = query === null ? options : search(options, query);
  const active = open && matches[cursor] && !matches[cursor].disabled ? cursor : -1;

  /** The next option that can be chosen from `from`, going round. */
  const next = (from: number, dir: 1 | -1, among = matches) => {
    for (let k = 1; k <= among.length; k++) {
      const i = (from + dir * k + among.length * k) % among.length;
      if (!among[i].disabled) return i;
    }
    return -1;
  };
  const show = () => {
    if (disabled || props.readOnly || open) return;
    const at = options.findIndex((o) => o.value === value && !o.disabled);
    setQuery(null);
    setCursor(at >= 0 ? at : next(-1, 1, options));
    setOpen(true);
  };
  const close = () => { setOpen(false); setQuery(null); };
  const choose = (option: ComboboxOption) => {
    if (option.disabled) return;
    close();
    if (option.value !== value) setValue(option.value);
  };

  React.useEffect(() => {
    if (active >= 0) document.getElementById(`${list}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, list]);

  const type = (text: string) => {
    setQuery(text);
    setOpen(true);
    setCursor(search(options, text).findIndex((o) => !o.disabled));
  };
  const keys = (e: React.KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented || e.nativeEvent.isComposing) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return show();
      setCursor(next(active, e.key === "ArrowDown" ? 1 : -1));
    } else if (e.key === "Enter" && open) {
      e.preventDefault(); // choosing an option does not send the form
      if (active >= 0) choose(matches[active]);
    }
  };

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={(o) => { if (!o) close(); }}>
      <PopoverPrimitive.Anchor asChild>
        <div ref={anchor} data-slot="combobox" data-state={open ? "open" : "closed"} className={cn("gz-combobox", className)}>
          <Input
            ref={ref}
            autoComplete="off"
            spellCheck={false}
            {...props}
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={open ? list : undefined}
            aria-activedescendant={active >= 0 ? `${list}-${active}` : undefined}
            disabled={disabled}
            value={query ?? chosen?.label ?? ""}
            onChange={(e) => type(e.target.value)}
            onClick={(e) => { onClick?.(e); if (!open) e.currentTarget.select(); show(); }}
            onKeyDown={keys}
            onBlur={(e) => {
              if (query !== null && query.trim() === "" && value !== null) setValue(null); // emptied by hand: nothing is chosen
              close();
              onBlur?.(e);
            }}
          />
          <button
            type="button" tabIndex={-1} className="gz-combobox__toggle" aria-label={L.toggle} aria-expanded={open} disabled={disabled || props.readOnly}
            onMouseDown={(e) => e.preventDefault()} // the text field keeps the focus
            onClick={(e) => { (e.currentTarget.previousElementSibling as HTMLInputElement).focus(); if (open) close(); else show(); }}
          >
            <ChevronRight tint={false} strokeWidth={3.2} />
          </button>
          {name && <input type="hidden" name={name} value={value ?? ""} disabled={disabled} />}
        </div>
      </PopoverPrimitive.Anchor>
      <PortalTheme>{(theme) => (
        <PopoverPrimitive.Portal>
          <PopoverPrimitive.Content
            {...theme}
            role="presentation"
            data-slot="combobox-content"
            align="start"
            sideOffset={6}
            className="gz-menu gz-menu--combobox"
            onOpenAutoFocus={(e) => e.preventDefault()}
            onCloseAutoFocus={(e) => e.preventDefault()}
            onInteractOutside={(e) => { if (anchor.current?.contains(e.target as Node)) e.preventDefault(); }}
            onMouseDown={(e) => e.preventDefault()}
            onWheel={(e) => e.stopPropagation()} // a dialog around it locks the wheel outside itself
            onTouchMove={(e) => e.stopPropagation()}
          >
            <div role="listbox" id={list} aria-label={props["aria-label"] ?? L.toggle}>
              {matches.map((o, i) => (
                <React.Fragment key={o.value}>
                  {o.group && o.group !== matches[i - 1]?.group && <div role="presentation" className="gz-menu__label">{o.group}</div>}
                  <div
                    id={`${list}-${i}`} role="option" className="gz-menu__item"
                    aria-selected={o.value === value} aria-disabled={o.disabled || undefined}
                    data-highlighted={i === active ? "" : undefined} data-disabled={o.disabled ? "" : undefined}
                    onPointerMove={() => { if (!o.disabled && i !== cursor) setCursor(i); }}
                    onClick={() => choose(o)}
                  >
                    {o.value === value && <span className="gz-menu__indicator"><Check tint={false} strokeWidth={3.2} /></span>}
                    {o.label}
                  </div>
                </React.Fragment>
              ))}
            </div>
            {!matches.length && <div role="status" className="gz-menu__empty">{L.empty}</div>}
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      )}</PortalTheme>
    </PopoverPrimitive.Root>
  );
});

export { Combobox };
export type { ComboboxProps };
```

npm: `import { Combobox, DEFAULT_COMBOBOX_LABELS } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { ComboboxOption } from "@goozz-ui/ui"`
