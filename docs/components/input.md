# Input

A text field carved into the surface: the opposite of a button, it sinks in.

Docs: https://www.goozz.io/docs/components/input/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/input`

### Usage

```tsx
import { Input } from "@/components/ui/input"

<Input placeholder="Name your village…" />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| type | `string` | – | Choose a native input type such as email. |
| value / defaultValue | `string or number` | – | Control the current value or set an initial value. |
| onChange | `ChangeEventHandler<HTMLInputElement>` | – | Read the new text from currentTarget.value. |
| readOnly / disabled | `boolean` | – | Read-only fields remain focusable. Disabled fields are omitted from form submission. |

Set aria-invalid="true" for errors and always pair it with text; colour alone is never the only signal.

### Example

```tsx
import { Input } from "@/components/ui/input";

export default function InputDemo() {
  return <Input className="max-w-sm" placeholder="Name your village…" />;
}
```

### Source (components/ui/input.tsx)

```tsx
import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentPropsWithoutRef<"input">>(function Input({ className, type, ...props }, ref) {
  return <input ref={ref} type={type} data-slot="input" className={cn("gz-input", className)} {...props} />;
});

export { Input };
```

npm: `import { Input } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
