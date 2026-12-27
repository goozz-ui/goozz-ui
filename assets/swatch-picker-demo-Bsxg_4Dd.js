var e=`import { useState } from "react";
import { SwatchPicker } from "@/components/ui/swatch-picker";

const WALLS = [
  { color: "#dcae5c", label: "Ochre" },
  { color: "#d08a6c", label: "Terracotta" },
  { color: "#dba49b", label: "Rose" },
  { color: "#ecdfc2", label: "Lime" },
  { color: "#93b39a", label: "Jade" },
  { color: "#9db7c4", label: "Sky", disabled: true },
];

export default function SwatchPickerDemo() {
  const [wall, setWall] = useState("#dcae5c");
  return (
    <div className="grid justify-items-center gap-4">
      <SwatchPicker aria-label="Wall colour" colors={WALLS} value={wall} onValueChange={setWall} />
      <p role="status">{WALLS.find((w) => w.color === wall)?.label} walls</p>
    </div>
  );
}
`;export{e as default};