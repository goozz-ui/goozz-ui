import type { ComponentDoc } from "../content";

export const doc: ComponentDoc = {
  slug: "spatial-form-field",
  title: "Spatial Form Field",
  file: "spatial-form-field",
  section: "Forms",
  order: 80,
  short: "3D field: a label, one control, a hint and an error, wired to each other for the keyboard and for screen readers.",
  card: {
    what: "A labelled control in depth: the label over it, the hint under it, the message rising in red.",
    props: "label, description, error, required, invalid, disabled",
  },
  dependencies: ["three", "@react-three/fiber"],
  description:
    "3D twin of Field: a label, one spatial control, a hint and an error stacked 8px apart. The control takes the field's width and state, and a screen reader hears label, hint and error. It is `SpatialFormField`; `SpatialField` is the well you write in.",
  examples: [
    { id: "spatial-form-field-demo", description: "A village name with a mark and a hint, and a number out of range with its message. Clear the name or step the plots down to see them change." },
  ],
  usage: `import { SpatialFormField, SpatialInput } from "@goozz-ui/ui/spatial"

<SpatialFormField label="Village name" description="Up to 12 letters." required error={error}>
  <SpatialInput value={name} onValueChange={setName} />
</SpatialFormField>`,
  props: [
    { name: "label", type: "string", default: "required", description: "The label over the control (.gz-label), and the control's accessible name when it has none of its own. A press on it focuses the control." },
    { name: "description", type: "string", default: "", description: "The hint under the control, size-sm in --gz-text-muted, read with it (aria-describedby)." },
    { name: "error", type: "string", default: "", description: "The message, size-sm in --gz-danger-ink, rising in with gz-rise. It is a role=\"alert\" node, and marks the field invalid by itself." },
    { name: "required / invalid / disabled", type: "boolean", default: "false / from error / false", description: "Handed to the control. `required` also adds the mark to the label." },
    { name: "children", type: "ReactElement", default: "required", description: "The one control: SpatialInput, SpatialTextarea, SpatialNumberField, SpatialCombobox, SpatialSelect, SpatialInputGroup, SpatialTagInput, SpatialDatePicker or SpatialFileUpload. The field gives it its id, place, width and state." },
    { name: "width", type: "number", default: "1.44", description: "Width in metres when `box` does not place it. The height is what the field holds, centred on `position`." },
    { name: "box / lift / position / rotation / scale", type: "", default: "", description: "As on every Spatial control." },
    { name: "material", type: '"plastic" | "glass"', default: "inherits data-material", description: "Tactile plastic or Liquid Glass." },
  ],
  notes: [
    "Unlike the 2D Field, it is one component with props, not Field, FieldLabel, FieldControl, FieldDescription and FieldError: a 3D scene has no flow to lay parts out in.",
    "SpatialSelect takes the description and `disabled`; it draws no invalid or required state of its own.",
  ],
};
