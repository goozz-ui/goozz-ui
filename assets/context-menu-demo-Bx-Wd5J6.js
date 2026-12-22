var e=`import { useState } from "react";
import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuTrigger } from "@/components/ui/context-menu";

export default function ContextMenuDemo() {
  const [fence, setFence] = useState(true);
  const [last, setLast] = useState("Right click the plot, or press and hold it.");
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <div tabIndex={0} className="gz-empty-state w-full max-w-sm select-none" style={{ minHeight: 160, alignContent: "center" }}>
          <strong>Plot 7, rice</strong>
          <span className="gz-hint" role="status">{last}</span>
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem onSelect={() => setLast("Watered just now.")}>Water <ContextMenuShortcut>W</ContextMenuShortcut></ContextMenuItem>
        <ContextMenuItem onSelect={() => setLast("Copied to plot 8.")}>Copy to the next plot</ContextMenuItem>
        <ContextMenuItem disabled>Harvest (2 days left)</ContextMenuItem>
        <ContextMenuCheckboxItem checked={fence} onCheckedChange={setFence}>Show the fence</ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive" onSelect={() => setLast("Cleared.")}>Clear the plot</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
`;export{e as default};