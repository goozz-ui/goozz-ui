var e=`// The kit's hover card (src/components/ui/hover-card.tsx: .gz-popover.gz-hover-card on Radix HoverCard): the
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
    // The wait starts over only when what is wanted changes, which \`wait\` and \`open\` say.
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
`;export{e as default};