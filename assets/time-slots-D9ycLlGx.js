var e=`// Slot times, always read in a named time zone, so a server and a browser write the same text.

/** The time of day of an instant. A string that is no date is returned as written. */
export function formatSlotTime(start: string, locale = "en-US", timeZone = "UTC", hour12?: boolean) {
  const date = new Date(start);
  if (Number.isNaN(date.getTime())) return start;
  return new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit", hour12, timeZone }).format(date);
}

/** Slots in time order under their \`group\`, or under morning, afternoon or evening by the hour in \`timeZone\`. */
export function groupSlots<T extends { start: string; group?: string }>(
  slots: readonly T[], timeZone = "UTC", names = { morning: "Morning", afternoon: "Afternoon", evening: "Evening" },
) {
  const clock = new Intl.DateTimeFormat("en-US", { hour: "2-digit", hourCycle: "h23", timeZone });
  const at = (slot: T) => { const t = Date.parse(slot.start); return Number.isNaN(t) ? Number.MAX_SAFE_INTEGER : t; }; // unreadable ones go last
  const groups = new Map<string, T[]>();
  for (const slot of [...slots].sort((a, b) => at(a) - at(b))) {
    const t = Date.parse(slot.start);
    const hour = Number.isNaN(t) ? null : Number(clock.format(t));
    const title = slot.group ?? (hour === null ? "" : hour < 12 ? names.morning : hour < 17 ? names.afternoon : names.evening);
    const group = groups.get(title);
    if (group) group.push(slot);
    else groups.set(title, [slot]);
  }
  return [...groups].map(([title, list]) => ({ title, slots: list }));
}
`;export{e as default};