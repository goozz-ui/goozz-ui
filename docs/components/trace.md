# Trace

The steps an assistant or a job is taking: running, done or failed, folded to one line.

Docs: https://www.goozz.io/docs/components/trace/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/trace`

### Usage

```tsx
import { Trace } from "@/components/ui/trace"

<Trace title="Checking the field" steps={[{ id: "water", label: "Read the water level", status: "running" }]} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| steps | `TraceStep[]` | – | id, label, status (pending, running, done, failed), and detail and time if you have them. |
| title | `ReactNode` | – | The name of the job. Under it: the running step, else the failed one, else how many are done. |
| open / defaultOpen / onOpenChange | `boolean` | – | Whether the steps show. Closed at first. |
| labels | `Partial<TraceLabels>` | – | title, the four status words and progress(done, total). |

### Example

```tsx
import { Trace } from "@/components/ui/trace";

export default function TraceDemo() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <Trace
        title="Checking the field"
        defaultOpen
        steps={[
          { id: "water", label: "Read the water gauges", status: "done", time: "2 s" },
          { id: "sky", label: "Look at the weather", status: "running", detail: "Clouds from the east, no rain before dusk." },
          { id: "plan", label: "Plan the gate", status: "pending" },
        ]}
      />
      <Trace
        title="Send the harvest to market"
        steps={[
          { id: "pack", label: "Pack 40 sacks", status: "done", time: "8 s" },
          { id: "cart", label: "Load the cart", status: "failed", detail: "The left wheel is broken. Fix it and try again." },
          { id: "road", label: "Drive to town", status: "pending" },
        ]}
      />
      <Trace title="Morning chores" steps={[{ id: "ducks", label: "Feed the ducks", status: "done" }, { id: "gate", label: "Close the gate", status: "done" }]} />
      <Trace title="Evening chores" steps={[]} />
    </div>
  );
}
```

### Source (components/ui/trace.tsx)

```tsx
import * as React from "react";
import { Check, X } from "@goozz-ui/icons";
import { cn } from "@/lib/utils";
import { useControllable } from "@/lib/controllable";
import { traceSummary } from "@/lib/trace-summary";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./accordion";

export type TraceStatus = "pending" | "running" | "done" | "failed";
export type TraceStep = { id: string; label: React.ReactNode; status: TraceStatus; detail?: React.ReactNode; time?: React.ReactNode };
export type TraceLabels = { title: string; pending: string; running: string; done: string; failed: string; progress: (done: number, total: number) => string };
export const DEFAULT_TRACE_LABELS: TraceLabels = { title: "Steps", pending: "Waiting", running: "Running", done: "Done", failed: "Failed", progress: (done, total) => `${done} of ${total}` };

type TraceProps = Omit<React.ComponentProps<"div">, "title"> & {
  steps: readonly TraceStep[];
  title?: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Built-in strings (localisation). */
  labels?: Partial<TraceLabels>;
};

/** Each state has its own shape, so colour is never the only sign. */
function Mark({ status, label }: { status: TraceStatus; label?: string }) {
  return (
    <span className="gz-trace__mark" data-status={status}>
      {status === "running" ? <svg className="gz-motion-spin" viewBox="0 0 16 16" aria-hidden><path d="M8 2.5a5.5 5.5 0 1 0 5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg>
        : status === "done" ? <Check tint={false} strokeWidth={3.6} aria-hidden />
          : status === "failed" ? <X tint={false} strokeWidth={3.6} aria-hidden />
            : <svg viewBox="0 0 16 16" aria-hidden><circle cx="8" cy="8" r="3.5" fill="currentColor" /></svg>}
      {label && <span className="gz-sr-only">{label}</span>}
    </span>
  );
}

/** The steps an assistant or a job is taking, folded to one line until it is opened. */
function Trace({ steps, title, open: openProp, defaultOpen = false, onOpenChange, labels, className, ...props }: TraceProps) {
  const L = { ...DEFAULT_TRACE_LABELS, ...labels };
  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange);
  const { done, total, current } = traceSummary(steps);
  const state = current?.status ?? (total && done === total ? "done" : "pending");
  const summary = current ? current.label : L.progress(done, total);
  return (
    <div data-slot="trace" className={cn("gz-trace", className)} {...props}>
      <Accordion type="single" collapsible value={open ? "trace" : ""} onValueChange={(v) => setOpen(v === "trace")}>
        <AccordionItem value="trace">
          <AccordionTrigger>
            <Mark status={state} />
            <span className="gz-trace__summary">
              <span>{title ?? L.title}</span>
              <span>{summary}</span>
            </span>
          </AccordionTrigger>
          <AccordionContent>
            {total > 0 && (
              <ol className="gz-trace__steps">
                {steps.map((step) => (
                  <li key={step.id} className="gz-trace__step" data-status={step.status}>
                    <Mark status={step.status} label={L[step.status]} />
                    <span>{step.label}</span>
                    {step.time && <span className="gz-trace__time">{step.time}</span>}
                    {step.detail && <span className="gz-trace__detail">{step.detail}</span>}
                  </li>
                ))}
              </ol>
            )}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      <span role="status" className="gz-sr-only">{current && <>{L[current.status]}: </>}{summary}</span>
    </div>
  );
}

export { Trace };
export type { TraceProps };
```

npm: `import { Trace, DEFAULT_TRACE_LABELS } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { TraceStatus, TraceStep } from "@goozz-ui/ui"`
