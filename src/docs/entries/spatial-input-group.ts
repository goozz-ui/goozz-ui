import type { ComponentDoc } from "../content";

export const doc: ComponentDoc = {
  slug: "spatial-input-group",
  title: "Spatial Input Group",
  file: "spatial-input-group",
  section: "Forms",
  order: 90,
  short: "3D input group: an icon or a unit, the text and a small button in one well.",
  card: {
    what: "One well with addons and a button; a press on an addon goes to the text.",
    props: "label, before, after, action",
  },
  dependencies: ["three", "@react-three/fiber"],
  description:
    "3D twin of Input Group: an icon or a short text before and after the field, and one small button at its end, all in the same well.",
  examples: [{ id: "spatial-input-group-demo", description: "A search with a clear button, a price with its unit, and a link with a copy button." }],
  usage: `import { SpatialInputGroup } from "@goozz-ui/ui/spatial"

<SpatialInputGroup label="Price" after="coins / kg" value={price} onValueChange={setPrice} />`,
  props: [
    { name: "label", type: "string", default: "required", description: "The accessible name of the field." },
    { name: "before / after", type: "string | <svg> element", default: "", description: "An icon, which only decorates, or a short text, which describes the field to a screen reader." },
    { name: "action", type: "{ label, icon?, onPress?, disabled? }", default: "", description: "One ghost button inside the well. With an icon the label is its name; without, it shows the label." },
    { name: "value / defaultValue / onValueChange", type: "string", default: "", description: "As on SpatialInput." },
    { name: "placeholder / disabled / readOnly / invalid / required / maxLength", type: "", default: "", description: "As on SpatialInput." },
    { name: "width / height", type: "number", default: "1.44 / 0.18", description: "Size in metres when `box` does not place it." },
    { name: "box / lift / position / rotation / scale", type: "", default: "", description: "As on every Spatial control." },
    { name: "material", type: "\"plastic\" | \"glass\"", default: "inherits data-material", description: "Tactile plastic or Liquid Glass." },
  ],
  notes: [
    "The 2D one takes its parts as children; here they are props, since a scene has no inline layout to place them.",
    "The button stands a little inside the border instead of stretching to it.",
  ],
};
