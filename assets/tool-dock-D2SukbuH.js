var e=`import * as React from "react";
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
`;export{e as default};