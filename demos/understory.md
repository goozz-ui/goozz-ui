# Understory (forest exploration)

A walk through a photoreal forest valley, from one dawn to the next, in five levels: a misty lakeshore, an old spruce forest, a white water gorge, a beaver meadow in the rain, a night with wolves and a summit above the clouds. The forest is WebGL 2; the quest card, map, field notes and every button are Goozz Plastic.

Open Code to copy the example or Inspect to adjust the stage and appearance.

## Source

```tsx
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type PointerEvent, type ReactNode } from "react";
import { Button, Card, DayClock, GameMap, GameShell, GameShellStage, Progress, QuestTracker, useGameShell, type MapMarker, type MapRegion, type Quest } from "@/index";
import { useOptionalGoozzSound } from "@/components/ui/sound";
import { CHAPTERS, FOUND } from "../understory/chapters";
import type { Game, Hud } from "../understory/game";
import "../understory/style.css";

const BASE = "/play/understory/";
const EMPTY: Hud = { phase: "loading", load: 0, chapter: 0, far: 0, step: 0, prompt: null, hint: null, watching: 0, task: null, mood: "calm", minutes: 340, x: 505, z: 560, heading: 0, entries: [], caption: null, arriving: false, lamp: false, fps: 60 };
const REGIONS: MapRegion[] = [
  { id: "mist", name: "The Edge of Mist", points: [[390, 460], [560, 460], [560, 620], [240, 632], [240, 560], [390, 540]], color: "#e8c46a", radius: 30, labelAt: [470, 600] },
  { id: "old", name: "The Old Forest", points: [[410, 250], [600, 250], [600, 445], [390, 445]], color: "#5f8f63", radius: 30 },
  { id: "gorge", name: "White Water Gorge", points: [[230, 170], [385, 170], [385, 300], [230, 300]], color: "#7fb2c4", radius: 30 },
  { id: "meadow", name: "Beaver Meadow", points: [[90, 320], [235, 320], [235, 510], [90, 510]], color: "#c9a45c", radius: 30 },
  { id: "wolf", name: "Wolf Slope", points: [[245, 308], [385, 308], [385, 440], [245, 440]], color: "#7c89b8", radius: 30 },
  { id: "raven", name: "Raven Summit", points: [[240, 20], [420, 20], [420, 150], [240, 150]], color: "#b7a8cf", radius: 30 },
];

function Stick({ game }: { game: Game }) {
  const [at, move] = useState<{ x: number; y: number } | null>(null), id = useRef(-1), from = useRef({ x: 0, y: 0 });
  const set = (x: number, y: number) => { const l = Math.hypot(x, y), k = l > 46 ? 46 / l : 1; game.stick = { x: (x * k) / 46, y: (y * k) / 46 }; game.stickRun = l > 74; move({ x: x * k, y: y * k }); };
  const end = (e: PointerEvent) => { if (e.pointerId !== id.current) return; id.current = -1; game.stick = { x: 0, y: 0 }; game.stickRun = false; move(null); };
  return <div className="us-stick" aria-hidden onPointerDown={(e) => { id.current = e.pointerId; from.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); set(0, 0); }} onPointerMove={(e) => { if (e.pointerId === id.current) set(e.clientX - from.current.x, e.clientY - from.current.y); }} onPointerUp={end} onPointerCancel={end}><i style={{ transform: `translate(${at?.x ?? 0}px,${at?.y ?? 0}px)` }} /></div>;
}

function Sheet({ title, onClose, children, wide }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null); useEffect(() => { ref.current?.focus(); }, []);
  return <div className="us-veil" onPointerDown={(e) => { if (e.target === e.currentTarget) onClose(); }}><Card ref={ref} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} className="us-sheet" data-wide={wide || undefined}><header><h2>{title}</h2><Button size="sm" variant="secondary" onClick={onClose}>Close</Button></header>{children}</Card></div>;
}

function Walk() {
  const canvas = useRef<HTMLCanvasElement>(null), [game, setGame] = useState<Game | null>(null), [fault, setFault] = useState<string | null>(null), [open, setOpen] = useState<"map" | "notes" | "pause" | null>(null), [touch, setTouch] = useState(false);
  const sound = useOptionalGoozzSound(), [silent, setSilent] = useState(false), muted = sound?.muted ?? silent, parent = useGameShell().parent;
  const hud = useSyncExternalStore((f) => game?.on(f) ?? (() => {}), () => game?.hud ?? EMPTY, () => EMPTY);
  useEffect(() => {
    let live = true, g: Game | null = null; const calm = matchMedia("(prefers-reduced-motion: reduce)").matches; setTouch(matchMedia("(pointer: coarse)").matches);
    void import("../understory/game").then(async (m) => { if (!live || !canvas.current) return; g = new m.Game(canvas.current, BASE); g.calm = calm; g.touch = matchMedia("(pointer: coarse)").matches; setGame(g); await g.load(calm); }).catch((e: unknown) => { console.error(e); if (live) setFault(document.createElement("canvas").getContext("webgl2") ? "The forest could not be loaded. Check the connection and try again." : "This game needs WebGL 2, which this browser does not offer."); });
    return () => { live = false; g?.dispose(); };
  }, []);
  useEffect(() => { game?.sound.mute(muted); }, [game, muted]);
  const covered = !!parent?.topLayerId, playing = hud.phase === "play"; useEffect(() => { game?.freeze(!!open || covered); }, [game, open, covered]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key.toLowerCase(); if (open) { if (k === "escape" || k === "m" || k === "j" || k === "p") { e.preventDefault(); e.stopPropagation(); setOpen(null); } return; } if (!playing) return; if (k === "m") setOpen("map"); else if (k === "j") setOpen("notes"); else if (k === "p") setOpen("pause"); };
    window.addEventListener("keydown", key, true); return () => window.removeEventListener("keydown", key, true);
  }, [open, playing]);
  // the quest card shows itself when something changes, then leaves the picture alone
  const [fresh, setFresh] = useState(true); useEffect(() => { setFresh(true); const t = setTimeout(() => setFresh(false), 9000); return () => clearTimeout(t); }, [hud.arriving, hud.step, hud.phase, open]);
  const part = CHAPTERS[hud.chapter], goal = part.goals[hud.step], quests = useMemo<Quest[]>(() => [{ id: part.id, title: part.name, status: "active", tracked: true, objectives: [{ id: "now", label: part.goals[hud.step].text, current: hud.step, target: part.goals.length }] }], [part, hud.step]);
  const [learned, setLearned] = useState<string | null>(null), count = hud.entries.length, known = useRef(0); useEffect(() => { const more = count > known.current; known.current = count; if (!more || !playing) return; setLearned(hud.entries[count - 1].name); const t = setTimeout(() => setLearned(null), 5200); return () => clearTimeout(t); }, [count]); // eslint-disable-line react-hooks/exhaustive-deps
  const markers = useMemo<MapMarker[]>(() => [{ id: "goal", x: goal.at[0], y: goal.at[1], label: "Goal", tracked: true }], [goal]);
  const [done, setDone] = useState(false); useEffect(() => { if (hud.phase === "end") setDone(true); else if (hud.step === 0) setDone(false); }, [hud.phase, hud.step, hud.chapter]);
  const visit = (i: number) => { setOpen(null); game?.go(i); }, next = CHAPTERS[hud.chapter + 1], found = FOUND[hud.chapter].filter((id) => hud.entries.some((e) => e.id === id)).length, resume = Math.min(hud.far, CHAPTERS.length - 1);
  const ended = hud.phase === "end", regions = REGIONS.map((r) => ({ ...r, discovered: CHAPTERS.findIndex((c) => c.id === r.id) <= Math.max(hud.chapter, hud.far) }));
  return (
    <GameShellStage className="us-stage" label="Understory: a walk through a forest valley, from one dawn to the next">
      <canvas ref={canvas} className="us-canvas" tabIndex={-1} />
      {hud.phase === "loading" && <div className="us-load" role="status">{fault ? <Card className="us-card"><p>{fault}</p><Button onClick={() => location.reload()}>Try again</Button></Card> : <><p>Waiting for first light</p><Progress value={hud.load * 100} aria-label="Loading the valley" /></>}</div>}
      {hud.phase !== "loading" && <span className="us-fps" aria-hidden>{hud.fps} FPS</span>}
      {hud.caption && <p key={hud.caption} className="us-caption" data-title={hud.caption === "Understory" || undefined}>{hud.caption}</p>}
      {hud.phase === "film" && <Button className="us-skip" size="sm" variant="secondary" onClick={() => game?.skip()}>Skip</Button>}
      {hud.phase === "title" && <div className="us-title"><h1>Understory</h1><p>{resume ? `You reached ${CHAPTERS[resume].name}` : "Level 1. The Edge of Mist"}</p><div className="us-row">{resume > 0 && <Button size="lg" variant="reward" autoFocus onClick={() => { game?.sound.start(); game?.go(resume); }}>Go on from there</Button>}<Button size="lg" variant={resume ? "secondary" : "reward"} autoFocus={!resume} onClick={() => { game?.start(); }}>{resume ? "Start from dawn" : "Start walking"}</Button></div></div>}
      {hud.arriving && !open && <div className="us-title us-arrive" role="status"><p>{part.level}, {part.time}</p><h2>{part.name}</h2></div>}
      {(playing || hud.phase === "vista") && <>
        <div className="us-quest" data-show={(fresh && playing && !done && !hud.arriving) || undefined}><QuestTracker quests={quests} /></div>
        <div className="us-clock" data-show={(fresh && playing && !hud.arriving) || undefined}><DayClock variant="chip" minutes={hud.minutes} day={part.id === "raven" ? 15 : 14} season="autumn" weather={part.late && hud.step >= 3 ? part.late : part.weather} size="sm" /></div>
      </>}
      {playing && !open && <>
        <div className="us-tools"><Button size="sm" variant="secondary" onClick={() => setOpen("map")}>{touch ? "Map" : "Map  M"}</Button><Button size="sm" variant="secondary" onClick={() => setOpen("notes")}>{touch ? "Notes" : "Notes  J"}</Button><Button size="sm" variant="secondary" onClick={() => setOpen("pause")}>{touch ? "Pause" : "Pause  P"}</Button></div>
        <div className="us-foot" aria-live="polite">{hud.watching > 0 && <div className="us-watch"><Progress value={hud.watching * 100} aria-label={goal.text} /><span>{hud.task ?? (hud.mood === "listening" ? "She has heard you" : "Keep her in view")}</span></div>}{hud.prompt ? <Button variant="reward" onClick={() => game?.use()}>{touch ? hud.prompt : <><kbd>E</kbd>{hud.prompt}</>}</Button> : hud.hint && <Card className="us-hint">{hud.hint}</Card>}</div>
        {learned && <Card className="us-learned" role="status"><strong>{learned}</strong><span>Added to your notes</span></Card>}
        {touch && game && <><Stick game={game} /><div className="us-pads"><Button variant="secondary" onClick={() => game.jump()}>Jump</Button><Button variant="secondary" onClick={() => game.duck()}>Crouch</Button>{part.lamp && <Button variant="secondary" aria-pressed={hud.lamp} onClick={() => game.lamp()}>Lamp</Button>}<Button variant="secondary" onPointerDown={() => game.hold("f", true)} onPointerUp={() => game.hold("f", false)} onPointerCancel={() => game.hold("f", false)} onPointerLeave={() => game.hold("f", false)}>Watch</Button></div></>}
      </>}
      {ended && <div className="us-end"><Card className="us-card"><h2>{part.end.title}</h2><p>{part.end.text} You wrote down {found} of {FOUND[hud.chapter].length} notes here.</p><div className="us-row">{next ? <Button variant="reward" autoFocus onClick={() => visit(hud.chapter + 1)}>On to {next.name}</Button> : <Button variant="reward" autoFocus onClick={() => game?.roam()}>Walk the valley freely</Button>}<Button variant="secondary" onClick={() => game?.again()}>Walk it again</Button>{next && <Button variant="secondary" onClick={() => game?.roam()}>Stay a while</Button>}</div></Card></div>}
      {open === "map" && <Sheet wide title="The valley" onClose={() => setOpen(null)}><GameMap mapWidth={640} mapHeight={640} height="min(62vh, 100dvh - 10rem, 560px)" background={<img src={BASE + "map.webp"} width={640} height={640} alt="" draggable={false} />} regions={regions} markers={markers} player={{ x: hud.x, y: hud.z, heading: hud.heading, label: "You" }} scale={{ perUnit: 1, unit: "m" }} defaultView={{ x: hud.x, y: hud.z }} label="Map of the valley" /></Sheet>}
      {open === "notes" && <Sheet title="Field notes" onClose={() => setOpen(null)}>{hud.entries.length ? <ul className="us-notes">{hud.entries.map((e) => <li key={e.id}><h3>{e.name}</h3>{e.latin && <em>{e.latin}</em>}<p>{e.note}</p></li>)}</ul> : <p>Nothing written yet. Prints, water and animals all leave something to read.</p>}</Sheet>}
      {open === "pause" && <Sheet title="Paused" onClose={() => setOpen(null)}><dl className="us-keys">{(touch ? [["Pad", "Walk, or run when pushed further"], ["Drag", "Look around"], ["Jump", "Leap, or climb what is in front"], ["Crouch", "Move quietly"], ["Hold Watch", "Look closely"]] : [["W A S D", "Walk"], ["Shift", "Run"], ["Space", "Jump, or climb what is in front"], ["C", "Crouch"], ["E", "Use, climb"], ["F or right mouse", "Watch closely"], ...(part.lamp ? [["L", "Lamp"]] : []), ["M, J, P", "Map, notes, pause"]]).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>{hud.far > 0 && <div className="us-places"><h3>Go to</h3><div className="us-row">{CHAPTERS.slice(0, Math.min(hud.far, CHAPTERS.length - 1) + 1).map((c, i) => <Button key={c.id} size="sm" variant={i === hud.chapter ? "primary" : "secondary"} aria-current={i === hud.chapter || undefined} onClick={() => visit(i)}>{c.name}</Button>)}</div></div>}<p className="us-credit">Forest scans by Poly Haven (CC0). Ranger based on Microsoft Rocketbox (MIT) with moves by Quaternius (CC0). Deer based on <a href="https://sketchfab.com/3d-models/2205809f7e61444db62640b2d02c89f3" target="_blank" rel="noreferrer">"deer_full body"</a> by zcxsad1, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>, modified. Wolf based on <a href="https://sketchfab.com/3d-models/a2d1070c390b4da0a892da3c51c2c128" target="_blank" rel="noreferrer">"Wolf Low Poly Model - Free Download"</a> by DavidFalke, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>, modified.</p><div className="us-row"><Button variant="secondary" onClick={() => (sound ? sound.setMuted(!muted) : setSilent(!muted))}>{muted ? "Sound off" : "Sound on"}</Button><Button variant="secondary" onClick={() => visit(hud.chapter)}>Start this level over</Button><Button variant="reward" onClick={() => setOpen(null)}>Resume</Button></div></Sheet>}
    </GameShellStage>
  );
}

export default function Understory() {
  return <GameShell className="understory" layout="fill" data-material="plastic" data-palette="village"><Walk /></GameShell>;
}
```

Docs: https://www.goozz.io/demos/understory/
