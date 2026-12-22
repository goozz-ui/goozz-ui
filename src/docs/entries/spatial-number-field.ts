import type { ComponentDoc } from "../content";

export const doc: ComponentDoc = {
  slug: "spatial-number-field",
  title: "Spatial Number Field",
  file: "spatial-number-field",
  section: "Forms",
  order: 82,
  short: "3D number field: a minus and a plus beside a number you can type, held to repeat.",
  card: {
    what: "A number in depth between two block buttons: step, hold, type or use the arrows.",
    props: "label, value, min, max, step, onValueChange",
  },
  dependencies: ["three", "@react-three/fiber", "@goozz-ui/icons"],
  description:
    "3D twin of NumberField: two outline icon buttons round a centred field. Hold a button to keep going; type a comma or a point; arrows and Page Up and Down step. The value stays in its range and is null while empty.",
  examples: [{ id: "spatial-number-field-demo", description: "Sacks of rice from 0 to 99, and water in quarter litres. Press or hold a button, or type and press Enter." }],
  usage: `import { SpatialNumberField } from "@goozz-ui/ui/spatial"

<SpatialNumberField label="Sacks of rice" value={sacks} onValueChange={setSacks} min={0} max={99} />`,
  props: [
    { name: "label", type: "string", default: "required", description: "The accessible name of the field. Put it in a SpatialFormField to show it." },
    { name: "value / defaultValue", type: "number | null", default: "null", description: "The number, or null while the field is empty." },
    { name: "onValueChange", type: "(value: number | null) => void", default: "", description: "Called by a step at once, and by typing on Enter or when the field is left." },
    { name: "min / max / step", type: "number", default: "- / - / 1", description: "The range and the size of one step. Page Up and Down take ten." },
    { name: "labels", type: "{ decrease, increase }", default: "Decrease / Increase", description: "Button names." },
    { name: "disabled / readOnly / invalid / required / placeholder", type: "", default: "", description: "As on the 2D one." },
    { name: "width / height", type: "number", default: "1.44 / 0.18", description: "Size in metres when `box` does not place it. The buttons are as wide as the field is tall." },
    { name: "box / lift / position / rotation / scale", type: "", default: "", description: "As on every Spatial control." },
    { name: "material", type: '"plastic" | "glass"', default: "inherits data-material", description: "Tactile plastic or Liquid Glass." },
  ],
  notes: [
    "The DOM field in the mirror is a role=\"spinbutton\" with its value and range; the two buttons are out of the tab order, as in 2D.",
    "The digits are not tabular figures: the text is painted on a canvas. The field has no onBlur, onKeyDown or name prop.",
  ],
};
