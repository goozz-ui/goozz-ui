import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { StatBar,formatDuration,type StatBarProps } from "./game-core";
import { Input } from "./input";
import { Slider } from "./slider";
import { Switch } from "./switch";

type Choice={id:string;label:string;disabled?:boolean;detail?:string};
type ChoicesProps=Omit<React.ComponentProps<"div">,"onSelect"> & {options:Choice[];onSelect:(id:string)=>void;selectedId?:string};
function Choices({title,options,onSelect,selectedId,className,...props}:ChoicesProps&{title:string}){
  return <div className={cn("gz-game-actions",className)} role="group" aria-label={title} {...props}>{options.map(o=>
    <Button key={o.id} variant={selectedId===undefined?"default":"outline"} className="gz-game-choice" disabled={o.disabled} aria-pressed={selectedId===undefined?undefined:selectedId===o.id} onClick={()=>onSelect(o.id)}>{o.label}{o.detail&&" · "+o.detail}</Button>)}</div>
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
export function SplashScreen({title,onStart,labels:labelsProp,className,...props}:SplashScreenProps){const L={...DEFAULT_SPLASH_SCREEN_LABELS,...labelsProp};return <section className={cn("gz-card",className)} {...props}><h2 className="gz-game-title">{title}</h2><Button onClick={onStart}>{L.start}</Button></section>}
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
export type SettingsPanelProps=React.ComponentProps<"fieldset"> & {values:Record<string,boolean|number>;onValueChange:(key:string,value:boolean|number)=>void;labels?:Partial<SettingsPanelLabels>};
export function SettingsPanel({values,onValueChange,labels:labelsProp,className,...props}:SettingsPanelProps){const L={...DEFAULT_SETTINGS_PANEL_LABELS,...labelsProp};
  return <fieldset className={cn("gz-card gz-game-fields",className)} {...props}><legend>{L.title}</legend>{Object.entries(values).map(([k,v])=>typeof v==="boolean"
    ?<label key={k} className="gz-game-setting"><span>{k}</span><Switch checked={v} onCheckedChange={next=>onValueChange(k,next)}/></label>
    :<div key={k} className="gz-game-setting"><span>{k}</span><Slider aria-label={k} value={[v]} onValueChange={([next])=>onValueChange(k,next)}/><output>{v}</output></div>)}</fieldset>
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
  return <ul className={cn("gz-game-list",className)} {...props}>{friends.map(p=><li key={p.id}><PlayerCard player={p}/><Button disabled={p.online===false} onClick={()=>onInvite(p.id)}>{L.invite} {p.name}</Button></li>)}</ul>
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
