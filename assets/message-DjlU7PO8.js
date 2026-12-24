var e=`import * as React from "react";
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
  /** An \`<Avatar size="sm">\`. A grouped message hides it and keeps its place. */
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
`;export{e as default};