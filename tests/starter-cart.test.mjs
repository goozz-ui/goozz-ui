// Basket sums and money text. Run: pnpm test
import assert from "node:assert/strict";
import { test } from "node:test";
import { cartTotals, formatMoney } from "../src/lib/cart.ts";

const items = [{ price: 1250, quantity: 1 }, { price: 350, quantity: 3 }];

test("totals are whole cents, extras added, and a large discount stops at zero", () => {
  assert.deepEqual(cartTotals(items, [{ amount: 490 }, { amount: -200 }]), { count: 4, subtotal: 2300, total: 2590 });
  assert.equal(cartTotals(items, [{ amount: -9999 }]).total, 0);
  assert.deepEqual(cartTotals([]), { count: 0, subtotal: 0, total: 0 });
});

test("money takes the currency's own decimals", () => {
  assert.equal(formatMoney(2590, "EUR"), "€25.90");
  assert.equal(formatMoney(-200, "EUR"), "-€2.00");
  assert.equal(formatMoney(2590, "JPY"), "¥2,590");
});
