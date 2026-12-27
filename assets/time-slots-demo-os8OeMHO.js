var e=`import { useState } from "react";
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
      <p role="status">{time ? \`Sample booking: 12 March at \${formatSlotTime(time)} (UTC).\` : "Choose a time."}</p>
      <TimeSlots slots={[]} />
    </div>
  );
}
`;export{e as default};