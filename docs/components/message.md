# Message

Chat messages from you, from them and from an assistant, in a list that stays at the newest one.

Docs: https://www.goozz.io/docs/components/message/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/message`

### Usage

```tsx
import { Message, MessageList } from "@/components/ui/message"

<MessageList className="h-96">
  <Message from="them" name="Mi" time="09:12">The rice is ready.</Message>
  <Message from="me">On my way.</Message>
  <Message from="assistant" streaming />
</MessageList>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| MessageList | `div props` | – | Give it a height. It follows new messages while the reader is at the end; scrolled up, it offers Jump to latest. |
| from | `"me" \| "them" \| "assistant"` | – | Side and colour. Default them. |
| name / avatar / time | `ReactNode` | – | Who and when. The name is read aloud even where it is not shown. |
| grouped | `boolean` | – | Same sender as the one above. Pass the same avatar: it is hidden and keeps its place. |
| streaming | `boolean` | – | Still being written: aria-busy, and three dots while there is no text. |
| labels | `Partial<MessageLabels> / Partial<MessageListLabels>` | – | me, them, assistant, typing; list, latest. |

### Example

```tsx
import { useEffect, useRef, useState } from "react";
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
            <Message key={`ask-${t.id}`} from="me">{t.ask}</Message>,
            <Trace
              key={`trace-${t.id}`}
              className="ms-10 shrink-0"
              title="Checking the field"
              steps={STEPS.map(([id, label], i) => ({ id, label, status: (i < t.step ? "done" : i === t.step && writing ? "running" : "pending") as TraceStatus }))}
            />,
            <Message key={`answer-${t.id}`} from="assistant" name="Field helper" avatar={avatar("FH")} streaming={writing}>{t.answer || (t.stopped ? "Stopped before an answer." : "")}</Message>,
          ];
        })}
      </MessageList>
      <Composer placeholder="Ask the field helper" busy={busy} onStop={stop} onSend={send} />
    </div>
  );
}
```

### Source (components/ui/message.tsx)

```tsx
import * as React from "react";
import { ArrowDown } from "@goozz-ui/icons";
import { cn } from "@/lib/utils";
import { Button } from "./button";

export type MessageListLabels = { list: string; latest: string };
export const DEFAULT_MESSAGE_LIST_LABELS: MessageListLabels = { list: "Messages", latest: "Jump to latest" };

type MessageListProps = React.ComponentProps<"div"> & {
  /** Built-in strings (localisation). */
  labels?: Partial<MessageListLabels>;
};

/** A scrolling conversation that stays at the newest message, until the reader scrolls up. Give it a height. */
function MessageList({ className, labels, children, ...props }: MessageListProps) {
  const L = { ...DEFAULT_MESSAGE_LIST_LABELS, ...labels };
  const viewport = React.useRef<HTMLDivElement>(null);
  const content = React.useRef<HTMLDivElement>(null);
  const atEnd = React.useRef(true);
  const [away, setAway] = React.useState(false);
  const measure = () => {
    const v = viewport.current!;
    atEnd.current = v.scrollHeight - v.scrollTop - v.clientHeight <= 40;
    setAway(!atEnd.current);
  };
  React.useLayoutEffect(() => {
    const v = viewport.current!;
    const follow = () => { if (atEnd.current) v.scrollTop = v.scrollHeight; else measure(); };
    follow();
    const watch = new ResizeObserver(follow);
    watch.observe(v); // a composer that grows below takes height from the list
    watch.observe(content.current!);
    return () => watch.disconnect();
  }, []);
  return (
    <div data-slot="message-list" className={cn("gz-messages", className)} {...props}>
      <div ref={viewport} className="gz-messages__viewport" role="log" aria-label={L.list} tabIndex={0} onScroll={measure}>
        <div ref={content} className="gz-messages__content">{children}</div>
      </div>
      {away && (
        <Button
          type="button"
          size="sm"
          variant="secondary"
          className="gz-messages__latest"
          onClick={() => {
            const v = viewport.current!;
            v.focus({ preventScroll: true }); // this button goes away
            v.scrollTo({ top: v.scrollHeight, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
          }}
        >
          <ArrowDown tint={false} strokeWidth={3} aria-hidden />
          {L.latest}
        </Button>
      )}
    </div>
  );
}

export type MessageLabels = { me: string; them: string; assistant: string; typing: string };
export const DEFAULT_MESSAGE_LABELS: MessageLabels = { me: "You", them: "Them", assistant: "Assistant", typing: "Writing" };

type MessageProps = React.ComponentProps<"div"> & {
  from?: "me" | "them" | "assistant";
  name?: React.ReactNode;
  /** An `<Avatar size="sm">`. A grouped message hides it and keeps its place. */
  avatar?: React.ReactNode;
  time?: React.ReactNode;
  /** Same sender as the one above: no avatar or name shown, a tighter gap. */
  grouped?: boolean;
  /** Still being written. Without children it shows three dots. */
  streaming?: boolean;
  /** Built-in strings (localisation). */
  labels?: Partial<MessageLabels>;
};

function Message({ from = "them", name, avatar, time, grouped, streaming, labels, className, children, ...props }: MessageProps) {
  const L = { ...DEFAULT_MESSAGE_LABELS, ...labels };
  const shown = !grouped && from !== "me" && name != null;
  const empty = children == null || children === false || children === "";
  return (
    <div
      data-slot="message"
      data-from={from}
      data-grouped={grouped || undefined}
      data-streaming={streaming || undefined}
      aria-busy={streaming || undefined}
      className={cn("gz-message", className)}
      {...props}
    >
      {avatar && <span className="gz-message__avatar" aria-hidden>{avatar}</span>}
      <div className="gz-message__body">
        <div className="gz-message__meta">
          <span className={shown ? undefined : "gz-sr-only"}>{name ?? L[from]}</span>
          {time && <span>{time}</span>}
        </div>
        <div className="gz-message__bubble">
          {streaming && empty
            ? <span className="gz-message__typing"><svg viewBox="0 0 31 7" aria-hidden>{[3.5, 15.5, 27.5].map((x) => <circle key={x} className="gz-motion-float" cx={x} cy="3.5" r="3.5" />)}</svg><span className="gz-sr-only">{L.typing}</span></span>
            : children}
        </div>
      </div>
    </div>
  );
}

export { Message, MessageList };
export type { MessageListProps, MessageProps };
```

npm: `import { Message, MessageList, DEFAULT_MESSAGE_LIST_LABELS, DEFAULT_MESSAGE_LABELS } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
