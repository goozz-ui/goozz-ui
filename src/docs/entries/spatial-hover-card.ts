import type { ComponentDoc } from "../content";

export const doc: ComponentDoc = {
  slug: "spatial-hover-card",
  title: "Spatial Hover Card",
  file: "spatial-hover-card",
  section: "Overlays",
  order: 37,
  short: "3D hover card: a preview on a floating board, on hover or keyboard focus.",
  card: {
    what: "Rest on the trigger and the card comes; move onto it and it stays.",
    props: "trigger, label, openDelay, side",
  },
  dependencies: ["three", "@react-three/fiber"],
  description:
    "3D twin of Hover Card: the popover's board and arrow with whatever you put on it. It opens 300 ms after the pointer or the keyboard comes to its trigger, stays while you are on it, and leaves the focus where it is.",
  examples: [{ id: "spatial-hover-card-demo", description: "Who grew the rice. Point at the name, or Tab to it; Escape closes." }],
  usage: `import { SpatialButton, SpatialHoverCard, SpatialText } from "@goozz-ui/ui/spatial"

<SpatialHoverCard trigger={<SpatialButton label="Mai of Cloudvale" />} label="Mai grows rice and luffa.">
  <SpatialText box={{ x: 0, y: 0, width: 268, height: 40 }} maxWidth={268}>Mai grows rice and luffa.</SpatialText>
</SpatialHoverCard>`,
  props: [
    { name: "trigger", type: "ReactElement", default: "required", description: "The one control the card previews." },
    { name: "label", type: "string", default: "required", description: "What the card says, read to a screen reader." },
    { name: "children", type: "ReactNode", default: "", description: "What stands on the card, in design px inside its padding." },
    { name: "openDelay / closeDelay", type: "number", default: "300 / 150", description: "Milliseconds before it opens and closes." },
    { name: "open / defaultOpen / onOpenChange", type: "", default: "", description: "Hold it open yourself, or be told." },
    { name: "width", type: "number", default: "300", description: "The card's width in design px." },
    { name: "side / align", type: '"top" | "right" | "bottom" | "left" / "start" | "center" | "end"', default: "bottom / center", description: "Where it stands." },
    { name: "material", type: '"plastic" | "glass"', default: "inherits data-material", description: "Tactile plastic or Liquid Glass." },
  ],
  notes: ["As in 2D, a phone has no hover and the card cannot be reached by Tab: keep nothing on it that is not behind the trigger too."],
};
