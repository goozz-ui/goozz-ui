var e=`import * as React from "react";
import { cn } from "@/lib/utils";

/** One field made of several parts: an icon, a unit, the text and a button in the same well. */
function InputGroup({ className, onClick, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      data-slot="input-group"
      className={cn("gz-input gz-input-group", className)}
      onClick={(e) => {
        onClick?.(e);
        // the icon and the unit look like part of the field: a click on them lands in it
        if (!(e.target as Element).closest("button, a, input, select, label")) e.currentTarget.querySelector<HTMLInputElement>(".gz-input-group__control")?.focus();
      }}
      {...props}
    />
  );
}
const InputGroupInput = React.forwardRef<HTMLInputElement, React.ComponentPropsWithoutRef<"input">>(function InputGroupInput({ className, ...props }, ref) {
  return <input ref={ref} data-slot="input-group-input" className={cn("gz-input-group__control", className)} {...props} />;
});
/** An icon or a short text beside the input. Hide a decorative one from screen readers with aria-hidden. */
function InputGroupAddon({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="input-group-addon" className={cn("gz-input-group__addon", className)} {...props} />;
}

export { InputGroup, InputGroupInput, InputGroupAddon };
`;export{e as default};