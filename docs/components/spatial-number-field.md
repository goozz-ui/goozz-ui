# Spatial Number Field

3D twin of NumberField: two outline icon buttons round a centred field. Hold a button to keep going; type a comma or a point; arrows and Page Up and Down step. The value stays in its range and is null while empty.

Docs: https://www.goozz.io/docs/components/spatial-number-field/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/spatial-number-field`

### Usage

```tsx
import { SpatialNumberField } from "@goozz-ui/ui/spatial"

<SpatialNumberField label="Sacks of rice" value={sacks} onValueChange={setSacks} min={0} max={99} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| label | `string` | `required` | The accessible name of the field. Put it in a SpatialFormField to show it. |
| value / defaultValue | `number \| null` | `null` | The number, or null while the field is empty. |
| onValueChange | `(value: number \| null) => void` | – | Called by a step at once, and by typing on Enter or when the field is left. |
| min / max / step | `number` | `- / - / 1` | The range and the size of one step. Page Up and Down take ten. |
| labels | `{ decrease, increase }` | `Decrease / Increase` | Button names. |
| disabled / readOnly / invalid / required / placeholder | `` | – | As on the 2D one. |
| width / height | `number` | `1.44 / 0.18` | Size in metres when `box` does not place it. The buttons are as wide as the field is tall. |
| box / lift / position / rotation / scale | `` | – | As on every Spatial control. |
| material | `"plastic" \| "glass"` | `inherits data-material` | Tactile plastic or Liquid Glass. |

The DOM field in the mirror is a role="spinbutton" with its value and range; the two buttons are out of the tab order, as in 2D.

The digits are not tabular figures: the text is painted on a canvas. The field has no onBlur, onKeyDown or name prop.

### Example

```tsx
import * as React from "react";
import { SpatialFormField, SpatialNumberField } from "@/spatial";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";

export default function SpatialNumberFieldDemo() {
  const [disabled, setDisabled] = React.useState(false);
  const [sacks, setSacks] = React.useState<number | null>(3);
  const [water, setWater] = React.useState<number | null>(1.5);
  return (
    <SpatialDemoFrame
      toggles={[{ id: "disabled", label: "Disabled", checked: disabled, onChange: setDisabled }]}
      status={`Sacks: ${sacks ?? "empty"} · Water: ${water ?? "empty"} l`}
      camera={{ position: [0.14, 0.36, 1.4], fov: 38 }}
      target={[0, 0.25, 0]}
      orbit={{ minDistance: 0.7, maxDistance: 4.8 }}
    >
      <GoozzConsole />
      <SpatialFormField label="Sacks of rice" description={sacks ? `${sacks * 40} coins at the market.` : "Nothing to sell yet."} disabled={disabled} position={[0, 0.43, 0.03]}>
        <SpatialNumberField id="demo-number-sacks" label="Sacks of rice" value={sacks} onValueChange={setSacks} min={0} max={99} />
      </SpatialFormField>
      <SpatialFormField label="Water, litres" disabled={disabled} position={[0, 0.05, 0.03]}>
        <SpatialNumberField id="demo-number-water" label="Water, litres" value={water} onValueChange={setWater} min={0} max={10} step={0.25} />
      </SpatialFormField>
    </SpatialDemoFrame>
  );
}
```

### Source (spatial/components/spatial-number-field.tsx)

```tsx
// The kit's number field (.gz-number in components.css, drawn in 2D by src/components/ui/number-field.tsx): a
// .gz-input with its number centred, between two outline icon buttons. A button steps once when pressed and keeps
// going while held; typing is taken on Enter or when the field is left.
import * as React from "react";
import { Minus, Plus } from "@goozz-ui/icons";
import { BUTTON } from "../button-state";
import { FIELD, SpatialField } from "../field";
import { SpatialIcon } from "../icon";
import { useSpatialControl } from "../input";
import { clampNumber, NUMBER_FIELD, numberKeyStep, readNumber, stepNumber } from "../number-field-state";
import { useSpatialValue } from "../state";
import { SpatialSurface, useSpatialPlacement, type SpatialBox } from "../surface";
import { useGoozzSpatialTheme, type GoozzSpatialMaterial } from "../theme";

export type SpatialNumberFieldLabels = { decrease: string; increase: string };

export type SpatialNumberFieldProps = {
  id?: string;
  /** The accessible name of the field. */
  label: string;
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
  labels?: Partial<SpatialNumberFieldLabels>;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  invalid?: boolean;
  required?: boolean;
  material?: GoozzSpatialMaterial;
  box?: SpatialBox;
  lift?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  /** Width in metres when `box` does not place it. Default: 384px (max-w-sm). */
  width?: number;
  /** Height in metres. Default: --gz-size-control-md, which is the buttons' size too. */
  height?: number;
};

/** One of the two buttons (.gz-button--outline.gz-button--icon): a step when let go, or one after another while held. */
function Step({ id, label, side, up, disabled, position, material, run }: { id: string; label: string; side: number; up: boolean; disabled: boolean; position: [number, number, number]; material?: GoozzSpatialMaterial; run: () => boolean }) {
  const { tokens } = useGoozzSpatialTheme(material);
  const held = React.useRef(false);
  const latest = React.useRef(run);
  latest.current = run;
  const { state, pointerHandlers } = useSpatialControl({
    id,
    label,
    disabled,
    skipTab: true,
    // The release that ends a hold does not step again.
    onPress: () => {
      if (!held.current) latest.current();
      held.current = false;
    },
  });
  const down = state.phase === "pressed" && !disabled;
  React.useEffect(() => {
    if (!down) return;
    held.current = false;
    let timer = window.setTimeout(function again() {
      held.current = latest.current();
      if (held.current) timer = window.setTimeout(again, NUMBER_FIELD.holdEveryMs);
    }, NUMBER_FIELD.holdDelayMs);
    return () => window.clearTimeout(timer);
  }, [down]);

  return (
    <SpatialSurface
      size={[side, side]}
      tone="surface"
      finish="button"
      state={disabled ? "disabled" : state.phase === "pressed" ? "pressed" : state.phase === "hovered" ? "hover" : "rest"}
      material={material}
      animate
      glint={{ ...BUTTON.glint, left: NUMBER_FIELD.glintLeft }}
      focus={state.focused && !disabled}
      handlers={pointerHandlers}
      hitPadding={tokens.space["1"]}
      position={position}
      name={id}
    >
      {/* .gz-button svg: 1.15em of the md button's type. */}
      <SpatialIcon icon={up ? <Plus tint={false} /> : <Minus tint={false} />} size={NUMBER_FIELD.iconEm * tokens.font.sizeMd} material={material} />
    </SpatialSurface>
  );
}

/**
 * 3D number field: a minus and a plus beside a number you can type. Hold a button to keep going, use the arrows and
 * Page Up and Down, write a comma or a point. The value is held in its range, and is null while the field is empty.
 */
function SpatialNumberField({ id, label, value: valueProp, defaultValue = null, onValueChange, min, max, step = 1, labels, placeholder, disabled = false, readOnly = false, invalid, required, material, box, lift = 0, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, width, height }: SpatialNumberFieldProps) {
  const auto = React.useId();
  const controlId = id ?? `spatial-number-${auto}`;
  const { tokens, px } = useGoozzSpatialTheme(material);
  const placed = useSpatialPlacement(box, lift, position, px(1));
  const [value, setValue] = useSpatialValue<number | null>(valueProp, defaultValue, onValueChange);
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
  const off = disabled || readOnly;
  const move = (by: number) => !off && commit(stepNumber(typed(), by, min, max));

  const size: [number, number] = placed.size ?? [width ?? px(FIELD.width), height ?? px(tokens.size[FIELD.height])];
  const side = size[1];
  const room = Math.max(0, size[0] - 2 * side - 2 * px(tokens.space["2"]));
  const edge = size[0] / 2 - side / 2;
  const labelOf = { decrease: "Decrease", increase: "Increase", ...labels };

  return (
    <group position={placed.at} rotation={rotation} scale={scale}>
      <Step id={`${controlId}-decrease`} label={labelOf.decrease} side={side} up={false} position={[-edge, 0, 0]} material={material} run={() => move(-step)} disabled={off || (value !== null && min !== undefined && value <= min)} />
      <SpatialField
        id={controlId}
        label={label}
        value={draft ?? (value === null ? "" : String(value))}
        onValueChange={setDraft}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readOnly}
        invalid={invalid}
        required={required}
        material={material}
        width={room}
        height={size[1]}
        align="center"
        paddingX={tokens.space["2"]}
        dom={{
          role: "spinbutton",
          "aria-valuenow": value ?? undefined,
          "aria-valuemin": min,
          "aria-valuemax": max,
          inputMode: Number.isInteger(step) && (min ?? -1) >= 0 ? "numeric" : "decimal",
          onBlur: settle,
          onKeyDown: (event) => {
            if (event.nativeEvent.isComposing || readOnly) return;
            if (event.key === "Enter") return settle();
            const by = numberKeyStep(event.key, step);
            if (by === undefined) return;
            event.preventDefault();
            move(by);
          },
        }}
      />
      <Step id={`${controlId}-increase`} label={labelOf.increase} side={side} up position={[edge, 0, 0]} material={material} run={() => move(step)} disabled={off || (value !== null && max !== undefined && value >= max)} />
    </group>
  );
}

export { SpatialNumberField };
```

npm: `import { SpatialNumberField } from "@goozz-ui/ui/spatial"` (after `npm install @goozz-ui/ui three @react-three/fiber @react-three/xr`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
