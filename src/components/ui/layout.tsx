import * as React from "react";
import { cn } from "@/lib/utils";

type Box = React.ComponentPropsWithoutRef<"div">;
export type LayoutGap = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12;

export const Container = React.forwardRef<HTMLDivElement, Box>(function Container({ className, ...props }, ref) {
  return <div ref={ref} data-slot="container" className={cn("gz-container", className)} {...props} />;
});

function layout(name: string) {
  return React.forwardRef<HTMLDivElement, Box & { gap?: LayoutGap }>(function Layout({ gap, className, style, ...props }, ref) {
    const spacing = gap === undefined ? style : { gap: gap === 0 ? 0 : `var(--gz-space-${gap})`, ...style };
    return <div ref={ref} data-slot={name} className={cn(`gz-${name}`, className)} style={spacing} {...props} />;
  });
}

export const Grid = layout("grid");
export const Stack = layout("stack");
export const Inline = layout("inline");
