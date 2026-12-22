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
| MainMenu / LevelSelect / CharacterSelect / TeamSelector: options / onSelect / selectedId | `{ id, label, disabled?, detail?, icon?, stars?, color? }[] / (id: string) => void / string` | – | onSelect receives the chosen id. selectedId marks the pressed choice; the component keeps no selection state of its own. An icon turns the choice into a card; stars is a score out of three; color tints the selected choice. |
| TeamSelector: options.players / options.seats / onInvite | `GamePlayer[] / number / (teamId: string) => void` | – | Give a team players to show it as a card with its seats. Empty seats are Invite buttons when onInvite is set. |
| GamePlayer: avatar | `ReactNode` | – | A picture for PlayerCard, PartyPanel, PlayerLobby, FriendsList and TeamSelector. |
| SaveSlot: thumbnail / detail / current | `ReactNode / string / boolean` | – | A picture of the save, a second line, and a ring on the slot in play. |
| SettingsPanel: icons | `Record<string, ReactNode>` | – | An icon for each key of values. |
| SettingsPanel: values / onValueChange | `Record<string, boolean \| number> / (key: string, value: boolean \| number) => void` | – | Replaces onChange. |
| ReadyCheck: ready / onReadyChange | `boolean / (ready: boolean) => void` | – | All events are local. Supply authenticated actions, remote state, matchmaking, persistence and message moderation in your application. Replaces onChange. |
| TutorialOverlay: index / onIndexChange | `number / (index: number) => void` | – | The current step is controlled by index. Replaces onStep. |
| PartyPanel / KillFeed: aria-label | `string` | `Party / Eliminations` | Native attribute on the list. Defaults to "Party" and "Eliminations". |

All events are local. Supply authenticated actions, remote state, matchmaking, persistence and message moderation in your application.

### Example

```tsx
import { useEffect, useState } from "react";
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
```

### Source (components/ui/game-flow.tsx)

```tsx
import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { StatBar,formatDuration,type StatBarProps } from "./game-core";
import { Input } from "./input";
import { Slider } from "./slider";
import { Switch } from "./switch";
import { Check, Flag, Plus, Star } from "@goozz-ui/icons";

/** An `icon` (any picture) turns the choice into a card. `stars` is a score out of three. */
export type GameChoice={id:string;label:string;disabled?:boolean;detail?:string;icon?:React.ReactNode;stars?:number;
  /** Any CSS colour: the ring and tint of the selected choice. */
  color?:string};
type ChoicesProps=Omit<React.ComponentProps<"div">,"onSelect"> & {options:GameChoice[];onSelect:(id:string)=>void;selectedId?:string};
function Choices({title,options,onSelect,selectedId,className,...props}:ChoicesProps&{title:string}){
  return <div className={cn("gz-game-actions",className)} role="group" aria-label={title} data-cards={options.some(o=>o.icon!=null)||undefined} {...props}>{options.map(o=>
    <Button key={o.id} variant={selectedId===undefined&&o.icon==null?"default":"outline"} className="gz-game-choice" data-card={o.icon!=null||undefined} style={o.color?{"--choice":o.color} as React.CSSProperties:undefined}
      disabled={o.disabled} aria-pressed={selectedId===undefined?undefined:selectedId===o.id} onClick={()=>onSelect(o.id)}>
      {o.icon==null?<>{o.label}{o.detail&&" · "+o.detail}</>:<><span className="gz-game-choice__art" aria-hidden="true">{o.icon}</span><strong>{o.label}</strong>{o.detail&&<small>{o.detail}</small>}
        {o.stars!=null&&<span className="gz-game-stars" role="img" aria-label={o.stars+" / 3"}>{[1,2,3].map(n=><Star key={n} data-off={n>o.stars!||undefined}/>)}</span>}</>}
    </Button>)}</div>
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
export type TeamSelectorLabels={title:string;yourTeam:string;invite:string;open:string};
export const DEFAULT_TEAM_SELECTOR_LABELS:TeamSelectorLabels={title:"Choose team",yourTeam:"Your team",invite:"Invite",open:"Open seat"};
/** Give a team `players` to show it as a card with its seats; `seats` adds the empty ones. */
export type GameTeam=GameChoice & {players?:GamePlayer[];seats?:number};
export type TeamSelectorProps=Omit<ChoicesProps,"options"> & {options:GameTeam[];onInvite?:(teamId:string)=>void;labels?:Partial<TeamSelectorLabels>};
export function TeamSelector({labels,onInvite,...props}:TeamSelectorProps){
  const L={...DEFAULT_TEAM_SELECTOR_LABELS,...labels};
  if(!props.options.some(team=>team.players))return <Choices title={L.title} {...props}/>;
  const {options,onSelect,selectedId,className,...rest}=props;
  return <div className={cn("gz-teams",className)} role="group" aria-label={L.title} {...rest}>{options.map(team=>{
    const players=team.players??[],seats=Math.max(players.length,team.seats??0),selected=team.id===selectedId;
    return <section key={team.id} className="gz-team" data-selected={selected||undefined} aria-label={team.label} style={team.color?{"--choice":team.color} as React.CSSProperties:undefined}>
      <button type="button" className="gz-team__head" aria-pressed={selected} disabled={team.disabled} onClick={()=>onSelect(team.id)}>{team.icon??<Flag/>}<span>{team.label}</span><span>{selected?L.yourTeam:players.length+" / "+seats}</span></button>
      <ul className="gz-game-list">{players.map(p=><li key={p.id}><PlayerCard player={p}/></li>)}
        {Array.from({length:seats-players.length},(_,i)=><li key={"seat-"+i} data-bare="">{onInvite
          ?<button type="button" className="gz-team__seat" onClick={()=>onInvite(team.id)}><Plus/>{L.invite}</button>:<span className="gz-team__seat">{L.open}</span>}</li>)}</ul>
    </section>})}</div>
}
/** Built-in text for SplashScreen. */
export type SplashScreenLabels={start:string};
export const DEFAULT_SPLASH_SCREEN_LABELS:SplashScreenLabels={start:"Start"};
export type SplashScreenProps=Omit<React.ComponentProps<"section">,"title"> & {title:string;onStart:()=>void;labels?:Partial<SplashScreenLabels>};
export function SplashScreen({title,onStart,labels:labelsProp,className,...props}:SplashScreenProps){const L={...DEFAULT_SPLASH_SCREEN_LABELS,...labelsProp};return <section className={cn("gz-card",className)} {...props}><h2 className="gz-game-title">{title}</h2><Button onClick={onStart}>{L.start}</Button></section>}
export type LoadingScreenProps=Omit<StatBarProps,"label"|"value"|"max"|"valueText"> & {progress:number;label?:string};
export function LoadingScreen({progress,label="Loading",...props}:LoadingScreenProps){return <StatBar {...props} label={label} value={Math.min(100,Math.max(0,progress))} max={100} valueText={Math.round(progress)+"%"}/>}
/** Built-in text for SaveSlot. */
export type SaveSlotLabels={save:string;load:string;empty:string};
export const DEFAULT_SAVE_SLOT_LABELS:SaveSlotLabels={save:"Save",load:"Load",empty:"Empty"};
/** `thumbnail` is any picture of the save; an empty slot shows a dashed frame. `current` rings the slot in play. */
export type SaveSlotProps=React.ComponentProps<"div"> & {label:string;savedAt?:string;detail?:string;thumbnail?:React.ReactNode;current?:boolean;onSave:()=>void;onLoad:()=>void;labels?:Partial<SaveSlotLabels>};
export function SaveSlot({label,savedAt,detail,thumbnail,current,onSave,onLoad,labels:labelsProp,className,...props}:SaveSlotProps){const L={...DEFAULT_SAVE_SLOT_LABELS,...labelsProp};
  return <div className={cn("gz-save",className)} data-empty={!savedAt||undefined} data-current={current||undefined} {...props}>
    {thumbnail!=null&&<span className="gz-save__thumb" aria-hidden="true">{savedAt?thumbnail:<Plus/>}</span>}
    <div className="gz-save__text"><strong>{label}</strong>{savedAt&&detail&&<span>{detail}</span>}<span>{savedAt??L.empty}</span></div>
    <div className="gz-save__actions"><Button size="sm" variant="outline" onClick={onSave}>{L.save}</Button><Button size="sm" disabled={!savedAt} onClick={onLoad}>{L.load}</Button></div></div>
}
/** Built-in text for TutorialOverlay. */
export type TutorialOverlayLabels={tutorial:string;back:string;next:string;finish:string;skip:string};
export const DEFAULT_TUTORIAL_OVERLAY_LABELS:TutorialOverlayLabels={tutorial:"Tutorial",back:"Back",next:"Next",finish:"Finish",skip:"Skip"};
export type TutorialOverlayProps=React.ComponentProps<"aside"> & {steps:string[];index:number;onIndexChange:(index:number)=>void;onFinish:()=>void;labels?:Partial<TutorialOverlayLabels>};
export function TutorialOverlay({steps,index,onIndexChange,onFinish,labels:labelsProp,className,...props}:TutorialOverlayProps){const L={...DEFAULT_TUTORIAL_OVERLAY_LABELS,...labelsProp};
  return <aside className={cn("gz-card",className)} aria-label={L.tutorial} {...props}><p aria-live="polite">{steps[index]}</p>
    <div className="gz-game-actions"><Button variant="outline" disabled={!index} onClick={()=>onIndexChange(index-1)}>{L.back}</Button>
    {index<steps.length-1?<Button onClick={()=>onIndexChange(index+1)}>{L.next}</Button>:null}<Button variant={index===steps.length-1?"default":"ghost"} onClick={onFinish}>{index===steps.length-1?L.finish:L.skip}</Button></div></aside>
}
/** Built-in text for ResultSummary, GameOver, LevelComplete and MatchResult. */
export type ResultSummaryLabels={continue:string;gameOver:string;levelComplete:string;victory:string;defeat:string};
export const DEFAULT_RESULT_SUMMARY_LABELS:ResultSummaryLabels={continue:"Continue",gameOver:"Game over",levelComplete:"Level complete",victory:"Victory",defeat:"Defeat"};
export type ResultSummaryProps=Omit<React.ComponentProps<"section">,"title"> & {title:string;stats:Record<string,number|string>;onContinue:()=>void;labels?:Partial<ResultSummaryLabels>};
export function ResultSummary({title,stats,onContinue,labels:labelsProp,className,...props}:ResultSummaryProps){const L={...DEFAULT_RESULT_SUMMARY_LABELS,...labelsProp};
  return <section className={cn("gz-card",className)} {...props}><h2 className="gz-game-title">{title}</h2><dl className="gz-game-stats">{Object.entries(stats).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><Button onClick={onContinue}>{L.continue}</Button></section>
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
export type SettingsPanelProps=React.ComponentProps<"fieldset"> & {values:Record<string,boolean|number>;onValueChange:(key:string,value:boolean|number)=>void;icons?:Record<string,React.ReactNode>;labels?:Partial<SettingsPanelLabels>};
export function SettingsPanel({values,onValueChange,icons,labels:labelsProp,className,...props}:SettingsPanelProps){const L={...DEFAULT_SETTINGS_PANEL_LABELS,...labelsProp};
  return <fieldset className={cn("gz-card gz-game-fields",className)} {...props}><legend>{L.title}</legend>{Object.entries(values).map(([k,v])=>typeof v==="boolean"
    ?<label key={k} className="gz-game-setting"><span className="gz-game-setting__name">{icons?.[k]}{k}</span><Switch checked={v} onCheckedChange={next=>onValueChange(k,next)}/></label>
    :<div key={k} className="gz-game-setting"><span className="gz-game-setting__name">{icons?.[k]}{k}</span><Slider aria-label={k} value={[v]} onValueChange={([next])=>onValueChange(k,next)}/><output>{v}</output></div>)}</fieldset>
}
export type GamePlayer={id:string;name:string;ready?:boolean;ping?:number;online?:boolean;avatar?:React.ReactNode};
/** Built-in text for PingIndicator. */
export type PingIndicatorLabels={unit:string};
export const DEFAULT_PING_INDICATOR_LABELS:PingIndicatorLabels={unit:"ms"};
export type PingIndicatorProps=React.ComponentProps<"span"> & {ms:number;labels?:Partial<PingIndicatorLabels>};
export function PingIndicator({ms,labels:labelsProp,className,...props}:PingIndicatorProps){const L={...DEFAULT_PING_INDICATOR_LABELS,...labelsProp};
  const level=ms>150?1:ms>80?2:3;
  return <span className={cn("gz-ping",className)} data-lag={ms>150||undefined} data-level={level} {...props}><span className="gz-ping__bars" aria-hidden="true">{[1,2,3].map(n=><i key={n} data-on={n<=level||undefined}/>)}</span>{ms} {L.unit}</span>}
/** Built-in text for PlayerCard. */
export type PlayerCardLabels={offline:string;ready:string;waiting:string};
export const DEFAULT_PLAYER_CARD_LABELS:PlayerCardLabels={offline:"Offline",ready:"Ready",waiting:"Waiting"};
export type PlayerCardProps=React.ComponentProps<"div"> & {player:GamePlayer;labels?:Partial<PlayerCardLabels>};
export function PlayerCard({player,labels:labelsProp,className,...props}:PlayerCardProps){const L={...DEFAULT_PLAYER_CARD_LABELS,...labelsProp};
  const offline=player.online===false,state=offline?L.offline:player.ready?L.ready:L.waiting;
  return <div className={cn("gz-player",className)} data-offline={offline||undefined} {...props}>
    {player.avatar!=null&&<span className="gz-player__face" aria-hidden="true">{player.avatar}</span>}
    <strong>{player.name}</strong>{!offline&&player.ping!=null&&<PingIndicator ms={player.ping}/>}
    {offline?<span className="gz-player__state">{state}</span>:<span className="gz-player__ready" data-on={player.ready||undefined} role="img" aria-label={state} title={state}>{player.ready&&<Check strokeWidth={4} tint={false}/>}</span>}</div>
}
export type PartyPanelProps=React.ComponentProps<"ul"> & {players:GamePlayer[]};
export function PartyPanel({players,className,...props}:PartyPanelProps){return <ul aria-label="Party" className={cn("gz-game-list",className)} {...props}>{players.map(p=><li key={p.id}><PlayerCard player={p}/></li>)}</ul>}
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
  return <ul className={cn("gz-game-list gz-friends",className)} {...props}>{friends.map(p=><li key={p.id}><PlayerCard player={p}/><Button size="sm" variant="outline" aria-label={L.invite+" "+p.name} disabled={p.online===false} onClick={()=>onInvite(p.id)}>{L.invite}</Button></li>)}</ul>
}
export type KillFeedProps=React.ComponentProps<"ol"> & {events:{actor:string;target:string}[]};
export function KillFeed({events,className,...props}:KillFeedProps){return <ol aria-label="Eliminations" aria-live="polite" aria-relevant="additions" className={cn("gz-game-list",className)} {...props}>{events.map((e,i)=><li key={i}>{e.actor} → {e.target}</li>)}</ol>}
/** Built-in text for GameChat. */
export type GameChatLabels={chat:string;message:string;send:string};
export const DEFAULT_GAME_CHAT_LABELS:GameChatLabels={chat:"Chat",message:"Message",send:"Send"};
export type GameChatProps=React.ComponentProps<"section"> & {messages:{name:string;text:string}[];onSend:(message:string)=>void;labels?:Partial<GameChatLabels>};
export function GameChat({messages,onSend,labels:labelsProp,className,...props}:GameChatProps){const L={...DEFAULT_GAME_CHAT_LABELS,...labelsProp};
  return <section className={cn("gz-card",className)} {...props}><ol className="gz-game-list gz-game-chat-log" aria-live="polite" aria-relevant="additions" aria-label={L.chat}>{messages.map((m,i)=><li key={i}><strong>{m.name}</strong> {m.text}</li>)}</ol>
    <form className="gz-game-chat" onSubmit={e=>{
      e.preventDefault();const text=String(new FormData(e.currentTarget).get("message")).trim();
      if(text){onSend(text);e.currentTarget.reset()}
    }}><Input aria-label={L.message} name="message" maxLength={300} required/><Button type="submit">{L.send}</Button></form></section>
}
```

npm: `import { DEFAULT_MAIN_MENU_LABELS, MainMenu, DEFAULT_LEVEL_SELECT_LABELS, LevelSelect, DEFAULT_CHARACTER_SELECT_LABELS, CharacterSelect, DEFAULT_TEAM_SELECTOR_LABELS, TeamSelector, DEFAULT_SPLASH_SCREEN_LABELS, SplashScreen, LoadingScreen, DEFAULT_SAVE_SLOT_LABELS, SaveSlot, DEFAULT_TUTORIAL_OVERLAY_LABELS, TutorialOverlay, DEFAULT_RESULT_SUMMARY_LABELS, ResultSummary, GameOver, LevelComplete, MatchResult, DEFAULT_SETTINGS_PANEL_LABELS, SettingsPanel, DEFAULT_PING_INDICATOR_LABELS, PingIndicator, DEFAULT_PLAYER_CARD_LABELS, PlayerCard, PartyPanel, DEFAULT_READY_CHECK_LABELS, ReadyCheck, DEFAULT_PLAYER_LOBBY_LABELS, PlayerLobby, DEFAULT_MATCHMAKING_LABELS, Matchmaking, DEFAULT_FRIENDS_LIST_LABELS, FriendsList, KillFeed, DEFAULT_GAME_CHAT_LABELS, GameChat } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { GameChoice, GameTeam, GamePlayer } from "@goozz-ui/ui"`
