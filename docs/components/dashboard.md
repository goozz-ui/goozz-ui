# Dashboard

Responsive metric cards, a horizontal bar chart, notifications, onboarding and empty states. The host owns data and actions.

Docs: https://www.goozz.io/docs/components/dashboard/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/dashboard`

### Usage

```tsx
import { Dashboard, MetricCard, Chart, EmptyState, NotificationCenter, Onboarding } from "@goozz-ui/ui"

<Dashboard>
  <MetricCard label="Harvest" value="96 kg" />
  <Chart label="Crops" data={[{ label: "Rice", value: 32 }]} />
</Dashboard>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| MetricCard | `label, value, art?, children?` | – | Display a value with optional decorative artwork and supporting details. |
| Chart · data | `{ label: string, value: number }[]` | – | Finite values share a zero baseline. Supply label, optional formatValue and emptyText. |
| NotificationCenter · items | `{ id: string, content: ReactNode, unread?: boolean, action?: ReactNode }[]` | – | Provide a section label. Translate with labels.unread and emptyText. |
| Onboarding · steps | `{ title: string, content: ReactNode }[]` | – | Provide onFinish. labels sets back, next and finish; step, defaultStep and onStepChange control the shown step. No steps renders nothing. |

EmptyState takes art, a title, and the words and buttons as children. Use Time Series Chart for live telemetry.

### Example

```tsx
import { useState } from "react";
import {
  AppShell,
  Workspace,
  Dashboard,
  MetricCard,
  Chart,
  NotificationCenter,
  Onboarding,
  Button,
} from "@/index";
import { Plate } from "../art/plate";
export default function Harvest() {
  const [week, setWeek] = useState(true),
    [read, setRead] = useState(false),
    [guide, showGuide] = useState(false);
  const values = week ? [46, 32, 18] : [21, 26, 14];
  const sum = values.reduce((a, b) => a + b, 0);
  return (
    <AppShell
      aria-label="Harvest ledger"
      toolbar={
        <>
          <strong>Harvest ledger</strong>
          <Button size="sm" variant="outline" onClick={() => showGuide(!guide)}>
            {guide ? "Close guide" : "Guide"}
          </Button>
        </>
      }
    >
      <Workspace>
        {guide && (
          <Onboarding
            steps={[
              {
                title: "Compare harvests",
                content: "Switch weeks to see how the crops changed.",
              },
              {
                title: "Check your inbox",
                content: "Mark a delivery as read to clear it.",
              },
            ]}
            onFinish={() => showGuide(false)}
          />
        )}
        <Dashboard>
          {["Harvest", "Sales", "New plants"].map((label, i) => (
            <MetricCard
              key={label}
              art={
                <Plate
                  name={["barn", "coin", "sprout"][i]}
                  style={{ width: 54, height: 40 }}
                />
              }
              label={label}
              value={[sum + " kg", "$" + sum * 3, week ? 12 : 8][i]}
            />
          ))}
        </Dashboard>
        <div className="flex flex-wrap gap-3 pt-2">
          {["This week", "Last week"].map((name, i) => (
            <Button
              key={name}
              size="sm"
              aria-pressed={week === (i === 0)}
              variant={week === (i === 0) ? "success" : "outline"}
              onClick={() => setWeek(i === 0)}
            >
              {name}
            </Button>
          ))}
        </div>
        <Chart
          label="Harvest by crop"
          data={["Corn", "Rice", "Pumpkin"].map((label, i) => ({
            label,
            value: values[i],
          }))}
          formatValue={(n) => n + " kg"}
        />
        <NotificationCenter
          label="Inbox"
          items={
            read
              ? []
              : [
                  {
                    id: "delivery",
                    unread: true,
                    content: "Fresh seeds arrived at the barn.",
                    action: (
                      <Button size="sm" onClick={() => setRead(true)}>
                        Mark read
                      </Button>
                    ),
                  },
                ]
          }
        />
      </Workspace>
    </AppShell>
  );
}
```

### Source (components/ui/dashboard.tsx)

```tsx
import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { useControllable } from "@/lib/controllable";

export function Dashboard({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dashboard"
      className={cn("gz-dashboard", className)}
      {...props}
    />
  );
}
export type MetricCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  label: React.ReactNode;
  value: React.ReactNode;
  art?: React.ReactNode;
};
export function MetricCard({
  className,
  label,
  value,
  art,
  children,
  ...props
}: MetricCardProps) {
  return (
    <div
      data-slot="metric-card"
      className={cn("gz-card gz-metric-card", className)}
      {...props}
    >
      {art && <span aria-hidden="true">{art}</span>}
      <div>
        {label}
        <strong>{value}</strong>
      </div>
      {children}
    </div>
  );
}
export type EmptyStateProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** What is missing, in a few words. */
  title?: React.ReactNode;
  art?: React.ReactNode;
};
/** Nothing here yet: say what will be, and give the first step as a button in `children`. */
export function EmptyState({
  className,
  title,
  art,
  children,
  ...props
}: EmptyStateProps) {
  return (
    <div
      data-slot="empty-state"
      className={cn("gz-empty-state", className)}
      {...props}
    >
      {art && <span aria-hidden="true" className="gz-empty-state__art">{art}</span>}
      {title && <strong>{title}</strong>}
      {children}
    </div>
  );
}
export type ChartProps = {
  label: string;
  data: readonly { label: string; value: number }[];
  formatValue?: (n: number) => string;
  emptyText?: React.ReactNode;
};
export function Chart({
  label,
  data,
  formatValue = String,
  emptyText = "No data",
}: ChartProps) {
  const values = data.filter((d) => Number.isFinite(d.value));
  const high = values.reduce((max, d) => Math.max(max, d.value), 0);
  const low = values.reduce((min, d) => Math.min(min, d.value), 0);
  const span = high - low || 1;
  return (
    <figure className="gz-bar-chart" data-slot="chart">
      <figcaption>{label}</figcaption>
      {values.length ? (
        <ul>
          {values.map(({ label, value }, i) => (
            <li key={i}>
              <span>{label}</span>
              <span className="gz-bar-chart__track" aria-hidden="true">
                <i
                  style={{
                    insetInlineStart:
                      ((Math.min(0, value) - low) / span) * 100 + "%",
                    width: (Math.abs(value) / span) * 100 + "%",
                    background:
                      value < 0 ? "var(--gz-primary)" : "var(--gz-success)",
                  }}
                />
              </span>
              <b>{formatValue(value)}</b>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState>{emptyText}</EmptyState>
      )}
    </figure>
  );
}
export type NotificationCenterLabels = {
  /** Accessible name of the unread marker. Default "Unread". */
  unread: string;
};
export const DEFAULT_NOTIFICATION_CENTER_LABELS: NotificationCenterLabels = { unread: "Unread" };
export type NotificationCenterProps = {
  label: string;
  items: readonly {
    id: string;
    content: React.ReactNode;
    unread?: boolean;
    action?: React.ReactNode;
  }[];
  emptyText?: React.ReactNode;
  labels?: Partial<NotificationCenterLabels>;
};
export function NotificationCenter({
  label,
  items,
  emptyText = "All caught up",
  labels,
}: NotificationCenterProps) {
  const L = { ...DEFAULT_NOTIFICATION_CENTER_LABELS, ...labels };
  return (
    <section
      aria-label={label}
      className="gz-inbox"
      data-slot="notification-center"
    >
      <strong>{label}</strong>
      {items.length ? (
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              {item.unread && <span role="img" aria-label={L.unread} />}
              <div>{item.content}</div>
              {item.action}
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState>{emptyText}</EmptyState>
      )}
    </section>
  );
}
export type OnboardingLabels = {
  /** Default "Back", "Next" and "Finish". */
  back: string;
  next: string;
  finish: string;
};
export const DEFAULT_ONBOARDING_LABELS: OnboardingLabels = { back: "Back", next: "Next", finish: "Finish" };
export type OnboardingProps = {
  steps: readonly { title: string; content: React.ReactNode }[];
  onFinish: () => void;
  labels?: Partial<OnboardingLabels>;
  /** 0-based index of the shown step, controlled. */
  step?: number;
  defaultStep?: number;
  onStepChange?: (step: number) => void;
};
export function Onboarding({
  steps,
  onFinish,
  labels,
  step: stepProp,
  defaultStep = 0,
  onStepChange,
}: OnboardingProps) {
  const L = { ...DEFAULT_ONBOARDING_LABELS, ...labels };
  const [index, set] = useControllable<number>(stepProp, defaultStep, onStepChange);
  if (!steps.length) return null;
  const i = Math.min(index, steps.length - 1),
    step = steps[i];
  return (
    <section className="gz-onboarding" data-slot="onboarding">
      <div aria-live="polite" aria-atomic="true">
        <strong>
          {i + 1} / {steps.length} · {step.title}
        </strong>
        <div>{step.content}</div>
      </div>
      <div>
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={!i}
          onClick={() => set(i - 1)}
        >
          {L.back}
        </Button>
        <Button
          type="button"
          size="sm"
          onClick={() => (i + 1 === steps.length ? onFinish() : set(i + 1))}
        >
          {i + 1 === steps.length ? L.finish : L.next}
        </Button>
      </div>
    </section>
  );
}
```

npm: `import { Dashboard, MetricCard, EmptyState, Chart, DEFAULT_NOTIFICATION_CENTER_LABELS, NotificationCenter, DEFAULT_ONBOARDING_LABELS, Onboarding } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
