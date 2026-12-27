var e=`import { useState } from "react";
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
`;export{e as default};