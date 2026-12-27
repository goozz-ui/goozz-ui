var e=`/** A copy of \`events\` by date, stable. A date that cannot be read goes last in either order. */
export function sortEvents<T extends { date: string }>(events: readonly T[], order: "asc" | "desc" = "asc"): T[] {
  const sign = order === "desc" ? -1 : 1;
  return [...events].sort((a, b) => {
    const x = Date.parse(a.date), y = Date.parse(b.date);
    if (Number.isNaN(x) || Number.isNaN(y)) return Number(Number.isNaN(x)) - Number(Number.isNaN(y));
    return sign * (x - y);
  });
}

/** The date in words. An unreadable one is returned as written (Intl throws on it). */
export function formatEventDate(date: string, locale = "en-US", timeZone = "UTC", format: Intl.DateTimeFormatOptions = { dateStyle: "medium" }): string {
  const time = Date.parse(date);
  if (Number.isNaN(time)) return date;
  // a date without a time is UTC midnight: read in another zone it would be the day before
  return new Intl.DateTimeFormat(locale, { ...format, timeZone: /^\\d{4}-\\d{2}-\\d{2}$/.test(date) ? "UTC" : timeZone }).format(time);
}
`;export{e as default};