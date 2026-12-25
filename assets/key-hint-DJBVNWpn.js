var e=`import * as React from "react";
import { keyLabel } from "@/lib/keys";
import { cn } from "@/lib/utils";

export type KeyHintProps = React.ComponentProps<"kbd"> & {
  /** A \`KeyboardEvent.code\` ("KeyE", "ShiftLeft"), "Mouse0" to "Mouse2", "Pad0" to "Pad15", or the text to show. */
  code: string;
};

/** A key as it is printed on the keyboard, the mouse or the gamepad. */
export function KeyHint({ code, className, children, ...props }: KeyHintProps) {
  return <kbd data-slot="key-hint" className={cn("gz-game-key", className)} {...props}>{children ?? keyLabel(code)}</kbd>;
}
`;export{e as default};