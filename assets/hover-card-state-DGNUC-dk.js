var e=`// When the kit's hover card opens and closes (src/components/ui/hover-card.tsx, on Radix HoverCard). Pure state:
// SpatialHoverCard runs the timer, this says what it is for. Dependency-free: pnpm test.

/** openDelay and closeDelay of the 2D one. */
export const HOVER_CARD = { openDelay: 300, closeDelay: 150 } as const;

export type HoverCardState = {
  open: boolean;
  /** The pointer rests on the trigger. */
  trigger: boolean;
  /** The pointer rests on the card. */
  card: boolean;
  /** The keyboard focus is on the trigger. */
  focus: boolean;
  /** Escape or a press outside closed it: it stays shut until something comes to it again. */
  dismissed: boolean;
};

export const HOVER_CARD_CLOSED: HoverCardState = { open: false, trigger: false, card: false, focus: false, dismissed: false };

export type HoverCardEvent = { type: "trigger" | "card" | "focus"; on: boolean } | { type: "dismiss" } | { type: "due" };

const wanted = (s: HoverCardState) => !s.dismissed && (s.trigger || s.card || s.focus);

export function reduceHoverCard(state: HoverCardState, event: HoverCardEvent): HoverCardState {
  switch (event.type) {
    case "dismiss":
      return { ...state, open: false, card: false, dismissed: true };
    case "due": {
      const open = wanted(state);
      // A card that is gone hears no pointer leave it.
      return { ...state, open, card: open && state.card };
    }
    default:
      if (state[event.type] === event.on) return state;
      return { ...state, [event.type]: event.on, dismissed: event.on ? false : state.dismissed };
  }
}

/** How long until a "due" event is owed, in ms; null when the card stands as it should. */
export function hoverCardWait(state: HoverCardState, openDelay: number = HOVER_CARD.openDelay, closeDelay: number = HOVER_CARD.closeDelay): number | null {
  const open = wanted(state);
  return open === state.open ? null : open ? openDelay : closeDelay;
}
`;export{e as default};