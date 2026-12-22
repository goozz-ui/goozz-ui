# Spatial Tag Input

3D twin of Tag Input: tags and the text share one well that grows as they wrap. A long tag is cut with an ellipsis, and each has a remove button.

Docs: https://www.goozz.io/docs/components/spatial-tag-input/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/spatial-tag-input`

### Usage

```tsx
import { SpatialTagInput } from "@goozz-ui/ui/spatial"

<SpatialTagInput label="Labels" defaultValue={["rice"]} onValueChange={setTags} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| label | `string` | `required` | The accessible name of the field. |
| value / defaultValue | `string[]` | `[]` | The tags. |
| onValueChange | `(tags: string[]) => void` | – | Called when tags are added or one is removed. |
| maxTags | `number` | – | The most it takes. Then it only removes. |
| labels | `{ remove, added, removed }` | – | What a screen reader hears. |
| placeholder / disabled / readOnly / invalid / required | `` | – | As on the 2D one. The placeholder shows while there is no tag. |
| width | `number` | `1.44` | Width in metres when `box` does not place it. The height follows the rows. |
| box / lift / position / rotation / scale | `` | – | As on every Spatial control. |
| material | `"plastic" \| "glass"` | `inherits data-material` | Tactile plastic or Liquid Glass. |

A word that is already there is not added again. Capitals do not count as a difference; accents do.

On the keyboard the field comes before the tags' remove buttons added after it, where the 2D order is tags first.

There is no name prop: a scene has no HTML form to send.

### Example

```tsx
import * as React from "react";
import { SpatialFormField, SpatialTagInput } from "@/spatial";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";

export default function SpatialTagInputDemo() {
  const [disabled, setDisabled] = React.useState(false);
  const [tags, setTags] = React.useState<string[]>(["rice", "terraces", "rainy season"]);
  return (
    <SpatialDemoFrame
      toggles={[{ id: "disabled", label: "Disabled", checked: disabled, onChange: setDisabled }]}
      status={`${tags.length} of 8 tags`}
      camera={{ position: [0.16, 0.24, 2.1], fov: 38 }}
      target={[0, 0.22, 0]}
      orbit={{ minDistance: 0.7, maxDistance: 4.8 }}
    >
      <GoozzConsole />
      <SpatialFormField label="Labels" description="Enter or a comma makes a tag." disabled={disabled} position={[0, 0.32, 0.03]}>
        <SpatialTagInput id="demo-tags" label="Labels" value={tags} onValueChange={setTags} maxTags={8} placeholder="Add a label" />
      </SpatialFormField>
    </SpatialDemoFrame>
  );
}
```

### Source (spatial/components/spatial-tag-input.tsx)

```tsx
// The kit's tag input (.gz-tags in components.css, drawn in 2D by src/components/ui/tag-input.tsx): several short
// words in one well. The well is SpatialField, grown to the rows its tags need, the text on the last of them; the
// tags are outline badges with a remove button each (tag-input-state.ts lays them out).
import * as React from "react";
import { addTags } from "@/lib/tags";
import { BADGE_TONE } from "../badge-state";
import { FIELD, SpatialField, useSpatialFieldGrow } from "../field";
import { SpatialGhostButton } from "../ghost-button";
import { useOptionalSpatialContext } from "../input";
import { ellipsize } from "../layout";
import { spatialBorderPx, SpatialSurface, useSpatialFrame, useSpatialPlacement, type SpatialBox } from "../surface";
import { layoutTags, TAGS, type TagBox } from "../tag-input-state";
import { SpatialText, useSpatialMeasure } from "../text";
import { DISABLED } from "../state";
import { useGoozzSpatialTheme, type GoozzSpatialMaterial } from "../theme";
import { useKitAnimation, useSpatialPose } from "../use-motion";

export type SpatialTagInputLabels = { remove: (tag: string) => string; added: (tag: string) => string; removed: (tag: string) => string };
const LABELS: SpatialTagInputLabels = { remove: (tag) => `Remove ${tag}`, added: (tag) => `${tag} added`, removed: (tag) => `${tag} removed` };

export type SpatialTagInputProps = {
  id?: string;
  /** The accessible name of the field. */
  label: string;
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (tags: string[]) => void;
  /** The most tags it takes. */
  maxTags?: number;
  /** Built-in strings (localisation). */
  labels?: Partial<SpatialTagInputLabels>;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  invalid?: boolean;
  required?: boolean;
  material?: GoozzSpatialMaterial;
  /** Where the well stands on a board, in design px. It takes the box's width and grows down from its top. */
  box?: SpatialBox;
  lift?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  /** Width in metres when `box` does not place it. Default: 384px (max-w-sm). */
  width?: number;
};

const NONE: readonly string[] = [];
/** A tag stands this far off the well, in design px. */
const TAG_LIFT = 2;

/** One tag: its word, and its remove button. A tag a hand has just added pops in (.gz-tags__tag[data-fresh]). */
function Tag({ id, text, at, fresh, dim, remove, onRemove, material }: { id: string; text: string; at: TagBox; fresh: boolean; dim: boolean; remove?: string; onRemove: () => void; material?: GoozzSpatialMaterial }) {
  const frame = useSpatialFrame();
  const { tokens, px, colors } = useGoozzSpatialTheme(material);
  const measure = useSpatialMeasure();
  const pose = useSpatialPose(useKitAnimation("gz-pop var(--gz-motion-base) var(--gz-motion-ease-out)"), text, fresh);
  if (!frame) return null;
  const glass = colors.isGlass;
  const shown = ellipsize(text, at.textWidth, (word) => measure(word, "small").width);
  return (
    <SpatialSurface
      size={[px(at.width), px(at.height)]}
      tone={BADGE_TONE.outline}
      finish="plain"
      relief="flat"
      depth={0}
      band={0}
      border={glass ? 0 : tokens.border.thin}
      radius={glass ? tokens.radius.full : tokens.radius.sm}
      animate={false}
      material={material}
      position={frame.place(at, TAG_LIFT)}
      pose={fresh ? pose : undefined}
      opacity={dim ? DISABLED.control : undefined}
    >
      <SpatialText variant="small" material={material} box={{ x: TAGS.padStart, y: at.height / 2 }}>
        {shown}
      </SpatialText>
      {remove !== undefined && (
        <SpatialGhostButton
          id={id}
          label={remove}
          glyph="close"
          glyphSize={TAGS.glyph}
          tone="muted"
          box={{ x: at.width - TAGS.remove - tokens.border.thin, y: (at.height - TAGS.remove) / 2, width: TAGS.remove, height: TAGS.remove }}
          material={material}
          onPress={onRemove}
        />
      )}
    </SpatialSurface>
  );
}

/**
 * Several short words in one field. Enter, a comma, a pasted list or leaving the field makes a tag; Backspace in the
 * empty text removes the last. The well grows a row at a time.
 */
function SpatialTagInput({ id, label, value, defaultValue = NONE, onValueChange, maxTags, labels, placeholder, disabled = false, readOnly = false, invalid, required, material, box, lift = 0, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, width }: SpatialTagInputProps) {
  const auto = React.useId();
  const controlId = id ?? `spatial-tag-input-${auto}`;
  const L = { ...LABELS, ...labels };
  const { tokens, px, colors } = useGoozzSpatialTheme(material);
  const spatial = useOptionalSpatialContext();
  const measure = useSpatialMeasure();
  const placed = useSpatialPlacement(box, lift, position, px(1));

  const [inner, setInner] = React.useState<readonly string[]>(defaultValue);
  const tags = value ?? inner;
  const [draft, setDraft] = React.useState("");
  const [fresh, setFresh] = React.useState<readonly string[]>(NONE);
  const off = disabled || readOnly;
  const full = maxTags !== undefined && tags.length >= maxTags;
  // The DOM field keeps the handlers it was given when it last registered: they read what is current from here.
  const now = React.useRef({ tags, draft });
  now.current = { tags, draft };

  const set = (next: string[]) => {
    now.current = { ...now.current, tags: next };
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };
  /** Makes tags of `text` and leaves `rest` in the field. */
  const add = (text: string, rest = "") => {
    const held = now.current.tags;
    const next = addTags(held, text, maxTags);
    const added = next.slice(held.length);
    now.current = { ...now.current, draft: rest };
    setDraft(rest);
    if (!added.length) return;
    setFresh(added);
    spatial?.announce(L.added(added.join(", ")));
    set(next);
  };
  const remove = (tag: string) => {
    spatial?.announce(L.removed(tag));
    set(now.current.tags.filter((t) => t !== tag));
  };
  const handlers = React.useRef({ add, off, full });
  handlers.current = { add, off, full };
  const listen = React.useMemo(
    () => ({
      // A phone keyboard reports no key for the comma, so the text is read, before the field reports it.
      onInput: (event: React.FormEvent<HTMLInputElement>) => {
        const node = event.currentTarget;
        const cut = node.value.lastIndexOf(",");
        if (cut < 0) return;
        const text = node.value.slice(0, cut);
        node.value = node.value.slice(cut + 1).trimStart();
        handlers.current.add(text, node.value);
      },
      onPaste: (event: React.ClipboardEvent<HTMLInputElement>) => {
        const text = event.clipboardData.getData("text");
        const { off, full, add } = handlers.current;
        if (off || full || !text.trim().includes("\n")) return; // the field would run the lines together
        event.preventDefault();
        add(`${now.current.draft}\n${text}`);
      },
    }),
    [],
  );

  const wide = placed.size ? placed.size[0] / px(1) : (width ?? px(FIELD.width)) / px(1);
  const border = spatialBorderPx("field", colors.isGlass && !disabled, tokens);
  const padX = tokens.space[FIELD.padding.x];
  const layout = layoutTags({
    width: wide,
    inset: border + padX,
    border,
    tagBorder: colors.isGlass ? 0 : tokens.border.thin,
    texts: tags.map((tag) => measure(tag, "small").width),
    removable: !off,
    inputMin: measure("000000", "body").width,
  });
  useSpatialFieldGrow(layout.height);
  // On a board it grows down from the top of its box.
  const drop = box ? ((box.height - layout.height) / 2) * px(1) : 0;

  return (
    <group position={[placed.at[0], placed.at[1] + drop, placed.at[2]]} rotation={rotation} scale={scale}>
      <SpatialField
        id={controlId}
        label={label}
        value={draft}
        onValueChange={setDraft}
        placeholder={tags.length ? undefined : placeholder}
        disabled={disabled}
        readOnly={readOnly || full}
        invalid={invalid}
        required={required}
        material={material}
        width={px(wide)}
        height={px(layout.height)}
        inset={{ left: layout.input.x - border - padX, top: (layout.rows - 1) * (TAGS.row + TAGS.rowGap) }}
        dom={{
          ...listen,
          onBlur: () => {
            if (now.current.draft) add(now.current.draft);
          },
          onKeyDown: (event) => {
            if (off || event.nativeEvent.isComposing) return;
            const { draft, tags } = now.current;
            if (event.key === "Enter" && draft.trim()) {
              event.preventDefault();
              add(draft);
            } else if (event.key === "Backspace" && !draft && !event.repeat && tags.length) remove(tags[tags.length - 1]);
          },
        }}
      >
        {tags.map((tag, at) => (
          <Tag
            key={tag}
            id={`${controlId}-tag-${tag}`}
            text={tag}
            at={layout.tags[at]}
            fresh={fresh.includes(tag)}
            dim={disabled}
            remove={off ? undefined : L.remove(tag)}
            material={material}
            onRemove={() => {
              remove(tag);
              spatial?.focusMirror(controlId);
            }}
          />
        ))}
      </SpatialField>
    </group>
  );
}

export { SpatialTagInput };
```

npm: `import { SpatialTagInput } from "@goozz-ui/ui/spatial"` (after `npm install @goozz-ui/ui three @react-three/fiber @react-three/xr`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
