var e=`import * as React from "react";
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
  quantity: (name) => \`Quantity of \${name}\`,
  decrease: (name) => \`One less \${name}\`,
  increase: (name) => \`One more \${name}\`,
  remove: (name) => \`Remove \${name}\`,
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
`;export{e as default};