var e=`// What the trigger of .gz-datepicker says (src/components/ui/date-picker.tsx, drawn in 3D by SpatialDatePicker).
// Dependency-free: pnpm test.

/** .gz-select svg, the calendar at the trigger's right end, and the side offset of the board (DatePicker: sideOffset 6). */
export const DATE_PICKER = { icon: 18, sideOffset: 6 } as const;

export function datePickerText(value: Date | { from?: Date; to?: Date } | undefined, range: boolean, placeholder: string, locale?: string): string {
  const from = range ? (value as { from?: Date } | undefined)?.from : (value as Date | undefined);
  if (!from) return placeholder;
  const format = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric" });
  if (!range) return format.format(from);
  const to = (value as { to?: Date }).to;
  // The thin spaces round the dash made plain ones, as the 2D picker writes it.
  return to ? format.formatRange(from, to).replace(/\\u2009/g, " ") : \`\${format.format(from)} –\`;
}
`;export{e as default};