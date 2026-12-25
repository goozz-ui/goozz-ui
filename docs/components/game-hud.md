# Game HUD

What stands over the picture of a game: the prompt to interact, film captions with Skip, the name of a place, and the frame rate.

Docs: https://www.goozz.io/docs/components/game-hud/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/game-hud`

### Usage

```tsx
import { ChapterTitle, Cinematic, FrameRate, InteractPrompt } from "@/components/ui/game-hud"

<GameShell>
  <GameShellStage><YourWorld /></GameShellStage>
  <GameShellHud onPicture><FrameRate /></GameShellHud>
  <GameShellHud position="top-right" onPicture autoHide={5000} watch={step}>{goal}</GameShellHud>
  <GameShellHud position="bottom" onPicture><InteractPrompt code={bindings.use} onClick={climb}>Climb</InteractPrompt></GameShellHud>
  <ChapterTitle key={chapter.id} kicker="Dawn, 06:10" title={chapter.name} />
  {film && <Cinematic caption={film.line} onSkip={endFilm} />}
</GameShell>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| InteractPrompt · code | `string \| string[]` | – | The key, and the gamepad button if there is one: ["KeyE", "Pad2"]. Pass the binding itself. On a touch screen no key is shown. |
| InteractPrompt · device | `"keyboard" \| "touch" \| "pad"` | – | Default: the device the player used last. |
| Cinematic · caption | `ReactNode` | – | The line on screen now, or null. Each new line plays its entrance and is read out by a screen reader. |
| Cinematic · size | `"line" \| "title"` | `"line"` | "title" sets the caption large, in the middle. |
| Cinematic · bars | `boolean` | `true` | The black bars of a wide picture. |
| Cinematic · onSkip | `() => void` | – | Shows the Skip button. Its word is `labels.skip`. |
| ChapterTitle · title / kicker | `ReactNode` | – | The name of the place, and the small line above it. |
| ChapterTitle · hold | `number` | `4600` | Milliseconds before it leaves by itself. 0 stays. |
| FrameRate · fps | `number` | – | Your engine's own reading. Without it the component counts the browser's frames. |
| FrameRate · unit | `string` | `"FPS"` | The word after the number. |
| useFrameRate(enabled?) | `number \| null` | – | The same count as a number. Null until the first half second has passed. |

`onPicture` on GameShellHud, or `data-on-picture` on any element, sets loose words in white with a soft dark edge, and makes ghost buttons and the joystick see-through. Cards and raised buttons keep their own face.

Cinematic and ChapterTitle fill the nearest positioned parent. Clicks pass through them.

Give ChapterTitle a `key` per chapter, so that each one plays.

### Example

```tsx
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ChapterTitle, Cinematic, FrameRate, InteractPrompt } from "@/components/ui/game-hud";
import { GameShell, GameShellHud, GameShellStage } from "@/components/ui/game-shell";

const FILM = ["The first light comes up the valley.", "Nobody has walked this path since autumn.", "Into the mist."];

export default function Demo() {
  const [line, setLine] = useState(-1);
  const [visit, setVisit] = useState(1);
  const [found, setFound] = useState(0);
  const film = line >= 0;

  useEffect(() => {
    if (!film) return;
    const t = setTimeout(() => { if (line + 1 < FILM.length) setLine(line + 1); else { setLine(-1); setVisit((n) => n + 1); } }, 2600);
    return () => clearTimeout(t);
  }, [line, film]);

  return (
    <div className="grid w-full gap-4">
      <GameShell layout="container">
        <GameShellStage label="A forest path">
          <img src={`${import.meta.env.BASE_URL}art/game/forest-path.webp`} alt="" className="absolute inset-0 size-full object-cover" />
        </GameShellStage>
        {film ? (
          <Cinematic caption={FILM[line]} size={line === FILM.length - 1 ? "title" : "line"} onSkip={() => { setLine(-1); setVisit((n) => n + 1); }} />
        ) : (
          <>
            <ChapterTitle key={visit} kicker="Dawn, 06:10" title="The old path" />
            <GameShellHud position="top" onPicture>
              <FrameRate />
            </GameShellHud>
            <GameShellHud position="top-right" onPicture autoHide={5000} watch={found}>
              <strong>Mushrooms {found} of 5</strong>
            </GameShellHud>
            <GameShellHud position="bottom" onPicture className="!justify-center">
              <InteractPrompt code={["KeyE", "Pad2"]} onClick={() => setFound((n) => (n + 1) % 6)}>Pick the mushroom</InteractPrompt>
            </GameShellHud>
          </>
        )}
      </GameShell>
      <div className="flex flex-wrap justify-center gap-3">
        <Button variant="secondary" onClick={() => setLine(0)}>Play the film</Button>
        <Button variant="secondary" disabled={film} onClick={() => setVisit((n) => n + 1)}>Arrive again</Button>
      </div>
    </div>
  );
}
```

### Source (components/ui/game-hud.tsx)

```tsx
import * as React from "react";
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
/** The name of a place as the player walks in. Give it a `key` per chapter so that each one plays. */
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
```

npm: `import { InteractPrompt, DEFAULT_CINEMATIC_LABELS, Cinematic, ChapterTitle, useFrameRate, FrameRate } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
