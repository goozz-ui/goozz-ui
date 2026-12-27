# Timeline

Dated events in order on one line, each with a tone and an icon.

Docs: https://www.goozz.io/docs/components/event-timeline/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/event-timeline`

### Usage

```tsx
import { Timeline } from "@/components/ui/event-timeline"

<Timeline events={[{ id: "1", date: "2026-03-12", title: "Seeds sown", tone: "success", toneLabel: "Done" }]} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| events | `{ id, date, title, description?, tone?, toneLabel?, icon? }[]` | – | date is ISO 8601: a day, or a time with Z or an offset. tone: default, primary, success, info, reward or danger. |
| order | `"asc" \| "desc"` | – | Oldest first by default ("asc"). |
| locale / timeZone | `string` | – | Default "en-US" and "UTC", so server and browser agree. A day without a time is never shifted. |
| dateFormat | `Intl.DateTimeFormatOptions` | – | Default { dateStyle: "medium" }. |

Colour alone says nothing to a screen reader or to many eyes: when a tone means something, set toneLabel, shown beside the date, or an icon.

A date that cannot be read is shown as written, last.

### Example

```tsx
import { useState } from "react";
import { Check, Flag, Sprout } from "@goozz-ui/icons";
import { Button } from "@/components/ui/button";
import { Timeline, type TimelineEvent } from "@/components/ui/event-timeline";

const sample: TimelineEvent[] = [
  { id: "plan", date: "2026-03-02", title: "Plot planned", description: "Sample entry: rows drawn and seeds chosen.", icon: <Flag />, tone: "info", toneLabel: "Plan" },
  { id: "sow", date: "2026-03-12", title: "Seeds sown", icon: <Sprout />, tone: "success", toneLabel: "Done" },
  { id: "rain", date: "2026-04-01", title: "Heavy rain", description: "Two rows washed out and sown again.", tone: "danger", toneLabel: "Problem" },
  { id: "harvest", date: "2026-07-20", title: "First harvest", icon: <Check />, tone: "reward", toneLabel: "Milestone" },
  { id: "rest", date: "2026-09-15", title: "Field rests" },
];

export default function EventTimelineDemo() {
  const [events, setEvents] = useState(sample);
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      {events.length ? <Timeline events={events} aria-label="Season log" /> : <p>No events yet.</p>}
      <Button variant="outline" size="sm" className="self-start" onClick={() => setEvents(events.length ? [] : sample)}>
        {events.length ? "Clear events" : "Restore sample events"}
      </Button>
    </div>
  );
}
```

### Source (components/ui/event-timeline.tsx)

```tsx
import * as React from "react";
import { cn } from "@/lib/utils";
import { formatEventDate, sortEvents } from "@/lib/timeline-events";

export type TimelineTone = "default" | "primary" | "success" | "info" | "reward" | "danger";
export type TimelineEvent = {
  id: string;
  /** ISO 8601: a date ("2026-03-12") or a date and time with Z or an offset. */
  date: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: TimelineTone;
  /** What the tone means, in words, beside the date. */
  toneLabel?: string;
  icon?: React.ReactNode;
};
export type TimelineProps = Omit<React.ComponentProps<"ol">, "children"> & {
  events: readonly TimelineEvent[];
  order?: "asc" | "desc";
  locale?: string;
  timeZone?: string;
  dateFormat?: Intl.DateTimeFormatOptions;
};

/** Dated events in order, joined by a line. */
const Timeline = React.forwardRef<HTMLOListElement, Omit<TimelineProps, "ref">>(function Timeline(
  { events, order = "asc", locale = "en-US", timeZone = "UTC", dateFormat, className, ...props }, ref,
) {
  return (
    <ol ref={ref} data-slot="timeline" className={cn("gz-timeline", className)} {...props}>
      {sortEvents(events, order).map((event) => (
        <li key={event.id} className="gz-timeline__item" data-tone={event.tone ?? "default"}>
          <span className="gz-timeline__marker" data-icon={event.icon ? "" : undefined} aria-hidden>{event.icon}</span>
          <div className="gz-timeline__body">
            <div className="gz-timeline__date">
              <time dateTime={event.date}>{formatEventDate(event.date, locale, timeZone, dateFormat)}</time>
              {event.toneLabel && ` · ${event.toneLabel}`}
            </div>
            <p className="gz-timeline__title">{event.title}</p>
            {event.description && <div className="gz-timeline__description">{event.description}</div>}
          </div>
        </li>
      ))}
    </ol>
  );
});

export { Timeline };
```

npm: `import { Timeline } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { TimelineTone, TimelineEvent } from "@goozz-ui/ui"`
