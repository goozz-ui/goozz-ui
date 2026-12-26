"use client";
import { useState } from "react";
import Link from "next/link";
import { Button, Cart, cartTotals, formatMoney } from "@goozz-ui/ui";
import { CURRENCY, useBasket } from "../../components/basket";

// Amounts are in cents.
const FREE_SHIPPING_FROM = 3000;
const SHIPPING = 450;

export default function BasketPage() {
  const { items, setQuantity, remove } = useBasket();
  const [tried, setTried] = useState(false);
  const free = cartTotals(items).subtotal >= FREE_SHIPPING_FROM;
  const handleCheckout = () => {
    // Start your payment provider here.
    setTried(true);
  };
  return (
    <main id="main" className="mx-auto w-full max-w-2xl px-4 pb-20 pt-10 sm:pt-16">
      <h1 className="text-4xl [font-family:var(--gz-font-family-display)]">Your basket</h1>
      <p className="mb-6 mt-2">Shipping is free from {formatMoney(FREE_SHIPPING_FROM, CURRENCY)}, otherwise {formatMoney(SHIPPING, CURRENCY)}.</p>
      <Cart
        items={items}
        currency={CURRENCY}
        extras={[{ id: "shipping", label: free ? "Shipping (free)" : "Shipping", amount: free ? 0 : SHIPPING }]}
        onQuantityChange={setQuantity}
        onRemove={remove}
        onCheckout={handleCheckout}
      />
      <p role="status" className="mt-4">{tried && "No payment is connected yet."}</p>
      <Button asChild variant="ghost" className="mt-2"><Link href="/">Back to the jars</Link></Button>
    </main>
  );
}
