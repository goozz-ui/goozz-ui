var e=`import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Stepper } from "@/components/ui/stepper";

const steps = [
  { title: "Basket", description: "3 sacks of rice" },
  { title: "Delivery", description: "Where the cart goes" },
  { title: "Payment", description: "Coins or barter" },
  { title: "Done" },
];

export default function StepperDemo() {
  const [step, setStep] = useState(1);
  return (
    <div className="grid w-full gap-6">
      <Stepper steps={steps} step={step} onStepChange={setStep} aria-label="Order" />
      <div className="flex justify-center gap-3">
        <Button variant="outline" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</Button>
        <Button disabled={step === steps.length} onClick={() => setStep(step + 1)}>{step < steps.length - 1 ? "Continue" : "Finish"}</Button>
      </div>
    </div>
  );
}
`;export{e as default};