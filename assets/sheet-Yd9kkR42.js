var e=`import { PortalTheme } from "./portal-theme";
import * as React from "react";
import { Dialog as SheetPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { CloseGlyph } from "./glyphs";

function Sheet(props: React.ComponentProps<typeof SheetPrimitive.Root>) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}
function SheetTrigger(props: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}
function SheetClose(props: React.ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}
/** The bar at the top of a bottom sheet. Pull it down, or flick it, to close the sheet; let go early and the sheet springs back. */
function SheetHandle() {
  const drag = React.useRef<{ from: number; at: number; time: number; speed: number } | null>(null);
  const closing = React.useRef(false);
  const board = (e: React.PointerEvent) => e.currentTarget.parentElement as HTMLElement;
  const end = (e: React.PointerEvent<HTMLButtonElement>) => {
    const held = drag.current;
    if (!held) return;
    drag.current = null;
    const sheet = board(e);
    delete sheet.dataset.dragging;
    const pulled = held.at - held.from;
    // past a third of the board, or a flick (0.6 px a millisecond) that still moves when the finger lifts
    if (e.type === "pointerup" && pulled > 0 && (pulled > sheet.offsetHeight / 3 || (held.speed > 0.6 && e.timeStamp - held.time < 100))) {
      closing.current = true;
      e.currentTarget.click();
      closing.current = false;
    } else sheet.style.translate = "";
  };
  return (
    <SheetPrimitive.Close
      data-slot="sheet-handle" className="gz-sheet__handle" tabIndex={-1} aria-hidden
      onClick={(e) => { if (!closing.current) e.preventDefault(); }} // a tap on the bar is not a pull
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { from: e.clientY, at: e.clientY, time: e.timeStamp, speed: 0 };
        board(e).dataset.dragging = "";
      }}
      onPointerMove={(e) => {
        const held = drag.current;
        if (!held) return;
        held.speed = (e.clientY - held.at) / Math.max(1, e.timeStamp - held.time);
        held.at = e.clientY;
        held.time = e.timeStamp;
        const pulled = held.at - held.from;
        board(e).style.translate = \`0 \${pulled < 0 ? pulled / 5 : pulled}px\`; // upward it only gives a little
      }}
      onPointerUp={end}
      onPointerCancel={end}
    />
  );
}
function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  closeLabel = "Close",
  onOpenAutoFocus,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & { side?: "top" | "right" | "bottom" | "left"; showCloseButton?: boolean; /** Name of the close button (localisation). */ closeLabel?: string }) {
  return (
    <PortalTheme>{(theme) => (
      <SheetPrimitive.Portal>
        <SheetPrimitive.Overlay data-slot="sheet-overlay" className="gz-overlay" />
        <SheetPrimitive.Content {...theme}
          onOpenAutoFocus={(e) => {
            // keep keyboard focus inside, but don't jump into (and select) the first field
            e.preventDefault();
            (e.currentTarget as HTMLElement | null)?.focus({ preventScroll: true });
            onOpenAutoFocus?.(e);
          }}
          tabIndex={-1}
          data-slot="sheet-content" className={cn("gz-sheet", \`gz-sheet--\${side}\`, className)} {...props}>
          {side === "bottom" && <SheetHandle />}
          {children}
          {showCloseButton && (
            <SheetPrimitive.Close asChild>
              <Button variant="outline" size="icon-sm" className="gz-sheet__close" aria-label={closeLabel}>
                <CloseGlyph />
              </Button>
            </SheetPrimitive.Close>
          )}
        </SheetPrimitive.Content>
      </SheetPrimitive.Portal>
    )}</PortalTheme>
  );
}
function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sheet-header" className={cn("grid gap-2 pr-12", className)} {...props} />;
}
function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sheet-footer" className={cn("mt-auto flex flex-col-reverse gap-3 sm:flex-row sm:justify-end", className)} {...props} />;
}
function SheetTitle({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return <SheetPrimitive.Title data-slot="sheet-title" className={cn("gz-dialog__title", className)} {...props} />;
}
function SheetDescription({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Description>) {
  return <SheetPrimitive.Description data-slot="sheet-description" className={cn("gz-dialog__description", className)} {...props} />;
}

export { Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription };
`;export{e as default};