# Pricing

Plans side by side on one sheet, with a suggested one.

Docs: https://www.goozz.io/docs/components/pricing/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/pricing`

### Usage

```tsx
import { Pricing } from "@/components/ui/pricing"

<Pricing plans={[{ id: "one", name: "One visit", price: "€10", action: <Button>Choose</Button> }]} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| plans | `PricingPlan[]` | – | { id, name, price, period?, description?, features?, action?, badge? }. price is ready text: format money with formatMoney. A plan with a badge is the suggested one. |
| heading | `"h2" \| "h3" \| "h4"` | `"h3"` | The level of each plan name. |

Plans sit side by side when it is 44rem wide or more, and stack below that.

It has no built-in text and no monthly and yearly switch: pass other plans to change them.

### Example

```tsx
import { Pricing, type PricingPlan } from "@/components/ui/pricing";
import { Button } from "@/components/ui/button";

const plans: PricingPlan[] = [
  { id: "loaf", name: "One loaf", price: "€6", description: "Pick it up on any open day.", features: ["Plain or seeded", "No need to order"], action: <Button variant="outline">Order one</Button> },
  { id: "week", name: "Weekly loaf", price: "€20", period: "per month", badge: "Saves €4", description: "A loaf kept for you each week.", features: ["Four loaves", "Choose your day", "Skip a week at no cost"], action: <Button>Join</Button> },
  { id: "table", name: "Table bread", price: "€55", period: "per month", description: "For a cafe or a big home.", features: ["Twelve loaves", "Brought to your door"], action: <Button variant="outline">Ask us</Button> },
];

export default function PricingDemo() {
  return <Pricing plans={plans} heading="h2" />;
}
```

### Source (components/ui/pricing.tsx)

```tsx
import * as React from "react";
import { Check } from "@goozz-ui/icons";
import { cn } from "@/lib/utils";
import { Badge } from "./badge";
import { Card } from "./card";

export type PricingPlan = {
  id: string;
  name: React.ReactNode;
  /** Ready text: format money yourself (formatMoney). */
  price: React.ReactNode;
  period?: React.ReactNode;
  description?: React.ReactNode;
  features?: readonly React.ReactNode[];
  action?: React.ReactNode;
  /** Marks the suggested plan. */
  badge?: React.ReactNode;
};

type PricingProps = Omit<React.ComponentProps<"div">, "children"> & {
  plans: readonly PricingPlan[];
  heading?: "h2" | "h3" | "h4";
};

/** Plans side by side on one sheet, stacked when the sheet is narrow. */
function Pricing({ plans, heading: Heading = "h3", className, ...props }: PricingProps) {
  return (
    <Card data-slot="pricing" className={cn("gz-pricing", className)} {...props}>
      <ul role="list" className="gz-pricing__plans">
        {plans.map((plan) => (
          <li key={plan.id} className="gz-pricing__plan" data-suggested={plan.badge ? true : undefined}>
            <div className="gz-pricing__head">
              <Heading className="gz-card__title gz-pricing__name">{plan.name}</Heading>
              {plan.badge && <Badge>{plan.badge}</Badge>}
            </div>
            <p className="gz-pricing__price">
              <span className="gz-pricing__amount">{plan.price}</span>
              {plan.period && <> <span className="gz-pricing__period">{plan.period}</span></>}
            </p>
            {plan.description && <p className="gz-pricing__description">{plan.description}</p>}
            {plan.features && plan.features.length > 0 && (
              <ul role="list" className="gz-pricing__features">
                {plan.features.map((feature, i) => (
                  <li key={i}><Check aria-hidden />{feature}</li>
                ))}
              </ul>
            )}
            {plan.action && <div className="gz-pricing__action">{plan.action}</div>}
          </li>
        ))}
      </ul>
    </Card>
  );
}

export { Pricing };
export type { PricingProps };
```

npm: `import { Pricing } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { PricingPlan } from "@goozz-ui/ui"`
