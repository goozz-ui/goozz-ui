var e=`// The arithmetic of the number field. readNumber, clampNumber and stepNumber are a copy of src/lib/number-step.ts
// (the registry installs foundation files on their own), held equal to it by tests/spatial-number-field.test.mjs;
// the rest is what src/components/ui/number-field.tsx and .gz-number keep.
// Dependency-free: the PR workflow runs the tests without node_modules.

/** A held button waits, then repeats; Page Up and Page Down take this many steps. .gz-number .gz-input: min-width 4ch; .gz-button--icon::before: left 7px. */
export const NUMBER_FIELD = { holdDelayMs: 450, holdEveryMs: 80, page: 10, glintLeft: 7, iconEm: 1.15 } as const;

/** What a typed text means as a number: "1,5" and "1.5" are 1.5, an empty text is null, and anything else is undefined. */
export function readNumber(text: string): number | null | undefined {
  const t = text.trim().replace(",", ".").replace("−", "-");
  if (t === "") return null;
  return /^[+-]?(\\d+\\.?\\d*|\\.\\d+)$/.test(t) ? Number(t) : undefined;
}

/** Decimals of a number: 0.25 has 2, 1e-7 has 7. */
function decimals(n: number) {
  const [digits, power = "0"] = String(n).split("e");
  return Math.max(0, (digits.split(".")[1]?.length ?? 0) - Number(power));
}

export const clampNumber = (n: number, min = -Infinity, max = Infinity) => Math.max(min, Math.min(max, n));

/** One step from \`value\`, held in the range and rounded to the decimals in play. An empty field starts at 0, or at the edge nearest to it. */
export function stepNumber(value: number | null, by: number, min = -Infinity, max = Infinity): number {
  if (value === null) return clampNumber(0, min, max);
  const places = Math.min(20, Math.max(decimals(value), decimals(by)));
  return clampNumber(Number((value + by).toFixed(places)), min, max);
}

/** How far a key moves the number, or undefined for a key that is the text's own. */
export function numberKeyStep(key: string, step: number): number | undefined {
  return key === "ArrowUp" ? step : key === "ArrowDown" ? -step : key === "PageUp" ? step * NUMBER_FIELD.page : key === "PageDown" ? -step * NUMBER_FIELD.page : undefined;
}
`;export{e as default};