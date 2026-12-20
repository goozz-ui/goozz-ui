var e=`import { useState } from "react";
import { ActionButton, ControllerHint, DPad, VirtualJoystick, InputMapper, defaultGameKeys } from "@/components/ui/game-input";

export default function Demo(){
  const [value,set]=useState("Drag the stick, hold or swipe the button");
  const [keys,remap]=useState(defaultGameKeys);
  return <div className="gz-stack">
    <output>{value}</output>
    <div className="gz-game-actions">
      <VirtualJoystick onMove={(x,y)=>set(x.toFixed(1)+", "+y.toFixed(1))}/>
      <DPad onDirection={set}/>
      <ActionButton onAction={()=>set("Tap")} onHold={()=>set("Hold")} onSwipe={d=>set("Swipe "+d)}>Action</ActionButton>
    </div>
    <p>Confirm · <ControllerHint action="confirm" layout="playstation"/> / <ControllerHint action="confirm" layout="xbox"/></p>
    <InputMapper keys={keys} onKeysChange={remap}/>
  </div>
}
`;export{e as default};