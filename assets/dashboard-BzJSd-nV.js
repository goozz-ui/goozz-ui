var e=`import * as React from "react";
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
/** Nothing here yet: say what will be, and give the first step as a button in \`children\`. */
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
`;export{e as default};