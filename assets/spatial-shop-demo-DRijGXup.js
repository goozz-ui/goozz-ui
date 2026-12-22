var e=`import * as React from "react";
import { SpatialShop, type SpatialShopItem } from "@/spatial";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";
import { fitStage } from "@/docs/spatial/stage-fit";
import { MEASURED_STAND, MeasuredBoard } from "@/docs/spatial/stage-measure";
import { Coin, Grain } from "@/docs/art";
import { Lantern, Teapot } from "@/docs/art/game";
import { CURRENCIES, START_WALLET } from "@/docs/examples/economy-data";

/** The camera: 1.5 m in front of the board's centre; the board is fitted by the stage rule for what it draws (MeasuredBoard). */
const FRAME = fitStage(1, 1, { centre: MEASURED_STAND, distance: 1.5 });

const ITEMS: SpatialShopItem[] = [
  { id: "lantern", name: "Paper lantern", icon: <Lantern />, category: "decor", price: { currency: "coin", amount: 45 } },
  { id: "teapot", name: "Jade teapot", icon: <Teapot />, category: "decor", price: { currency: "coin", amount: 1320 } },
  { id: "rice", name: "Rice seeds", icon: <Grain />, category: "seeds", price: { currency: "coin", amount: 20 } },
  { id: "gift", name: "Daily gift", icon: <Coin />, category: "seeds", price: "free" },
];

export default function SpatialShopDemo() {
  const [wallet, setWallet] = React.useState(START_WALLET);
  const [status, setStatus] = React.useState("Choose a tab, then buy something");
  return (
    <SpatialDemoFrame status={status} camera={FRAME.camera} target={FRAME.target} orbit={{ minDistance: 0.6, maxDistance: 4.8 }}>
      <GoozzConsole />
      <MeasuredBoard distance={1.5}>
      <SpatialShop
        id="demo-shop"
        title="Village shop"
        items={ITEMS}
        wallet={wallet}
        currencies={CURRENCIES}
        categories={[{ id: "decor", label: "Decor" }, { id: "seeds", label: "Seeds" }]}
        cardSize={120}
        columns={3}
        onCategoryChange={(id) => setStatus(\`Showing \${id === "all" ? "everything" : id}\`)}
        onBuy={(item) => {
          const cost = typeof item.price === "object" && "amount" in item.price ? item.price.amount : 0;
          setWallet((w) => ({ ...w, coin: (w.coin ?? 0) - cost }));
          setStatus(\`Bought \${item.name}\`);
        }}
      />
      </MeasuredBoard>
    </SpatialDemoFrame>
  );
}
`;export{e as default};