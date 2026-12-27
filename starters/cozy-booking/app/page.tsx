import type { Metadata } from "next";
import Link from "next/link";
import { Button, Card } from "@goozz-ui/ui";
import { Bicycle } from "../components/bicycle";
import { services } from "../components/services";

export const metadata: Metadata = { title: "Willow Cycle Repair" };

export default function Home() {
  return (
    <main id="main" className="mx-auto w-full max-w-5xl px-4 pb-20">
      <div className="grid items-center gap-8 py-10 sm:py-16 md:grid-cols-[7fr_5fr]">
        <div>
        <h1 className="max-w-[14ch] text-4xl leading-tight [font-family:var(--gz-font-family-display)] sm:text-6xl">Your bike, back on the road</h1>
        <p className="mt-5 max-w-[46ch] text-lg">A one-stand workshop under the willow. Pick a time, drop the bike off, and hear what it needs before we touch it.</p>
        <Button asChild size="lg" className="mt-7"><Link href="/book">Book a time</Link></Button>
        </div>
        <div className="justify-self-center md:justify-self-end"><Bicycle /></div>
      </div>
      <div className="grid gap-12 border-t border-[var(--gz-outline-soft)] pt-10 md:grid-cols-[7fr_4fr]">
        <section aria-labelledby="services">
          <h2 id="services" className="mb-2 text-2xl [font-family:var(--gz-font-family-display)]">What we do</h2>
          <ul>
            {services.map((s) => (
              <li key={s.id} className="flex items-baseline justify-between gap-6 border-b border-[var(--gz-outline-soft)] py-4">
                <div>
                  <h3 className="text-lg">{s.name}</h3>
                  <p className="text-sm text-[var(--gz-text-muted)]">{s.note}</p>
                </div>
                <p className="shrink-0 text-end">{s.price}<span className="block text-sm text-[var(--gz-text-muted)]">{s.minutes} min</span></p>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="hours"><Card className="gap-0 p-6">
          <h2 id="hours" className="mb-4 text-2xl [font-family:var(--gz-font-family-display)]">Opening hours</h2>
          <p>Monday to Friday, 9:00 to 17:00<br />Saturday, 9:00 to 13:00<br />Sunday, closed</p>
        </Card></section>
      </div>
    </main>
  );
}
