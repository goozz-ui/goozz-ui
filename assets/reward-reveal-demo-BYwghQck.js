var e=`import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RewardReveal, type RevealReward } from "@/components/ui/reward-reveal";
import { Coin, Grain, Pumpkin } from "../art";
import { Gem, Teapot } from "../art/game";

const art = (A: typeof Coin) => <A width="100%" height="100%" />;

const REWARDS: RevealReward[] = [
  { id: "coin", name: "Coins", amount: 250, icon: art(Coin), rarity: "common" },
  { id: "rice", name: "Rice seeds", amount: 12, icon: art(Grain), rarity: "uncommon" },
  { id: "pumpkin", name: "Giant pumpkin", icon: art(Pumpkin), rarity: "rare" },
  { id: "teapot", name: "Jade teapot", icon: art(Teapot), rarity: "epic" },
  { id: "gem", name: "Moon gem", icon: art(Gem), rarity: "legendary" },
];

export default function Demo() {
  const [open, setOpen] = React.useState(false);
  const [log, setLog] = React.useState("");
  return (
    <div className="gz-card grid w-full max-w-xl gap-4 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <strong className="block text-base">Festival chest</strong>
          <span className="text-xs text-[var(--gz-text-muted)]">5 tiered rewards ready to reveal one by one.</span>
        </div>
        <Badge variant="reward">5 items</Badge>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {REWARDS.map((r) => (
          <div key={r.id} className="grid justify-items-center gap-1 rounded-[var(--gz-radius-md)] border-2 border-[var(--gz-outline)] bg-[var(--gz-surface-sunken)] p-2 text-center">
            <span className="block size-8">{r.icon}</span>
            <span className="w-full truncate text-[11px] font-semibold">{r.amount ? \`×\${r.amount}\` : r.name.split(" ")[0]}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button variant="reward" onClick={() => setOpen(true)}>Open the festival chest</Button>
        <p className="m-0 text-sm text-[var(--gz-text-muted)]" aria-live="polite">{log || "Click to play the reveal sequence."}</p>
      </div>
      <RewardReveal
        open={open}
        onOpenChange={setOpen}
        variant="chest"
        title="Festival chest"
        subtitle="Neighbours left you a few gifts."
        rewards={REWARDS}
        onClaim={() => { setOpen(false); setLog(\`Claimed \${REWARDS.length} rewards\`); }}
      />
    </div>
  );
}
`;export{e as default};