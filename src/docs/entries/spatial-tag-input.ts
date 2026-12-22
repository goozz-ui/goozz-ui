import type { ComponentDoc } from "../content";

export const doc: ComponentDoc = {
  slug: "spatial-tag-input",
  title: "Spatial Tag Input",
  file: "spatial-tag-input",
  section: "Forms",
  order: 92,
  short: "3D tag input: several short words in one field that grows a row at a time.",
  card: {
    what: "Enter, a comma or a pasted list makes tags; Backspace takes the last back.",
    props: "label, value, onValueChange, maxTags",
  },
  dependencies: ["three", "@react-three/fiber"],
  description:
    "3D twin of Tag Input: tags and the text share one well that grows as they wrap. A long tag is cut with an ellipsis, and each has a remove button.",
  examples: [{ id: "spatial-tag-input-demo", description: "Type a word and press Enter, or paste a list." }],
  usage: `import { SpatialTagInput } from "@goozz-ui/ui/spatial"

<SpatialTagInput label="Labels" defaultValue={["rice"]} onValueChange={setTags} />`,
  props: [
    { name: "label", type: "string", default: "required", description: "The accessible name of the field." },
    { name: "value / defaultValue", type: "string[]", default: "[]", description: "The tags." },
    { name: "onValueChange", type: "(tags: string[]) => void", default: "", description: "Called when tags are added or one is removed." },
    { name: "maxTags", type: "number", default: "", description: "The most it takes. Then it only removes." },
    { name: "labels", type: "{ remove, added, removed }", default: "", description: "What a screen reader hears." },
    { name: "placeholder / disabled / readOnly / invalid / required", type: "", default: "", description: "As on the 2D one. The placeholder shows while there is no tag." },
    { name: "width", type: "number", default: "1.44", description: "Width in metres when `box` does not place it. The height follows the rows." },
    { name: "box / lift / position / rotation / scale", type: "", default: "", description: "As on every Spatial control." },
    { name: "material", type: "\"plastic\" | \"glass\"", default: "inherits data-material", description: "Tactile plastic or Liquid Glass." },
  ],
  notes: [
    "A word that is already there is not added again. Capitals do not count as a difference; accents do.",
    "On the keyboard the field comes before the tags' remove buttons added after it, where the 2D order is tags first.",
    "There is no name prop: a scene has no HTML form to send.",
  ],
};
