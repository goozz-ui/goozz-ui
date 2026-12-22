# Field

One form row: a label, a control, a hint and a message. Field gives them ids and wires them together, so a click on the label, a screen reader and the invalid look all find the same control.

Docs: https://www.goozz.io/docs/components/field/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/field`

### Usage

```tsx
import { Field, FieldControl, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

<Field required>
  <FieldLabel>Village name</FieldLabel>
  <FieldControl><Input name="village" /></FieldControl>
  <FieldDescription>Up to 12 letters.</FieldDescription>
  <FieldError>{errors.village}</FieldError>
</Field>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| invalid | `boolean` | – | Marks the control. A FieldError with a message does it by itself. |
| required | `boolean` | – | Adds the mark to the label and aria-required to the control. Checking stays in your form. |
| disabled | `boolean` | – | Disables the control in FieldControl. Radix Select takes disabled on its root. |
| id | `string` | – | Id of the control. A generated one is used when left out. |

FieldError without children draws nothing, so it can stay in the form.

Works with any form library: pass its props to the control, and its message to FieldError.

### Example

```tsx
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldControl, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function FieldDemo() {
  const [error, setError] = useState("");
  return (
    <form
      noValidate
      className="grid w-full max-w-sm gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        const name = String(new FormData(e.currentTarget).get("village")).trim();
        setError(!name ? "Give the village a name." : name.length > 12 ? `${name.length} letters is too long. Keep it to 12.` : "");
      }}
    >
      <Field required>
        <FieldLabel>Village name</FieldLabel>
        <FieldControl><Input name="village" placeholder="Cloudvale" /></FieldControl>
        <FieldDescription>Up to 12 letters, on the sign at the gate.</FieldDescription>
        <FieldError>{error}</FieldError>
      </Field>
      <Button type="submit" className="justify-self-start">Save the name</Button>
    </form>
  );
}
```

### Source (components/ui/field.tsx)

```tsx
import * as React from "react";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";
import { Label } from "./label";

type FieldContextValue = {
  id: string;
  invalid?: boolean;
  disabled?: boolean;
  required?: boolean;
  /** Ids of the hint and the message on the page, in reading order. */
  describedBy?: string;
  describe: (part: "hint" | "error", present: boolean) => void;
};
const FieldContext = React.createContext<FieldContextValue | null>(null);
function useField(part: string) {
  const field = React.useContext(FieldContext);
  if (!field) throw new Error(`${part} must be inside <Field>`);
  return field;
}

type FieldProps = React.ComponentProps<"div"> & {
  /** Marks the control as invalid. A FieldError with a message does it by itself. */
  invalid?: boolean;
  disabled?: boolean;
  /** Adds the mark to the label and aria-required to the control. */
  required?: boolean;
};

/** A labelled control: its label, hint and message, wired to each other for the keyboard and for screen readers. */
function Field({ id: idProp, invalid, disabled, required, className, ...props }: FieldProps) {
  const auto = React.useId();
  const id = idProp ?? auto;
  const [parts, setParts] = React.useState({ hint: false, error: false });
  const describe = React.useCallback((part: "hint" | "error", present: boolean) => setParts((p) => (p[part] === present ? p : { ...p, [part]: present })), []);
  const isInvalid = invalid ?? parts.error;
  const describedBy = [parts.hint && `${id}-hint`, parts.error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const value = React.useMemo(() => ({ id, invalid: isInvalid, disabled, required, describedBy, describe }), [id, isInvalid, disabled, required, describedBy, describe]);
  return (
    <FieldContext.Provider value={value}>
      <div data-slot="field" data-invalid={isInvalid || undefined} data-disabled={disabled || undefined} className={cn("gz-field", className)} {...props} />
    </FieldContext.Provider>
  );
}

function FieldLabel({ children, ...props }: React.ComponentProps<typeof Label>) {
  const { id, required } = useField("FieldLabel");
  return (
    <Label htmlFor={id} {...props}>
      {children}
      {required && <span className="gz-field__required" aria-hidden>*</span>}
    </Label>
  );
}

/** Wraps one control (Input, Textarea, SelectTrigger, NumberField, Combobox) and hands it the field's id and state. */
function FieldControl(props: { children: React.ReactElement }) {
  const { id, invalid, disabled, required, describedBy } = useField("FieldControl");
  return <Slot.Root id={id} aria-invalid={invalid || undefined} aria-required={required || undefined} aria-describedby={describedBy} {...(disabled && { disabled })} {...props} />;
}

function useDescribe(part: "hint" | "error", present: boolean, describe: FieldContextValue["describe"]) {
  React.useLayoutEffect(() => {
    describe(part, present);
    return () => describe(part, false);
  }, [part, present, describe]);
}

function FieldDescription({ className, ...props }: React.ComponentProps<"p">) {
  const { id, describe } = useField("FieldDescription");
  useDescribe("hint", true, describe);
  return <p data-slot="field-description" className={cn("gz-hint gz-field__hint", className)} {...props} id={`${id}-hint`} />;
}

/** The message under an invalid control. Without children it draws nothing, so it can stay in the form. */
function FieldError({ className, children, ...props }: React.ComponentProps<"p">) {
  const { id, describe } = useField("FieldError");
  const present = children != null && children !== false && children !== "";
  useDescribe("error", present, describe);
  if (!present) return null;
  return <p role="alert" data-slot="field-error" className={cn("gz-hint gz-hint--error gz-field__error", className)} {...props} id={`${id}-error`}>{children}</p>;
}

export { Field, FieldControl, FieldDescription, FieldError, FieldLabel };
export type { FieldProps };
```

npm: `import { Field, FieldControl, FieldDescription, FieldError, FieldLabel } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
