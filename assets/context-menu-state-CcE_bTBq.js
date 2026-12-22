var e=`// How the kit's context menu is asked for (src/components/ui/context-menu.tsx, on Radix ContextMenu): the
// secondary button, a long press, or the menu key. Dependency-free: pnpm test.

export const CONTEXT_MENU = {
  /** Radix's long press of a touch or a pen. */
  longPressMs: 700,
  /** Radix places the menu to the right of the point, start aligned, 2px away. */
  offset: 2,
  /** How far a held finger or ray may stray, in design px, before the press is a drag: a controller ray is never still. */
  slop: 10,
} as const;

/** The ContextMenu key, or Shift+F10. */
export const isMenuKey = (key: string, shift: boolean) => key === "ContextMenu" || (key === "F10" && shift);

/** A mouse has its secondary button; a finger, a pen and a controller ray hold. */
export const holdsForMenu = (pointerType: string | undefined) => pointerType !== "mouse";
`;export{e as default};