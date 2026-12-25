var e=`import { useEffect, useRef, useState } from "react";
import { ActionButton, VirtualJoystick, defaultGameBindings, useGameControls, useInputDevice } from "@/components/ui/game-input";
import { KeyHint } from "@/components/ui/key-hint";

export default function Demo() {
  const field = useRef<HTMLDivElement>(null), walker = useRef<HTMLDivElement>(null);
  const [doing, setDoing] = useState("Standing");
  const device = useInputDevice();
  // \`root\` keeps the arrow keys for the page until the field has the focus. A full-screen game leaves it out.
  const controls = useGameControls(defaultGameBindings, { root: field });

  useEffect(() => {
    let frame = 0, last = performance.now(), x = 50, y = 50, said = "";
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000), move = controls.move(), run = controls.held("run");
      last = now;
      x = Math.min(94, Math.max(6, x + move.x * dt * (run ? 60 : 26)));
      y = Math.min(88, Math.max(12, y + move.y * dt * (run ? 100 : 44)));
      if (walker.current) {
        walker.current.style.left = x + "%";
        walker.current.style.top = y + "%";
        walker.current.style.scale = controls.held("jump") ? "1.35" : controls.held("crouch") ? "0.75" : "1";
      }
      const next = controls.held("jump") ? "Jumping" : !move.x && !move.y ? "Standing" : run ? "Running" : "Walking";
      if (next !== said) setDoing((said = next));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [controls]);

  return (
    <div className="gsys-demo grid w-full max-w-2xl gap-4">
      <div ref={field} tabIndex={0} role="application" aria-label="Field. Walk with W, A, S and D." onPointerDown={() => field.current?.focus()}
        className="relative h-56 overflow-hidden rounded-[var(--gz-radius-lg)] border-[3px] border-[var(--gz-outline)] bg-[var(--gz-surface-sunken)]">
        <div ref={walker} className="absolute size-8 -translate-1/2 rounded-full border-[3px] border-[var(--gz-outline)] bg-[var(--gz-primary)]" />
        <output className="gsys-output absolute left-3 top-3">{doing} · {device}</output>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
        <span>Click the field, then <KeyHint code="KeyW" /> <KeyHint code="KeyA" /> <KeyHint code="KeyS" /> <KeyHint code="KeyD" /> to walk, <KeyHint code="ShiftLeft" /> to run, <KeyHint code="Space" /> to jump</span>
      </div>
      <div className="gsys-pad-deck">
        <VirtualJoystick floating runAt={1.4} deadZone={0.12} onMove={(x, y, run) => { controls.stick(x, y); if (run) controls.press("run"); else controls.release("run"); }} />
        <ActionButton onPress={() => controls.press("jump")} onRelease={() => controls.release("jump")}>Hold to jump</ActionButton>
      </div>
    </div>
  );
}
`;export{e as default};