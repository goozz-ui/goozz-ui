var e=`import * as React from "react";
import { SpatialButton, SpatialStepper } from "@/spatial";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";

const steps = [
  { title: "Basket", description: "3 sacks of rice" },
  { title: "Delivery", description: "Where the cart goes" },
  { title: "Payment", description: "Coins or barter" },
  { title: "Done" },
];

export default function SpatialStepperDemo() {
  const [step, setStep] = React.useState(1);
  const [narrow, setNarrow] = React.useState(false);
  return (
    <SpatialDemoFrame
      toggles={[{ id: "narrow", label: "Narrow place", checked: narrow, onChange: setNarrow }]}
      status={step < steps.length ? \`Step \${step + 1} of \${steps.length}\` : "All done"}
      camera={{ position: [0, 0.24, 2.5], fov: 38 }}
      target={[0, 0.24, 0]}
      orbit={{ minDistance: 0.6, maxDistance: 4.8 }}
    >
      <GoozzConsole />
      {/* In a column the steps stand beside the buttons, not over them: the stage is wider than it is tall. */}
      <SpatialStepper id="demo-stepper" label="Order" steps={steps} step={step} onStepChange={setStep} width={narrow ? 1 : 2} position={[0, narrow ? 0.34 : 0.42, 0.04]} />
      <SpatialButton id="demo-stepper-back" label="Back" variant="outline" disabled={step === 0} onPress={() => setStep(step - 1)} position={[narrow ? -0.78 : -0.27, narrow ? 0.34 : 0, 0.08]} />
      <SpatialButton id="demo-stepper-next" label={step < steps.length - 1 ? "Continue" : "Finish"} disabled={step === steps.length} onPress={() => setStep(step + 1)} position={[narrow ? 0.78 : 0.27, narrow ? 0.34 : 0, 0.08]} />
    </SpatialDemoFrame>
  );
}
`;export{e as default};