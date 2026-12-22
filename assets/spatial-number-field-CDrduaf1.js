var e=`// The kit's number field (.gz-number in components.css, drawn in 2D by src/components/ui/number-field.tsx): a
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
  /** Width in metres when \`box\` does not place it. Default: 384px (max-w-sm). */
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
  const controlId = id ?? \`spatial-number-\${auto}\`;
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
      <Step id={\`\${controlId}-decrease\`} label={labelOf.decrease} side={side} up={false} position={[-edge, 0, 0]} material={material} run={() => move(-step)} disabled={off || (value !== null && min !== undefined && value <= min)} />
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
      <Step id={\`\${controlId}-increase\`} label={labelOf.increase} side={side} up position={[edge, 0, 0]} material={material} run={() => move(step)} disabled={off || (value !== null && max !== undefined && value >= max)} />
    </group>
  );
}

export { SpatialNumberField };
`;export{e as default};