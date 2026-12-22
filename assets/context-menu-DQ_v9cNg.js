var e=`import { PortalTheme } from "./portal-theme";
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
`;export{e as default};