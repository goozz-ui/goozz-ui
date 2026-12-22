var e=`import * as React from "react";
import { Check } from "@goozz-ui/icons";
import { cn } from "@/lib/utils";

export type StepperLabels = { /** Said after a finished step. */ done: string };
export const DEFAULT_STEPPER_LABELS: StepperLabels = { done: "done" };

type StepperProps = Omit<React.ComponentProps<"div">, "children"> & {
  steps: readonly { title: React.ReactNode; description?: React.ReactNode }[];
  /** 0-based index of the current step. Give \`steps.length\` when all are done. */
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
`;export{e as default};