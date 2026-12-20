import * as React from "react";
import { ReducedMotionContext, type MotionProfile } from "./motion";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";
import { GoozzSoundProvider } from "./sound";

type Box = React.ComponentPropsWithoutRef<"div"> & { asChild?: boolean };
export type LayoutGap = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12;
type Responsive<T> = T | { base: T; md?: T; lg?: T };
type Flow = Box & { gap?: Responsive<LayoutGap> };
type Columns = 1 | 2 | 3 | 4 | 5 | 6 | 8 | 12;

export const Container = React.forwardRef<HTMLDivElement, Box>(function Container({ asChild, className, ...props }, ref) {
  const Tag = asChild ? Slot.Root : "div";
  return <Tag ref={ref} data-slot="container" className={cn("gz-container", className)} {...props} />;
});

function responsive(name: string, value: Responsive<number> | undefined, format: (n: number) => string) {
  if (value === undefined) return;
  const { base, md = base, lg = md } = typeof value === "number" ? { base: value } : value;
  return { ["--"+name]: format(base), ["--"+name+"-md"]: format(md), ["--"+name+"-lg"]: format(lg) };
}

function layout(name: string) {
  return React.forwardRef<HTMLDivElement, Flow>(function Layout({ asChild, gap, className, style, ...props }, ref) {
    const Tag = asChild ? Slot.Root : "div";
    const vars = responsive("gz-gap", gap, n => n ? "var(--gz-space-"+n+")" : "0px");
    return <Tag ref={ref} data-slot={name} className={cn("gz-"+name, className)} style={{...vars,...style}} {...props} />;
  });
}
const GridBox = layout("grid");
export const Grid = React.forwardRef<HTMLDivElement, Flow & { columns?: Responsive<Columns> }>(function Grid({columns,style,...props},ref) {
  const vars = responsive("gz-cols",columns,n => "repeat("+n+",minmax(0,1fr))");
  return <GridBox ref={ref} style={{...vars,...style}} {...props} />;
});
export const Stack = layout("stack");
export const Inline = layout("inline");

export type GoozzProviderProps = React.ComponentPropsWithoutRef<"div"> & {
  palette?: "village" | "meadow" | "lotus" | "river" | "lantern";
  material?: "plastic" | "glass" | "paper" | "business";
  density?: "compact" | "comfortable";
  motionProfile?: MotionProfile;
  motion?: "system" | "reduced";
  sound?: boolean;
  haptics?: boolean;
  gamepad?: boolean;
};

export function GoozzProvider({ palette, material, density, motion, motionProfile, sound, haptics, gamepad, children, onClick, ...props }: GoozzProviderProps) {
  const reduced = React.useContext(ReducedMotionContext) || motion === "reduced";
  const root = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (!gamepad || !navigator.getGamepads) return;
    let frame = 0, last = -1;
    function poll() {
      const el = root.current;
      const pad = navigator.getGamepads().find(Boolean);
      if (el && pad && document.hasFocus() && el.contains(document.activeElement)) {
        const key = [0,12,13,14,15].find(i => pad.buttons[i]?.pressed) ?? -1;
        if (key !== last && key >= 0) {
          const controls = Array.from(el.querySelectorAll<HTMLElement>("button:enabled,a[href],input:enabled,[tabindex='0']"))
            .filter(c => c.tabIndex >= 0 && !c.closest("[inert],[aria-disabled=true]") && c.getClientRects().length);
          const i = controls.indexOf(document.activeElement as HTMLElement);
          if (key === 0) controls[i]?.click();
          else controls[(i + (key === 12 || key === 14 ? -1 : 1) + controls.length) % controls.length]?.focus();
        }
        last = key;
      }
      frame = requestAnimationFrame(poll);
    }
    poll();
    return () => cancelAnimationFrame(frame);
  }, [gamepad]);
  return <div {...props} ref={root} data-slot="goozz-provider" data-palette={palette} data-material={material}
    data-density={density} data-motion-profile={motionProfile} data-motion={reduced?"reduced":motion} onClick={event => {
      onClick?.(event);
      const control = (event.target as Element).closest("button:enabled,a[href],[role=switch]");
      if (haptics && control && !control.closest("[aria-disabled=true]") && !event.defaultPrevented) navigator.vibrate?.(10);
    }}>
    <ReducedMotionContext.Provider value={reduced}>{sound === undefined ? children : <GoozzSoundProvider muted={!sound}>{children}</GoozzSoundProvider>}</ReducedMotionContext.Provider>
  </div>;
}
