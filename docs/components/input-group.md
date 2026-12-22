# Input Group

An icon, a unit, the text and a button in one well. A click on any quiet part lands in the text.

Docs: https://www.goozz.io/docs/components/input-group/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/input-group`

### Usage

```tsx
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

<InputGroup>
  <InputGroupInput aria-label="Price" inputMode="decimal" />
  <InputGroupAddon>coins / kg</InputGroupAddon>
</InputGroup>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| InputGroupInput | `input props` | – | The text itself. Its focus, aria-invalid and disabled dress the whole well. |
| InputGroupAddon | `span props` | – | An icon or a unit. Add aria-hidden to an icon that only decorates. |
| Button | `variant="ghost" size="icon-sm"` | – | Any Button of the kit fits in the well: clear, show, copy. |

Inside a Field, wrap InputGroupInput with FieldControl, not the group.

### Example

```tsx
import { useState } from "react";
import { Eye, EyeOff, Search, X } from "@goozz-ui/icons";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { Field, FieldControl, FieldError, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";

export default function InputGroupDemo() {
  const [query, setQuery] = useState("Luffa");
  const [price, setPrice] = useState("12");
  const [shown, setShown] = useState(false);
  return (
    <div className="grid w-full gap-5 sm:grid-cols-2">
      <Field>
        <FieldLabel>Find a crop</FieldLabel>
        <InputGroup>
          <InputGroupAddon aria-hidden><Search tint={false} /></InputGroupAddon>
          <FieldControl><InputGroupInput type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rice, corn…" /></FieldControl>
          {query && <Button variant="ghost" size="icon-sm" aria-label="Clear" onClick={() => setQuery("")}><X tint={false} /></Button>}
        </InputGroup>
      </Field>
      <Field invalid={Number(price) > 10}>
        <FieldLabel>Price of a sack</FieldLabel>
        <InputGroup>
          <FieldControl><InputGroupInput inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} /></FieldControl>
          <InputGroupAddon>coins / kg</InputGroupAddon>
        </InputGroup>
        {Number(price) > 10 && <FieldError>The market pays 10 coins at most.</FieldError>}
      </Field>
      <Field>
        <FieldLabel>Password</FieldLabel>
        <InputGroup>
          <FieldControl><InputGroupInput type={shown ? "text" : "password"} defaultValue="water-at-dawn" autoComplete="off" /></FieldControl>
          <Button variant="ghost" size="icon-sm" aria-label="Show password" aria-pressed={shown} onClick={() => setShown(!shown)}>{shown ? <EyeOff tint={false} /> : <Eye tint={false} />}</Button>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel>Your village link</FieldLabel>
        <InputGroup>
          <InputGroupAddon>goozz.io/</InputGroupAddon>
          <FieldControl><InputGroupInput readOnly value="cloudvale" /></FieldControl>
          <CopyButton variant="ghost" value="goozz.io/cloudvale" />
        </InputGroup>
      </Field>
    </div>
  );
}
```

### Source (components/ui/input-group.tsx)

```tsx
import * as React from "react";
import { cn } from "@/lib/utils";

/** One field made of several parts: an icon, a unit, the text and a button in the same well. */
function InputGroup({ className, onClick, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      data-slot="input-group"
      className={cn("gz-input gz-input-group", className)}
      onClick={(e) => {
        onClick?.(e);
        // the icon and the unit look like part of the field: a click on them lands in it
        if (!(e.target as Element).closest("button, a, input, select, label")) e.currentTarget.querySelector<HTMLInputElement>(".gz-input-group__control")?.focus();
      }}
      {...props}
    />
  );
}
const InputGroupInput = React.forwardRef<HTMLInputElement, React.ComponentPropsWithoutRef<"input">>(function InputGroupInput({ className, ...props }, ref) {
  return <input ref={ref} data-slot="input-group-input" className={cn("gz-input-group__control", className)} {...props} />;
});
/** An icon or a short text beside the input. Hide a decorative one from screen readers with aria-hidden. */
function InputGroupAddon({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="input-group-addon" className={cn("gz-input-group__addon", className)} {...props} />;
}

export { InputGroup, InputGroupInput, InputGroupAddon };
```

npm: `import { InputGroup, InputGroupInput, InputGroupAddon } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
