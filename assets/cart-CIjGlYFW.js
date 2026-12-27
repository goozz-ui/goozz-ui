var e=`// Basket arithmetic. Money is integer minor units (cents), so no float sums.

export function cartTotals(items: readonly { price: number; quantity: number }[], extras: readonly { amount: number }[] = []) {
  let count = 0;
  let subtotal = 0;
  for (const item of items) {
    count += item.quantity;
    subtotal += item.price * item.quantity;
  }
  return { count, subtotal, total: Math.max(0, extras.reduce((sum, extra) => sum + extra.amount, subtotal)) };
}

/** Minor units as money. The currency says how many decimals it has (EUR 2, JPY 0). */
export function formatMoney(minor: number, currency: string, locale = "en-US") {
  const format = new Intl.NumberFormat(locale, { style: "currency", currency });
  return format.format(minor / 10 ** format.resolvedOptions().maximumFractionDigits!);
}
`;export{e as default};