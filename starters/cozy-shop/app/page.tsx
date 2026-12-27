"use client";
import { useState } from "react";
import { Button, Card, formatMoney } from "@goozz-ui/ui";
import { CURRENCY, useBasket } from "../components/basket";
import { Jar } from "../components/jar";

type Product = { id: string; name: string; price: number; note: string; fill: string };

const month: Product = { id: "quince", name: "Quince and honey", price: 850, note: "Slow cooked until it turns rose. Good on warm bread, better beside a hard cheese.", fill: "var(--gz-reward)" };
const shelf: Product[] = [
  { id: "bramble", name: "Bramble jelly", price: 650, note: "Hedgerow blackberries, strained clear.", fill: "var(--gz-primary)" },
  { id: "plum", name: "Plum and cardamom", price: 700, note: "Soft set, with whole pieces.", fill: "color-mix(in srgb, var(--gz-primary) 55%, var(--gz-info))" },
  { id: "gooseberry", name: "Gooseberry", price: 600, note: "Sharp and green.", fill: "var(--gz-success)" },
  { id: "rhubarb", name: "Rhubarb and ginger", price: 650, note: "Warm at the back of the throat.", fill: "color-mix(in srgb, var(--gz-danger) 55%, var(--gz-surface))" },
];

function AddButton({ product }: { product: Product }) {
  const { add } = useBasket();
  const [added, setAdded] = useState(false);
  return (
    <div className="flex items-center gap-3">
      <Button
        size="sm"
        onClick={() => {
          add({ id: product.id, name: product.name, price: product.price, image: <Jar fill={product.fill} className="size-12" /> });
          setAdded(true);
        }}
      >
        Add to basket<span className="sr-only">: {product.name}</span>
      </Button>
      <span role="status" className="text-sm">{added && "Added"}</span>
    </div>
  );
}

export default function Home() {
  return (
    <main id="main" className="mx-auto w-full max-w-5xl px-4 pb-20">
      <div className="py-10 sm:py-16">
        <h1 className="max-w-[16ch] text-4xl leading-tight [font-family:var(--gz-font-family-display)] sm:text-5xl">Fruit from the lane, put by in jars</h1>
        <p className="mt-4 max-w-[48ch] text-lg">Small batches, made in one kitchen, gone when they are gone.</p>
      </div>
      <div className="grid gap-12 md:grid-cols-[5fr_6fr]">
        <section aria-labelledby="month"><Card className="gap-0 p-6">
          <p className="text-sm text-[var(--gz-text-muted)]">This month</p>
          <Jar fill={month.fill} className="my-4 w-56 max-w-full" />
          <h2 id="month" className="text-2xl [font-family:var(--gz-font-family-display)]">{month.name}</h2>
          <p className="mt-2 max-w-[38ch]">{month.note}</p>
          <p className="my-3 text-lg">{formatMoney(month.price, CURRENCY)}</p>
          <AddButton product={month} />
        </Card></section>
        <section aria-labelledby="shelf">
          <h2 id="shelf" className="sr-only">On the shelf</h2>
          <ul>
            {shelf.map((p) => (
              <li key={p.id} className="flex gap-4 border-t border-[var(--gz-outline-soft)] py-5">
                <Jar fill={p.fill} className="h-20 w-16 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <h3 className="text-lg">{p.name}</h3>
                    <span>{formatMoney(p.price, CURRENCY)}</span>
                  </div>
                  <p className="mb-3 text-sm text-[var(--gz-text-muted)]">{p.note}</p>
                  <AddButton product={p} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
