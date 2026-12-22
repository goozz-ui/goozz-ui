import type { ComponentDoc } from "../content";

export const doc: ComponentDoc = {
  slug: "spatial-rating",
  title: "Spatial Rating",
  file: "spatial-rating",
  section: "Forms",
  order: 32,
  short: "3D rating: a score in stars, picked with a press or the arrows, or shown down to a part of a star.",
  card: {
    what: "Pick a star and the new ones land one after another.",
    props: "label, value, onValueChange, readOnly",
  },
  dependencies: ["three", "@react-three/fiber", "@goozz-ui/icons"],
  description:
    "3D twin of Rating: stars that are a radio group. Point at one to light up to it, press it or use the arrow keys to pick it. With readOnly it is one picture with part-filled stars.",
  examples: [{ id: "spatial-rating-demo", description: "Rate the soup, and an average beside its name." }],
  usage: `import { SpatialRating } from "@goozz-ui/ui/spatial"

<SpatialRating label="Rate the soup" onValueChange={(score) => save(score)} />
<SpatialRating readOnly label="Soup" value={4.3} />`,
  props: [
    { name: "label", type: "string", default: "required", description: "The accessible name of the rating." },
    { name: "value / defaultValue", type: "number", default: "0", description: "The score. 0 is not rated." },
    { name: "onValueChange", type: "(value: number) => void", default: "", description: "Called when a star is picked." },
    { name: "max", type: "number", default: "5", description: "How many stars." },
    { name: "readOnly", type: "boolean", default: "false", description: "Shows a score nobody can change here." },
    { name: "disabled", type: "boolean", default: "false", description: "Dimmed, and picks nothing." },
    { name: "labels", type: "{ score }", default: "3 of 5", description: "The name of one score." },
    { name: "sound", type: "boolean", default: "true", description: "A cue on a pick, inside GoozzSoundProvider." },
    { name: "box / lift / position / rotation / scale", type: "", default: "", description: "As on every Spatial control." },
    { name: "material", type: '"plastic" | "glass"', default: "inherits data-material", description: "Tactile plastic or Liquid Glass." },
  ],
  notes: ["The stars have no face of their own, as in 2D: under both materials they stand on what is behind them."],
};
