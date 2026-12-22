var e=`/** What a typed text means as a number: "1,5" and "1.5" are 1.5, an empty text is null, and anything else is undefined. */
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

/** One step from \`value\`, held in the range. The sum is rounded to the decimals in play: 0.1 + 0.2 is 0.3. An empty field starts at 0, or at the edge nearest to it. */
export function stepNumber(value: number | null, by: number, min = -Infinity, max = Infinity): number {
  if (value === null) return clampNumber(0, min, max);
  const places = Math.min(20, Math.max(decimals(value), decimals(by)));
  return clampNumber(Number((value + by).toFixed(places)), min, max);
}
`;export{e as default};