var e=`// The kit's field (.gz-field in components.css, drawn in 2D by src/components/ui/field.tsx): a label, one control,
// a hint and a message, wired to each other on the DOM mirror. It is not SpatialField, which is the well you write
// in (../field) and kept that name first.
import * as React from "react";
import { FIELD, SpatialFieldGrowContext } from "../field";
import { FORM_FIELD_ERROR_ANIMATION, formFieldRows } from "../form-field-state";
import { SpatialTriggerDescribedContext, useOptionalSpatialContext, useSpatialNote } from "../input";
import { mirrorNoteDom } from "../mirror-state";
import { SpatialPoseGroup } from "../pose-group";
import { useSpatialPlacement, type SpatialBox } from "../surface";
import { SpatialText, useSpatialMeasure } from "../text";
import { useGoozzSpatialTheme, type GoozzSpatialMaterial } from "../theme";
import { useKitAnimation, useSpatialPose } from "../use-motion";
import { SpatialTextarea } from "./spatial-textarea";

export type SpatialFormFieldProps = {
  /** The id of the control; the hint and the message take theirs from it. Automatic when omitted. */
  id?: string;
  /** The label over the control, and its accessible name when it has none of its own. */
  label: string;
  /** The hint under the control (.gz-field__hint). */
  description?: string;
  /** The message under an invalid control (.gz-field__error). A message marks the field invalid by itself. */
  error?: string;
  invalid?: boolean;
  disabled?: boolean;
  /** Adds the mark to the label and aria-required to the control. */
  required?: boolean;
  /** The one control: a SpatialInput, SpatialTextarea, SpatialNumberField, SpatialCombobox, SpatialSelect, SpatialInputGroup, SpatialTagInput, SpatialDatePicker or SpatialFileUpload. It is given its place and its width. */
  children: React.ReactElement<any>;
  material?: GoozzSpatialMaterial;
  /** Where the field stands on a board, in design px. Its height is what it holds. */
  box?: SpatialBox;
  lift?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  /** Width in metres when \`box\` does not place it. Default: 384px (max-w-sm). */
  width?: number;
};

/** One line of the mirror under the control: the hint as text, the message as an alert. */
function Note({ id, role, text }: { id: string; role: "text" | "alert"; text: string }) {
  useSpatialNote(id, role, text);
  return null;
}

/**
 * A labelled control in 3D, centred on its position: label, control, hint, message, --gz-space-2 apart. A press
 * on the label puts the focus on the control, and a screen reader hears the label, the hint and the message.
 */
function SpatialFormField({ id, label, description, error, invalid, disabled, required, children, material, box, lift = 0, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1, width }: SpatialFormFieldProps) {
  const auto = React.useId();
  const controlId = id ?? children.props.id ?? \`spatial-form-field-\${auto}\`;
  const { tokens, px } = useGoozzSpatialTheme(material);
  const measure = useSpatialMeasure();
  const spatial = useOptionalSpatialContext();
  const placed = useSpatialPlacement(box, lift, position, px(1));
  const rise = useSpatialPose(useKitAnimation(FORM_FIELD_ERROR_ANIMATION), error, Boolean(error));

  const wide = placed.size ? placed.size[0] / px(1) : (width ?? px(FIELD.width)) / px(1);
  // A control that grows with what it holds says its own height (SpatialTagInput, SpatialFileUpload).
  const [grown, setGrown] = React.useState<number | null>(null);
  const tall = grown !== null ? grown : children.props.height ? children.props.height / px(1) : children.type === SpatialTextarea || children.props.multiline ? FIELD.minHeight : tokens.size[FIELD.height];
  const star = required ? measure("*", "small").width : 0;
  const name = measure(label, "small", wide - (star ? star + tokens.space["1"] : 0));
  const hint = description ? measure(description, "small", wide).height : 0;
  const message = error ? measure(error, "small", wide).height : 0;
  const { tops, height } = formFieldRows([name.height, tall, hint, message], tokens.space["2"]);
  // The centre of a row, in metres from the centre of the field.
  const at = (row: number, size: number) => (height / 2 - tops[row] - size / 2) * px(1);
  // A piece \`across\` design px wide that starts \`from\` the left edge, as a position of its centre.
  const across = (from: number, across: number) => (from + across / 2 - wide / 2) * px(1);
  const described = [description && mirrorNoteDom(\`\${controlId}-hint\`), error && mirrorNoteDom(\`\${controlId}-error\`)].filter(Boolean).join(" ") || undefined;

  return (
    <group position={placed.at} rotation={rotation} scale={scale}>
      <group
        onClick={(event) => {
          event.stopPropagation();
          spatial?.focusMirror(controlId);
        }}
      >
        <SpatialText variant="small" material={material} maxWidth={name.width} position={[across(0, name.width), at(0, name.height), 0]}>
          {label}
        </SpatialText>
      </group>
      {required && (
        // .gz-field__required: --gz-danger-ink, its --gz-space-2 gap to the label taken back to --gz-space-1.
        <SpatialText variant="small" tone="danger" material={material} position={[across(name.width + tokens.space["1"], star), at(0, name.height), 0]}>
          *
        </SpatialText>
      )}
      <SpatialTriggerDescribedContext.Provider value={described}>
        <SpatialFieldGrowContext.Provider value={setGrown}>
        {React.cloneElement(children, {
          id: controlId,
          label: children.props.label ?? label,
          width: wide * px(1),
          height: tall * px(1),
          position: [0, at(1, tall), 0],
          box: undefined,
          material: children.props.material ?? material,
          invalid: children.props.invalid ?? invalid ?? Boolean(error),
          required: children.props.required ?? required,
          disabled: disabled || children.props.disabled,
        })}
        </SpatialFieldGrowContext.Provider>
      </SpatialTriggerDescribedContext.Provider>
      {description && (
        <>
          <Note id={\`\${controlId}-hint\`} role="text" text={description} />
          <SpatialText variant="small" tone="muted" material={material} maxWidth={wide} position={[across(0, measure(description, "small", wide).width), at(2, hint), 0]}>
            {description}
          </SpatialText>
        </>
      )}
      {error && (
        <>
          <Note id={\`\${controlId}-error\`} role="alert" text={error} />
          <SpatialPoseGroup pose={rise}>
            <SpatialText variant="small" tone="danger" material={material} maxWidth={wide} position={[across(0, measure(error, "small", wide).width), at(3, message), 0]}>
              {error}
            </SpatialText>
          </SpatialPoseGroup>
        </>
      )}
    </group>
  );
}

export { SpatialFormField };
`;export{e as default};