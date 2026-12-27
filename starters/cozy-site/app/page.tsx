import type { Metadata } from "next";
import Link from "next/link";
import { Button, Card, Hero, Pricing, Timeline, type PricingPlan, type TimelineEvent } from "@goozz-ui/ui";
import { Bowl } from "../components/bowl";

export const metadata: Metadata = { title: "Fern Hollow Pottery" };

const classes: TimelineEvent[] = [
  { id: "1", date: "2027-01-09", title: "Throwing for beginners", description: "Two hours at the wheel. Leave with two small cups.", tone: "danger", toneLabel: "Full" },
  { id: "2", date: "2027-01-16", title: "Trimming and handles", description: "Bring the pots you threw, or borrow ours.", tone: "success", toneLabel: "Open" },
  { id: "3", date: "2027-01-23", title: "Glaze afternoon", description: "Dip, pour and brush with the studio glazes.", tone: "success", toneLabel: "Open" },
  { id: "4", date: "2027-02-06", title: "Hand building: a lidded jar", description: "Coils and slabs, no wheel needed.", tone: "success", toneLabel: "Open" },
];

const visit = (label: string, variant?: "outline") => <Button asChild variant={variant}><Link href="/visit">{label}</Link></Button>;

const plans: PricingPlan[] = [
  { id: "one", name: "Single class", price: "€35", description: "Two hours with a teacher.", features: ["Clay and firing included", "No experience needed"], action: visit("Book one class", "outline") },
  { id: "four", name: "Four classes", price: "€120", badge: "Saves €20", description: "Four sessions to learn at your own pace.", features: ["Clay and firing included", "Pick your dates", "Use them within three months"], action: visit("Book four classes") },
  { id: "bench", name: "Monthly bench", price: "€95", period: "per month", description: "Open studio time for your own work.", features: ["A shelf for your pots", "Wheels when free"], action: visit("Ask about a bench", "outline") },
];

const hours = [
  ["Wednesday to Friday", "14:00 to 20:00"],
  ["Saturday", "10:00 to 17:00"],
  ["Sunday to Tuesday", "Closed, kiln days"],
];

export default function Home() {
  return (
    <main id="main" className="mx-auto w-full max-w-5xl px-4 pb-20">
      <Hero
        className="py-10 md:py-20"
        title="Slow pots, made by hand"
        description="We are a two-wheel studio behind the old bakery. Come to learn, or just to make one bowl you will use every morning."
        actions={<Button asChild size="lg"><Link href="/visit">Book a wheel</Link></Button>}
        media={<Bowl />}
      />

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

      <section id="prices" aria-labelledby="ways" className="mt-16">
        <h2 id="ways" className="mb-6 text-2xl [font-family:var(--gz-font-family-display)]">Ways to come</h2>
        <Pricing plans={plans} />
      </section>
    </main>
  );
}
