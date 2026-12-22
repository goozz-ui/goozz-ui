# Context Menu

The actions of a thing, at the pointer. Opens with a right click, a long press, or the menu key.

Docs: https://www.goozz.io/docs/components/context-menu/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/context-menu`

### Usage

```tsx
import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem } from "@/components/ui/context-menu"

<ContextMenu>
  <ContextMenuTrigger>Plot 7</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem onSelect={water}>Water</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| ContextMenuItem · variant | `"default" \| "destructive"` | `"default"` | Red ink for an act that removes something. |
| ContextMenuItem · onSelect | `(event: Event) => void` | – | Called on a click or Enter. Prevent it to keep the menu open. |
| ContextMenuCheckboxItem | `checked, onCheckedChange` | – | An item that is on or off. |
| ContextMenuLabel / Separator / Shortcut | `` | – | A heading, a rule, and the keys at the right end. |

Nobody sees that it is there. Offer the same actions in a visible place, such as a Dropdown Menu.

Give the trigger tabIndex={0} if it takes no focus by itself, so the menu key reaches it.

### Example

```tsx
import { useState } from "react";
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
```

### Source (components/ui/context-menu.tsx)

```tsx
import { PortalTheme } from "./portal-theme";
import * as React from "react";
import { ContextMenu as ContextMenuPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";
import { CheckGlyph } from "./glyphs";

/** The actions of a thing, at the pointer: right click, long press, or the menu key. Offer them somewhere visible too. */
function ContextMenu(props: React.ComponentProps<typeof ContextMenuPrimitive.Root>) {
  return <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />;
}
function ContextMenuTrigger(props: React.ComponentProps<typeof ContextMenuPrimitive.Trigger>) {
  return <ContextMenuPrimitive.Trigger data-slot="context-menu-trigger" {...props} />;
}
function ContextMenuContent({ className, ...props }: React.ComponentProps<typeof ContextMenuPrimitive.Content>) {
  return (
    <PortalTheme>{(theme) => (
      <ContextMenuPrimitive.Portal>
        <ContextMenuPrimitive.Content collisionPadding={8} {...theme} data-slot="context-menu-content" className={cn("gz-menu gz-menu--context", className)} {...props} />
      </ContextMenuPrimitive.Portal>
    )}</PortalTheme>
  );
}
function ContextMenuItem({ className, variant = "default", ...props }: React.ComponentProps<typeof ContextMenuPrimitive.Item> & { variant?: "default" | "destructive" }) {
  return <ContextMenuPrimitive.Item data-slot="context-menu-item" className={cn("gz-menu__item", variant === "destructive" && "gz-menu__item--danger", className)} {...props} />;
}
function ContextMenuCheckboxItem({ className, children, ...props }: React.ComponentProps<typeof ContextMenuPrimitive.CheckboxItem>) {
  return (
    <ContextMenuPrimitive.CheckboxItem data-slot="context-menu-checkbox-item" className={cn("gz-menu__item", className)} {...props}>
      <span className="gz-menu__indicator"><ContextMenuPrimitive.ItemIndicator><CheckGlyph /></ContextMenuPrimitive.ItemIndicator></span>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  );
}
function ContextMenuLabel({ className, ...props }: React.ComponentProps<typeof ContextMenuPrimitive.Label>) {
  return <ContextMenuPrimitive.Label data-slot="context-menu-label" className={cn("gz-menu__label", className)} {...props} />;
}
function ContextMenuSeparator({ className, ...props }: React.ComponentProps<typeof ContextMenuPrimitive.Separator>) {
  return <ContextMenuPrimitive.Separator data-slot="context-menu-separator" className={cn("gz-menu__separator", className)} {...props} />;
}
function ContextMenuShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="context-menu-shortcut" className={cn("gz-menu__shortcut", className)} {...props} />;
}

export { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, ContextMenuCheckboxItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuShortcut };
```

npm: `import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, ContextMenuCheckboxItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuShortcut } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
