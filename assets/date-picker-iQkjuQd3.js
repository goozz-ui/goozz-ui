var e=`import { PortalTheme } from "./portal-theme";
import * as React from "react";
import { Popover as PopoverPrimitive } from "radix-ui";
import { Calendar as CalendarIcon } from "@goozz-ui/icons";
import { cn } from "@/lib/utils";
import { useLocale } from "@/lib/use-locale";
import { Calendar, type CalendarProps, type DateRange } from "./calendar";

type Own = Omit<React.ComponentPropsWithoutRef<"button">, "onSelect" | "value" | "defaultValue" | "children"> & {
  /** Shown while no day is picked. */
  placeholder?: string;
  /** Return true to turn a day off. \`disabled\` turns the whole picker off. */
  disabledDays?: (day: Date) => boolean;
};
type WithOwn<P> = P extends unknown ? Omit<P, "disabled" | "className" | "aria-label"> & Own : never;
export type DatePickerProps = WithOwn<CalendarProps>;

const iso = (d: Date) => [String(d.getFullYear()).padStart(4, "0"), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");

/** A Calendar behind a button that shows the picked day or range. In a form, \`name\` sends 2026-12-22, or 2026-12-22/2026-12-25 for a range. */
function DatePicker(props: DatePickerProps) {
  const {
    mode, selected, defaultSelected, onSelect, month, defaultMonth, onMonthChange, marked, weekStartsOn, locale: localeProp, labels,
    placeholder = "Pick a date", disabled, disabledDays, name, className, "aria-describedby": describedBy, ...trigger
  } = props;
  const locale = useLocale(localeProp);
  const [open, setOpen] = React.useState(false);
  const [inner, setInner] = React.useState<Date | DateRange | undefined>(defaultSelected);
  const value = "selected" in props ? selected : inner;
  const range = mode === "range" ? (value as DateRange | undefined) ?? {} : undefined;
  const from = range ? range.from : (value as Date | undefined);
  const textId = React.useId();

  const fmt = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric" });
  // Node writes thin spaces round the dash and Chrome plain ones: one of them, or hydration fails
  const text = !from ? placeholder : !range ? fmt.format(from) : range.to ? fmt.formatRange(from, range.to).replace(/\\u2009/g, " ") : \`\${fmt.format(from)} –\`;
  const calendar = {
    mode, selected: value, month, defaultMonth, onMonthChange, marked, weekStartsOn, locale: localeProp, labels,
    disabled: disabledDays,
    "aria-label": trigger["aria-label"] ?? placeholder,
    onSelect: (next: Date | DateRange | undefined) => {
      setInner(next);
      (onSelect as ((next: Date | DateRange | undefined) => void) | undefined)?.(next);
      if (range ? (next as DateRange).to : next) setOpen(false);
    },
  } as CalendarProps;

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger asChild>
        <button
          type="button"
          data-slot="date-picker"
          data-placeholder={from ? undefined : ""}
          disabled={disabled}
          className={cn("gz-select gz-datepicker", className)}
          aria-describedby={cn(textId, describedBy)} // a label names the button in place of its text, so the day is said after it
          {...trigger}
        >
          <span id={textId}>{text}</span>
          <CalendarIcon tint={false} aria-hidden />
        </button>
      </PopoverPrimitive.Trigger>
      {name && <input type="hidden" name={name} disabled={disabled} value={!from ? "" : !range ? iso(from) : range.to ? \`\${iso(from)}/\${iso(range.to)}\` : ""} />}
      <PortalTheme>{(theme) => (
        <PopoverPrimitive.Portal>
          <PopoverPrimitive.Content
            {...theme}
            data-slot="date-picker-content"
            aria-label={trigger["aria-label"] ?? placeholder}
            align="start"
            sideOffset={6}
            collisionPadding={8}
            className="gz-datepicker__board"
            onOpenAutoFocus={(e) => {
              e.preventDefault();
              (e.currentTarget as HTMLElement).querySelector<HTMLElement>('.gz-calendar__day[tabindex="0"]')?.focus({ preventScroll: true });
            }}
          >
            <Calendar {...calendar} />
          </PopoverPrimitive.Content>
        </PopoverPrimitive.Portal>
      )}</PortalTheme>
    </PopoverPrimitive.Root>
  );
}

export { DatePicker };
`;export{e as default};