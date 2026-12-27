var e=`import * as React from "react";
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
`;export{e as default};