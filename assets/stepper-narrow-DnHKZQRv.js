var e=`import { Card, CardContent } from "@/components/ui/card";
import { Stepper } from "@/components/ui/stepper";

const steps = [
  { title: "Order received", description: "22 December, 08:10" },
  { title: "On the cart", description: "Left the village at 09:30" },
  { title: "At your gate", description: "Expected by noon" },
];

export default function StepperNarrow() {
  return <Card className="w-full max-w-xs"><CardContent><Stepper steps={steps} step={1} /></CardContent></Card>;
}
`;export{e as default};