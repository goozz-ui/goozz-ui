import type { ComponentDoc } from "../content";

export const doc: ComponentDoc = {
  slug: "tool-dock", title: "Tool Dock", file: "tool-dock", extraFiles: ["toggle-group", "lib/controllable"], dependencies: ["radix-ui"],
  description: "The build bar of a game. The player picks one tool from a row of pictures, and the options of that tool, such as wall colours, sit beside it. On a phone the options move under the tools.",
  examples: [{ id: "tool-dock-demo", description: "Four tools, one of them locked, with a [Swatch Picker](/docs/components/swatch-picker/) for the wall colour. The boat has no options." }],
  usage: `import { ToolDock } from "@/components/ui/tool-dock"\n\n<ToolDock label="Build" tools={[{ id: "house", label: "House", icon: <HouseIcon /> }]} value={tool} onValueChange={setTool}>\n  <SwatchPicker aria-label="Wall colour" colors={walls} />\n</ToolDock>`,
  props: [
    { name: "tools", type: "DockTool[]", default: "", description: "{ id, label, icon, disabled? }. The label is drawn under the chosen tool and names every tool for screen readers." },
    { name: "value / defaultValue", type: "string | null", default: "null", description: "The id of the chosen tool, or null." },
    { name: "onValueChange", type: "(id: string) => void", default: "", description: "Another tool was chosen." },
    { name: "label", type: "string", default: '"Tools"', description: "Accessible name of the dock." },
    { name: "children", type: "ReactNode", default: "", description: "Options of the chosen tool." },
  ],
  notes: ["Arrow keys move between the tools. Pressing the chosen tool keeps it.", "Place it over a scene with GameShellHud, `position=\"bottom-center\"`."],
};
