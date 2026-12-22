var e=`import { useEffect, useState } from "react";
import { Bell, Gamepad2, MessageCircle, Volume2 } from "@goozz-ui/icons";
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
  ReadyCheck,
  SaveSlot,
  SettingsPanel,
  TeamSelector,
  TutorialOverlay,
  type GamePlayer,
} from "@/components/ui/game-flow";
import { Scene } from "../art";
import { BuffaloFace, CatFace, DuckFace, Lantern, RabbitFace, StrawHat, WateringCan } from "../art/game";

const HEROES = [
  { id: "lan", label: "Lan", detail: "Harvester", icon: <CatFace /> },
  { id: "koi", label: "Koi", detail: "Angler", icon: <DuckFace /> },
  { id: "minh", label: "Minh", detail: "Blacksmith", icon: <BuffaloFace /> },
];
const LEVELS = [
  { id: "pond", label: "Lotus Pond", detail: "Easy", icon: <WateringCan />, stars: 3 },
  { id: "bend", label: "River Bend", detail: "Normal", icon: <StrawHat />, stars: 1 },
  { id: "peak", label: "Lantern Peak", detail: "Locked", icon: <Lantern />, stars: 0, disabled: true },
];
const TUTORIAL = [
  "Pick a team and invite a friend into your squad.",
  "Press Ready up when your squad is set.",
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
    { id: "1", name: "You", ready, ping: 12, avatar: <CatFace /> },
    { id: "2", name: "Sam", ready: true, ping: 96, avatar: <DuckFace /> },
    ...(invited.includes("mai") ? [{ id: "mai", name: "Mai", ready: true, ping: 24, avatar: <RabbitFace /> }] : []),
  ];
  const rivals: GamePlayer[] = [{ id: "r1", name: "Linh", ready: true, ping: 182, avatar: <BuffaloFace /> }];
  const invite = () => setInvited(["mai"]);
  const friends: GamePlayer[] = [
    { id: "mai", name: "Mai", online: true, ping: 24, ready: invited.includes("mai"), avatar: <RabbitFace /> },
    { id: "bao", name: "Bao", online: false, avatar: <BuffaloFace /> },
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
          <TeamSelector
            options={[
              { id: "blue", label: "Blue squad", color: "var(--gz-game-ally)", seats: 3, players: team === "blue" ? players : rivals },
              { id: "red", label: "Red squad", color: "var(--gz-game-enemy)", seats: 3, players: team === "red" ? players : rivals },
            ]}
            selectedId={team}
            onSelect={setTeam}
            onInvite={invite}
          />
          <div className="gsys-ready-row">
            <ReadyCheck ready={ready} onReadyChange={setReady} />
            <Button variant="reward" disabled={!ready} onClick={() => setDone(true)}>Start match</Button>
            {searching ? (
              <Matchmaking elapsed={elapsed} onCancel={() => setSearching(false)} />
            ) : (
              <Button variant="outline" onClick={() => setSearching(true)}>Find match</Button>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="grid content-start gap-3">
              <div className="gsys-subhead">
                <strong>Friends</strong>
                <Badge variant="outline">1 online</Badge>
              </div>
              <div className="gz-card gsys-list-card">
                <FriendsList
                  friends={friends}
                  onInvite={invite}
                />
              </div>
            </div>
            <GameChat messages={messages} onSend={(text) => setMessages((m) => [...m, { name: "You", text }])} />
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
                label="Village"
                detail="Mai, level 12"
                thumbnail={<Scene />}
                current
                savedAt={slots[0]}
                onSave={() => { setSlots(["Just now", slots[1]]); setSlotNote("Saved Village"); }}
                onLoad={() => setSlotNote("Loaded Village")}
              />
              <SaveSlot
                label="New game"
                detail="Mai, level 1"
                thumbnail={<Scene />}
                savedAt={slots[1]}
                onSave={() => { setSlots([slots[0], "Just now"]); setSlotNote("Saved the new game"); }}
                onLoad={() => setSlotNote("Loaded the new game")}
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
              icons={{ Music: <Volume2 />, SFX: <Bell />, Subtitles: <MessageCircle />, Crossplay: <Gamepad2 /> }}
              onValueChange={(k, v) => setSettings((s) => ({ ...s, [k]: v }))}
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
`;export{e as default};