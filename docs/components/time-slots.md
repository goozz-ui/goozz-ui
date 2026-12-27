# Time Slots

Pick a time for a day: free and taken slots, in morning, afternoon and evening groups, as one radio group.

Docs: https://www.goozz.io/docs/components/time-slots/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/time-slots`

### Usage

```tsx
import { TimeSlots } from "@/components/ui/time-slots"

<TimeSlots
  slots={[{ start: "2027-03-12T09:00:00Z" }, { start: "2027-03-12T09:45:00Z", taken: true }]}
  timeZone="Europe/Paris"
  onValueChange={setTime}
/>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| slots | `TimeSlot[]` | – | start (ISO with Z or an offset), and optionally taken and group. |
| value / defaultValue | `string \| null` | – | The start of the chosen slot, or null. |
| onValueChange | `(start: string) => void` | – | A free slot was chosen. |
| locale / timeZone / hour12 | `string / string / boolean` | – | How the times are written and grouped. Default "en-US" and "UTC", so a server render matches the browser. |
| labels | `Partial<TimeSlotsLabels>` | – | label, taken, empty, morning, afternoon and evening. |

It shows the slots of one day. Pair it with Calendar to pick the day.

Arrow keys move through the free times and choose as they go, as radio buttons do.

Check again on your server that the time is still free.

### Example

```tsx
import { useState } from "react";
import { TimeSlots } from "@/components/ui/time-slots";
import { formatSlotTime } from "@/lib/time-slots";

const DAY = [
  { start: "2027-03-12T09:00:00Z" },
  { start: "2027-03-12T09:45:00Z", taken: true },
  { start: "2027-03-12T10:30:00Z" },
  { start: "2027-03-12T11:15:00Z" },
  { start: "2027-03-12T13:00:00Z" },
  { start: "2027-03-12T14:30:00Z", taken: true },
  { start: "2027-03-12T15:15:00Z" },
  { start: "2027-03-12T17:30:00Z" },
  { start: "2027-03-12T18:15:00Z" },
];

export default function TimeSlotsDemo() {
  const [time, setTime] = useState<string | null>("2027-03-12T10:30:00Z");
  return (
    <div className="grid w-full max-w-md gap-6">
      <TimeSlots slots={DAY} value={time} onValueChange={setTime} />
      <p role="status">{time ? `Sample booking: 12 March at ${formatSlotTime(time)} (UTC).` : "Choose a time."}</p>
      <TimeSlots slots={[]} />
    </div>
  );
}
```

### Source (components/ui/time-slots.tsx)

```tsx
import * as React from "react";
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
        <div key={group.title} role="group" aria-labelledby={group.title ? `${id}-${index}` : undefined} className="gz-times__group">
          {group.title && <div id={`${id}-${index}`} className="gz-times__title">{group.title}</div>}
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
```

npm: `import { TimeSlots, DEFAULT_TIME_SLOTS_LABELS } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { TimeSlot } from "@goozz-ui/ui"`
