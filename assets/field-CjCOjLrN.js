var e=`import * as React from "react";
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
  if (!field) throw new Error(\`\${part} must be inside <Field>\`);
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
  const describedBy = [parts.hint && \`\${id}-hint\`, parts.error && \`\${id}-error\`].filter(Boolean).join(" ") || undefined;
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
  return <p data-slot="field-description" className={cn("gz-hint gz-field__hint", className)} {...props} id={\`\${id}-hint\`} />;
}

/** The message under an invalid control. Without children it draws nothing, so it can stay in the form. */
function FieldError({ className, children, ...props }: React.ComponentProps<"p">) {
  const { id, describe } = useField("FieldError");
  const present = children != null && children !== false && children !== "";
  useDescribe("error", present, describe);
  if (!present) return null;
  return <p role="alert" data-slot="field-error" className={cn("gz-hint gz-hint--error gz-field__error", className)} {...props} id={\`\${id}-error\`}>{children}</p>;
}

export { Field, FieldControl, FieldDescription, FieldError, FieldLabel };
export type { FieldProps };
`;export{e as default};