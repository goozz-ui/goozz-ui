# Stepper

Where you are in a task of several steps. In a narrow place the steps stand under each other by themselves.

Docs: https://www.goozz.io/docs/components/stepper/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/stepper`

### Usage

```tsx
import { Stepper } from "@/components/ui/stepper"

<Stepper step={1} steps={[{ title: "Basket" }, { title: "Delivery" }, { title: "Payment" }]} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| steps | `{ title: ReactNode, description?: ReactNode }[]` | – | The steps in order. |
| step | `number` | – | The current one, from 0. Give steps.length when all are done. |
| onStepChange | `(step: number) => void` | – | Makes the finished steps buttons that go back. |
| labels | `Partial<StepperLabels>` | – | done: said after a finished step. |

It shows the way; the content of a step and its Back and Next are yours. For a short tour with both, use Onboarding from the App kit.

### Example

```tsx
import { useState } from "react";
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
```

### Source (components/ui/stepper.tsx)

```tsx
import * as React from "react";
import { Check } from "@goozz-ui/icons";
import { cn } from "@/lib/utils";

export type StepperLabels = { /** Said after a finished step. */ done: string };
export const DEFAULT_STEPPER_LABELS: StepperLabels = { done: "done" };

type StepperProps = Omit<React.ComponentProps<"div">, "children"> & {
  steps: readonly { title: React.ReactNode; description?: React.ReactNode }[];
  /** 0-based index of the current step. Give `steps.length` when all are done. */
  step: number;
  /** Makes the finished steps buttons that go back. */
  onStepChange?: (step: number) => void;
  /** Built-in strings (localisation). */
  labels?: Partial<StepperLabels>;
};

/** Where you are in a task of several steps. In a narrow place the steps stand under each other. */
function Stepper({ steps, step, onStepChange, labels, className, ...props }: StepperProps) {
  const L = { ...DEFAULT_STEPPER_LABELS, ...labels };
  return (
    <div data-slot="stepper" className={cn("gz-stepper", className)} {...props}>
      <ol className="gz-stepper__list">
        {steps.map((s, i) => {
          const done = i < step;
          const Row = done && onStepChange ? "button" : "span";
          return (
            <li key={i} className="gz-stepper__step" data-state={done ? "done" : i === step ? "current" : "next"} aria-current={i === step ? "step" : undefined}>
              <Row className="gz-stepper__row" {...(Row === "button" && { type: "button" as const, onClick: () => onStepChange?.(i) })}>
                <span className="gz-stepper__marker" aria-hidden>{done ? <Check tint={false} strokeWidth={3.2} /> : i + 1}</span>
                <span className="gz-stepper__text">
                  <span className="gz-stepper__title">{s.title}</span>
                  {done && <span className="gz-sr-only">, {L.done}</span>}
                  {s.description && <span className="gz-hint">{s.description}</span>}
                </span>
              </Row>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export { Stepper };
export type { StepperProps };
```

npm: `import { Stepper, DEFAULT_STEPPER_LABELS } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
