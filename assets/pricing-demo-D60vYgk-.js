var e=`import { Pricing, type PricingPlan } from "@/components/ui/pricing";
import { Button } from "@/components/ui/button";

const plans: PricingPlan[] = [
  { id: "loaf", name: "One loaf", price: "€6", description: "Pick it up on any open day.", features: ["Plain or seeded", "No need to order"], action: <Button variant="outline">Order one</Button> },
  { id: "week", name: "Weekly loaf", price: "€20", period: "per month", badge: "Saves €4", description: "A loaf kept for you each week.", features: ["Four loaves", "Choose your day", "Skip a week at no cost"], action: <Button>Join</Button> },
  { id: "table", name: "Table bread", price: "€55", period: "per month", description: "For a cafe or a big home.", features: ["Twelve loaves", "Brought to your door"], action: <Button variant="outline">Ask us</Button> },
];

export default function PricingDemo() {
  return <Pricing plans={plans} heading="h2" />;
}
`;export{e as default};