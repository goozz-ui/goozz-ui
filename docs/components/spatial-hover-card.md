# Spatial Hover Card

3D twin of Hover Card: the popover's board and arrow with whatever you put on it. It opens 300 ms after the pointer or the keyboard comes to its trigger, stays while you are on it, and leaves the focus where it is.

Docs: https://www.goozz.io/docs/components/spatial-hover-card/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/spatial-hover-card`

### Usage

```tsx
import { SpatialButton, SpatialHoverCard, SpatialText } from "@goozz-ui/ui/spatial"

<SpatialHoverCard trigger={<SpatialButton label="Mai of Cloudvale" />} label="Mai grows rice and luffa.">
  <SpatialText box={{ x: 0, y: 0, width: 268, height: 40 }} maxWidth={268}>Mai grows rice and luffa.</SpatialText>
</SpatialHoverCard>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| trigger | `ReactElement` | `required` | The one control the card previews. |
| label | `string` | `required` | What the card says, read to a screen reader. |
| children | `ReactNode` | – | What stands on the card, in design px inside its padding. |
| openDelay / closeDelay | `number` | `300 / 150` | Milliseconds before it opens and closes. |
| open / defaultOpen / onOpenChange | `` | – | Hold it open yourself, or be told. |
| width | `number` | `300` | The card's width in design px. |
| side / align | `"top" \| "right" \| "bottom" \| "left" / "start" \| "center" \| "end"` | `bottom / center` | Where it stands. |
| material | `"plastic" \| "glass"` | `inherits data-material` | Tactile plastic or Liquid Glass. |

As in 2D, a phone has no hover and the card cannot be reached by Tab: keep nothing on it that is not behind the trigger too.

### Example

```tsx
import * as React from "react";
import { SpatialAvatar, SpatialButton, SpatialHoverCard, SpatialText, useSpatialMeasure } from "@/spatial";
import { useSpatialFrame } from "@/spatial/surface";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";

const ABOUT = "Grows rice and luffa on 12 plots by the river. Farmer since spring 2024.";

function About() {
  const frame = useSpatialFrame();
  const measure = useSpatialMeasure();
  if (!frame) return null;
  const x = 52;
  const width = frame.width - x;
  const name = measure("Mai", "strong").height;
  const about = measure(ABOUT, "small", width).height;
  // The avatar is a group in metres from the centre of the card's content.
  const centre = frame.place({ x: 0, y: 0, width: 40, height: 40 });
  return (
    <>
      <group position={centre}>
        <SpatialAvatar fallback="M" />
      </group>
      <SpatialText variant="strong" box={{ x, y: 0, width, height: name }}>Mai</SpatialText>
      <SpatialText variant="small" tone="muted" box={{ x, y: name + 4, width, height: about }} maxWidth={width}>{ABOUT}</SpatialText>
    </>
  );
}

export default function SpatialHoverCardDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <SpatialDemoFrame status={open ? "Card open" : "Point at the name, or Tab to it"} camera={{ position: [0, 0.2, 2.3], fov: 38 }} target={[0, 0.2, 0]} orbit={{ minDistance: 0.6, maxDistance: 4.8 }}>
      <GoozzConsole />
      <SpatialText position={[0, 0.66, 0.04]}>The rice in this order was grown by</SpatialText>
      <SpatialHoverCard trigger={<SpatialButton id="demo-hover-card" label="Mai of Cloudvale" variant="outline" width={0.8} position={[0, 0.48, 0.04]} />} label={`Mai. ${ABOUT}`} onOpenChange={setOpen}>
        <About />
      </SpatialHoverCard>
    </SpatialDemoFrame>
  );
}
```

### Source (spatial/components/spatial-hover-card.tsx)

```tsx
// The kit's hover card (src/components/ui/hover-card.tsx: .gz-popover.gz-hover-card on Radix HoverCard): the
// popover's board and arrow, opened by resting on a control or by the keyboard reaching it, and never taking the
// focus. When it opens and closes is hover-card-state.ts.
import * as React from "react";
import * as THREE from "three";
import { HOVER_CARD, HOVER_CARD_CLOSED, hoverCardWait, reduceHoverCard } from "../hover-card-state";
import { SpatialTriggerContext, useSpatialTrigger } from "../input";
import { SPATIAL_HOLDS_TRIGGER, SpatialLayer } from "../layer";
import type { SpatialLayerAlign, SpatialLayerSide } from "../layer-layout";
import { LAYER_RULE } from "../layer-rule";
import type { GoozzSpatialMaterial } from "../material";

export type SpatialHoverCardProps = {
  /** The one control the card previews (a SpatialButton standing for a link). */
  trigger: React.ReactElement;
  /** What the card says, in words, for the mirror. Keep nothing on a card that is not behind the trigger too. */
  label: string;
  /** What stands on the card, in design px of the room inside its padding (useSpatialFrame). */
  children?: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  openDelay?: number;
  closeDelay?: number;
  /** The card's width in design px. Default: the 300px of .gz-popover. */
  width?: number;
  side?: SpatialLayerSide;
  align?: SpatialLayerAlign;
  material?: GoozzSpatialMaterial;
};

function SpatialHoverCard({ trigger, label, children, open: controlled, defaultOpen = false, onOpenChange, openDelay = HOVER_CARD.openDelay, closeDelay = HOVER_CARD.closeDelay, width = LAYER_RULE.popover.width, side, align, material }: SpatialHoverCardProps) {
  const told = useSpatialTrigger();
  const anchor = React.useRef<THREE.Group>(null);
  const [state, dispatch] = React.useReducer(reduceHoverCard, { ...HOVER_CARD_CLOSED, open: defaultOpen });
  const hovered = told.state?.hovered || told.state?.pressed || false;
  const focused = told.state?.focused ?? false;
  React.useEffect(() => dispatch({ type: "trigger", on: hovered }), [hovered]);
  React.useEffect(() => dispatch({ type: "focus", on: focused }), [focused]);
  React.useEffect(() => {
    const wait = hoverCardWait(state, openDelay, closeDelay);
    if (wait === null) return;
    const timer = setTimeout(() => dispatch({ type: "due" }), wait);
    return () => clearTimeout(timer);
    // The wait starts over only when what is wanted changes, which `wait` and `open` say.
  }, [hoverCardWait(state, openDelay, closeDelay), state.open]);

  // Told when it changes by itself, and not on the first render.
  const was = React.useRef(state.open);
  React.useEffect(() => {
    if (was.current === state.open) return;
    was.current = state.open;
    onOpenChange?.(state.open);
  }, [state.open]);
  const open = controlled ?? state.open;

  // Escape closes it wherever the focus is: it is on the trigger, not on the card.
  React.useEffect(() => {
    if (!open || typeof document === "undefined") return;
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      dispatch({ type: "dismiss" });
      if (controlled) onOpenChange?.(false);
    };
    document.addEventListener("keydown", escape, true);
    return () => document.removeEventListener("keydown", escape, true);
  }, [open, controlled, onOpenChange]);

  return (
    <>
      <group ref={anchor} userData={SPATIAL_HOLDS_TRIGGER}>
        <SpatialTriggerContext.Provider value={told.context}>{trigger}</SpatialTriggerContext.Provider>
      </group>
      <SpatialLayer
        kind="popover"
        role="tooltip"
        size={{ width, height: "auto" }}
        anchor={anchor}
        side={side}
        align={align}
        open={open}
        onOpenChange={(next) => {
          if (next) return;
          dispatch({ type: "dismiss" });
          if (controlled) onOpenChange?.(false);
        }}
        onHover={(on) => dispatch({ type: "card", on })}
        autoFocus={false}
        keepFocus
        label={label}
        material={material}
      >
        {children}
      </SpatialLayer>
    </>
  );
}

export { SpatialHoverCard };
```

npm: `import { SpatialHoverCard } from "@goozz-ui/ui/spatial"` (after `npm install @goozz-ui/ui three @react-three/fiber @react-three/xr`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
