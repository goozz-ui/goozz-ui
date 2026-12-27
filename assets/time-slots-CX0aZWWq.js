var e=`import * as React from "react";
import { RadioGroup } from "radix-ui";
import { Check } from "@goozz-ui/icons";
import { cn } from "@/lib/utils";
import { useControllable } from "@/lib/controllable";
import { formatSlotTime, groupSlots } from "@/lib/time-slots";
import { Button } from "./button";

export type TimeSlot = {
  /** ISO date and time with Z or an offset. It is also the value. */
  start: string;
  taken?: boolean;
  group?: string;
};
export type TimeSlotsLabels = { label: string; taken: string; empty: string; morning: string; afternoon: string; evening: string };
export const DEFAULT_TIME_SLOTS_LABELS: TimeSlotsLabels = {
  label: "Available times",
  taken: "taken",
  empty: "No times on this day",
  morning: "Morning",
  afternoon: "Afternoon",
  evening: "Evening",
};

type TimeSlotsProps = Omit<React.ComponentProps<"div">, "onChange" | "defaultValue" | "children"> & {
  /** The times of one day. */
  slots: readonly TimeSlot[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (start: string) => void;
  locale?: string;
  timeZone?: string;
  hour12?: boolean;
  /** Built-in strings (localisation). */
  labels?: Partial<TimeSlotsLabels>;
};

/** Pick one time of a day. One radio group, so the arrow keys go through every time that is free. */
function TimeSlots({ slots, value: valueProp, defaultValue = null, onValueChange, locale = "en-US", timeZone = "UTC", hour12, labels, className, dir, ...props }: TimeSlotsProps) {
  const L = { ...DEFAULT_TIME_SLOTS_LABELS, ...labels };
  const id = React.useId();
  const [value, setValue] = useControllable<string | null>(valueProp, defaultValue, onValueChange as (v: string | null) => void);
  // Radix writes dir="ltr" on its root unless told: read the page's, so the grid and the arrows follow it.
  const [pageDir, setPageDir] = React.useState<"ltr" | "rtl">();
  const root = React.useRef<HTMLDivElement>(null);
  React.useLayoutEffect(() => {
    const page = root.current?.parentElement;
    if (page) setPageDir(getComputedStyle(page).direction === "rtl" ? "rtl" : "ltr");
  });

  if (slots.length === 0) {
    return <div data-slot="time-slots" dir={dir} className={cn("gz-times", className)} {...props}><p className="gz-times__empty">{L.empty}</p></div>;
  }
  const chosen = slots.some((slot) => slot.start === value && !slot.taken) ? value! : "";
  return (
    <RadioGroup.Root
      ref={root}
      data-slot="time-slots"
      className={cn("gz-times", className)}
      dir={(dir as "ltr" | "rtl" | undefined) ?? pageDir}
      value={chosen}
      onValueChange={setValue}
      aria-label={props["aria-labelledby"] ? undefined : L.label}
      {...props}
    >
      {groupSlots(slots, timeZone, L).map((group, index) => (
        <div key={group.title} role="group" aria-labelledby={group.title ? \`\${id}-\${index}\` : undefined} className="gz-times__group">
          {group.title && <div id={\`\${id}-\${index}\`} className="gz-times__title">{group.title}</div>}
          <div className="gz-times__grid">
            {group.slots.map((slot) => (
              <RadioGroup.Item key={slot.start} value={slot.start} disabled={slot.taken} asChild>
                <Button variant={slot.start === chosen ? "primary" : "outline"} size="sm" className="gz-times__slot">
                  {slot.start === chosen && <Check tint={false} strokeWidth={3.2} />}
                  <bdi className="gz-times__time">{formatSlotTime(slot.start, locale, timeZone, hour12)}</bdi>
                  {slot.taken && <span className="gz-sr-only">, {L.taken}</span>}
                </Button>
              </RadioGroup.Item>
            ))}
          </div>
        </div>
      ))}
    </RadioGroup.Root>
  );
}

export { TimeSlots };
export type { TimeSlotsProps };
`;export{e as default};