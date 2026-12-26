import type { Metadata } from "next";
import { Prose } from "@goozz-ui/ui";

export const metadata: Metadata = { title: "Delivery and returns · Bramble Preserves" };

export default function Delivery() {
  return (
    <main id="main" className="mx-auto w-full max-w-5xl px-4 pb-20 pt-10 sm:pt-16">
      <Prose>
        <h1>Delivery and returns</h1>
        <h2>Delivery</h2>
        <p>Jars are wrapped in paper and straw and posted early in the week, so they do not spend a weekend in a van.</p>
        <h2>Returns</h2>
        <p>If a jar arrives broken or the seal has lifted, send us a photo and we will replace it or give your money back.</p>
        <h2>Storage</h2>
        <ul>
          <li>Unopened jars keep in a cool, dark cupboard.</li>
          <li>Once opened, keep in the fridge and use a clean spoon.</li>
          <li>The date is written on the lid.</li>
        </ul>
      </Prose>
    </main>
  );
}
