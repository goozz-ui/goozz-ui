var e=`import * as React from "react";
import { cn } from "@/lib/utils";
import { useControllable } from "@/lib/controllable";
import { ToggleGroup, ToggleGroupItem } from "./toggle-group";

export type Swatch = {
  /** Any CSS colour. It is also the value. */
  color: string;
  /** Name for screen readers and the tooltip. */
  label: string;
  disabled?: boolean;
};

type SwatchPickerProps = Omit<React.ComponentProps<"div">, "onChange" | "defaultValue" | "children" | "dir"> & {
  colors: readonly Swatch[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (color: string) => void;
  dir?: "ltr" | "rtl";
};

/** Pick one colour from a small set. Name it with aria-label or aria-labelledby. */
function SwatchPicker({ colors, value: valueProp, defaultValue = null, onValueChange, className, ...props }: SwatchPickerProps) {
  const [value, setValue] = useControllable<string | null>(valueProp, defaultValue, onValueChange as (v: string | null) => void);
  return (
    <ToggleGroup type="single" value={value ?? ""} onValueChange={(next: string) => next && setValue(next)} className={cn("gz-swatches", className)} {...props} data-slot="swatch-picker">
      {colors.map(({ color, label, disabled }) => (
        <ToggleGroupItem key={color} value={color} aria-label={label} title={label} disabled={disabled} className="gz-swatch">
          <i style={{ background: color }} />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

export { SwatchPicker };
export type { SwatchPickerProps };
`;export{e as default};