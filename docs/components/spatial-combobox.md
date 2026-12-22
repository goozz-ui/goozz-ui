# Spatial Combobox

3D twin of Combobox: a field that filters its own list, with keywords, groups, disabled options and an empty line. Accents never hide a match, only an option can be chosen, and emptying the text clears the value.

Docs: https://www.goozz.io/docs/components/spatial-combobox/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/spatial-combobox`

### Usage

```tsx
import { SpatialCombobox } from "@goozz-ui/ui/spatial"

<SpatialCombobox label="Crop to plant" options={[{ value: "rice", label: "Rice", group: "Fields" }]} value={crop} onValueChange={setCrop} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| label | `string` | `required` | The accessible name of the field and of its list. |
| options | `SpatialComboboxOption[]` | `required` | { value, label, keywords?, group?, disabled? }. Keep a group's options next to each other. |
| value / defaultValue | `string \| null` | `null` | The value of the chosen option. |
| onValueChange | `(value: string \| null) => void` | – | Called when an option is chosen, or with null when the text is emptied and the field left. |
| labels | `{ toggle, empty }` | `Show options / No matches` | Built-in strings. |
| placeholder / disabled / readOnly / invalid / required | `` | – | As on the 2D one. |
| width / height | `number` | `1.44 / 0.18` | Size in metres when `box` does not place it. The list is as wide, at least 180px, and at most 320px tall. |
| box / lift / position / rotation / scale | `` | – | As on every Spatial control. |
| material | `"plastic" \| "glass"` | `inherits data-material` | Tactile plastic or Liquid Glass. |

The list is the menu's board (SpatialLayer, role listbox) with the menu's own rows. The field keeps the focus and names the lit option in aria-activedescendant.

A text too long for the field scrolls where the 2D one ends in an ellipsis. There is no name prop: a scene has no HTML form to send.

### Example

```tsx
import * as React from "react";
import { SpatialCombobox, SpatialFormField, type SpatialComboboxOption } from "@/spatial";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";

const crops: SpatialComboboxOption[] = [
  { value: "rice", label: "Rice", group: "Fields" },
  { value: "corn", label: "Corn", keywords: ["maize"], group: "Fields" },
  { value: "wheat", label: "Wheat", group: "Fields" },
  { value: "chilli", label: "Jalapeño", group: "Garden" },
  { value: "pumpkin", label: "Pumpkin", group: "Garden" },
  { value: "melon", label: "Melon (winter)", group: "Garden", disabled: true },
];

export default function SpatialComboboxDemo() {
  const [disabled, setDisabled] = React.useState(false);
  const [crop, setCrop] = React.useState<string | null>("rice");
  return (
    <SpatialDemoFrame
      toggles={[{ id: "disabled", label: "Disabled", checked: disabled, onChange: setDisabled }]}
      status={`Crop: ${crop ?? "none"}`}
      camera={{ position: [0.16, 0.24, 2.3], fov: 38 }}
      target={[0, 0.22, 0]}
      orbit={{ minDistance: 0.7, maxDistance: 4.8 }}
    >
      <GoozzConsole />
      <SpatialFormField label="Crop to plant" description="Try “maize”, or “jalapeno” without its accent." disabled={disabled} position={[0, 0.54, 0.03]}>
        <SpatialCombobox id="demo-combobox" label="Crop to plant" options={crops} value={crop} onValueChange={setCrop} placeholder="Type a crop" />
      </SpatialFormField>
    </SpatialDemoFrame>
  );
}
```

### Source (spatial/components/spatial-combobox.tsx)

```tsx
// The kit's combobox (.gz-combobox and .gz-menu--combobox, drawn in 2D by src/components/ui/combobox.tsx): a
// .gz-input you filter a list with, and only an option of the list can be chosen. The field keeps the focus while
// the list is open; the list is the menu's board on the floating layer, its rows the menu's own.
import * as React from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { COMBOBOX, comboboxNext, comboboxRows, comboboxSearch, type SpatialComboboxOption } from "../combobox-state";
import { FIELD, SpatialField } from "../field";
import { SpatialGlyph } from "../glyph";
import { useOptionalSpatialContext, useSpatialControl } from "../input";
import { SpatialLayer } from "../layer";
import { layoutList, listRowPlace } from "../list-state";
import { MENU } from "../menu-state";
import { mirrorLayerDom } from "../mirror-state";
import { SpatialViewportContext } from "../scroller";
import { useSpatialValue } from "../state";
import { SpatialSurface, useSpatialPlacement, type SpatialBox } from "../surface";
import { useSpatialMeasure } from "../text";
import { useGoozzSpatialTheme, type GoozzSpatialMaterial } from "../theme";
import { SPATIAL_REST, type SpatialPose } from "../material";
import { useSpatialTween } from "../use-motion";
import { SpatialMenuBoard, SpatialMenuCheckboxItem, SpatialMenuEmpty, SpatialMenuHeldContext, SpatialMenuLabel } from "./spatial-dropdown-menu";

/** The toggle stands this far in front of the field, in design px, so a press at the right end is its own. */
const TOGGLE_LIFT = 6;

export type SpatialComboboxLabels = { toggle: string; empty: string };

export type SpatialComboboxProps = {
  id?: string;
  /** The accessible name of the field and of its list. */
  label: string;
  options: readonly SpatialComboboxOption[];
  /** The value of the chosen option, or null. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  /** Built-in strings (localisation). */
  labels?: Partial<SpatialComboboxLabels>;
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
  height?: number;
};

/** The chevron on the field's face (.gz-combobox__toggle svg): down, up while the list is open, small while pressed. */
function Chevron({ open, pressed, disabled, at, material }: { open: boolean; pressed: boolean; disabled: boolean; at: { x: number; y: number }; material?: GoozzSpatialMaterial }) {
  const { tokens } = useGoozzSpatialTheme(material);
  const turn = useSpatialTween(open ? -COMBOBOX.turn : COMBOBOX.turn, tokens.motion.base, tokens.motion.easeBounce);
  const pose = React.useRef<SpatialPose>({ ...SPATIAL_REST, turn: turn.current });
  const scale = pressed ? COMBOBOX.pressed : 1;
  useFrame(() => {
    pose.current = { ...SPATIAL_REST, turn: turn.current, scaleX: scale, scaleY: scale };
  });
  return <SpatialGlyph glyph="chevron" size={COMBOBOX.chevron} tone={disabled ? "muted" : "auto"} at={at} lift={3} pose={pose} material={material} />;
}

/** The toggle's room at the field's right end: no face of its own, only what a press lands on and its node on the mirror. */
function Toggle({ id, label, open, disabled, height, position, material, onPress, onPressed }: { id: string; label: string; open: boolean; disabled: boolean; height: number; position: [number, number, number]; material?: GoozzSpatialMaterial; onPress: () => void; onPressed: (pressed: boolean) => void }) {
  const { px } = useGoozzSpatialTheme(material);
  const { state, pointerHandlers } = useSpatialControl({ id, label, disabled, skipTab: true, expanded: open, onPress });
  const pressed = state.phase === "pressed";
  React.useEffect(() => onPressed(pressed), [pressed, onPressed]);
  return (
    <SpatialSurface
      size={[px(COMBOBOX.toggle), height]}
      position={position}
      tone="surface"
      finish="none"
      relief="flat"
      depth={0}
      border={0}
      band={0}
      opacity={0}
      animate={false}
      hitPadding={0}
      handlers={{
        ...pointerHandlers,
        // The text field keeps the focus, as the 2D toggle's mousedown is prevented.
        onPointerDown: (event) => {
          (event.nativeEvent as Event | undefined)?.preventDefault();
          pointerHandlers.onPointerDown(event);
        },
      }}
      name={id}
    />
  );
}

/** Brings the lit row into the board's window, as the 2D list scrolls its active option into view. */
function IntoView({ from, to }: { from: number; to: number }) {
  const show = React.useContext(SpatialViewportContext)?.show;
  React.useEffect(() => {
    show?.(from, to);
  }, [show, from, to]);
  return null;
}

/**
 * 3D combobox: a select you can type in. The text finds an option with or without its accents, by its label or its
 * keywords; arrows and Enter choose, Escape or a press outside closes, and only an option can be chosen.
 */
function SpatialCombobox({ id, label, options, value: valueProp, defaultValue = null, onValueChange, labels, placeholder, disabled = false, readOnly = false, invalid, required, material, box, lift = 0, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, width, height }: SpatialComboboxProps) {
  const auto = React.useId();
  const controlId = id ?? `spatial-combobox-${auto}`;
  const listId = `${controlId}-list`;
  const { tokens, px } = useGoozzSpatialTheme(material);
  const spatial = useOptionalSpatialContext();
  const measure = useSpatialMeasure();
  const placed = useSpatialPlacement(box, lift, position, px(1));
  const anchor = React.useRef<THREE.Group>(null);
  const [value, setValue] = useSpatialValue<string | null>(valueProp, defaultValue, onValueChange);
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState<string | null>(null);
  const [cursor, setCursor] = React.useState(-1);
  const [pressed, setPressed] = React.useState(false);
  const text = { toggle: "Show options", empty: "No matches", ...labels };

  const chosen = options.find((option) => option.value === value);
  const shown = query ?? chosen?.label ?? "";
  const matches = query === null ? [...options] : comboboxSearch(options, query);
  const active = open && matches[cursor] && !matches[cursor].disabled ? cursor : -1;
  const rows = comboboxRows(matches);
  const rowId = (option: SpatialComboboxOption) => `${controlId}-option-${option.value}`;
  const held = (id: string) => {
    const row = rows.find((row) => !("group" in row) && rowId(row.option) === id);
    return row && !("group" in row) ? { highlighted: row.index === active, domId: `mirror-${id}`, onHover: () => setCursor(row.index) } : undefined;
  };

  const size: [number, number] = placed.size ?? [width ?? px(FIELD.width), height ?? px(tokens.size[FIELD.height])];
  const off = disabled || readOnly;
  const empty = open && matches.length === 0;
  React.useEffect(() => {
    if (empty) spatial?.announce(text.empty);
  }, [empty, spatial, text.empty]);

  // Read by what runs after a press has already closed the list.
  const typed = React.useRef(query);
  typed.current = query;
  const close = () => {
    setOpen(false);
    setQuery(null);
  };
  /** Left by a blur or a press outside: a text emptied by hand chooses nothing. */
  const leave = () => {
    if (typed.current !== null && typed.current.trim() === "" && value !== null) setValue(null);
    typed.current = null;
    close();
  };
  const show = () => {
    if (off || open) return;
    const at = options.findIndex((option) => option.value === value && !option.disabled);
    setQuery(null);
    setCursor(at >= 0 ? at : comboboxNext(options, -1, 1));
    setOpen(true);
  };
  const choose = (option: SpatialComboboxOption) => {
    if (option.disabled) return;
    typed.current = null;
    close();
    if (option.value !== value) setValue(option.value);
  };
  const type = (next: string) => {
    setQuery(next);
    setOpen(true);
    setCursor(comboboxSearch(options, next).findIndex((option) => !option.disabled));
  };
  const heights = rows.map((row) => ("group" in row ? tokens.space["2"] + tokens.space["1"] + measure(row.group, "tiny").height : MENU.itemHeight));
  const lit = rows.findIndex((row) => !("group" in row) && row.index === active);
  const place = lit < 0 ? null : listRowPlace(layoutList(rows.length, (at) => heights[at]), lit);

  return (
    <group ref={anchor} position={placed.at} rotation={rotation} scale={scale}>
      <SpatialField
        id={controlId}
        label={label}
        value={shown}
        onValueChange={type}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readOnly}
        invalid={invalid}
        required={required}
        material={material}
        width={size[0]}
        height={size[1]}
        // .gz-combobox .gz-input: padding-right var(--gz-size-touch).
        inset={{ right: COMBOBOX.toggle - tokens.space[FIELD.padding.x] }}
        // A press on the shut field selects its text whole, to be typed over, and opens the list.
        onPress={() => {
          if (open) return;
          (document.activeElement as HTMLInputElement | null)?.select?.();
          show();
        }}
        dom={{
          role: "combobox",
          "aria-autocomplete": "list",
          "aria-expanded": open,
          "aria-controls": open ? mirrorLayerDom(listId) : undefined,
          "aria-activedescendant": active >= 0 ? `mirror-${rowId(matches[active])}` : undefined,
          spellCheck: false,
          onBlur: leave,
          onKeyDown: (event) => {
            if (event.nativeEvent.isComposing || readOnly) return;
            if (event.key === "ArrowDown" || event.key === "ArrowUp") {
              event.preventDefault();
              if (!open) return show();
              setCursor(comboboxNext(matches, active, event.key === "ArrowDown" ? 1 : -1));
            } else if (event.key === "Enter" && open) {
              event.preventDefault();
              if (active >= 0) choose(matches[active]);
            } else if (event.key === "Escape" && open) {
              event.preventDefault();
              // A dialog around the field stays open.
              event.stopPropagation();
              close();
            }
          },
        }}
      >
        <Chevron open={open} pressed={pressed} disabled={off} at={{ x: (size[0] / px(1)) - COMBOBOX.toggle / 2, y: size[1] / px(1) / 2 }} material={material} />
      </SpatialField>
      <Toggle
        id={`${controlId}-toggle`}
        label={text.toggle}
        open={open}
        disabled={off}
        height={size[1]}
        position={[size[0] / 2 - px(COMBOBOX.toggle) / 2, 0, px(TOGGLE_LIFT)]}
        onPressed={setPressed}
        material={material}
        onPress={() => {
          spatial?.focusMirror(controlId);
          if (open) close();
          else show();
        }}
      />
      <SpatialLayer
        kind="menu"
        role="listbox"
        id={listId}
        anchor={anchor}
        open={open}
        onOpenChange={(next) => {
          if (!next) leave();
        }}
        size={{ width: Math.max(size[0] / px(1), COMBOBOX.minWidth), height: "auto" }}
        maxHeight={COMBOBOX.maxHeight}
        label={label}
        material={material}
        autoFocus={false}
        keepFocus
        fitSide
      >
        {matches.length === 0 ? (
          <SpatialMenuEmpty text={text.empty} material={material} />
        ) : (
          <SpatialMenuHeldContext.Provider value={held}>
            <SpatialMenuBoard
              material={material}
              rows={rows.map((row) =>
                "group" in row ? (
                  <SpatialMenuLabel key={`group-${row.group}`} label={row.group} />
                ) : (
                  <SpatialMenuCheckboxItem
                    key={row.option.value}
                    id={rowId(row.option)}
                    role="option"
                    label={row.option.label}
                    disabled={row.option.disabled}
                    checked={row.option.value === value}
                    onCheckedChange={() => choose(row.option)}
                  />
                ),
              )}
            />
          </SpatialMenuHeldContext.Provider>
        )}
        {place && <IntoView from={place.start} to={place.start + place.size} />}
      </SpatialLayer>
    </group>
  );
}

export { SpatialCombobox };
export type { SpatialComboboxOption };
```

npm: `import { SpatialCombobox } from "@goozz-ui/ui/spatial"` (after `npm install @goozz-ui/ui three @react-three/fiber @react-three/xr`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
