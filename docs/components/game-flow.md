# Game flow and multiplayer

Local lobby, team and ready controls, chat, friends, menus, character and level selection, tutorials, saves and results.

Docs: https://www.goozz.io/docs/components/game-flow/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/game-flow`

### Usage

```tsx
import { ReadyCheck } from "@/components/ui/game-flow"

<ReadyCheck ready={false} onReadyChange={ready => console.log(ready)} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| className / rest props / ref | `string / HTML attributes / ref` | – | Every component: className is merged into its root element; other props, including ref, go to that root element. |
| labels | `Partial<XLabels>` | – | Every component with built-in text. Override any string; each component exports its XLabels type and DEFAULT_X_LABELS (for example MainMenuLabels and DEFAULT_MAIN_MENU_LABELS). |
| MainMenu / LevelSelect / CharacterSelect / TeamSelector: options / onSelect / selectedId | `{ id, label, disabled?, detail? }[] / (id: string) => void / string` | – | onSelect receives the chosen id. selectedId marks the pressed choice; the component keeps no selection state of its own. |
| SettingsPanel: values / onValueChange | `Record<string, boolean \| number> / (key: string, value: boolean \| number) => void` | – | Replaces onChange. |
| ReadyCheck: ready / onReadyChange | `boolean / (ready: boolean) => void` | – | All events are local. Supply authenticated actions, remote state, matchmaking, persistence and message moderation in your application. Replaces onChange. |
| TutorialOverlay: index / onIndexChange | `number / (index: number) => void` | – | The current step is controlled by index. Replaces onStep. |
| PartyPanel / KillFeed: aria-label | `string` | `Party / Eliminations` | Native attribute on the list. Defaults to "Party" and "Eliminations". |

All events are local. Supply authenticated actions, remote state, matchmaking, persistence and message moderation in your application.

### Example

```tsx
import { useEffect, useState } from "react";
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
```

### Source (components/ui/game-flow.tsx)

```tsx
import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { StatBar,formatDuration,type StatBarProps } from "./game-core";
import { Input } from "./input";

type Choice={id:string;label:string;disabled?:boolean;detail?:string};
type ChoicesProps=Omit<React.ComponentProps<"div">,"onSelect"> & {options:Choice[];onSelect:(id:string)=>void;selectedId?:string};
function Choices({title,options,onSelect,selectedId,className,...props}:ChoicesProps&{title:string}){
  return <div className={cn("gz-game-actions",className)} role="group" aria-label={title} {...props}>{options.map(o=>
    <Button key={o.id} disabled={o.disabled} aria-pressed={selectedId===undefined?undefined:selectedId===o.id} onClick={()=>onSelect(o.id)}>{o.label}{o.detail&&" · "+o.detail}</Button>)}</div>
}
/** Built-in text for MainMenu. */
export type MainMenuLabels={title:string};
export const DEFAULT_MAIN_MENU_LABELS:MainMenuLabels={title:"Main menu"};
export type MainMenuProps=ChoicesProps & {labels?:Partial<MainMenuLabels>};
export function MainMenu({labels,...props}:MainMenuProps){const L={...DEFAULT_MAIN_MENU_LABELS,...labels};return <Choices title={L.title} {...props}/>}
/** Built-in text for LevelSelect. */
export type LevelSelectLabels={title:string};
export const DEFAULT_LEVEL_SELECT_LABELS:LevelSelectLabels={title:"Choose level"};
export type LevelSelectProps=ChoicesProps & {labels?:Partial<LevelSelectLabels>};
export function LevelSelect({labels,...props}:LevelSelectProps){const L={...DEFAULT_LEVEL_SELECT_LABELS,...labels};return <Choices title={L.title} {...props}/>}
/** Built-in text for CharacterSelect. */
export type CharacterSelectLabels={title:string};
export const DEFAULT_CHARACTER_SELECT_LABELS:CharacterSelectLabels={title:"Choose character"};
export type CharacterSelectProps=ChoicesProps & {labels?:Partial<CharacterSelectLabels>};
export function CharacterSelect({labels,...props}:CharacterSelectProps){const L={...DEFAULT_CHARACTER_SELECT_LABELS,...labels};return <Choices title={L.title} {...props}/>}
/** Built-in text for TeamSelector. */
export type TeamSelectorLabels={title:string};
export const DEFAULT_TEAM_SELECTOR_LABELS:TeamSelectorLabels={title:"Choose team"};
export type TeamSelectorProps=ChoicesProps & {labels?:Partial<TeamSelectorLabels>};
export function TeamSelector({labels,...props}:TeamSelectorProps){const L={...DEFAULT_TEAM_SELECTOR_LABELS,...labels};return <Choices title={L.title} {...props}/>}
/** Built-in text for SplashScreen. */
export type SplashScreenLabels={start:string};
export const DEFAULT_SPLASH_SCREEN_LABELS:SplashScreenLabels={start:"Start"};
export type SplashScreenProps=Omit<React.ComponentProps<"section">,"title"> & {title:string;onStart:()=>void;labels?:Partial<SplashScreenLabels>};
export function SplashScreen({title,onStart,labels:labelsProp,className,...props}:SplashScreenProps){const L={...DEFAULT_SPLASH_SCREEN_LABELS,...labelsProp};return <section className={cn("gz-card",className)} {...props}><h2>{title}</h2><Button onClick={onStart}>{L.start}</Button></section>}
export type LoadingScreenProps=Omit<StatBarProps,"label"|"value"|"max"|"valueText"> & {progress:number;label?:string};
export function LoadingScreen({progress,label="Loading",...props}:LoadingScreenProps){return <StatBar {...props} label={label} value={Math.min(100,Math.max(0,progress))} max={100} valueText={Math.round(progress)+"%"}/>}
/** Built-in text for SaveSlot. */
export type SaveSlotLabels={save:string;load:string;empty:string};
export const DEFAULT_SAVE_SLOT_LABELS:SaveSlotLabels={save:"Save",load:"Load",empty:"Empty"};
export type SaveSlotProps=React.ComponentProps<"div"> & {label:string;savedAt?:string;onSave:()=>void;onLoad:()=>void;labels?:Partial<SaveSlotLabels>};
export function SaveSlot({label,savedAt,onSave,onLoad,labels:labelsProp,className,...props}:SaveSlotProps){const L={...DEFAULT_SAVE_SLOT_LABELS,...labelsProp};
  return <div className={cn("gz-game-actions",className)} {...props}>{label} · {savedAt??L.empty}<Button onClick={onSave}>{L.save}</Button><Button disabled={!savedAt} onClick={onLoad}>{L.load}</Button></div>
}
/** Built-in text for TutorialOverlay. */
export type TutorialOverlayLabels={tutorial:string;back:string;next:string;finish:string;skip:string};
export const DEFAULT_TUTORIAL_OVERLAY_LABELS:TutorialOverlayLabels={tutorial:"Tutorial",back:"Back",next:"Next",finish:"Finish",skip:"Skip"};
export type TutorialOverlayProps=React.ComponentProps<"aside"> & {steps:string[];index:number;onIndexChange:(index:number)=>void;onFinish:()=>void;labels?:Partial<TutorialOverlayLabels>};
export function TutorialOverlay({steps,index,onIndexChange,onFinish,labels:labelsProp,className,...props}:TutorialOverlayProps){const L={...DEFAULT_TUTORIAL_OVERLAY_LABELS,...labelsProp};
  return <aside className={cn("gz-card",className)} aria-label={L.tutorial} {...props}><p aria-live="polite">{steps[index]}</p>
    <div className="gz-game-actions"><Button disabled={!index} onClick={()=>onIndexChange(index-1)}>{L.back}</Button>
    {index<steps.length-1?<Button onClick={()=>onIndexChange(index+1)}>{L.next}</Button>:null}<Button onClick={onFinish}>{index===steps.length-1?L.finish:L.skip}</Button></div></aside>
}
/** Built-in text for ResultSummary, GameOver, LevelComplete and MatchResult. */
export type ResultSummaryLabels={continue:string;gameOver:string;levelComplete:string;victory:string;defeat:string};
export const DEFAULT_RESULT_SUMMARY_LABELS:ResultSummaryLabels={continue:"Continue",gameOver:"Game over",levelComplete:"Level complete",victory:"Victory",defeat:"Defeat"};
export type ResultSummaryProps=Omit<React.ComponentProps<"section">,"title"> & {title:string;stats:Record<string,number|string>;onContinue:()=>void;labels?:Partial<ResultSummaryLabels>};
export function ResultSummary({title,stats,onContinue,labels:labelsProp,className,...props}:ResultSummaryProps){const L={...DEFAULT_RESULT_SUMMARY_LABELS,...labelsProp};
  return <section className={cn("gz-card",className)} {...props}><h2>{title}</h2><dl>{Object.entries(stats).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><Button onClick={onContinue}>{L.continue}</Button></section>
}
export type GameOverProps=Omit<ResultSummaryProps,"title">;
export function GameOver({labels,...props}:GameOverProps){const L={...DEFAULT_RESULT_SUMMARY_LABELS,...labels};return <ResultSummary {...props} title={L.gameOver} labels={L}/>}
export type LevelCompleteProps=Omit<ResultSummaryProps,"title">;
export function LevelComplete({labels,...props}:LevelCompleteProps){const L={...DEFAULT_RESULT_SUMMARY_LABELS,...labels};return <ResultSummary {...props} title={L.levelComplete} labels={L}/>}
export type MatchResultProps=Omit<ResultSummaryProps,"title"> & {won:boolean};
export function MatchResult({won,labels,...props}:MatchResultProps){const L={...DEFAULT_RESULT_SUMMARY_LABELS,...labels};return <ResultSummary {...props} title={won?L.victory:L.defeat} labels={L}/>}
/** Built-in text for SettingsPanel. */
export type SettingsPanelLabels={title:string};
export const DEFAULT_SETTINGS_PANEL_LABELS:SettingsPanelLabels={title:"Settings"};
export type SettingsPanelProps=React.ComponentProps<"fieldset"> & {values:Record<string,boolean|number>;onValueChange:(key:string,value:boolean|number)=>void;labels?:Partial<SettingsPanelLabels>};
export function SettingsPanel({values,onValueChange,labels:labelsProp,className,...props}:SettingsPanelProps){const L={...DEFAULT_SETTINGS_PANEL_LABELS,...labelsProp};
  return <fieldset className={cn("gz-card",className)} {...props}><legend>{L.title}</legend>{Object.entries(values).map(([k,v])=><label key={k}>{k} {typeof v==="boolean"?<input type="checkbox" checked={v} onChange={e=>onValueChange(k,e.target.checked)}/>:<input type="range" min={0} max={100} value={v} onChange={e=>onValueChange(k,e.target.valueAsNumber)}/>}</label>)}</fieldset>
}
export type GamePlayer={id:string;name:string;ready?:boolean;ping?:number;online?:boolean};
/** Built-in text for PingIndicator. */
export type PingIndicatorLabels={unit:string};
export const DEFAULT_PING_INDICATOR_LABELS:PingIndicatorLabels={unit:"ms"};
export type PingIndicatorProps=React.ComponentProps<"span"> & {ms:number;labels?:Partial<PingIndicatorLabels>};
export function PingIndicator({ms,labels:labelsProp,className,...props}:PingIndicatorProps){const L={...DEFAULT_PING_INDICATOR_LABELS,...labelsProp};return <span className={cn("gz-badge",className)} data-lag={ms>150||undefined} {...props}>{ms} {L.unit}</span>}
/** Built-in text for PlayerCard. */
export type PlayerCardLabels={offline:string;ready:string;waiting:string};
export const DEFAULT_PLAYER_CARD_LABELS:PlayerCardLabels={offline:"Offline",ready:"Ready",waiting:"Waiting"};
export type PlayerCardProps=React.ComponentProps<"div"> & {player:GamePlayer;labels?:Partial<PlayerCardLabels>};
export function PlayerCard({player,labels:labelsProp,className,...props}:PlayerCardProps){const L={...DEFAULT_PLAYER_CARD_LABELS,...labelsProp};
  return <div className={cn("gz-game-actions",className)} {...props}><strong>{player.name}</strong>{player.online===false?L.offline:player.ready?L.ready:L.waiting}{player.ping!=null&&<PingIndicator ms={player.ping}/>}</div>
}
export type PartyPanelProps=React.ComponentProps<"ul"> & {players:GamePlayer[]};
export function PartyPanel({players,className,...props}:PartyPanelProps){return <ul aria-label="Party" className={cn(className)} {...props}>{players.map(p=><li key={p.id}><PlayerCard player={p}/></li>)}</ul>}
/** Built-in text for ReadyCheck. */
export type ReadyCheckLabels={ready:string;unready:string};
export const DEFAULT_READY_CHECK_LABELS:ReadyCheckLabels={ready:"Ready up",unready:"Unready"};
export type ReadyCheckProps=React.ComponentProps<"button"> & {ready:boolean;onReadyChange:(ready:boolean)=>void;labels?:Partial<ReadyCheckLabels>};
export function ReadyCheck({ready,onReadyChange,labels:labelsProp,className,...props}:ReadyCheckProps){const L={...DEFAULT_READY_CHECK_LABELS,...labelsProp};return <Button {...props} aria-pressed={ready} className={cn(className)} onClick={(e)=>{props.onClick?.(e);if(!e.defaultPrevented)onReadyChange(!ready)}}>{ready?L.unready:L.ready}</Button>}
/** Built-in text for PlayerLobby. */
export type PlayerLobbyLabels={start:string};
export const DEFAULT_PLAYER_LOBBY_LABELS:PlayerLobbyLabels={start:"Start match"};
export type PlayerLobbyProps=React.ComponentProps<"section"> & {players:GamePlayer[];onStart:()=>void;labels?:Partial<PlayerLobbyLabels>};
export function PlayerLobby({players,onStart,labels:labelsProp,className,...props}:PlayerLobbyProps){const L={...DEFAULT_PLAYER_LOBBY_LABELS,...labelsProp};
  return <section className={cn("gz-card",className)} {...props}><PartyPanel players={players}/><Button disabled={!players.length||players.some(p=>!p.ready||p.online===false)} onClick={onStart}>{L.start}</Button></section>
}
/** Built-in text for Matchmaking. */
export type MatchmakingLabels={searching:string;cancel:string};
export const DEFAULT_MATCHMAKING_LABELS:MatchmakingLabels={searching:"Searching",cancel:"Cancel"};
export type MatchmakingProps=React.ComponentProps<"div"> & {elapsed:number;onCancel:()=>void;labels?:Partial<MatchmakingLabels>};
export function Matchmaking({elapsed,onCancel,labels:labelsProp,className,...props}:MatchmakingProps){const L={...DEFAULT_MATCHMAKING_LABELS,...labelsProp};return <div className={cn("gz-game-actions",className)} {...props}>{L.searching} · {formatDuration(elapsed)}<Button onClick={onCancel}>{L.cancel}</Button></div>}
/** Built-in text for FriendsList. */
export type FriendsListLabels={invite:string};
export const DEFAULT_FRIENDS_LIST_LABELS:FriendsListLabels={invite:"Invite"};
export type FriendsListProps=React.ComponentProps<"ul"> & {friends:GamePlayer[];onInvite:(id:string)=>void;labels?:Partial<FriendsListLabels>};
export function FriendsList({friends,onInvite,labels:labelsProp,className,...props}:FriendsListProps){const L={...DEFAULT_FRIENDS_LIST_LABELS,...labelsProp};
  return <ul className={cn(className)} {...props}>{friends.map(p=><li key={p.id}><PlayerCard player={p}/><Button disabled={p.online===false} onClick={()=>onInvite(p.id)}>{L.invite} {p.name}</Button></li>)}</ul>
}
export type KillFeedProps=React.ComponentProps<"ol"> & {events:{actor:string;target:string}[]};
export function KillFeed({events,className,...props}:KillFeedProps){return <ol aria-label="Eliminations" aria-live="polite" aria-relevant="additions" className={cn(className)} {...props}>{events.map((e,i)=><li key={i}>{e.actor} → {e.target}</li>)}</ol>}
/** Built-in text for GameChat. */
export type GameChatLabels={chat:string;message:string;send:string};
export const DEFAULT_GAME_CHAT_LABELS:GameChatLabels={chat:"Chat",message:"Message",send:"Send"};
export type GameChatProps=React.ComponentProps<"section"> & {messages:{name:string;text:string}[];onSend:(message:string)=>void;labels?:Partial<GameChatLabels>};
export function GameChat({messages,onSend,labels:labelsProp,className,...props}:GameChatProps){const L={...DEFAULT_GAME_CHAT_LABELS,...labelsProp};
  return <section className={cn("gz-card",className)} {...props}><ol aria-live="polite" aria-relevant="additions" aria-label={L.chat}>{messages.map((m,i)=><li key={i}><strong>{m.name}</strong> {m.text}</li>)}</ol>
    <form className="gz-game-actions" onSubmit={e=>{
      e.preventDefault();const text=String(new FormData(e.currentTarget).get("message")).trim();
      if(text){onSend(text);e.currentTarget.reset()}
    }}><Input aria-label={L.message} name="message" maxLength={300} required/><Button type="submit">{L.send}</Button></form></section>
}
```

npm: `import { DEFAULT_MAIN_MENU_LABELS, MainMenu, DEFAULT_LEVEL_SELECT_LABELS, LevelSelect, DEFAULT_CHARACTER_SELECT_LABELS, CharacterSelect, DEFAULT_TEAM_SELECTOR_LABELS, TeamSelector, DEFAULT_SPLASH_SCREEN_LABELS, SplashScreen, LoadingScreen, DEFAULT_SAVE_SLOT_LABELS, SaveSlot, DEFAULT_TUTORIAL_OVERLAY_LABELS, TutorialOverlay, DEFAULT_RESULT_SUMMARY_LABELS, ResultSummary, GameOver, LevelComplete, MatchResult, DEFAULT_SETTINGS_PANEL_LABELS, SettingsPanel, DEFAULT_PING_INDICATOR_LABELS, PingIndicator, DEFAULT_PLAYER_CARD_LABELS, PlayerCard, PartyPanel, DEFAULT_READY_CHECK_LABELS, ReadyCheck, DEFAULT_PLAYER_LOBBY_LABELS, PlayerLobby, DEFAULT_MATCHMAKING_LABELS, Matchmaking, DEFAULT_FRIENDS_LIST_LABELS, FriendsList, KillFeed, DEFAULT_GAME_CHAT_LABELS, GameChat } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { GamePlayer } from "@goozz-ui/ui"`
