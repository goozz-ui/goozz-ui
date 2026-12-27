# Tool Dock

The build bar of a game. The player picks one tool from a row of pictures, and the options of that tool, such as wall colours, sit beside it. On a phone the options move under the tools.

Docs: https://www.goozz.io/docs/components/tool-dock/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/tool-dock`

### Usage

```tsx
import { ToolDock } from "@/components/ui/tool-dock"

<ToolDock label="Build" tools={[{ id: "house", label: "House", icon: <HouseIcon /> }]} value={tool} onValueChange={setTool}>
  <SwatchPicker aria-label="Wall colour" colors={walls} />
</ToolDock>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| tools | `DockTool[]` | – | { id, label, icon, disabled? }. The label is drawn under the chosen tool and names every tool for screen readers. |
| value / defaultValue | `string \| null` | `null` | The id of the chosen tool, or null. |
| onValueChange | `(id: string) => void` | – | Another tool was chosen. |
| label | `string` | `"Tools"` | Accessible name of the dock. |
| children | `ReactNode` | – | Options of the chosen tool. |

Arrow keys move between the tools. Pressing the chosen tool keeps it.

Place it over a scene with GameShellHud, `position="bottom-center"`.

### Example

```tsx
import { useState } from "react";
import { SwatchPicker } from "@/components/ui/swatch-picker";
import { ToolDock } from "@/components/ui/tool-dock";

const TOOLS = [
  { id: "house", label: "House", icon: <svg viewBox="0 0 48 42"><path d="M8 20h32v18H8Z" fill="#dfb260" /><path d="M4 21 14 9h20l10 12Z" fill="#b9573a" /><path d="M20 26h8v12h-8Z" fill="#7b4630" /></svg> },
  { id: "tower", label: "Tower", icon: <svg viewBox="0 0 48 42"><path d="M15 17h18v22H15Z" fill="#eadbbd" /><path d="M10 18 24 5l14 13Z" fill="#b9573a" /><path d="M20 29h8v10h-8Z" fill="#3f7a68" /></svg> },
  { id: "boat", label: "Boat", icon: <svg viewBox="0 0 48 42"><path d="M3 27c8 5 34 5 42 0-4 10-9 11-21 11S7 37 3 27Z" fill="#9a6844" /><path d="M14 28c0-14 20-14 20 0Z" fill="#dfb978" /></svg> },
  { id: "lotus", label: "Lotus", icon: <svg viewBox="0 0 48 42"><ellipse cx="24" cy="35" rx="19" ry="5" fill="#5f8f5b" /><path d="M24 33C12 31 9 23 10 17c7 1 12 7 14 16Zm0 0c12-2 15-10 14-16-7 1-12 7-14 16Z" fill="#e29aa3" /></svg>, disabled: true },
];
const WALLS = [{ color: "#dcae5c", label: "Ochre" }, { color: "#d08a6c", label: "Terracotta" }, { color: "#93b39a", label: "Jade" }];

export default function ToolDockDemo() {
  const [tool, setTool] = useState("house");
  return (
    <ToolDock label="Build" tools={TOOLS} value={tool} onValueChange={setTool}>
      {tool !== "boat" && <SwatchPicker aria-label="Wall colour" colors={WALLS} defaultValue="#dcae5c" />}
    </ToolDock>
  );
}
```

### Source (components/ui/tool-dock.tsx)

```tsx
import * as React from "react";
import { cn } from "@/lib/utils";
import { useControllable } from "@/lib/controllable";
import { ToggleGroup, ToggleGroupItem } from "./toggle-group";

export type DockTool = {
  id: string;
  /** Always the accessible name; drawn under the picture of the chosen tool. */
  label: string;
  icon: React.ReactNode;
  disabled?: boolean;
};

type ToolDockProps = Omit<React.ComponentProps<"div">, "onChange" | "defaultValue"> & {
  tools: readonly DockTool[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (id: string) => void;
  /** Accessible name. Default "Tools". */
  label?: string;
};

/** The build bar of a game: pick one tool. Children are the options of the chosen tool, such as a SwatchPicker. */
function ToolDock({ tools, value: valueProp, defaultValue = null, onValueChange, label = "Tools", className, children, ...props }: ToolDockProps) {
  const [value, setValue] = useControllable<string | null>(valueProp, defaultValue, onValueChange as (v: string | null) => void);
  return (
    <div data-slot="tool-dock" role="group" aria-label={label} className={cn("gz-tool-dock", className)} {...props}>
      <ToggleGroup type="single" value={value ?? ""} onValueChange={(next: string) => next && setValue(next)} aria-label={label} className="gz-tool-dock__tools">
        {tools.map((tool) => (
          <ToggleGroupItem key={tool.id} value={tool.id} aria-label={tool.label} title={tool.label} disabled={tool.disabled} className="gz-tool-dock__tool">
            <span className="gz-tool-dock__art" aria-hidden>{tool.icon}</span>
            {tool.id === value && <span className="gz-tool-dock__label">{tool.label}</span>}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      {children && <div className="gz-tool-dock__more">{children}</div>}
    </div>
  );
}

export { ToolDock };
export type { ToolDockProps };
```

npm: `import { ToolDock } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { DockTool } from "@goozz-ui/ui"`
