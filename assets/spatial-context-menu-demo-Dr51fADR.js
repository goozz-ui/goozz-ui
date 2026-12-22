var e=`import * as React from "react";
import { SpatialContextMenu, SpatialDropdownMenuItem, SpatialMenuCheckboxItem, SpatialMenuSeparator, SpatialText } from "@/spatial";
import { SpatialSurface } from "@/spatial/surface";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";

export default function SpatialContextMenuDemo() {
  const [fence, setFence] = React.useState(true);
  const [last, setLast] = React.useState("Right click the plot, or press and hold it.");
  return (
    <SpatialDemoFrame status={last} camera={{ position: [0, 0.22, 2.3], fov: 38 }} target={[0, 0.22, 0]} orbit={{ minDistance: 0.6, maxDistance: 4.8 }}>
      <GoozzConsole />
      <group position={[0, 0.3, 0.04]}>
        <SpatialContextMenu
          id="demo-context"
          label="Plot 7"
          width={240}
          trigger={({ focused }) => (
            <SpatialSurface size={[1.4, 0.6]} tone="surface" finish="card" focus={focused}>
              <SpatialText variant="strong">Plot 7, rice</SpatialText>
            </SpatialSurface>
          )}
        >
          <SpatialDropdownMenuItem label="Water" shortcut="W" onSelect={() => setLast("Watered just now.")} />
          <SpatialDropdownMenuItem label="Copy to the next plot" onSelect={() => setLast("Copied to plot 8.")} />
          <SpatialDropdownMenuItem label="Harvest (2 days left)" disabled />
          <SpatialMenuCheckboxItem label="Show the fence" checked={fence} onCheckedChange={setFence} />
          <SpatialMenuSeparator />
          <SpatialDropdownMenuItem label="Clear the plot" variant="destructive" onSelect={() => setLast("Cleared.")} />
        </SpatialContextMenu>
      </group>
    </SpatialDemoFrame>
  );
}
`;export{e as default};