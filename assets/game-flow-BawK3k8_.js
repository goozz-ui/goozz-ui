var e=`import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { StatBar,formatDuration,type StatBarProps } from "./game-core";
import { Input } from "./input";
import { Slider } from "./slider";
import { Switch } from "./switch";
import { Check, Flag, Plus, Star } from "@goozz-ui/icons";

/** An \`icon\` (any picture) turns the choice into a card. \`stars\` is a score out of three. */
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
/** Give a team \`players\` to show it as a card with its seats; \`seats\` adds the empty ones. */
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
/** \`thumbnail\` is any picture of the save; an empty slot shows a dashed frame. \`current\` rings the slot in play. */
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
`;export{e as default};