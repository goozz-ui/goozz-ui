# Cart

A basket: lines with a quantity and a remove button, subtotal, extras, total and a checkout button. It takes no payment.

Docs: https://www.goozz.io/docs/components/cart/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/cart`

### Usage

```tsx
import { Cart } from "@/components/ui/cart"

<Cart
  currency="EUR"
  items={[{ id: "beans", name: "Coffee beans", price: 1250, quantity: 1 }]}
  onQuantityChange={setQuantity}
  onRemove={remove}
  onCheckout={checkout}
/>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| items | `CartItem[]` | – | id, name, price in minor units (cents), quantity, and optionally max, description and image. |
| currency / locale | `string` | – | ISO currency code and the locale that writes it. Locale defaults to "en-US". |
| extras | `CartExtra[]` | – | Delivery, tax or discount rows: id, label and an amount in minor units. Negative takes off. |
| onQuantityChange | `(id: string, quantity: number) => void` | – | A quantity was changed. Without it the quantity is plain text. |
| onRemove | `(id: string) => void` | – | A line was removed. Without it there is no remove button. |
| onCheckout | `() => void` | – | The checkout button was pressed. Without it there is no button. |
| labels | `Partial<CartLabels>` | – | title, empty, quantity, decrease, increase, remove, subtotal, total and checkout. |

Keep prices as whole minor units, so sums stay exact. cartTotals and formatMoney do the same sums outside the component.

The total never goes below zero.

Charge from your server's own prices: what the browser shows can be changed.

### Example

```tsx
import { useState } from "react";
import { Leaf, Sprout, Teacup } from "@goozz-ui/icons";
import { Button } from "@/components/ui/button";
import { Cart, type CartItem } from "@/components/ui/cart";

const SAMPLE: CartItem[] = [
  { id: "beans", name: "Sample coffee beans", description: "250 g bag", price: 1250, quantity: 1, image: <Teacup /> },
  { id: "seeds", name: "Sample herb seeds", description: "Basil and mint", price: 350, quantity: 2, max: 10, image: <Sprout /> },
  { id: "posy", name: "Sample dried posy", price: 900, quantity: 1, max: 3, image: <Leaf /> },
];

export default function CartDemo() {
  const [items, setItems] = useState(SAMPLE);
  const [note, setNote] = useState("");
  return (
    <div className="grid w-full max-w-md gap-6">
      <Cart
        items={items}
        currency="EUR"
        extras={items.length ? [{ id: "delivery", label: "Delivery", amount: 490 }, { id: "welcome", label: "Sample discount", amount: -200 }] : []}
        onQuantityChange={(id, quantity) => setItems((all) => all.map((item) => (item.id === id ? { ...item, quantity } : item)))}
        onRemove={(id) => setItems((all) => all.filter((item) => item.id !== id))}
        onCheckout={() => setNote("Checkout pressed. Your own payment step goes here.")}
      />
      <p role="status">{note}</p>
      {items.length === 0 && <Button variant="outline" onClick={() => { setItems(SAMPLE); setNote(""); }}>Put the samples back</Button>}
      <Cart items={[]} currency="EUR" labels={{ title: "A basket with nothing in it" }} />
    </div>
  );
}
```

### Source (components/ui/cart.tsx)

```tsx
import * as React from "react";
import { Trash2 } from "@goozz-ui/icons";
import { cn } from "@/lib/utils";
import { cartTotals, formatMoney } from "@/lib/cart";
import { Button } from "./button";
import { NumberField } from "./number-field";
import { Separator } from "./separator";

export type CartItem = {
  id: string;
  name: string;
  /** Minor units, e.g. cents. */
  price: number;
  quantity: number;
  max?: number;
  description?: React.ReactNode;
  image?: React.ReactNode;
};
export type CartExtra = {
  id: string;
  label: React.ReactNode;
  /** Minor units; negative is a discount. */
  amount: number;
};
export type CartLabels = {
  title: string;
  empty: string;
  quantity: (name: string) => string;
  decrease: (name: string) => string;
  increase: (name: string) => string;
  remove: (name: string) => string;
  subtotal: string;
  total: string;
  checkout: string;
};
export const DEFAULT_CART_LABELS: CartLabels = {
  title: "Basket",
  empty: "Your basket is empty",
  quantity: (name) => `Quantity of ${name}`,
  decrease: (name) => `One less ${name}`,
  increase: (name) => `One more ${name}`,
  remove: (name) => `Remove ${name}`,
  subtotal: "Subtotal",
  total: "Total",
  checkout: "Checkout",
};

type CartProps = Omit<React.ComponentProps<"section">, "children" | "title"> & {
  items: readonly CartItem[];
  /** ISO 4217 code, e.g. "EUR". */
  currency: string;
  locale?: string;
  extras?: readonly CartExtra[];
  /** Without it the quantity is shown as text. */
  onQuantityChange?: (id: string, quantity: number) => void;
  /** Without it there is no remove button. */
  onRemove?: (id: string) => void;
  /** Without it there is no checkout button. No payment happens here. */
  onCheckout?: () => void;
  /** Built-in strings (localisation). */
  labels?: Partial<CartLabels>;
};

/** A basket: its lines, the sums and a checkout button. The caller keeps the items. */
function Cart({ items, currency, locale = "en-US", extras = [], onQuantityChange, onRemove, onCheckout, labels, className, ...props }: CartProps) {
  const L = { ...DEFAULT_CART_LABELS, ...labels };
  const id = React.useId();
  const money = (minor: number) => <bdi>{formatMoney(minor, currency, locale)}</bdi>; // bdi: right to left pages keep "-€2.00" in order
  const { subtotal, total } = cartTotals(items, extras);
  const root = React.useRef<HTMLElement>(null);
  const heading = React.useRef<HTMLHeadingElement>(null);
  const removing = React.useRef<{ id: string; index: number } | null>(null);

  // The pressed remove button goes with its line: the next line takes the focus, else the one before, else the heading.
  React.useLayoutEffect(() => {
    const gone = removing.current;
    if (!gone || items.some((item) => item.id === gone.id)) return;
    removing.current = null;
    if (document.activeElement && document.activeElement !== document.body) return; // it has gone elsewhere meanwhile
    const buttons = root.current?.querySelectorAll<HTMLButtonElement>(".gz-cart__remove");
    (buttons?.[Math.min(gone.index, buttons.length - 1)] ?? heading.current)?.focus();
  }, [items]);

  return (
    <section ref={root} data-slot="cart" aria-labelledby={id} className={cn("gz-card gz-cart", className)} {...props}>
      <h2 ref={heading} id={id} tabIndex={-1} className="gz-card__title gz-cart__title">{L.title}</h2>
      {items.length === 0 ? (
        <p className="gz-cart__empty">{L.empty}</p>
      ) : (
        <>
          <ul className="gz-cart__lines">
            {items.map((item, index) => (
              <li key={item.id} className="gz-cart__line">
                {index > 0 && <Separator />}
                {item.image && <div className="gz-cart__image">{item.image}</div>}
                <div className="gz-cart__info">
                  <span className="gz-cart__name">{item.name}</span>
                  {item.description && <span className="gz-cart__description">{item.description}</span>}
                  <span className="gz-cart__price">{money(item.price)}</span>
                </div>
                {onRemove && (
                  <Button type="button" variant="ghost" size="icon" className="gz-cart__remove" aria-label={L.remove(item.name)} onClick={() => { removing.current = { id: item.id, index }; onRemove(item.id); }}>
                    <Trash2 tint={false} />
                  </Button>
                )}
                <div className="gz-cart__actions">
                  {onQuantityChange ? (
                    <NumberField
                      className="gz-cart__quantity"
                      value={item.quantity}
                      min={1}
                      max={item.max}
                      aria-label={L.quantity(item.name)}
                      labels={{ decrease: L.decrease(item.name), increase: L.increase(item.name) }}
                      // an emptied field snaps back to the quantity it had
                      onValueChange={(n) => { if (n !== null) onQuantityChange(item.id, Math.max(1, Math.round(n))); }}
                    />
                  ) : (
                    <span className="gz-cart__count">× {item.quantity}</span>
                  )}
                  <span className="gz-cart__amount">{money(item.price * item.quantity)}</span>
                </div>
              </li>
            ))}
          </ul>
          <Separator />
          <dl className="gz-cart__totals">
            <div className="gz-cart__row"><dt>{L.subtotal}</dt><dd>{money(subtotal)}</dd></div>
            {extras.map((extra) => (
              <div key={extra.id} className="gz-cart__row"><dt>{extra.label}</dt><dd>{money(extra.amount)}</dd></div>
            ))}
            <div className="gz-cart__row gz-cart__total" aria-live="polite" aria-atomic="true"><dt>{L.total}</dt><dd>{money(total)}</dd></div>
          </dl>
          {onCheckout && <Button type="button" variant="reward" className="gz-cart__checkout" onClick={onCheckout}>{L.checkout}</Button>}
        </>
      )}
    </section>
  );
}

export { Cart };
export type { CartProps };
```

npm: `import { Cart, DEFAULT_CART_LABELS } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { CartItem, CartExtra } from "@goozz-ui/ui"`
