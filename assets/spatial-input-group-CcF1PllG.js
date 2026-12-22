var e=`// The kit's input group (.gz-input-group in components.css, drawn in 2D by src/components/ui/input-group.tsx): one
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
  /** The button's text, and its accessible name. With an \`icon\` it is the name alone. */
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
  const controlId = id ?? \`spatial-input-group-\${auto}\`;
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

  const notes = [["before", before], ["after", after]].flatMap(([side, addon]) => (typeof addon === "string" ? [{ id: \`\${controlId}-\${side as string}\`, text: addon }] : []));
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
          <Action id={\`\${controlId}-action\`} action={{ ...action, disabled: disabled || action.disabled }} size={[buttonWidth, buttonHeight]} material={material} />
        </group>
      )}
    </group>
  );
}

export { SpatialInputGroup };
`;export{e as default};