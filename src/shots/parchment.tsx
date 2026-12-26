// Two sample screens for the Parchment material (src/styles/parchment.css): a game HUD over a world, and core components on a sheet.
import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { WeatherIcon } from "@/components/ui/day-clock";
import { GameShell, GameShellHud, GameShellStage } from "@/components/ui/game-shell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const ParchmentIsland = React.lazy(() => import("./parchment-island"));

const LINE = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const TOOLS: Record<string, React.ReactNode> = {
  "Menu": <path d="M5 8h14M5 12h14M5 16h14" />,
  "Hide controls": <><path d="M3 13c3-4.6 6-6 9-6s6 1.4 9 6c-3 4-6 5-9 5s-6-1-9-5Z" /><circle cx="12" cy="12.6" r="2.7" /><path d="M7 4.5l.7 1.5M12 3v1.7M17 4.5l-.7 1.5" /></>,
  "Take a photo": <><path d="M4 8h3.5L9 5.5h6L16.5 8H20v11H4Z" /><circle cx="12" cy="13" r="3.3" /></>,
  "Undo": <path d="M5 9h9a5 5 0 0 1 0 10h-3M8.5 5.5 5 9l3.5 3.5" />,
  "Redo": <path d="M19 9h-9a5 5 0 0 0 0 10h3M15.5 5.5 19 9l-3.5 3.5" />,
};
function Tool({ name, disabled }: { name: string; disabled?: boolean }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild><Button className="gz-button--sheet" aria-label={name} disabled={disabled}><svg viewBox="0 0 24 24" aria-hidden {...LINE}>{TOOLS[name]}</svg></Button></TooltipTrigger>
      <TooltipContent>{name}</TooltipContent>
    </Tooltip>
  );
}

/* flat gouache thumbnails: two or three colours, no outline */
const PARTS: [string, React.ReactNode][] = [
  ["House", <><path d="M8 20h32v18H8Z" fill="#dfb260" /><path d="M4 21 14 9h20l10 12Z" fill="#b9573a" /><path d="M20 26h8v12h-8Z" fill="#7b4630" /><path d="M11 25h6v7h-6ZM31 25h6v7h-6Z" fill="#3f7a68" /></>],
  ["Tower", <><path d="M15 17h18v22H15Z" fill="#eadbbd" /><path d="M10 18 24 5l14 13Z" fill="#b9573a" /><path d="M20 29h8v10h-8Z" fill="#3f7a68" /><circle cx="24" cy="23" r="3" fill="#e2a93a" /></>],
  ["Bridge", <><path d="M3 34c6-18 36-18 42 0h-7c-5-10-23-10-28 0Z" fill="#a9764d" /><path d="M8 24V14M18 18V9M30 18V9M40 24V14" stroke="#b9573a" strokeWidth="2.6" /><path d="M7 16c10-9 24-9 34 0" fill="none" stroke="#b9573a" strokeWidth="2.6" /></>],
  ["Boat", <><path d="M3 27c8 5 34 5 42 0-4 10-9 11-21 11S7 37 3 27Z" fill="#9a6844" /><path d="M14 28c0-14 20-14 20 0Z" fill="#dfb978" /></>],
  ["Lotus", <><ellipse cx="24" cy="35" rx="19" ry="5" fill="#5f8f5b" /><path d="M24 33C12 31 9 23 10 17c7 1 12 7 14 16Zm0 0c12-2 15-10 14-16-7 1-12 7-14 16Z" fill="#e29aa3" /><path d="M24 33c-8-8-6-18 0-24 6 6 8 16 0 24Z" fill="#f0bcbf" /></>],
];
const WALLS = { Ochre: "#dcae5c", Terracotta: "#d08a6c", Rose: "#dba49b", Lime: "#ecdfc2", Jade: "#93b39a", Sky: "#9db7c4" };

export function ParchmentGame({ params }: { params: URLSearchParams }) {
  const [part, setPart] = React.useState("House");
  const [wall, setWall] = React.useState<keyof typeof WALLS>("Ochre");
  const phone = Number(params.get("w") ?? 1180) < 700;
  return (
    <GameShell className="h-full w-full" style={{ border: 0, borderRadius: 0 }}>
      <GameShellStage><React.Suspense fallback={null}><div className="absolute inset-0"><ParchmentIsland wall={WALLS[wall]} still={params.has("still")} phone={phone} /></div></React.Suspense></GameShellStage>
      <GameShellHud position="top-left" style={{ gap: 10 }}>
        <Tool name="Menu" />
        <div role="group" aria-label="Time: 9:29, morning, sunny" className="gz-clock" data-variant="chip"><WeatherIcon weather="sunny" className="gz-clock__icon" /><span className="gz-clock__chiptext" aria-hidden><span className="gz-clock__time">9:29</span><span className="gz-clock__day">Morning</span></span></div>
      </GameShellHud>
      <GameShellHud position="top-right" style={{ gap: 10 }}>{phone ? <Tool name="Undo" /> : <><Tool name="Hide controls" /><Tool name="Take a photo" /><Tool name="Undo" /><Tool name="Redo" disabled /></>}</GameShellHud>
      <GameShellHud position={phone ? "bottom" : "bottom-center"} style={phone ? { justifyContent: "center" } : undefined}>
        <div className="gz-tool-dock" role="group" aria-label="Build" style={phone ? { flexDirection: "column", gap: 4, padding: "10px 14px" } : undefined}>
          <ToggleGroup type="single" value={part} onValueChange={(v) => v && setPart(v)} aria-label="Part">
            {PARTS.map(([name, art]) => <ToggleGroupItem key={name} value={name} aria-label={name} style={phone ? { width: 58 } : undefined}><svg viewBox="0 0 48 42" aria-hidden>{art}</svg>{part === name && <span>{name}</span>}</ToggleGroupItem>)}
          </ToggleGroup>
          <Separator orientation={phone ? "horizontal" : "vertical"} style={phone ? { height: 1 } : undefined} />
          <ToggleGroup type="single" value={wall} onValueChange={(v) => v && setWall(v as keyof typeof WALLS)} aria-label="Wall colour">
            {Object.entries(WALLS).map(([name, color]) => <ToggleGroupItem key={name} value={name} aria-label={name} title={name} className="gz-swatch"><i style={{ "--swatch": color } as React.CSSProperties} /></ToggleGroupItem>)}
          </ToggleGroup>
        </div>
      </GameShellHud>
    </GameShell>
  );
}

export function ParchmentCore() {
  const [stay, setStay] = React.useState("2");
  return (
    <div className="grid h-full w-full items-center justify-center gap-10 p-8" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 380px))", background: "#c9dcd6" }}>
      <Card>
        <CardHeader><CardTitle>Lotus Pond Tea House</CardTitle><CardDescription>A quiet room over the water, with breakfast.</CardDescription></CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-1"><Label htmlFor="who">Your name</Label><Input id="who" defaultValue="Mai Nguyen" /></div>
          <div className="grid gap-1"><span>Nights</span><ToggleGroup type="single" value={stay} onValueChange={(v) => v && setStay(v)} aria-label="Nights">{["1", "2", "3", "4"].map((n) => <ToggleGroupItem key={n} value={n}>{n}</ToggleGroupItem>)}</ToggleGroup></div>
          <Separator />
          <div className="flex items-center justify-between"><Label htmlFor="boat">Pick me up by boat</Label><Switch id="boat" defaultChecked /></div>
        </CardContent>
        <CardFooter className="flex gap-2"><Button variant="primary">Book the room</Button><Button variant="ghost">Ask first</Button></CardFooter>
      </Card>
      <Card>
        <CardHeader><CardTitle>This week</CardTitle><CardDescription>Two of three errands are done.</CardDescription></CardHeader>
        <CardContent className="grid gap-4">
          <Progress value={67} aria-label="Errands done" />
          {[["Repair the lantern", "Done"], ["Order new roof tiles", "Done"], ["Paint the boat", "Today"]].map(([a, b], i) => <React.Fragment key={a}>{i > 0 && <Separator />}<div className="flex items-center justify-between"><span>{a}</span><Badge variant={b === "Today" ? "reward" : "success"}>{b}</Badge></div></React.Fragment>)}
        </CardContent>
        <CardFooter><Button variant="secondary">Add an errand</Button></CardFooter>
      </Card>
    </div>
  );
}
