# Spatial Input Group

3D twin of Input Group: an icon or a short text before and after the field, and one small button at its end, all in the same well.

Docs: https://www.goozz.io/docs/components/spatial-input-group/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/spatial-input-group`

### Usage

```tsx
import { SpatialInputGroup } from "@goozz-ui/ui/spatial"

<SpatialInputGroup label="Price" after="coins / kg" value={price} onValueChange={setPrice} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| label | `string` | `required` | The accessible name of the field. |
| before / after | `string \| <svg> element` | – | An icon, which only decorates, or a short text, which describes the field to a screen reader. |
| action | `{ label, icon?, onPress?, disabled? }` | – | One ghost button inside the well. With an icon the label is its name; without, it shows the label. |
| value / defaultValue / onValueChange | `string` | – | As on SpatialInput. |
| placeholder / disabled / readOnly / invalid / required / maxLength | `` | – | As on SpatialInput. |
| width / height | `number` | `1.44 / 0.18` | Size in metres when `box` does not place it. |
| box / lift / position / rotation / scale | `` | – | As on every Spatial control. |
| material | `"plastic" \| "glass"` | `inherits data-material` | Tactile plastic or Liquid Glass. |

The 2D one takes its parts as children; here they are props, since a scene has no inline layout to place them.

The button stands a little inside the border instead of stretching to it.

### Example

```tsx
import * as React from "react";
import { Search, X } from "@goozz-ui/icons";
import { SpatialFormField, SpatialInputGroup } from "@/spatial";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";

export default function SpatialInputGroupDemo() {
  const [disabled, setDisabled] = React.useState(false);
  const [search, setSearch] = React.useState("rice");
  const [copied, setCopied] = React.useState(0);
  return (
    <SpatialDemoFrame
      toggles={[{ id: "disabled", label: "Disabled", checked: disabled, onChange: setDisabled }]}
      status={`Search: ${search || "empty"} · Copied ${copied} times`}
      camera={{ position: [0.16, 0.24, 2.1], fov: 38 }}
      target={[0, 0.22, 0]}
      orbit={{ minDistance: 0.7, maxDistance: 4.8 }}
    >
      <GoozzConsole />
      <SpatialInputGroup id="demo-group-search" label="Search crops" placeholder="Search crops" value={search} onValueChange={setSearch} disabled={disabled} before={<Search tint={false} />} action={{ label: "Clear", icon: <X tint={false} />, onPress: () => setSearch("") }} position={[0, 0.58, 0.03]} />
      <SpatialFormField label="Price" disabled={disabled} position={[0, 0.3, 0.03]}>
        <SpatialInputGroup id="demo-group-price" label="Price" defaultValue="12" after="coins / kg" />
      </SpatialFormField>
      <SpatialInputGroup id="demo-group-link" label="Village link" defaultValue="village.goozz.io" before="https://" action={{ label: "Copy", onPress: () => setCopied((n) => n + 1) }} disabled={disabled} position={[0, -0.02, 0.03]} />
    </SpatialDemoFrame>
  );
}
```

### Source (spatial/components/spatial-input-group.tsx)

```tsx
// The kit's input group (.gz-input-group in components.css, drawn in 2D by src/components/ui/input-group.tsx): one
// .gz-input well with an addon before the text, one after it, and a small button at the end. The well is
// SpatialField itself, so a press on an addon is a press on the field.
import * as React from "react";
import { FIELD, SpatialField, type SpatialFieldProps } from "../field";
import { centredFrame } from "../frame";
import { SpatialIcon } from "../icon";
import { INPUT_GROUP, layoutInputGroup } from "../input-group-state";
import { SpatialTriggerDescribedContext, useSpatialControl, useSpatialNote } from "../input";
import { mirrorNoteDom } from "../mirror-state";
import { spatialBorderPx, SpatialSurface, SpatialSurfaceFrameContext, useSpatialPlacement } from "../surface";
import { SpatialText, useSpatialMeasure } from "../text";
import { useGoozzSpatialTheme, type GoozzSpatialMaterial } from "../theme";

/** An icon (one <svg>, which only decorates) or a short text, which a screen reader hears with the field. */
export type SpatialInputGroupAddon = string | React.ReactElement;

export type SpatialInputGroupAction = {
  /** The button's text, and its accessible name. With an `icon` it is the name alone. */
  label: string;
  icon?: React.ReactElement;
  onPress?: () => void;
  disabled?: boolean;
};

export type SpatialInputGroupProps = Pick<
  SpatialFieldProps,
  "id" | "label" | "value" | "defaultValue" | "onValueChange" | "placeholder" | "disabled" | "readOnly" | "invalid" | "required" | "maxLength" | "material" | "box" | "lift" | "position" | "rotation" | "scale" | "width" | "height"
> & {
  before?: SpatialInputGroupAddon;
  after?: SpatialInputGroupAddon;
  /** One small button inside the well, at its end. */
  action?: SpatialInputGroupAction;
};

/** How wide a text button is for each side of its label, in design px (.gz-button--sm: --gz-space-3). */
const BUTTON_PAD = 12;
/** The button stands this far in front of the well, in design px, so a press on it is its own. */
const BUTTON_LIFT = 6;

/** The small button: no face until it is pointed at or focused, as the kit's ghost button. */
function Action({ id, action, size, material }: { id: string; action: SpatialInputGroupAction; size: [number, number]; material?: GoozzSpatialMaterial }) {
  const { tokens, px, colors } = useGoozzSpatialTheme(material);
  const { state, pointerHandlers } = useSpatialControl({ id, label: action.label, disabled: action.disabled, onPress: action.onPress });
  const frame = React.useMemo(() => centredFrame(size[0], size[1], px(1)), [size, px]);
  return (
    <>
      <SpatialSurface
        size={[px(size[0]), px(size[1])]}
        tone="sunken"
        finish="plain"
        relief="flat"
        depth={0}
        border={0}
        band={0}
        radius={tokens.radius.full}
        animate={false}
        material={material}
        opacity={state.focused || state.phase !== "idle" ? 1 : 0}
        focus={state.focused}
        handlers={pointerHandlers}
        hitPadding={0}
        name={id}
      />
      <SpatialSurfaceFrameContext.Provider value={frame}>
        {action.icon ? (
          <SpatialIcon icon={action.icon} size={16} color={action.disabled ? colors.textMuted : colors.text} lift={3} material={material} />
        ) : (
          <SpatialText variant="label-sm" tone={action.disabled ? "muted" : "auto"} align="center" material={material} lift={3} box={{ x: 0, y: 0, width: size[0], height: size[1] }}>
            {action.label}
          </SpatialText>
        )}
      </SpatialSurfaceFrameContext.Provider>
    </>
  );
}

/** A text addon on the mirror, so the field can name it in aria-describedby. */
function AddonNote({ id, text }: { id: string; text: string }) {
  useSpatialNote(id, "text", text);
  return null;
}

/**
 * One field made of several parts: an icon or a unit before and after the text, and a small button at the end, all
 * in the same well. A press on an addon lands in the text.
 */
function SpatialInputGroup({ before, after, action, id, label, disabled = false, material, box, lift = 0, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, width, height, ...field }: SpatialInputGroupProps) {
  const auto = React.useId();
  const controlId = id ?? `spatial-input-group-${auto}`;
  const { tokens, px, colors } = useGoozzSpatialTheme(material);
  const measure = useSpatialMeasure();
  const outer = React.useContext(SpatialTriggerDescribedContext);
  const placed = useSpatialPlacement(box, lift, position, px(1));
  const size: [number, number] = placed.size ?? [width ?? px(FIELD.width), height ?? px(tokens.size[FIELD.height])];
  const wide = size[0] / px(1);
  const tall = size[1] / px(1);

  const border = spatialBorderPx("field", colors.isGlass && !disabled, tokens);
  const across = (addon: SpatialInputGroupAddon | undefined) => (typeof addon === "string" ? measure(addon, "small").width : addon ? INPUT_GROUP.icon : 0);
  const buttonHeight = Math.max(0, Math.min(INPUT_GROUP.button, tall - 2 * (border + INPUT_GROUP.clear)));
  const buttonWidth = !action ? 0 : action.icon ? buttonHeight : Math.ceil(measure(action.label, "label-sm").width) + 2 * BUTTON_PAD;
  const layout = layoutInputGroup({ width: wide, border, padX: tokens.space[FIELD.padding.x], before: across(before), after: across(after), button: buttonWidth });

  const notes = [["before", before], ["after", after]].flatMap(([side, addon]) => (typeof addon === "string" ? [{ id: `${controlId}-${side as string}`, text: addon }] : []));
  const described = [outer, ...notes.map((note) => mirrorNoteDom(note.id))].filter(Boolean).join(" ") || undefined;

  const addon = (value: SpatialInputGroupAddon | undefined, x: number) =>
    typeof value === "string" ? (
      <SpatialText variant="small" tone="muted" material={material} box={{ x, y: tall / 2 }}>
        {value}
      </SpatialText>
    ) : value ? (
      <SpatialIcon icon={value} size={INPUT_GROUP.icon} color={colors.textMuted} at={{ x: x + INPUT_GROUP.icon / 2, y: tall / 2 }} lift={1} material={material} />
    ) : null;

  const buttonAt: [number, number, number] = [(layout.buttonX + buttonWidth / 2 - wide / 2) * px(1), 0, px(BUTTON_LIFT)];

  return (
    <group position={placed.at} rotation={rotation} scale={scale}>
      {notes.map((note) => (
        <AddonNote key={note.id} id={note.id} text={note.text} />
      ))}
      <SpatialTriggerDescribedContext.Provider value={described}>
        <SpatialField {...field} id={controlId} label={label} disabled={disabled} material={material} width={size[0]} height={size[1]} inset={layout.inset}>
          {addon(before, layout.beforeX)}
          {addon(after, layout.afterX)}
        </SpatialField>
      </SpatialTriggerDescribedContext.Provider>
      {action && (
        <group position={buttonAt}>
          <Action id={`${controlId}-action`} action={{ ...action, disabled: disabled || action.disabled }} size={[buttonWidth, buttonHeight]} material={material} />
        </group>
      )}
    </group>
  );
}

export { SpatialInputGroup };
```

npm: `import { SpatialInputGroup } from "@goozz-ui/ui/spatial"` (after `npm install @goozz-ui/ui three @react-three/fiber @react-three/xr`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { SpatialInputGroupAddon, SpatialInputGroupAction } from "@goozz-ui/ui/spatial"`
