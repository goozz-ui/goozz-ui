import type { Metadata } from "next";
import Link from "next/link";
import { Button, Card, Timeline, type TimelineEvent } from "@goozz-ui/ui";
import { Bowl } from "../components/bowl";

export const metadata: Metadata = { title: "Fern Hollow Pottery" };

const classes: TimelineEvent[] = [
  { id: "1", date: "2027-01-09", title: "Throwing for beginners", description: "Two hours at the wheel. Leave with two small cups.", tone: "danger", toneLabel: "Full" },
  { id: "2", date: "2027-01-16", title: "Trimming and handles", description: "Bring the pots you threw, or borrow ours.", tone: "success", toneLabel: "Open" },
  { id: "3", date: "2027-01-23", title: "Glaze afternoon", description: "Dip, pour and brush with the studio glazes.", tone: "success", toneLabel: "Open" },
  { id: "4", date: "2027-02-06", title: "Hand building: a lidded jar", description: "Coils and slabs, no wheel needed.", tone: "success", toneLabel: "Open" },
];

const hours = [
  ["Wednesday to Friday", "14:00 to 20:00"],
  ["Saturday", "10:00 to 17:00"],
  ["Sunday to Tuesday", "Closed, kiln days"],
];

export default function Home() {
  return (
    <main id="main" className="mx-auto w-full max-w-5xl px-4 pb-20">
      <section className="grid items-center gap-8 py-10 md:grid-cols-[7fr_5fr] md:py-20">
        <div>
          <h1 className="max-w-[12ch] text-4xl leading-tight [font-family:var(--gz-font-family-display)] sm:text-6xl">Slow pots, made by hand</h1>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed">
            We are a two-wheel studio behind the old bakery. Come to learn, or just to make one bowl you will use every morning.
          </p>
          <Button asChild size="lg" className="mt-7"><Link href="/visit">Book a wheel</Link></Button>
        </div>
        <div className="justify-self-center md:justify-self-end"><Bowl /></div>
      </section>

      <div className="grid gap-12 border-t border-[var(--gz-outline-soft)] pt-10 md:grid-cols-[7fr_4fr]">
        <section id="classes" aria-labelledby="coming-up">
          <h2 id="coming-up" className="mb-6 text-2xl [font-family:var(--gz-font-family-display)]">Coming up</h2>
          <Timeline events={classes} dateFormat={{ weekday: "short", day: "numeric", month: "short" }} />
        </section>
        <section aria-labelledby="hours"><Card className="gap-0 p-6">
          <h2 id="hours" className="mb-4 text-2xl [font-family:var(--gz-font-family-display)]">Studio hours</h2>
          <dl>
            {hours.map(([day, time]) => (
              <div key={day} className="border-t border-[var(--gz-outline-soft)] py-3">
                <dt>{day}</dt>
                <dd className="text-[var(--gz-text-muted)]">{time}</dd>
              </div>
            ))}
          </dl>
        </Card></section>
      </div>
    </main>
  );
}
