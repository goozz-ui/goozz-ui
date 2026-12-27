var e=`import { useState } from "react";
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
`;export{e as default};