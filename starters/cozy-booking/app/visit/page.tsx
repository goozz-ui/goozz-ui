import type { Metadata } from "next";
import { Prose } from "@goozz-ui/ui";

export const metadata: Metadata = { title: "Find us · Willow Cycle Repair" };

export default function Visit() {
  return (
    <main id="main" className="mx-auto w-full max-w-5xl px-4 pb-20 pt-10 sm:pt-16">
      <Prose>
        <h1>Find us</h1>
        <p>4 Sample Yard, Exampleton. Through the green gate, the workshop is the shed with the willow over it.</p>
        <h2>What to bring</h2>
        <ul>
          <li>The bike, with its lock key if the lock travels with it.</li>
          <li>The battery and charger for an electric bike.</li>
          <li>A note about the noise: when it happens helps more than what it sounds like.</li>
        </ul>
        <h2>Changing your time</h2>
        <p>Plans move. Tell us the day before and we will find another slot.</p>
      </Prose>
    </main>
  );
}
