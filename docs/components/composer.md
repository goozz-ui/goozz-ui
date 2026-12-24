# Composer

The field you write a message in: it grows with the text, takes attachments, sends and stops.

Docs: https://www.goozz.io/docs/components/composer/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/composer`

### Usage

```tsx
import { Composer } from "@/components/ui/composer"

<Composer placeholder="Write to Mi" onSend={send} busy={answering} onStop={stop} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| onSend | `(text: string) => void` | – | Enter or the send key. The text is trimmed; an uncontrolled field then clears. |
| value / defaultValue / onValueChange | `string` | – | Hold the text yourself, or let the field. |
| busy / onStop | `boolean / () => void` | – | While busy the send key is Stop and Enter does nothing. |
| onAttach / accept | `(files: File[]) => void / string` | – | The attach key shows only when onAttach is given. |
| attachments / canSend | `ReactNode / boolean` | – | Rows above the text, such as a FileUploadList; canSend lets them go without text. |
| maxRows / maxLength | `number` | – | Rows before the text scrolls (6), and the most characters. |
| labels | `Partial<ComposerLabels>` | – | message, send, stop and attach. |

Shift+Enter starts a new line. Inside a Field, wrap the Composer in FieldControl: the id and the aria attributes go to the text.

### Example

```tsx
import { useState } from "react";
import { Composer } from "@/components/ui/composer";
import { Field, FieldControl, FieldError, FieldLabel } from "@/components/ui/field";
import { FileUploadItem, FileUploadList } from "@/components/ui/file-upload";

export default function ComposerDemo() {
  const [files, setFiles] = useState<File[]>([]);
  const [sent, setSent] = useState("");
  const [note, setNote] = useState("Meet at the old mill at dawn, and bring the long rope.");
  return (
    <div className="grid w-full max-w-md gap-6">
      <div className="grid gap-2">
        <Composer
          placeholder="Write to Mi"
          onAttach={(added) => setFiles((all) => [...all, ...added])}
          canSend={files.length > 0}
          attachments={files.length > 0 && (
            <FileUploadList>
              {files.map((f, i) => <FileUploadItem key={`${f.name}-${i}`} name={f.name} size={f.size} onRemove={() => setFiles((all) => all.filter((_, n) => n !== i))} />)}
            </FileUploadList>
          )}
          onSend={(text) => { setSent(text || `${files.length} file(s)`); setFiles([]); }}
        />
        <p className="gz-hint" role="status">{sent ? `Sent: ${sent}` : "Enter sends, Shift+Enter starts a new line."}</p>
      </div>
      <Field>
        <FieldLabel>Note for the village board</FieldLabel>
        <FieldControl><Composer value={note} onValueChange={setNote} onSend={() => setNote("")} /></FieldControl>
        <FieldError>{note.length > 40 && `Keep it under 40 characters: it has ${note.length}.`}</FieldError>
      </Field>
      <Composer disabled placeholder="Mi is away until harvest" onSend={() => {}} labels={{ message: "Message, closed" }} />
    </div>
  );
}
```

### Source (components/ui/composer.tsx)

```tsx
import * as React from "react";
import { Paperclip, Send, Square } from "@goozz-ui/icons";
import { cn } from "@/lib/utils";
import { useControllable } from "@/lib/controllable";
import { Button } from "./button";
import { InputGroup } from "./input-group";

export type ComposerLabels = { message: string; send: string; stop: string; attach: string };
export const DEFAULT_COMPOSER_LABELS: ComposerLabels = { message: "Message", send: "Send", stop: "Stop", attach: "Attach files" };

type ComposerProps = Omit<React.ComponentProps<"form">, "onSubmit" | "defaultValue" | "onChange"> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** The trimmed text. An uncontrolled field then clears. */
  onSend: (text: string) => void;
  /** An answer is on its way: the send key becomes Stop and Enter does nothing. */
  busy?: boolean;
  onStop?: () => void;
  disabled?: boolean;
  required?: boolean;
  placeholder?: string;
  maxLength?: number;
  /** The most rows before the text scrolls. */
  maxRows?: number;
  /** Rows above the text, such as a FileUploadList. */
  attachments?: React.ReactNode;
  /** Shows the attach key. */
  onAttach?: (files: File[]) => void;
  accept?: string;
  /** True sends even with no text (attachments only). */
  canSend?: boolean;
  /** Built-in strings (localisation). */
  labels?: Partial<ComposerLabels>;
};

/** The field you write a message in. Enter sends, Shift+Enter starts a new line. */
const Composer = React.forwardRef<HTMLTextAreaElement, ComposerProps>(function Composer(
  { value, defaultValue = "", onValueChange, onSend, busy, onStop, disabled, required, placeholder, maxLength, maxRows = 6, attachments, onAttach, accept, canSend, labels, className,
    id, name, autoFocus, "aria-label": ariaLabel, "aria-labelledby": labelledBy, "aria-describedby": describedBy, "aria-invalid": invalid, "aria-required": ariaRequired, ...props }, ref,
) {
  const L = { ...DEFAULT_COMPOSER_LABELS, ...labels };
  const [text, setText] = useControllable(value, defaultValue, onValueChange);
  const field = React.useRef<HTMLTextAreaElement>(null);
  const picker = React.useRef<HTMLInputElement>(null);
  React.useImperativeHandle(ref, () => field.current!, []);
  const ready = !disabled && !busy && (canSend || !!text.trim());

  const fit = React.useCallback(() => {
    const t = field.current!;
    if (CSS.supports("field-sizing", "content")) return; // the stylesheet grows it, also when a late font wraps it anew
    t.style.height = "auto";
    t.style.height = `${t.scrollHeight}px`; // max-height in the stylesheet caps it at maxRows
  }, []);
  React.useLayoutEffect(fit, [fit, text]);
  React.useEffect(() => { // a turned phone wraps the same text into other rows
    let width = 0;
    const watch = new ResizeObserver(([entry]) => { if (entry.contentRect.width !== width) { width = entry.contentRect.width; fit(); } });
    watch.observe(field.current!.parentElement!);
    return () => watch.disconnect();
  }, [fit]);

  const send = () => {
    if (!ready) return;
    onSend(text.trim());
    if (value === undefined) setText("");
    field.current?.focus(); // the send key turns disabled and would drop the focus
  };

  return (
    <form data-slot="composer" className={cn("gz-composer", className)} {...props} onSubmit={(e) => { e.preventDefault(); send(); }}>
      <InputGroup className="gz-composer__field">
        {attachments && <div className="gz-composer__attachments">{attachments}</div>}
        <textarea
          ref={field}
          rows={1}
          className="gz-input-group__control gz-composer__text"
          style={{ "--composer-rows": maxRows } as React.CSSProperties}
          id={id}
          name={name}
          autoFocus={autoFocus}
          aria-label={ariaLabel ?? (id || labelledBy ? undefined : L.message)}
          aria-labelledby={labelledBy}
          aria-describedby={describedBy}
          aria-invalid={invalid}
          aria-required={ariaRequired}
          required={required}
          disabled={disabled}
          placeholder={placeholder}
          maxLength={maxLength}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing || e.nativeEvent.keyCode === 229) return; // 229: Safari ends composing before this Enter
            e.preventDefault();
            send();
          }}
        />
        <div className="gz-composer__bar">
          {onAttach && (
            <>
              <Button type="button" variant="ghost" size="icon-sm" aria-label={L.attach} disabled={disabled} onClick={() => picker.current?.click()}>
                <Paperclip tint={false} strokeWidth={2.6} />
              </Button>
              <input
                ref={picker}
                type="file"
                multiple
                hidden
                accept={accept}
                onChange={(e) => {
                  if (e.target.files?.length) onAttach([...e.target.files]);
                  e.target.value = ""; // the same file can be chosen again after it was removed
                }}
              />
            </>
          )}
          {busy
            ? <Button key="stop" type="button" variant="secondary" size="icon" aria-label={L.stop} disabled={!onStop} onClick={() => { field.current?.focus(); onStop?.(); }}><Square tint={false} strokeWidth={3.2} fill="currentColor" /></Button>
            : <Button key="send" type="submit" size="icon" aria-label={L.send} disabled={!ready}><Send tint={false} strokeWidth={2.6} /></Button>}
        </div>
      </InputGroup>
    </form>
  );
});

export { Composer };
export type { ComposerProps };
```

npm: `import { Composer, DEFAULT_COMPOSER_LABELS } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
