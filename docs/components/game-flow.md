# Game flow and multiplayer

Local lobby, team and ready controls, chat, friends, menus, character and level selection, tutorials, saves and results.

Docs: https://www.goozz.io/docs/components/game-flow/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/game-flow`

### Usage

```tsx
import { ReadyCheck } from "@/components/ui/game-flow"

<ReadyCheck ready={false} onChange={ready => console.log(ready)} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| onChange | `(ready: boolean) => void` | – | All events are local. Supply authenticated actions, remote state, matchmaking, persistence and message moderation in your application. |

All events are local. Supply authenticated actions, remote state, matchmaking, persistence and message moderation in your application.

### Example

```tsx
import { useState } from "react";
import { GameChat, PlayerLobby, ReadyCheck, TeamSelector, MatchResult } from "@/components/ui/game-flow";

export default function Demo(){
  const [ready,set]=useState(false);
  const [team,choose]=useState("blue");
  const [done,finish]=useState(false);
  const [messages,send]=useState([{name:"Sam",text:"Ready?"}]);
  if(done)return <MatchResult won stats={{Team:team,Score:12}} onContinue={()=>{finish(false);set(false)}}/>;
  return <div className="gz-stack">
    <TeamSelector options={[{id:"blue",label:"Blue"},{id:"red",label:"Red"}]} selected={team} onChoose={choose}/>
    <PlayerLobby players={[{id:"1",name:"You",ready},{id:"2",name:"Sam",ready:true,ping:32}]} onStart={()=>finish(true)}/>
    <ReadyCheck ready={ready} onChange={set}/>
    <GameChat messages={messages} onSend={text=>send([...messages,{name:"You",text}])}/>
  </div>
}
```

### Source (components/ui/game-flow.tsx)

```tsx
import { Button } from "./button";
import { StatBar,formatDuration } from "./game-core";
import { Input } from "./input";

type Choice={id:string;label:string;disabled?:boolean;detail?:string};
type Options={options:Choice[];onChoose:(id:string)=>void;selected?:string};
function Choices({title,options,onChoose,selected}:{title:string}&Options){
  return <div className="gz-game-actions" role="group" aria-label={title}>{options.map(o=>
    <Button key={o.id} disabled={o.disabled} aria-pressed={selected===undefined?undefined:selected===o.id} onClick={()=>onChoose(o.id)}>{o.label}{o.detail&&" · "+o.detail}</Button>)}</div>
}
export function MainMenu(props:Options){return <Choices title="Main menu" {...props}/>}
export function LevelSelect(props:Options){return <Choices title="Choose level" {...props}/>}
export function CharacterSelect(props:Options){return <Choices title="Choose character" {...props}/>}
export function TeamSelector(props:Options){return <Choices title="Choose team" {...props}/>}
export function SplashScreen({title,onStart}:{title:string;onStart:()=>void}){return <section className="gz-card"><h2>{title}</h2><Button onClick={onStart}>Start</Button></section>}
export function LoadingScreen({progress,label="Loading"}:{progress:number;label?:string}){return <StatBar label={label} value={Math.min(100,Math.max(0,progress))} max={100} valueText={Math.round(progress)+"%"}/>}
export function SaveSlot({label,savedAt,onSave,onLoad}:{label:string;savedAt?:string;onSave:()=>void;onLoad:()=>void}){
  return <div className="gz-game-actions">{label} · {savedAt??"Empty"}<Button onClick={onSave}>Save</Button><Button disabled={!savedAt} onClick={onLoad}>Load</Button></div>
}
export function TutorialOverlay({steps,index,onStep,onFinish}:{steps:string[];index:number;onStep:(index:number)=>void;onFinish:()=>void}){
  return <aside className="gz-card" aria-label="Tutorial"><p aria-live="polite">{steps[index]}</p>
    <div className="gz-game-actions"><Button disabled={!index} onClick={()=>onStep(index-1)}>Back</Button>
    {index<steps.length-1?<Button onClick={()=>onStep(index+1)}>Next</Button>:null}<Button onClick={onFinish}>{index===steps.length-1?"Finish":"Skip"}</Button></div></aside>
}
type Summary={stats:Record<string,number|string>;onContinue:()=>void};
export function ResultSummary({title,stats,onContinue}:Summary & {title:string}){
  return <section className="gz-card"><h2>{title}</h2><dl>{Object.entries(stats).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><Button onClick={onContinue}>Continue</Button></section>
}
export function GameOver(props:Summary){return <ResultSummary title="Game over" {...props}/>}
export function LevelComplete(props:Summary){return <ResultSummary title="Level complete" {...props}/>}
export function MatchResult({won,...props}:Summary&{won:boolean}){return <ResultSummary title={won?"Victory":"Defeat"} {...props}/>}
export function SettingsPanel({values,onChange}:{values:Record<string,boolean|number>;onChange:(key:string,value:boolean|number)=>void}){
  return <fieldset className="gz-card"><legend>Settings</legend>{Object.entries(values).map(([k,v])=><label key={k}>{k} {typeof v==="boolean"?<input type="checkbox" checked={v} onChange={e=>onChange(k,e.target.checked)}/>:<input type="range" min={0} max={100} value={v} onChange={e=>onChange(k,e.target.valueAsNumber)}/>}</label>)}</fieldset>
}
export type GamePlayer={id:string;name:string;ready?:boolean;ping?:number;online?:boolean};
export function PingIndicator({ms}:{ms:number}){return <span className="gz-badge" data-lag={ms>150||undefined}>{ms} ms</span>}
export function PlayerCard({player}:{player:GamePlayer}){
  return <div className="gz-game-actions"><strong>{player.name}</strong>{player.online===false?"Offline":player.ready?"Ready":"Waiting"}{player.ping!=null&&<PingIndicator ms={player.ping}/>}</div>
}
export function PartyPanel({players}:{players:GamePlayer[]}){return <ul aria-label="Party">{players.map(p=><li key={p.id}><PlayerCard player={p}/></li>)}</ul>}
export function ReadyCheck({ready,onChange}:{ready:boolean;onChange:(ready:boolean)=>void}){return <Button aria-pressed={ready} onClick={()=>onChange(!ready)}>{ready?"Unready":"Ready up"}</Button>}
export function PlayerLobby({players,onStart}:{players:GamePlayer[];onStart:()=>void}){
  return <section className="gz-card"><PartyPanel players={players}/><Button disabled={!players.length||players.some(p=>!p.ready||p.online===false)} onClick={onStart}>Start match</Button></section>
}
export function Matchmaking({elapsed,onCancel}:{elapsed:number;onCancel:()=>void}){return <div className="gz-game-actions">Searching · {formatDuration(elapsed)}<Button onClick={onCancel}>Cancel</Button></div>}
export function FriendsList({friends,onInvite}:{friends:GamePlayer[];onInvite:(id:string)=>void}){
  return <ul>{friends.map(p=><li key={p.id}><PlayerCard player={p}/><Button disabled={p.online===false} onClick={()=>onInvite(p.id)}>Invite {p.name}</Button></li>)}</ul>
}
export function KillFeed({events}:{events:{actor:string;target:string}[]}){return <ol aria-label="Eliminations" aria-live="polite" aria-relevant="additions">{events.map((e,i)=><li key={i}>{e.actor} → {e.target}</li>)}</ol>}
export function GameChat({messages,onSend}:{messages:{name:string;text:string}[];onSend:(message:string)=>void}){
  return <section className="gz-card"><ol aria-live="polite" aria-relevant="additions" aria-label="Chat">{messages.map((m,i)=><li key={i}><strong>{m.name}</strong> {m.text}</li>)}</ol>
    <form className="gz-game-actions" onSubmit={e=>{
      e.preventDefault();const text=String(new FormData(e.currentTarget).get("message")).trim();
      if(text){onSend(text);e.currentTarget.reset()}
    }}><Input aria-label="Message" name="message" maxLength={300} required/><Button type="submit">Send</Button></form></section>
}
```

npm: `import { MainMenu, LevelSelect, CharacterSelect, TeamSelector, SplashScreen, LoadingScreen, SaveSlot, TutorialOverlay, ResultSummary, GameOver, LevelComplete, MatchResult, SettingsPanel, PingIndicator, PlayerCard, PartyPanel, ReadyCheck, PlayerLobby, Matchmaking, FriendsList, KillFeed, GameChat } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { GamePlayer } from "@goozz-ui/ui"`
