var e=`import { useState } from "react";
import { Droplets, Search, ShoppingBasket, Sprout, Trash2, Wrench } from "@goozz-ui/icons";
import { Button } from "@/components/ui/button";
import { RadialMenu, RadialMenuContent, RadialMenuItem, RadialMenuTrigger } from "@/components/ui/radial-menu";

export default function RadialMenuDemo() {
  const [done, setDone] = useState("Tile has four actions, Tools has six.");
  return (
    <div className="grid justify-items-center gap-4">
      <div className="flex flex-wrap justify-center gap-4">
        <RadialMenu>
          <RadialMenuTrigger asChild><Button>Tile</Button></RadialMenuTrigger>
          <RadialMenuContent aria-label="Tile actions">
            <RadialMenuItem label="Water" icon={<Droplets />} onSelect={() => setDone("Watered the tile.")} />
            <RadialMenuItem label="Plant" icon={<Sprout />} onSelect={() => setDone("Planted rice.")} />
            <RadialMenuItem label="Harvest" icon={<ShoppingBasket />} disabled />
            <RadialMenuItem label="Look" icon={<Search />} onSelect={() => setDone("Dry soil, rich in clay.")} />
          </RadialMenuContent>
        </RadialMenu>
        <RadialMenu>
          <RadialMenuTrigger asChild><Button variant="secondary">Tools</Button></RadialMenuTrigger>
          <RadialMenuContent aria-label="Tools">
            <RadialMenuItem label="Can" icon={<Droplets />} onSelect={() => setDone("Holding the watering can.")} />
            <RadialMenuItem label="Seeds" icon={<Sprout />} onSelect={() => setDone("Holding the seed bag.")} />
            <RadialMenuItem label="Basket" icon={<ShoppingBasket />} onSelect={() => setDone("Holding the basket.")} />
            <RadialMenuItem label="Lens" icon={<Search />} onSelect={() => setDone("Holding the lens.")} />
            <RadialMenuItem label="Wrench" icon={<Wrench />} onSelect={() => setDone("Holding the wrench.")} />
            <RadialMenuItem label="Clear" icon={<Trash2 />} onSelect={() => setDone("Cleared your hands.")} />
          </RadialMenuContent>
        </RadialMenu>
      </div>
      <p role="status" className="gz-hint m-0">{done}</p>
    </div>
  );
}
`;export{e as default};