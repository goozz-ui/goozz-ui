import type { ComponentDoc } from "../content";

export const doc: ComponentDoc = {
  slug: "spatial-combobox",
  title: "Spatial Combobox",
  file: "spatial-combobox",
  section: "Forms",
  order: 84,
  short: "3D combobox: a select you can type in, its list on a floating board under the field.",
  card: {
    what: "Type to filter, with or without accents; arrows and Enter choose.",
    props: "label, options, value, onValueChange",
  },
  dependencies: ["three", "@react-three/fiber"],
  description:
    "3D twin of Combobox: a field that filters its own list, with keywords, groups, disabled options and an empty line. Accents never hide a match, only an option can be chosen, and emptying the text clears the value.",
  examples: [{ id: "spatial-combobox-demo", description: "Crops in two groups. Type \"maize\", or \"jalapeno\" without its accent." }],
  usage: `import { SpatialCombobox } from "@goozz-ui/ui/spatial"

<SpatialCombobox label="Crop to plant" options={[{ value: "rice", label: "Rice", group: "Fields" }]} value={crop} onValueChange={setCrop} />`,
  props: [
    { name: "label", type: "string", default: "required", description: "The accessible name of the field and of its list." },
    { name: "options", type: "SpatialComboboxOption[]", default: "required", description: "{ value, label, keywords?, group?, disabled? }. Keep a group's options next to each other." },
    { name: "value / defaultValue", type: "string | null", default: "null", description: "The value of the chosen option." },
    { name: "onValueChange", type: "(value: string | null) => void", default: "", description: "Called when an option is chosen, or with null when the text is emptied and the field left." },
    { name: "labels", type: "{ toggle, empty }", default: "Show options / No matches", description: "Built-in strings." },
    { name: "placeholder / disabled / readOnly / invalid / required", type: "", default: "", description: "As on the 2D one." },
    { name: "width / height", type: "number", default: "1.44 / 0.18", description: "Size in metres when `box` does not place it. The list is as wide, at least 180px, and at most 320px tall." },
    { name: "box / lift / position / rotation / scale", type: "", default: "", description: "As on every Spatial control." },
    { name: "material", type: '"plastic" | "glass"', default: "inherits data-material", description: "Tactile plastic or Liquid Glass." },
  ],
  notes: [
    "The list is the menu's board (SpatialLayer, role listbox) with the menu's own rows. The field keeps the focus and names the lit option in aria-activedescendant.",
    "A text too long for the field scrolls where the 2D one ends in an ellipsis. There is no name prop: a scene has no HTML form to send.",
  ],
};
