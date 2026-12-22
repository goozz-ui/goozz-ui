import type { ComponentDoc } from "../content";

export const doc: ComponentDoc = {
  slug: "spatial-context-menu",
  title: "Spatial Context Menu",
  file: "spatial-context-menu",
  section: "Overlays",
  order: 42,
  short: "3D context menu: the actions of a thing, at the point pressed.",
  card: {
    what: "Right click, long press or the menu key: the menu opens where you are.",
    props: "label, trigger, rows",
  },
  dependencies: ["three", "@react-three/fiber"],
  description:
    "3D twin of Context Menu: the dropdown menu's board and rows, opened at the point pressed. Right click, press and hold for 0.7 s with a finger or a controller trigger, or press the menu key or Shift+F10 on the focused thing.",
  examples: [{ id: "spatial-context-menu-demo", description: "A plot of rice. Right click it, near its edge too." }],
  usage: `import { SpatialContextMenu, SpatialDropdownMenuItem, SpatialPanel } from "@goozz-ui/ui/spatial"

<SpatialContextMenu label="Plot 7" trigger={<SpatialPanel title="Plot 7, rice" />}>
  <SpatialDropdownMenuItem label="Water" shortcut="W" onSelect={water} />
</SpatialContextMenu>`,
  props: [
    { name: "label", type: "string", default: "required", description: "The accessible name of the menu and of its trigger." },
    { name: "trigger", type: "ReactNode | ({ focused }) => ReactNode", default: "required", description: "The thing the menu belongs to. It takes no pointer of its own. As a function it can show the keyboard focus." },
    { name: "children", type: "ReactNode", default: "required", description: "The dropdown menu's rows: SpatialDropdownMenuItem (destructive too), SpatialMenuCheckboxItem, SpatialMenuLabel, SpatialMenuSeparator, SpatialMenuSub and radio rows." },
    { name: "onOpenChange", type: "(open: boolean) => void", default: "", description: "Called when the menu opens or closes." },
    { name: "width", type: "number", default: "200", description: "The board's width in design px." },
    { name: "material", type: '"plastic" | "glass"', default: "inherits data-material", description: "Tactile plastic or Liquid Glass." },
  ],
  notes: [
    "Escape, Tab, a chosen row and a press outside close it, and the focus goes back to the trigger.",
    "A held press is dropped when it strays more than 10 design px: a controller ray is never quite still.",
  ],
};
