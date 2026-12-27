import type { Metadata } from "next";
import Link from "next/link";
import { Button, Card, Progress, Timeline, type TimelineEvent } from "@goozz-ui/ui";

export const metadata: Metadata = { title: "This week · Plot Book" };

const due = [
  { job: "Water the seedling trays", where: "Greenhouse", when: "Today" },
  { job: "Net the brassicas", where: "Bed 3", when: "Thursday" },
  { job: "Turn the compost", where: "Back fence", when: "Saturday" },
];

const beds = [
  { name: "Bed 1 · broad beans", done: 80 },
  { name: "Bed 2 · garlic", done: 100 },
  { name: "Bed 3 · kale", done: 35 },
];

const activity: TimelineEvent[] = [
  { id: "a", date: "2027-03-14", title: "Garlic bed mulched", description: "Straw from the shed.", tone: "success", toneLabel: "Done" },
  { id: "b", date: "2027-03-13", title: "Seed potatoes set out to chit", tone: "info", toneLabel: "Note" },
  { id: "c", date: "2027-03-11", title: "Slug damage in bed 3", description: "Check again after rain.", tone: "danger", toneLabel: "Needs a look" },
];

export default function ThisWeek() {
  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl [font-family:var(--gz-font-family-display)]">This week</h1>
          <p className="text-[var(--gz-text-muted)]">Three jobs are waiting for a pair of hands.</p>
        </div>
        <Button asChild><Link href="/jobs">Open the job board</Link></Button>
      </div>
      <div className="mt-6 grid gap-8 lg:grid-cols-[3fr_2fr]">
        <div className="grid content-start gap-8">
          <Card>
            <ul aria-label="Due jobs">
              {due.map((d) => (
                <li key={d.job} className="flex items-baseline justify-between gap-4 border-b border-[var(--gz-outline-soft)] py-3 last:border-0">
                  <span>{d.job}<span className="block text-sm text-[var(--gz-text-muted)]">{d.where}</span></span>
                  <span className="shrink-0 text-sm">{d.when}</span>
                </li>
              ))}
            </ul>
          </Card>
          <section aria-labelledby="beds">
            <h2 id="beds" className="mb-3 text-xl [font-family:var(--gz-font-family-display)]">Spring jobs finished, by bed</h2>
            <div className="grid gap-4">
              {beds.map((b) => (
                <div key={b.name}>
                  <div className="mb-1 flex justify-between gap-3 text-sm"><span>{b.name}</span><span>{b.done}%</span></div>
                  <Progress value={b.done} tone="success" size="sm" aria-label={`Spring jobs finished, ${b.name}`} />
                </div>
              ))}
            </div>
          </section>
        </div>
        <section aria-labelledby="recent">
          <h2 id="recent" className="mb-4 text-xl [font-family:var(--gz-font-family-display)]">Lately</h2>
          <Timeline events={activity} order="desc" dateFormat={{ weekday: "short", day: "numeric", month: "short" }} />
        </section>
      </div>
    </>
  );
}
