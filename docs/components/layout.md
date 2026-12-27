# Layout

Use Container for page gutters, Stack for vertical spacing, Inline for wrapping rows and Grid for columns that fit the available width.

Docs: https://www.goozz.io/docs/components/layout/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/layout`

### Usage

```tsx
import { Container, Grid, Inline, Stack } from "@goozz-ui/ui"

<Container>
  <Stack gap={6}>
    <Inline><strong>Greenhouse</strong><span>3 beds</span></Inline>
    <Grid columns={{ base: 1, md: 2, lg: 3 }} gap={{ base: 2, md: 4 }}><div>Mint</div><div>Basil</div><div>Thyme</div></Grid>
  </Stack>
</Container>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| columns | `1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 12 or { base, md?, lg? }` | – | Grid uses auto-fit by default. Both columns and gap accept responsive values. Wrap them in Container or GoozzProvider. The nearest wrapper supplies md at 40rem and lg at 64rem. |
| asChild | `boolean` | – | Apply Container, Grid, Stack or Inline to a single child such as a nav or section. |
| GoozzProvider | `palette, material, density, motion, sound, haptics, gamepad` | – | Scope a palette and material. Choose compact or comfortable density, system or reduced CSS motion. Enable sound, vibration on supported devices or D-pad navigation and A activation after focusing a control. |
| gap | `0 \| 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 8 \| 10 \| 12` | – | Spacing token number. Stack and Grid default to 4, Inline to 2. Zero removes the gap. |
| Container | `div` | – | Centered with safe-area padding. Override --gz-layout-max and --gz-layout-gutter to fit your page. |
| Grid | `div` | – | Auto-fit columns start at --gz-layout-column (16rem) and shrink to fit narrow parents. Set gridTemplateColumns in style for a fixed layout. |

### Example

```tsx
import { Container, Grid, Inline, Stack } from "@/components/ui/layout";
import { Card, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function LayoutDemo() {
  return (
    <Container>
      <Stack asChild><section>
        <Inline>
          <strong>Greenhouse</strong>
          <Badge>3 beds</Badge>
        </Inline>
        <Grid columns={{ base: 1, md: 2, lg: 3 }} gap={{ base: 3, md: 4 }}>
          {["Mint", "Basil", "Thyme"].map((plant, index) => (
            <Card key={plant} className="p-4">
              <Stack gap={2}>
                <CardTitle>{plant}</CardTitle>
                <span>{[72, 58, 41][index]}% moisture</span>
              </Stack>
            </Card>
          ))}
        </Grid>
      </section></Stack>
    </Container>
  );
}
```

### Source (components/ui/layout.tsx)

```tsx
import { useGameInput } from "./game-input";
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
  palette?: "village" | "meadow" | "lotus" | "river" | "lantern" | "white" | "black";
  material?: "plastic" | "glass" | "paper" | "pencil" | "business";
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
  useGameInput(root, !!gamepad);
  return <div {...props} ref={root} data-slot="goozz-provider" data-palette={palette} data-material={material}
    data-density={density} data-motion-profile={motionProfile} data-motion={reduced?"reduced":motion} onClick={event => {
      onClick?.(event);
      const control = (event.target as Element).closest("button:enabled,a[href],[role=switch]");
      if (haptics && control && !control.closest("[aria-disabled=true]") && !event.defaultPrevented) navigator.vibrate?.(10);
    }}>
    <ReducedMotionContext.Provider value={reduced}>{sound === undefined ? children : <GoozzSoundProvider muted={!sound}>{children}</GoozzSoundProvider>}</ReducedMotionContext.Provider>
  </div>;
}
```

npm: `import { Container, Grid, Stack, Inline, GoozzProvider } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { LayoutGap } from "@goozz-ui/ui"`
