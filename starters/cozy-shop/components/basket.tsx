"use client";
import { createContext, useContext, useMemo, useState } from "react";
import type { CartItem } from "@goozz-ui/ui";

export const CURRENCY = "EUR";

type Basket = {
  items: readonly CartItem[];
  add: (item: Omit<CartItem, "quantity">) => void;
  setQuantity: (id: string, quantity: number) => void;
  remove: (id: string) => void;
};
const Context = createContext<Basket | null>(null);

export function useBasket() {
  const basket = useContext(Context);
  if (!basket) throw new Error("useBasket must be inside <BasketProvider>");
  return basket;
}

export function BasketProvider({ children }: { children: React.ReactNode }) {
  // shortcut: lost on reload, add localStorage or your backend.
  const [items, setItems] = useState<readonly CartItem[]>([]);
  const value = useMemo<Basket>(() => ({
    items,
    add: (item) => setItems((now) => now.some((i) => i.id === item.id)
      ? now.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i))
      : [...now, { ...item, quantity: 1 }]),
    setQuantity: (id, quantity) => setItems((now) => now.map((i) => (i.id === id ? { ...i, quantity } : i))),
    remove: (id) => setItems((now) => now.filter((i) => i.id !== id)),
  }), [items]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
