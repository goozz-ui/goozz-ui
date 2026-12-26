# Understory (forest exploration)

An open world to walk in: a photoreal forest valley with a misty lakeshore, an old spruce forest, a white water gorge, a beaver meadow, a slope where wolves pass at night and a summit above the clouds. Go anywhere from the first step. The forest is WebGL 2; the quest card, map, field notes and every button are Goozz Plastic.

Open Code to copy the example or Inspect to adjust the stage and appearance.

## Source

```tsx
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { ActionButton, Button, Card, ChapterTitle, Cinematic, DayClock, FrameRate, GameMap, GameShell, GameShellHud, GameShellOverlay, GameShellStage, InteractPrompt, KeyHint, Progress, QuestTracker, useGameControls, useGameShell, useInputDevice, VirtualJoystick, type MapMarker, type MapRegion, type Quest } from "@/index";
import { Check, Flag } from "@goozz-ui/icons";
import { useOptionalGoozzSound } from "@/components/ui/sound";
import { CHAPTERS } from "../understory/chapters";
import { BINDINGS, type Act } from "../understory/controls";
import type { Game, Hud } from "../understory/game";
import "../understory/style.css";

const BASE = "/play/understory/";
const EMPTY: Hud = { phase: "loading", load: 0, chapter: 0, resume: null, done: [], step: 0, prompt: null, hint: null, watching: 0, task: null, mood: "calm", minutes: 340, x: 505, z: 560, heading: 0, entries: [], caption: null, arriving: false, lamp: false, fps: 60 };
const REGIONS: MapRegion[] = [
  { id: "mist", name: "The Edge of Mist", points: [[390, 460], [560, 460], [560, 620], [240, 632], [240, 560], [390, 540]], color: "#e8c46a", radius: 30, labelAt: [470, 600] },
  { id: "old", name: "The Old Forest", points: [[410, 250], [600, 250], [600, 445], [390, 445]], color: "#5f8f63", radius: 30 },
  { id: "gorge", name: "White Water Gorge", points: [[230, 170], [385, 170], [385, 300], [230, 300]], color: "#7fb2c4", radius: 30 },
  { id: "meadow", name: "Beaver Meadow", points: [[90, 320], [235, 320], [235, 510], [90, 510]], color: "#c9a45c", radius: 30 },
  { id: "wolf", name: "Wolf Slope", points: [[245, 308], [385, 308], [385, 440], [245, 440]], color: "#7c89b8", radius: 30 },
  { id: "raven", name: "Raven Summit", points: [[240, 20], [420, 20], [420, 150], [240, 150]], color: "#b7a8cf", radius: 30 },
];

const HELP: [string | readonly string[], string][] = [[["KeyW", "KeyA", "KeyS", "KeyD"], "Walk"], [BINDINGS.run[0], "Run"], [BINDINGS.jump[0], "Jump, or climb what is in front"], [BINDINGS.crouch[0], "Crouch"], [BINDINGS.use[0], "Use, climb"], [[BINDINGS.watch[0], BINDINGS.watch[1]], "Watch closely"], [BINDINGS.lamp[0], "Lamp"], [["KeyM", "KeyJ", "KeyP"], "Map, notes, pause"]];
const HELP_TOUCH: [string, string][] = [["Pad", "Walk, or run when pushed further"], ["Drag", "Look around"], ["Jump", "Leap, or climb what is in front"], ["Crouch", "Move quietly"], ["Hold Watch", "Look closely"]];

function Walk() {
  const canvas = useRef<HTMLCanvasElement>(null), [game, setGame] = useState<Game | null>(null), [fault, setFault] = useState<string | null>(null), [open, setOpen] = useState<"map" | "notes" | "pause" | null>(null), touch = useInputDevice() === "touch";
  const sound = useOptionalGoozzSound(), [silent, setSilent] = useState(false), muted = sound?.muted ?? silent, parent = useGameShell().parent;
  const hud = useSyncExternalStore((f) => game?.on(f) ?? (() => {}), () => game?.hud ?? EMPTY, () => EMPTY);
  const covered = !!parent?.topLayerId, playing = hud.phase === "play", film = hud.phase === "film";
  const act = (a: Act, down: boolean) => { if (!down || !game) return; if (film) { if (a === "jump" || a === "use") game.skip(); } else if (a === "jump") game.jump(); else if (a === "crouch") game.duck(); else if (a === "use") game.use(); else if (a === "lamp") game.lamp(); else if (a === "map" || a === "notes" || a === "pause") setOpen(a); };
  const controls = useGameControls<Act>(BINDINGS, { enabled: (playing || film) && !open && !covered, onAction: act });
  useEffect(() => {
    let live = true, g: Game | null = null; const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, c = canvas.current;
    // the driver took the picture away (a sleeping laptop, a phone short of memory): say so instead of a black screen
    const lost = () => { if (!live) return; g?.freeze(true); setFault("The browser stopped drawing this game. Your notes are saved."); }; c?.addEventListener("webglcontextlost", lost);
    void import("../understory/game").then(async (m) => { if (!live || !canvas.current) return; g = new m.Game(canvas.current, BASE, controls); g.calm = calm; setGame(g); await g.load(calm); }).catch((e: unknown) => { console.error(e); if (live) setFault(document.createElement("canvas").getContext("webgl2") ? "The forest could not be loaded. Check the connection and try again." : "This game needs WebGL 2, which this browser does not offer."); });
    return () => { live = false; c?.removeEventListener("webglcontextlost", lost); g?.dispose(); };
  }, [controls]);
  useEffect(() => { if (game) game.touch = touch; }, [game, touch]);
  useEffect(() => { game?.sound.mute(muted); }, [game, muted]);
  useEffect(() => { game?.freeze(!!open || covered); }, [game, open, covered]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key.toLowerCase(); if (open) { if (k === "escape" || k === "m" || k === "j" || k === "p") { e.preventDefault(); e.stopPropagation(); setOpen(null); } return; } if (!playing) return; if (k === "m") setOpen("map"); else if (k === "j") setOpen("notes"); else if (k === "p") setOpen("pause"); };
    window.addEventListener("keydown", key, true); return () => window.removeEventListener("keydown", key, true);
  }, [open, playing]);
  const part = CHAPTERS[hud.chapter], goal: (typeof part.goals)[number] | undefined = part.goals[hud.step], quests = useMemo<Quest[]>(() => !goal ? [] : [{ id: part.id, title: part.name, status: "active", tracked: true, objectives: [{ id: "now", label: goal.text, current: hud.step, target: part.goals.length }] }], [part, goal, hud.step]);
  const [learned, setLearned] = useState<string | null>(null), count = hud.entries.length, known = useRef(0); useEffect(() => { const more = count > known.current; known.current = count; if (!more || !playing) return; setLearned(hud.entries[count - 1].name); const t = setTimeout(() => setLearned(null), 5200); return () => clearTimeout(t); }, [count]); // eslint-disable-line react-hooks/exhaustive-deps
  const markers = useMemo<MapMarker[]>(() => [...CHAPTERS.map((c) => ({ id: c.id, x: c.start[0], y: c.start[1], label: c.name, icon: hud.done.includes(c.id) ? <Check /> : <Flag />, subtitle: hud.done.includes(c.id) ? `${c.time}, done` : c.time })), ...(goal ? [{ id: "goal", x: goal.at[0], y: goal.at[1], label: "Goal", tracked: true, priority: 1 }] : [])], [goal, hud.done]);
  const visit = (i: number) => { setOpen(null); game?.go(i); }, { resume } = hud;
  return (
    <GameShellStage className="us-stage" label="Understory: a walk through a forest valley, from one dawn to the next">
      <canvas ref={canvas} className="us-canvas" tabIndex={-1} />
      {(fault || hud.phase === "loading") && <div className="us-load" role="status">{fault ? <Card className="us-card"><p>{fault}</p><Button onClick={() => location.reload()}>Try again</Button></Card> : <><p>Waiting for first light</p><Progress value={hud.load * 100} aria-label="Loading the valley" /></>}</div>}
      {hud.phase !== "loading" && <GameShellHud position="top-left"><FrameRate fps={hud.fps} aria-hidden /></GameShellHud>}
      {(film || hud.caption) && <Cinematic className="us-film" bars={false} caption={hud.caption} size={hud.caption === "Understory" ? "title" : "line"} onSkip={film ? () => game?.skip() : undefined} />}
      {hud.phase === "title" && <div className="us-title"><h1>Understory</h1><p>{resume === null ? "A wild valley, open from the first step" : `You were at ${CHAPTERS[resume].name}`}</p><div className="us-row">{resume !== null && <Button size="lg" variant="reward" autoFocus onClick={() => { game?.sound.start(); game?.go(resume); }}>Go on from there</Button>}<Button size="lg" variant={resume === null ? "reward" : "secondary"} autoFocus={resume === null} onClick={() => { game?.start(); }}>{resume === null ? "Start walking" : "Start from dawn"}</Button></div></div>}
      {hud.arriving && !open && <ChapterTitle key={part.id} kicker={part.time} title={part.name} />}
      {/* the quest card shows itself when something changes, then leaves the picture alone */}
      {playing && !hud.arriving && <>
        {goal && <GameShellHud className="us-quest" position="top-left" autoHide={9000} watch={hud.step + (open ?? "")}><QuestTracker quests={quests} /></GameShellHud>}
        <GameShellHud className="us-clock" position="top-right" autoHide={9000} watch={hud.step + (open ?? "")}><DayClock variant="chip" minutes={hud.minutes} day={part.id === "raven" ? 15 : 14} season="autumn" weather={part.late && hud.step >= 3 ? part.late : part.weather} size="sm" /></GameShellHud>
      </>}
      {playing && !open && <>
        <GameShellHud className="us-tools" position="bottom-right" quiet><Button size="sm" variant="secondary" onClick={() => setOpen("map")}>{touch ? "Map" : <>Map <KeyHint code="KeyM" /></>}</Button><Button size="sm" variant="secondary" onClick={() => setOpen("notes")}>{touch ? "Notes" : <>Notes <KeyHint code="KeyJ" /></>}</Button><Button size="sm" variant="secondary" onClick={() => setOpen("pause")}>{touch ? "Pause" : <>Pause <KeyHint code="KeyP" /></>}</Button></GameShellHud>
        <div className="us-foot" aria-live="polite">{hud.watching > 0 && <div className="us-watch" data-on-picture><Progress value={hud.watching * 100} aria-label={goal?.text ?? "Watching"} /><span>{hud.task ?? (hud.mood === "listening" ? "She has heard you" : "Keep her in view")}</span></div>}{hud.prompt ? <InteractPrompt code={BINDINGS.use} onClick={() => game?.use()}>{hud.prompt}</InteractPrompt> : hud.hint && <Card className="us-hint">{hud.hint}</Card>}</div>
        {learned && <Card className="us-learned" role="status"><strong>{learned}</strong><span>Added to your notes</span></Card>}
        {touch && <><div className="us-stick" data-on-picture><VirtualJoystick floating deadZone={0.08} runAt={1.5} onMove={(x, y, run) => { controls.stick(x, y); if (run) controls.press("run"); else controls.release("run"); }} /></div><div className="us-pads">{(["jump", "crouch", "lamp", "watch"] as const).map((a) => (a !== "lamp" || part.lamp) && <ActionButton key={a} variant="secondary" aria-pressed={a === "lamp" ? hud.lamp : undefined} onPress={() => controls.press(a)} onRelease={() => controls.release(a)}>{a[0].toUpperCase() + a.slice(1)}</ActionButton>)}</div></>}
      </>}
      <GameShellOverlay className="us-sheet" size={open === "map" ? "xl" : "md"} open={!!open} onOpenChange={() => setOpen(null)} title={open === "map" ? "The valley" : open === "notes" ? "Field notes" : "Paused"} onKeyDown={(e) => { if (["KeyM", "KeyJ", "KeyP"].includes(e.code)) setOpen(null); }}>
      {open === "map" && <GameMap mapWidth={640} mapHeight={640} height="min(62vh, 100dvh - 11rem, 560px)" background={<img src={BASE + "map.webp"} width={640} height={640} alt="" draggable={false} />} regions={REGIONS} markers={markers} markerActions={(m) => { const i = CHAPTERS.findIndex((c) => c.id === m.id); return i >= 0 && <Button size="sm" variant="reward" onClick={() => visit(i)}>{i === hud.chapter ? "Start over here" : "Go there"}</Button>; }} player={{ x: hud.x, y: hud.z, heading: hud.heading, label: "You" }} scale={{ perUnit: 1, unit: "m" }} defaultView={{ x: hud.x, y: hud.z }} minZoom={0.5} label="Map of the valley" />}
      {open === "notes" && (hud.entries.length ? <ul className="us-notes">{hud.entries.map((e) => <li key={e.id}><h3>{e.name}</h3>{e.latin && <em>{e.latin}</em>}<p>{e.note}</p></li>)}</ul> : <p>Nothing written yet. Prints, water and animals all leave something to read.</p>)}
      {open === "pause" && <div className="us-pause"><dl className="us-keys">{touch ? HELP_TOUCH.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>) : HELP.filter(([, v]) => v !== "Lamp" || part.lamp).map(([k, v]) => <div key={v}><dt>{[k].flat().map((c) => <KeyHint key={c} code={c} />)}</dt><dd>{v}</dd></div>)}</dl><div className="us-places"><h3>Go to</h3><div className="us-row">{CHAPTERS.map((c, i) => <Button key={c.id} size="sm" variant={i === hud.chapter ? "primary" : "secondary"} aria-current={i === hud.chapter || undefined} onClick={() => visit(i)}>{c.name}</Button>)}</div></div><p className="us-credit">Forest scans by Poly Haven (CC0). Ranger based on Microsoft Rocketbox (MIT) with moves by Quaternius (CC0) and jumps from the CMU motion capture database (mocap.cs.cmu.edu). Deer based on <a href="https://sketchfab.com/3d-models/2205809f7e61444db62640b2d02c89f3" target="_blank" rel="noreferrer">"deer_full body"</a> by zcxsad1, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>, modified. Wolf based on <a href="https://sketchfab.com/3d-models/a2d1070c390b4da0a892da3c51c2c128" target="_blank" rel="noreferrer">"Wolf Low Poly Model - Free Download"</a> by DavidFalke, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>, modified.</p><div className="us-row"><Button variant="secondary" onClick={() => (sound ? sound.setMuted(!muted) : setSilent(!muted))}>{muted ? "Sound off" : "Sound on"}</Button><Button variant="reward" onClick={() => setOpen(null)}>Resume</Button></div></div>}
      </GameShellOverlay>
    </GameShellStage>
  );
}

export default function Understory() {
  return <GameShell className="understory" layout="fill" data-material="plastic" data-palette="village"><Walk /></GameShell>;
}
```

Docs: https://www.goozz.io/demos/understory/
