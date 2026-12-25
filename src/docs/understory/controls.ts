import { defaultGameBindings, type GameBindings } from "@/lib/game-controls";

export const BINDINGS = {
  ...defaultGameBindings, watch: ["KeyF", "Mouse2", "Pad6"], lamp: ["KeyL", "Pad3"], map: ["KeyM", "Pad8"], notes: ["KeyJ", "Pad5"], pause: ["KeyP", "Pad9"],
} as const satisfies GameBindings;
export type Act = keyof typeof BINDINGS;
