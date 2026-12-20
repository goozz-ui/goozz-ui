var e=`import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { BattlePass, ItemUpgrade, LootTable, TradingPanel, type TradeBags } from "@/components/ui/game-economy";
import { Pumpkin, Sprout, Tools } from "../art";
import { Gem } from "../art/game";

const art = (Icon: typeof Sprout) => <Icon width="100%" height="100%" />;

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
  const [claimed, setClaimed] = useState<number[]>([1]);
  const blade = (n: number) => ({
    id: String(n),
    name: "Blade +" + n,
    rarity: (n >= 3 ? "epic" : n === 2 ? "rare" : "uncommon") as "uncommon" | "rare" | "epic",
    icon: art(Tools),
    stats: [{ label: "Attack", value: n * 2, amount: n * 2 }],
  });

  return (
    <div className="gsys-demo grid w-full max-w-2xl gap-4 md:grid-cols-2">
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
              { name: "Mint", weight: 8 },
              { name: "Blade", weight: 2 },
              { name: "Moon gem", weight: 1 },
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

        <div className="gz-card gsys-panel">
          <div className="gsys-subhead">
            <strong>Season pass</strong>
            <Badge variant="reward">Level {level}</Badge>
          </div>
          <BattlePass
            level={level}
            rewards={[
              { name: "Seed pouch", level: 1, claimed: claimed.includes(1) },
              { name: "Spring chest", level: 2, claimed: claimed.includes(2) },
              { name: "Lantern skin", level: 3, claimed: claimed.includes(3) },
            ]}
            onClaim={(lv) => setClaimed((c) => (c.includes(lv) ? c : [...c, lv]))}
          />
        </div>
      </div>
    </div>
  );
}
`;export{e as default};