var e=`import * as React from "react";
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
              {event.toneLabel && \` · \${event.toneLabel}\`}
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
`;export{e as default};