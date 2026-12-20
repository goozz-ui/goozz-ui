var e=`import { useState } from "react";
import { GameChat, PlayerLobby, ReadyCheck, TeamSelector, MatchResult } from "@/components/ui/game-flow";

export default function Demo(){
  const [ready,set]=useState(false);
  const [team,choose]=useState("blue");
  const [done,finish]=useState(false);
  const [messages,send]=useState([{name:"Sam",text:"Ready?"}]);
  if(done)return <MatchResult won stats={{Team:team,Score:12}} onContinue={()=>{finish(false);set(false)}}/>;
  return <div className="gz-stack">
    <TeamSelector options={[{id:"blue",label:"Blue"},{id:"red",label:"Red"}]} selectedId={team} onSelect={choose}/>
    <PlayerLobby players={[{id:"1",name:"You",ready},{id:"2",name:"Sam",ready:true,ping:32}]} onStart={()=>finish(true)}/>
    <ReadyCheck ready={ready} onReadyChange={set}/>
    <GameChat messages={messages} onSend={text=>send([...messages,{name:"You",text}])}/>
  </div>
}
`;export{e as default};