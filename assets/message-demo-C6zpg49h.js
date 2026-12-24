var e=`import { useEffect, useRef, useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Composer } from "@/components/ui/composer";
import { Message, MessageList } from "@/components/ui/message";
import { Trace, type TraceStatus } from "@/components/ui/trace";

const ANSWER = "Terrace 3 is low on water. Open the upper gate for twenty minutes, then the rice can wait until Friday.";
const STEPS = [["water", "Read the water gauges"], ["sky", "Look at the weather"], ["plan", "Plan the gate"]];
type Turn = { id: number; ask: string; step: number; answer: string; stopped?: boolean };

const avatar = (initials: string) => <Avatar size="sm"><AvatarFallback>{initials}</AvatarFallback></Avatar>;

export default function MessageDemo() {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [busy, setBusy] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearInterval(timer.current), []);

  const stop = () => {
    clearInterval(timer.current);
    setBusy(false);
    setTurns((all) => all.map((t, i) => (i === all.length - 1 ? { ...t, stopped: true } : t)));
  };
  const send = (ask: string) => {
    let tick = 0;
    const words = ANSWER.split(" ");
    setBusy(true);
    setTurns((all) => [...all, { id: all.length, ask, step: 0, answer: "" }]);
    timer.current = window.setInterval(() => {
      tick += 1;
      const step = Math.min(STEPS.length, Math.floor(tick / 6));
      const said = Math.max(0, tick - STEPS.length * 6);
      setTurns((all) => all.map((t, i) => (i === all.length - 1 ? { ...t, step, answer: words.slice(0, said).join(" ") } : t)));
      if (said >= words.length) { clearInterval(timer.current); setBusy(false); }
    }, 110);
  };

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <MessageList className="h-96">
        <Message name="Mi" avatar={avatar("MI")} time="09:12">Morning! The mud on terrace 3 is cracking.</Message>
        <Message name="Mi" avatar={avatar("MI")} grouped>Can you have a look before noon?</Message>
        <Message from="me" time="09:14">On it. Let me ask the field helper.</Message>
        <Message from="assistant" name="Field helper" avatar={avatar("FH")} time="09:14">I can read the gauges and the forecast. What should I check?</Message>
        {turns.map((t, n) => {
          const writing = busy && n === turns.length - 1;
          return [
            <Message key={\`ask-\${t.id}\`} from="me">{t.ask}</Message>,
            <Trace
              key={\`trace-\${t.id}\`}
              className="ms-10 shrink-0"
              title="Checking the field"
              steps={STEPS.map(([id, label], i) => ({ id, label, status: (i < t.step ? "done" : i === t.step && writing ? "running" : "pending") as TraceStatus }))}
            />,
            <Message key={\`answer-\${t.id}\`} from="assistant" name="Field helper" avatar={avatar("FH")} streaming={writing}>{t.answer || (t.stopped ? "Stopped before an answer." : "")}</Message>,
          ];
        })}
      </MessageList>
      <Composer placeholder="Ask the field helper" busy={busy} onStop={stop} onSend={send} />
    </div>
  );
}
`;export{e as default};