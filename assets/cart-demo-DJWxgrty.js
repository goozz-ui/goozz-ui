var e=`import { useState } from "react";
import { Leaf, Sprout, Teacup } from "@goozz-ui/icons";
import { Button } from "@/components/ui/button";
import { Cart, type CartItem } from "@/components/ui/cart";

const SAMPLE: CartItem[] = [
  { id: "beans", name: "Sample coffee beans", description: "250 g bag", price: 1250, quantity: 1, image: <Teacup /> },
  { id: "seeds", name: "Sample herb seeds", description: "Basil and mint", price: 350, quantity: 2, max: 10, image: <Sprout /> },
  { id: "posy", name: "Sample dried posy", price: 900, quantity: 1, max: 3, image: <Leaf /> },
];

export default function CartDemo() {
  const [items, setItems] = useState(SAMPLE);
  const [note, setNote] = useState("");
  return (
    <div className="grid w-full max-w-md gap-6">
      <Cart
        items={items}
        currency="EUR"
        extras={items.length ? [{ id: "delivery", label: "Delivery", amount: 490 }, { id: "welcome", label: "Sample discount", amount: -200 }] : []}
        onQuantityChange={(id, quantity) => setItems((all) => all.map((item) => (item.id === id ? { ...item, quantity } : item)))}
        onRemove={(id) => setItems((all) => all.filter((item) => item.id !== id))}
        onCheckout={() => setNote("Checkout pressed. Your own payment step goes here.")}
      />
      <p role="status">{note}</p>
      {items.length === 0 && <Button variant="outline" onClick={() => { setItems(SAMPLE); setNote(""); }}>Put the samples back</Button>}
      <Cart items={[]} currency="EUR" labels={{ title: "A basket with nothing in it" }} />
    </div>
  );
}
`;export{e as default};