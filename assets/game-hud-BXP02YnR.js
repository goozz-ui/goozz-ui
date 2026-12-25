var e=`import * as React from "react";
import { cn } from "@/lib/utils";
import type { InputDevice } from "@/lib/game-controls";
import { Button } from "./button";
import { useInputDevice } from "./game-input";
import { KeyHint } from "./key-hint";

export type InteractPromptProps = React.ComponentProps<typeof Button> & {
  /** The key, and the gamepad button if there is one: "KeyE" or ["KeyE", "Pad2"]. Pass the binding itself. */
  code?: string | readonly string[];
  /** Default: the device the player used last. */
  device?: InputDevice;
};
/** What the player can do here: "[E] Climb" with a keyboard, "[X] Climb" with a gamepad, a plain button to tap on a phone. */
export function InteractPrompt({ code = [], device, className, children, ...props }: InteractPromptProps) {
  const last = useInputDevice(), now = device ?? last;
  const key = now === "touch" ? undefined : [code].flat().find((c) => c.startsWith("Pad") === (now === "pad"));
  return <Button data-slot="interact-prompt" variant="reward" className={cn("gz-interact", className)} {...props}>{key && <KeyHint code={key} />}{children}</Button>;
}

export type CinematicLabels = { skip: string };
export const DEFAULT_CINEMATIC_LABELS: CinematicLabels = { skip: "Skip" };
export type CinematicProps = React.ComponentProps<"div"> & {
  /** The line on screen now; null for none. A new line plays its entrance. */
  caption?: React.ReactNode;
  /** "title" sets the caption as the film's title. Default "line". */
  size?: "line" | "title";
  /** The black bars of a wide picture. Default true. */
  bars?: boolean;
  /** Shows the Skip button. */
  onSkip?: () => void;
  labels?: Partial<CinematicLabels>;
};
/** The frame of a film inside a game: wide bars, captions and Skip. It fills the nearest positioned parent, and clicks pass through it. */
export function Cinematic({ caption, size = "line", bars = true, onSkip, labels, className, children, ...props }: CinematicProps) {
  const L = { ...DEFAULT_CINEMATIC_LABELS, ...labels };
  return (
    <div data-slot="cinematic" data-on-picture data-bars={bars || undefined} className={cn("gz-cinematic", className)} {...props}>
      <div aria-live="polite">
        {caption != null && caption !== "" && <p key={typeof caption === "string" ? caption : undefined} data-size={size} className="gz-cinematic__caption">{caption}</p>}
      </div>
      {children}
      {onSkip && <Button size="sm" variant="secondary" className="gz-cinematic__skip" onClick={onSkip}>{L.skip}</Button>}
    </div>
  );
}

export type ChapterTitleProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode;
  /** The small line above it: the chapter, the time, the place. */
  kicker?: React.ReactNode;
  /** Leaves by itself after this many milliseconds; 0 stays. Default 4600. */
  hold?: number;
};
/** The name of a place as the player walks in. Give it a \`key\` per chapter so that each one plays. */
export function ChapterTitle({ title, kicker, hold = 4600, className, children, style, ...props }: ChapterTitleProps) {
  return (
    <div data-slot="chapter-title" data-on-picture data-leaves={hold > 0 || undefined} role="status" className={cn("gz-chapter", className)} style={{ "--gz-hold": hold + "ms", ...style } as React.CSSProperties} {...props}>
      {kicker != null && <p className="gz-chapter__kicker">{kicker}</p>}
      <p className="gz-chapter__title">{title}</p>
      {children}
    </div>
  );
}

/** Frames drawn per second, read twice a second; null until the first reading. */
export function useFrameRate(enabled = true): number | null {
  const [fps, set] = React.useState<number | null>(null);
  React.useEffect(() => {
    if (!enabled) return;
    let frame = 0, count = 0, since = performance.now();
    const tick = (now: number) => {
      count++;
      if (now - since >= 500) { set(Math.round((count * 1000) / (now - since))); count = 0; since = now; }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [enabled]);
  return enabled ? fps : null;
}

export type FrameRateProps = React.ComponentProps<"span"> & {
  /** Your engine's own reading. Without it the component counts the browser's frames. */
  fps?: number;
  unit?: string;
};
/** The frame rate, for a corner of the picture. */
export function FrameRate({ fps, unit = "FPS", className, ...props }: FrameRateProps) {
  const counted = useFrameRate(fps === undefined);
  return <span data-slot="frame-rate" data-on-picture className={cn("gz-fps", className)} {...props}>{fps ?? counted ?? "–"} {unit}</span>;
}
`;export{e as default};