var e=`import { useEffect, useState } from "react";
import { Droplets, FlaskRound, Flame, Heart, ShieldCheck, Sword } from "@goozz-ui/icons";
import { Button } from "@/components/ui/button";
import {
  AbilityBar,
  AmmoCounter,
  BossBar,
  CombatLog,
  Cooldown,
  DamageNumber,
  HealthBar,
  ResourceBar,
  RespawnTimer,
  ShieldBar,
  TargetFrame,
  type CombatEvent,
} from "@/components/ui/game-combat";
import { Scene } from "../art";
import { BuffaloFace, CatFace } from "../art/game";

type Hit = { id: number; amount: number; critical?: boolean };
const START = { boss: 100, hp: 60, shield: 35, mana: 60, potions: 3, ammo: 6 };
const FIREBALL = 3000;
const HEAL = 5000;

export default function Demo() {
  const [s, set] = useState(START);
  const [fireball, setFireball] = useState(0);
  const [heal, setHeal] = useState(0);
  const [respawn, setRespawn] = useState(0);
  const [reloading, setReloading] = useState(false);
  const [hits, setHits] = useState<Hit[]>([]);
  const [log, setLog] = useState<CombatEvent[]>([{ icon: <ShieldCheck />, text: "Shield +35" }]);

  const running = fireball > 0 || heal > 0 || respawn > 0;
  useEffect(() => {
    if (!running) return;
    const tick = (ms: number) => Math.max(0, ms - 250);
    const id = setInterval(() => { setFireball(tick); setHeal(tick); setRespawn(tick); }, 250);
    return () => clearInterval(id);
  }, [running]);

  const note = (event: CombatEvent) => setLog((prev) => [event, ...prev].slice(0, 4));
  const strike = (amount: number, critical = false) => {
    set((v) => ({ ...v, boss: Math.max(0, v.boss - amount) }));
    setHits((prev) => [...prev, { id: (prev.at(-1)?.id ?? 0) + 1, amount: -amount, critical }].slice(-2));
  };

  function use(id: string) {
    if (id === "strike") { strike(8); note({ icon: <Sword />, text: "Strike 8" }); }
    if (id === "fireball") { strike(25, true); set((v) => ({ ...v, mana: v.mana - 15 })); setFireball(FIREBALL); note({ icon: <Flame />, text: "Fireball 25" }); }
    if (id === "heal") { set((v) => ({ ...v, hp: Math.min(100, v.hp + 20), mana: v.mana - 10 })); setHeal(HEAL); note({ icon: <Heart />, text: "Heal +20" }); }
    if (id === "flood") { strike(40, true); set((v) => ({ ...v, mana: v.mana - 40 })); note({ icon: <Droplets />, text: "Flood 40" }); }
    if (id === "potion") { set((v) => ({ ...v, mana: Math.min(60, v.mana + 30), potions: v.potions - 1 })); note({ icon: <FlaskRound />, text: "Mana +30" }); }
  }
  function takeHit() {
    set((v) => { const past = Math.max(0, 30 - v.shield); return { ...v, shield: Math.max(0, v.shield - 30), hp: Math.max(0, v.hp - past) }; });
    note("You take 30");
  }
  function reset() { set(START); setFireball(0); setHeal(0); setRespawn(0); setHits([]); setLog([]); }

  const over = s.boss === 0 || s.hp === 0;
  const dead = s.hp === 0;
  return (
    <div className="gsys-demo grid w-full max-w-2xl gap-4">
      <div className="gsys-arena">
        <Scene className="gsys-arena__scene" />
        <BossBar className="gsys-arena__boss" icon={<BuffaloFace />} label="Forest Guardian" value={s.boss} max={100} phases={3} />
        <div className="gsys-arena__field">
          <div className="gsys-arena__enemy" data-down={s.boss === 0 || undefined}>
            <BuffaloFace />
            {hits.map((hit) => (
              <span key={hit.id} className="gsys-arena__hit" data-side={hit.id % 2 ? undefined : "left"}>
                <DamageNumber floating amount={hit.amount} critical={hit.critical} />
              </span>
            ))}
          </div>
          <CombatLog className="gsys-arena__log" events={log} />
        </div>
        <div className="gsys-arena__dock">
          <TargetFrame side="ally" icon={<CatFace />} name="Mai" level={12} value={s.hp} max={100} shield={s.shield}>
            <ResourceBar label="Mana" resource="mana" value={s.mana} max={60} />
          </TargetFrame>
          <AbilityBar
            onUse={use}
            abilities={[
              { id: "strike", label: "Strike", icon: <Sword />, hotkey: "1", disabled: over },
              { id: "fireball", label: "Fireball", icon: <Flame />, hotkey: "2", cost: 15, color: "var(--gz-game-fire)", remaining: fireball, total: FIREBALL, disabled: over || s.mana < 15 },
              { id: "heal", label: "Heal", icon: <Heart />, hotkey: "3", cost: 10, color: "var(--gz-game-buff)", remaining: heal, total: HEAL, disabled: over || s.mana < 10 },
              { id: "flood", label: "Flood", icon: <Droplets />, hotkey: "4", cost: 40, color: "var(--gz-game-water)", disabled: over || s.mana < 40 },
              { id: "potion", label: "Mana potion", icon: <FlaskRound />, hotkey: "Q", charges: s.potions, color: "var(--gz-rarity-epic)", disabled: over || s.potions === 0 },
            ]}
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="gz-card gsys-panel">
          <div className="gsys-subhead">
            <strong>Bars on their own</strong>
            <AmmoCounter value={s.ammo} max={6} reloading={reloading} onReload={() => { setReloading(true); setTimeout(() => { set((v) => ({ ...v, ammo: 6 })); setReloading(false); }, 600); }} />
          </div>
          <HealthBar value={s.hp} max={100} />
          <ShieldBar value={s.shield} max={50} />
          <Cooldown remaining={fireball} total={FIREBALL} />
        </div>
        <div className="grid content-start gap-3">
          <TargetFrame name="Briar wolf" level={8} value={42} max={60} />
          <div className="flex flex-wrap items-center gap-2">
            {dead
              ? <RespawnTimer remaining={respawn} onRespawn={reset} />
              : <Button variant="outline" onClick={() => { takeHit(); if (s.shield + s.hp <= 30) setRespawn(3000); }}>Take a hit</Button>}
            <Button variant="outline" onClick={() => set((v) => ({ ...v, ammo: Math.max(0, v.ammo - 1) }))}>Fire a shot</Button>
            <Button variant="ghost" onClick={reset}>Reset</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
`;export{e as default};