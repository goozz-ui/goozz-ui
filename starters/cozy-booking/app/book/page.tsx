"use client";
import { useEffect, useState } from "react";
import {
  Button, Calendar, Field, FieldControl, FieldLabel, Input,
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue, TimeSlots,
} from "@goozz-ui/ui";
import { services } from "../../components/services";

const pad = (n: number) => String(n).padStart(2, "0");
// Slot times are written and shown in UTC: change this and timeZone on TimeSlots together.
function slotsFor(day: Date) {
  const date = `${day.getFullYear()}-${pad(day.getMonth() + 1)}-${pad(day.getDate())}`;
  const last = day.getDay() === 6 ? 12 * 60 : 16 * 60; // the longest job ends by closing time; Saturday closes early
  const slots = [];
  for (let at = 9 * 60, i = 0; at <= last; at += 45, i++) {
    // Sample availability: ask your own calendar which times are taken.
    slots.push({ start: `${date}T${pad(Math.floor(at / 60))}:${pad(at % 60)}:00Z`, taken: (day.getDate() + i * 3) % 5 === 0 });
  }
  return slots;
}
const midnight = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

export default function Book() {
  const [service, setService] = useState(services[0].id);
  // Set after mount, so a statically built page does not keep the build date.
  const [today, setToday] = useState<Date>();
  const [day, setDay] = useState<Date>();
  const [time, setTime] = useState<string | null>(null);
  const [requested, setRequested] = useState(false);

  useEffect(() => {
    const now = midnight(new Date());
    const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    if (next.getDay() === 0) next.setDate(next.getDate() + 1);
    setToday(now);
    setDay(next);
  }, []);

  const submitBooking = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Send service, time, name and email to your booking system here.
    setRequested(true);
  };

  return (
    <main id="main" className="mx-auto w-full max-w-5xl px-4 pb-20 pt-10 sm:pt-16">
      <h1 className="mb-8 text-4xl [font-family:var(--gz-font-family-display)]">Book a time</h1>
      <form onSubmit={submitBooking} onChange={() => setRequested(false)} className="grid items-start gap-8 md:grid-cols-[auto_1fr]">
        <div className="grid gap-5">
          <Field>
            <FieldLabel>Service</FieldLabel>
            <Select value={service} onValueChange={(v) => { setService(v); setRequested(false); }}>
              <FieldControl><SelectTrigger><SelectValue /></SelectTrigger></FieldControl>
              <SelectContent>
                {services.map((s) => <SelectItem key={s.id} value={s.id}>{s.name}, {s.minutes} min, {s.price}</SelectItem>)}
              </SelectContent>
            </Select>
          </Field>
          <div className="min-h-[21rem]">
            {today ? (
              <Calendar
                aria-label="Day"
                locale="en-US"
                selected={day}
                onSelect={(picked) => { if (picked) { setDay(picked); setTime(null); setRequested(false); } }}
                disabled={(d) => d <= today || d.getDay() === 0}
              />
            ) : (
              <p>Loading the calendar…</p>
            )}
          </div>
        </div>
        <div className="grid gap-5">
          <div>
            <h2 className="mb-3 text-xl [font-family:var(--gz-font-family-display)]">
              {day ? day.toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long" }) : "Times"}
            </h2>
            <TimeSlots
              slots={day ? slotsFor(day) : []}
              value={time}
              onValueChange={(v) => { setTime(v); setRequested(false); }}
              timeZone="UTC"
              hour12={false}
            />
          </div>
          <Field required>
            <FieldLabel>Your name</FieldLabel>
            <FieldControl><Input name="name" autoComplete="name" required /></FieldControl>
          </Field>
          <Field required>
            <FieldLabel>Email</FieldLabel>
            <FieldControl><Input name="email" type="email" autoComplete="email" required /></FieldControl>
          </Field>
          <Button type="submit" disabled={!time} className="justify-self-start">Request booking</Button>
          {!time && <p className="text-sm text-[var(--gz-text-muted)]">Choose a time first.</p>}
          <p role="status">{requested && time && "Sample booking: nothing was sent."}</p>
        </div>
      </form>
    </main>
  );
}
