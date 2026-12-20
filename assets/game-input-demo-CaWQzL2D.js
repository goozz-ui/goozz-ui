var e=`import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ActionButton, ControllerHint, DPad, InputMapper, VirtualJoystick, defaultGameKeys } from "@/components/ui/game-input";

export default function Demo() {
  const [value, set] = useState("Drag the stick, hold or swipe the button");
  const [keys, remap] = useState(defaultGameKeys);
  return (
    <div className="gsys-demo grid w-full max-w-2xl gap-4">
      <div className="gz-card gsys-panel">
        <div className="gsys-subhead">
          <strong>Touch &amp; gamepad deck</strong>
          <output className="gsys-output">{value}</output>
        </div>
        <div className="gsys-pad-deck">
          <div className="gsys-pad-group">
            <VirtualJoystick onMove={(x, y) => set(x.toFixed(1) + ", " + y.toFixed(1))} />
            <span className="gsys-caption">Analog stick</span>
          </div>
          <div className="gsys-pad-group">
            <DPad onDirection={set} />
            <span className="gsys-caption">D-Pad</span>
          </div>
          <div className="gsys-pad-group">
            <ActionButton onAction={() => set("Tap")} onHold={() => set("Hold")} onSwipe={(d) => set("Swipe " + d)}>Action</ActionButton>
            <span className="gsys-caption">Tap · Hold · Swipe</span>
          </div>
        </div>
        <div className="gsys-hints">
          <span>Confirm <ControllerHint action="confirm" layout="playstation" /> / <ControllerHint action="confirm" layout="xbox" /></span>
          <span>Back <ControllerHint action="back" layout="playstation" /> / <ControllerHint action="back" layout="xbox" /></span>
          <span>Primary <ControllerHint action="primary" layout="xbox" /></span>
        </div>
      </div>

      <div className="gz-card gsys-panel">
        <div className="gsys-subhead">
          <div>
            <strong>Key bindings</strong>
            <p className="m-0 text-xs text-[var(--gz-text-muted)]">Select any binding and press a new key to remap.</p>
          </div>
          <div className="inline-flex items-center gap-2">
            <Badge variant="outline">8 actions</Badge>
            <Button size="sm" variant="outline" onClick={() => remap(defaultGameKeys)}>Reset</Button>
          </div>
        </div>
        <div className="gsys-bindings"><InputMapper keys={keys} onKeysChange={remap} /></div>
      </div>
    </div>
  );
}
`;export{e as default};