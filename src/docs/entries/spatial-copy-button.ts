import type { ComponentDoc } from "../content";

export const doc: ComponentDoc = {
  slug: "spatial-copy-button",
  title: "Spatial Copy Button",
  file: "spatial-copy-button",
  section: "Components",
  order: 12,
  short: "3D copy button: copies a text, turns its icon into a check and says so.",
  card: {
    what: "Press it: a check for two seconds, and the text is on the clipboard.",
    props: "value, label, labels",
  },
  dependencies: ["three", "@react-three/fiber", "@goozz-ui/icons"],
  description:
    "3D twin of Copy Button: an outline small button that puts a text on the clipboard. Its icon turns into a check for two seconds, and a screen reader hears whether it worked.",
  examples: [{ id: "spatial-copy-button-demo", description: "A code with an icon beside it, and a button with words." }],
  usage: `import { SpatialCopyButton } from "@goozz-ui/ui/spatial"

<SpatialCopyButton value={inviteCode} />
<SpatialCopyButton value={link} label="Copy link" />`,
  props: [
    { name: "value", type: "string", default: "required", description: "The text that goes to the clipboard." },
    { name: "label", type: "string", default: "", description: "Words beside the icon. Without them the button is an icon named by labels.copy." },
    { name: "labels", type: "{ copy, copied, failed }", default: "Copy / Copied / Could not copy", description: "Built-in strings." },
    { name: "disabled / sound", type: "boolean", default: "false / true", description: "As on every Spatial button." },
    { name: "box / lift / position / rotation / scale", type: "", default: "", description: "As on every Spatial control." },
    { name: "material", type: '"plastic" | "glass"', default: "inherits data-material", description: "Tactile plastic or Liquid Glass." },
  ],
  notes: ["The clipboard needs a secure origin (https or localhost). Where it is refused the button shows its invalid ring and says so."],
};
