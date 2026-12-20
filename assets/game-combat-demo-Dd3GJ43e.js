var e=`import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AbilityBar,
  AmmoCounter,
  BossBar,
  CombatLog,
  Cooldown,
  Crosshair,
  DamageNumber,
  GameFX,
  HealthBar,
  ResourceBar,
  RespawnTimer,
  ShieldBar,
  TargetFrame,
} from "@/components/ui/game-combat";

export default function Demo() {
  const [bossHp, setBossHp] = useState(100);
  const [hp, setHp] = useState(80);
  const [shield, setShield] = useState(35);
  const [mana, setMana] = useState(40);
  const [ammo, setAmmo] = useState(6);
  const [reloading, setReloading] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [respawn, setRespawn] = useState(0);
  const [hit, setHit] = useState<{ id: number; amount: number; crit: boolean } | null>(null);
  const [log, setLog] = useState<string[]>([
    "Encounter started · Forest Guardian",
    "Shield barrier active (+35)",
  ]);

  useEffect(() => {
    if (!cooldown) return;
    const id = setTimeout(() => setCooldown((c) => Math.max(0, c - 250)), 250);
    return () => clearTimeout(id);
  }, [cooldown]);

  useEffect(() => {
    if (!respawn) return;
    const id = setTimeout(() => setRespawn((r) => Math.max(0, r - 1000)), 1000);
    return () => clearTimeout(id);
  }, [respawn]);

  function addLog(entry: string) {
    setLog((prev) => [entry, ...prev].slice(0, 5));
  }

  function onUse(action: string) {
    if (action === "strike") {
      const dmg = ammo > 0 ? 20 : 10;
      setBossHp((v) => Math.max(0, v - dmg));
      if (ammo > 0) setAmmo((a) => a - 1);
      setHit((h) => ({ id: (h?.id ?? 0) + 1, amount: -dmg, crit: dmg >= 20 }));
      addLog(\`Strike dealt −\${dmg} to Forest Guardian\`);
    } else if (action === "fireball") {
      if (mana < 15) return addLog("Not enough mana for Fireball");
      setMana((m) => m - 15);
      setBossHp((v) => Math.max(0, v - 35));
      setCooldown(3000);
      setHit((h) => ({ id: (h?.id ?? 0) + 1, amount: -35, crit: true }));
      addLog("Fireball crit −35 (3s cooldown)");
    } else if (action === "heal") {
      setHp((v) => Math.min(100, v + 20));
      setShield((s) => Math.min(50, s + 15));
      setHit((h) => ({ id: (h?.id ?? 0) + 1, amount: 20, crit: false }));
      addLog("Restored +20 HP and +15 Shield");
    } else if (action === "reset") {
      setBossHp(100);
      setHp(80);
      setShield(35);
      setMana(60);
      setAmmo(6);
      setCooldown(0);
      setRespawn(0);
      setHit(null);
      setLog(["Encounter reset · Forest Guardian"]);
    }
  }

  return (
    <div className="gsys-demo grid w-full max-w-2xl gap-4">
      <div className="gz-card gsys-panel">
        <div className="gsys-subhead">
          <span className="inline-flex items-center gap-2 font-semibold">
            <Crosshair size={20} />
            Boss encounter
          </span>
          <div className="inline-flex items-center gap-2">
            {hit && (
              <GameFX key={hit.id} effect={hit.amount > 0 ? "level" : hit.crit ? "critical" : "damage"}>
                <DamageNumber amount={hit.amount} critical={hit.crit} />
              </GameFX>
            )}
            <Badge variant={bossHp === 0 ? "success" : "destructive"}>{bossHp === 0 ? "Defeated" : "Active"}</Badge>
          </div>
        </div>
        <BossBar label="Forest guardian" value={bossHp} max={100} phases={3} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="gz-card gsys-panel">
          <div className="gsys-subhead">
            <strong>Player vitals</strong>
            <AmmoCounter
              value={ammo}
              max={6}
              reloading={reloading}
              onReload={() => {
                setReloading(true);
                setTimeout(() => { setAmmo(6); setReloading(false); addLog("Reloaded 6/6"); }, 500);
              }}
            />
          </div>
          <HealthBar value={hp} max={100} />
          <ShieldBar value={shield} max={50} />
          <ResourceBar label="Mana" resource="mana" value={mana} max={60} />
          <Cooldown remaining={cooldown} total={3000} />
        </div>

        <div className="grid content-start gap-3">
          <TargetFrame name="Briar wolf" value={Math.max(0, Math.round(bossHp * 0.6))} max={60} />
          <div className="gz-card gsys-panel">
            <div className="gsys-subhead">
              <strong>Combat log</strong>
              {hp > 0 ? (
                <Button size="sm" variant="outline" onClick={() => { setHp(0); setRespawn(3000); addLog("Knocked out — respawning"); }}>Test KO</Button>
              ) : (
                <RespawnTimer remaining={respawn} onRespawn={() => { setHp(100); setMana(60); addLog("Respawned at camp"); }} />
              )}
            </div>
            <CombatLog events={log} />
          </div>
        </div>
      </div>

      <div className="gz-card gsys-bar">
        <AbilityBar
          abilities={[
            { id: "strike", label: "Strike", disabled: bossHp === 0 || hp === 0 },
            { id: "fireball", label: "Fireball", remaining: cooldown, disabled: bossHp === 0 || hp === 0 },
            { id: "heal", label: "Heal", disabled: hp === 0 },
          ]}
          onUse={onUse}
        />
        <Button size="sm" variant="outline" onClick={() => onUse("reset")}>Reset</Button>
      </div>
    </div>
  );
}
`;export{e as default};