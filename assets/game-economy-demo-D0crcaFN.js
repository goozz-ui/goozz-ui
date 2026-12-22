var e=`import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BattlePass, ItemUpgrade, LootTable, TradingPanel, type TradeBags } from "@/components/ui/game-economy";
import { Coin, Pumpkin, Sprout, Tools } from "../art";
import { Gem, Lantern, StrawHat } from "../art/game";

const art = (Icon: typeof Sprout) => <Icon width="100%" height="100%" />;

const REWARDS = [
  { level: 1, name: "Seed pouch", icon: <Sprout />, rarity: "common" },
  { level: 2, name: "200 coins", icon: <Coin />, rarity: "uncommon" },
  { level: 3, name: "Straw hat", icon: <StrawHat />, rarity: "rare" },
  { level: 4, name: "Moon gem", icon: <Gem />, rarity: "epic" },
  { level: 5, name: "Lantern skin", icon: <Lantern />, rarity: "legendary" },
];

export default function Demo() {
  const [bags, set] = useState<TradeBags>([
    [
      { id: "a", name: "Mint", quantity: 8, maxStack: 10, corner: "M", icon: art(Sprout), rarity: "uncommon" },
      { id: "b", name: "Pumpkin", quantity: 2, maxStack: 5, icon: art(Pumpkin), rarity: "rare" },
      null,
    ],
    [
      null,
      { id: "c", name: "Moon gem", quantity: 1, maxStack: 5, icon: art(Gem), rarity: "legendary" },
      null,
    ],
  ]);
  const [level, upgrade] = useState(1);
  const [claimed, setClaimed] = useState<number[]>([1, 2]);
  const [total, setTotal] = useState(3640);
  const season = Math.floor(total / 1000);
  const xp = total % 1000;
  const blade = (n: number) => ({
    id: String(n),
    name: "Blade +" + n,
    rarity: (n >= 3 ? "epic" : n === 2 ? "rare" : "uncommon") as "uncommon" | "rare" | "epic",
    icon: art(Tools),
    stats: [{ label: "Attack", value: n * 2, amount: n * 2 }],
  });

  return (
    <div className="gsys-demo grid w-full max-w-2xl gap-4 md:grid-cols-2">
      <div className="gz-card gsys-panel md:col-span-2">
        <div className="gsys-subhead">
          <strong>Season pass</strong>
          <Badge variant="outline">Level {season} · {xp} / 1000 XP</Badge>
        </div>
        <BattlePass
          season="Autumn season"
          level={season}
          progress={xp / 1000}
          rewards={REWARDS.map((r) => ({ ...r, claimed: claimed.includes(r.level) }))}
          onClaim={(lv) => setClaimed((c) => [...c, lv])}
        />
        <div><Button size="sm" variant="outline" onClick={() => setTotal((v) => Math.min(5000, v + 360))}>Earn 360 XP</Button></div>
      </div>
      <div className="grid content-start gap-4">
        <div className="grid gap-2">
          <div className="gsys-subhead">
            <strong>Bag &amp; chest transfer</strong>
            <Badge variant="outline">Click or drag</Badge>
          </div>
          <TradingPanel bags={bags} onBagsChange={set} />
        </div>

        <div className="gz-card gsys-panel">
          <div className="gsys-subhead">
            <strong>Drop rates</strong>
            <Badge variant="outline">Loot table</Badge>
          </div>
          <LootTable
            entries={[
              { name: "Mint", weight: 8, icon: <Sprout />, rarity: "uncommon" },
              { name: "Blade", weight: 2, icon: <Tools />, rarity: "rare" },
              { name: "Moon gem", weight: 1, icon: <Gem />, rarity: "legendary" },
            ]}
          />
        </div>
      </div>

      <div className="grid content-start gap-4">
        <div className="grid gap-2">
          <div className="gsys-subhead">
            <strong>Blacksmith upgrade</strong>
            <Badge variant="default">Lv {level}</Badge>
          </div>
          <ItemUpgrade item={blade(level)} next={blade(level + 1)} durability={90} onUpgrade={() => upgrade(level + 1)} />
        </div>
      </div>
    </div>
  );
}
`;export{e as default};