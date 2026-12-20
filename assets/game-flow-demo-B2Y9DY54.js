var e=`import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CharacterSelect,
  FriendsList,
  GameChat,
  KillFeed,
  LevelSelect,
  LoadingScreen,
  MainMenu,
  MatchResult,
  Matchmaking,
  PlayerLobby,
  ReadyCheck,
  SaveSlot,
  SettingsPanel,
  TeamSelector,
  TutorialOverlay,
  type GamePlayer,
} from "@/components/ui/game-flow";

const HEROES = [
  { id: "lan", label: "Lan", detail: "Harvester" },
  { id: "koi", label: "Koi", detail: "Angler" },
  { id: "minh", label: "Minh", detail: "Blacksmith" },
];
const LEVELS = [
  { id: "pond", label: "Lotus Pond", detail: "Easy" },
  { id: "bend", label: "River Bend", detail: "Normal" },
  { id: "peak", label: "Lantern Peak", detail: "Hard" },
];
const TUTORIAL = [
  "Pick Blue or Red team and invite a friend into your squad.",
  "Toggle Ready up so all players are ready to launch.",
  "Use GameChat or Start match to preview the Victory screen.",
];

export default function Demo() {
  const [ready, setReady] = useState(false);
  const [team, setTeam] = useState("blue");
  const [done, setDone] = useState(false);
  const [searching, setSearching] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [invited, setInvited] = useState<string[]>([]);
  const [messages, setMessages] = useState([
    { name: "Sam", text: "Ready for Lotus Pond?" },
    { name: "Linh", text: "Picking Lantern team!" },
  ]);
  const [menuChoice, setMenuChoice] = useState("play");
  const [hero, setHero] = useState("lan");
  const [level, setLevel] = useState("pond");
  const [progress, setProgress] = useState(68);
  const [slots, setSlots] = useState<[string | undefined, string | undefined]>(["Day 12 · 18:40", undefined]);
  const [slotNote, setSlotNote] = useState("Save or load a local slot.");
  const [step, setStep] = useState(0);
  const [tutorialDone, setTutorialDone] = useState(false);
  const [feed, setFeed] = useState([
    { actor: "Sam", target: "River Slime" },
    { actor: "You", target: "Lantern Guardian" },
  ]);
  const [settings, setSettings] = useState<Record<string, boolean | number>>({
    Music: 70,
    SFX: 85,
    Subtitles: true,
    Crossplay: true,
  });

  useEffect(() => {
    if (!searching) { setElapsed(0); return; }
    const id = setInterval(() => setElapsed((e) => e + 1000), 1000);
    return () => clearInterval(id);
  }, [searching]);

  const players: GamePlayer[] = [
    { id: "1", name: "You", ready },
    { id: "2", name: "Sam", ready: true, ping: 32 },
    { id: "3", name: "Linh", ready: true, ping: 18 },
    ...(invited.includes("mai") ? [{ id: "4", name: "Mai", ready: true, ping: 24 }] : []),
  ];
  const friends: GamePlayer[] = [
    { id: "mai", name: "Mai", online: true, ping: 24, ready: invited.includes("mai") },
    { id: "bao", name: "Bao", online: false },
  ];

  if (done) {
    return (
      <div className="gsys-demo w-full max-w-md">
        <MatchResult
          won
          stats={{ Team: team === "blue" ? "Blue" : "Red", Hero: HEROES.find((h) => h.id === hero)!.label, Score: 12 }}
          onContinue={() => { setDone(false); setReady(false); }}
        />
      </div>
    );
  }

  return (
    <div className="gsys-demo w-full max-w-2xl">
      <Tabs defaultValue="lobby">
        <TabsList>
          <TabsTrigger value="lobby">Lobby &amp; Chat</TabsTrigger>
          <TabsTrigger value="menus">Menus &amp; Select</TabsTrigger>
          <TabsTrigger value="saves">Saves &amp; Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="lobby" className="mt-4 grid gap-4">
          <div className="gz-card gsys-bar">
            <div className="gsys-bar__group">
              <span className="gsys-label">Team</span>
              <TeamSelector
                options={[{ id: "blue", label: "Blue" }, { id: "red", label: "Red" }]}
                selectedId={team}
                onSelect={setTeam}
              />
              <Badge variant={team === "blue" ? "info" : "destructive"}>{team === "blue" ? "Blue squad" : "Red squad"}</Badge>
            </div>
            <div className="gsys-bar__end">
              {searching ? (
                <Matchmaking elapsed={elapsed} onCancel={() => setSearching(false)} />
              ) : (
                <Button size="sm" variant="outline" onClick={() => setSearching(true)}>Find match</Button>
              )}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="grid content-start gap-3">
              <div className="gsys-subhead">
                <strong>Squad lobby</strong>
                <Badge variant={ready ? "success" : "outline"}>{ready ? "All ready" : "Waiting for you"}</Badge>
              </div>
              <PlayerLobby players={players} onStart={() => setDone(true)} />
              <div className="gsys-ready-row">
                <ReadyCheck ready={ready} onReadyChange={setReady} />
                <span className="text-xs text-[var(--gz-text-muted)]">Toggle Ready up to unlock Start match.</span>
              </div>
            </div>

            <div className="grid content-start gap-3">
              <div className="gsys-subhead">
                <strong>Friends</strong>
                <Badge variant="outline">1 online</Badge>
              </div>
              <div className="gz-card gsys-list-card">
                <FriendsList
                  friends={friends}
                  onInvite={(id) => setInvited((prev) => (prev.includes(id) ? prev : [...prev, id]))}
                />
              </div>
              <GameChat messages={messages} onSend={(text) => setMessages((m) => [...m, { name: "You", text }])} />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="menus" className="mt-4 grid gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="gz-card gsys-panel">
              <div className="gsys-subhead">
                <strong>Main menu</strong>
                <Badge variant="outline">{menuChoice}</Badge>
              </div>
              <MainMenu
                options={[
                  { id: "play", label: "Play" },
                  { id: "coop", label: "Co-op" },
                  { id: "settings", label: "Settings" },
                ]}
                selectedId={menuChoice}
                onSelect={setMenuChoice}
              />
            </div>

            <div className="gz-card gsys-panel">
              <div className="gsys-subhead">
                <strong>Loading screen</strong>
                <Button size="sm" variant="outline" onClick={() => setProgress((p) => (p >= 100 ? 20 : Math.min(100, p + 16)))}>+16%</Button>
              </div>
              <LoadingScreen label="Loading Lantern Vale" progress={progress} />
            </div>
          </div>

          <div className="gz-card gsys-panel">
            <div className="gsys-subhead">
              <strong>Character select</strong>
              <Badge variant="default">{HEROES.find((h) => h.id === hero)?.label}</Badge>
            </div>
            <CharacterSelect options={HEROES} selectedId={hero} onSelect={setHero} />
          </div>

          <div className="gz-card gsys-panel">
            <div className="gsys-subhead">
              <strong>Level select</strong>
              <Badge variant="outline">{LEVELS.find((l) => l.id === level)?.label}</Badge>
            </div>
            <LevelSelect options={LEVELS} selectedId={level} onSelect={setLevel} />
          </div>
        </TabsContent>

        <TabsContent value="saves" className="mt-4 grid gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="gz-card gsys-panel">
              <div className="gsys-subhead">
                <strong>Save slots</strong>
                <span className="text-xs text-[var(--gz-text-muted)]">{slotNote}</span>
              </div>
              <SaveSlot
                label="Slot 1"
                savedAt={slots[0]}
                onSave={() => { setSlots(["Just now", slots[1]]); setSlotNote("Saved Slot 1"); }}
                onLoad={() => setSlotNote("Loaded Slot 1")}
              />
              <SaveSlot
                label="Slot 2"
                savedAt={slots[1]}
                onSave={() => { setSlots([slots[0], "Just now"]); setSlotNote("Saved Slot 2"); }}
                onLoad={() => setSlotNote("Loaded Slot 2")}
              />
            </div>

            <div className="gz-card gsys-panel">
              <div className="gsys-subhead">
                <strong>Kill feed</strong>
                <Button size="sm" variant="outline" onClick={() => setFeed((f) => [{ actor: "You", target: "Golem #" + (f.length + 1) }, ...f].slice(0, 4))}>+ Event</Button>
              </div>
              <KillFeed events={feed} />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {tutorialDone ? (
              <div className="gz-card gsys-panel">
                <strong>Tutorial finished</strong>
                <Button size="sm" variant="outline" onClick={() => { setStep(0); setTutorialDone(false); }}>Replay tutorial</Button>
              </div>
            ) : (
              <TutorialOverlay steps={TUTORIAL} index={step} onIndexChange={setStep} onFinish={() => setTutorialDone(true)} />
            )}

            <SettingsPanel
              values={settings}
              onValueChange={(k, v) => setSettings((s) => ({ ...s, [k]: v }))}
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
`;export{e as default};