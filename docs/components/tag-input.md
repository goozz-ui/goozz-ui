# Tag Input

Several short words in one field. Enter, a comma, a pasted list or leaving the field makes a tag; Backspace takes the last one back.

Docs: https://www.goozz.io/docs/components/tag-input/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/tag-input`

### Usage

```tsx
import { TagInput } from "@/components/ui/tag-input"

<TagInput aria-label="Labels" defaultValue={["rice"]} onValueChange={setTags} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| value / defaultValue | `string[]` | – | The tags. |
| onValueChange | `(tags: string[]) => void` | – | Called when tags are added or one is removed. |
| maxTags | `number` | – | The most it takes. Then it only removes. |
| name | `string` | – | Sends one form value for each tag. |
| labels | `Partial<TagInputLabels>` | – | remove, added and removed: what a screen reader hears. |

A word that is already there is not added again. Capitals do not count as a difference; accents do.

To choose from a known list, use Combobox.

### Example

```tsx
import { useState } from "react";
import { Field, FieldControl, FieldDescription, FieldLabel } from "@/components/ui/field";
import { TagInput } from "@/components/ui/tag-input";

export default function TagInputDemo() {
  const [tags, setTags] = useState(["rice", "terrace", "needs water"]);
  return (
    <div className="w-full max-w-md">
      <Field>
        <FieldLabel>Labels of this field</FieldLabel>
        <FieldControl><TagInput value={tags} onValueChange={setTags} maxTags={6} placeholder="Add a label" /></FieldControl>
        <FieldDescription>Enter or a comma adds one. {tags.length} of 6 used.</FieldDescription>
      </Field>
    </div>
  );
}
```

### Source (components/ui/tag-input.tsx)

```tsx
import * as React from "react";
import { X } from "@goozz-ui/icons";
import { cn } from "@/lib/utils";
import { useControllable } from "@/lib/controllable";
import { addTags } from "@/lib/tags";

export type TagInputLabels = { remove: (tag: string) => string; added: (tag: string) => string; removed: (tag: string) => string };
export const DEFAULT_TAG_INPUT_LABELS: TagInputLabels = { remove: (tag) => `Remove ${tag}`, added: (tag) => `${tag} added`, removed: (tag) => `${tag} removed` };

type TagInputProps = Omit<React.ComponentPropsWithoutRef<"input">, "value" | "defaultValue" | "type" | "onChange" | "max"> & {
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (tags: string[]) => void;
  /** The most tags it takes. */
  maxTags?: number;
  /** Built-in strings (localisation). */
  labels?: Partial<TagInputLabels>;
};

const NONE: readonly string[] = [];

/** Several short words in one field. Enter, a comma or leaving the field makes a tag; Backspace in the empty text removes the last. */
const TagInput = React.forwardRef<HTMLInputElement, TagInputProps>(function TagInput(
  { value, defaultValue = NONE, onValueChange, maxTags, labels, name, disabled, readOnly, placeholder, className, onBlur, onKeyDown, onPaste, ...props }, ref,
) {
  const L = { ...DEFAULT_TAG_INPUT_LABELS, ...labels };
  const [tags, setTags] = useControllable<readonly string[]>(value, defaultValue, onValueChange as (tags: readonly string[]) => void);
  const [draft, setDraft] = React.useState("");
  const [fresh, setFresh] = React.useState<readonly string[]>(NONE); // what a hand just added pops in; the tags it starts with do not
  const [said, setSaid] = React.useState("");
  const well = React.useRef<HTMLDivElement>(null);
  const off = disabled || readOnly;
  const full = maxTags !== undefined && tags.length >= maxTags;

  /** Makes tags of `text` and leaves `rest` in the field. */
  const add = (text: string, rest = "") => {
    const next = addTags(tags, text, maxTags);
    const added = next.slice(tags.length);
    setDraft(rest);
    if (!added.length) return;
    setFresh(added);
    setSaid(L.added(added.join(", ")));
    setTags(next);
  };
  const remove = (tag: string) => {
    setSaid(L.removed(tag));
    setTags(tags.filter((t) => t !== tag));
  };

  return (
    <div
      ref={well}
      data-slot="tag-input"
      className={cn("gz-input gz-input-group gz-tags", className)}
      onClick={(e) => { if (!(e.target as Element).closest("button")) well.current?.querySelector<HTMLInputElement>(".gz-input-group__control")?.focus(); }}
    >
      {tags.map((tag) => (
        <span key={tag} className="gz-badge gz-badge--outline gz-tags__tag" data-fresh={fresh.includes(tag) || undefined}>
          <span className="gz-tags__text">{tag}</span>
          {!off && (
            <button type="button" className="gz-tags__remove" aria-label={L.remove(tag)} onClick={() => { remove(tag); well.current?.querySelector<HTMLInputElement>(".gz-input-group__control")?.focus(); }}>
              <X tint={false} strokeWidth={3.2} />
            </button>
          )}
          {name && <input type="hidden" name={name} value={tag} disabled={disabled} />}
        </span>
      ))}
      <input
        ref={ref}
        autoComplete="off"
        {...props}
        className="gz-input-group__control"
        placeholder={tags.length ? undefined : placeholder}
        disabled={disabled}
        readOnly={readOnly || full}
        value={draft}
        onChange={(e) => {
          const text = e.target.value;
          const cut = text.lastIndexOf(","); // a phone keyboard reports no key for the comma, so the text is read
          if (cut < 0) setDraft(text);
          else add(text.slice(0, cut), text.slice(cut + 1).trimStart());
        }}
        onPaste={(e) => {
          onPaste?.(e);
          const text = e.clipboardData.getData("text");
          if (e.defaultPrevented || off || full || !text.trim().includes("\n")) return; // the field would run the lines together
          e.preventDefault();
          add(`${draft}\n${text}`);
        }}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.defaultPrevented || off || e.nativeEvent.isComposing) return;
          if (e.key === "Enter" && draft.trim()) {
            e.preventDefault(); // it makes a tag; the next Enter sends the form
            add(draft);
          } else if (e.key === "Backspace" && !draft && !e.repeat && tags.length) remove(tags[tags.length - 1]);
        }}
        onBlur={(e) => { if (draft) add(draft); onBlur?.(e); }}
      />
      <span role="status" className="gz-sr-only">{said}</span>
    </div>
  );
});

export { TagInput };
export type { TagInputProps };
```

npm: `import { TagInput, DEFAULT_TAG_INPUT_LABELS } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
