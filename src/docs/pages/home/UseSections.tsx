import { NavIcon } from "../../site/nav-icons";
import { Suspense, useEffect, useMemo, useState, type ComponentType, type ReactNode } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable, DataTableColumnHeader, facetFilter, type DataTableColumnDef } from "@/components/ui/data-table";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Lantern, Teapot } from "@/docs/art/game";
import { example, GAME_COMPONENTS } from "../../content";
import { plots, statusTone, type Plot } from "../../examples/data-table-plots";
import { Link } from "../../site/router";
import { StageLoading } from "../../site/StageLoading";

/** One kind of project: words and one next step on one side, a live demo on the other. */
function UseBlock({ id, eyebrow, title, text, action, more, flip, flush, children }: {
  id: string; eyebrow: string; title: string; text: ReactNode; action: ReactNode; more?: ReactNode; flip?: boolean; flush?: boolean; children: ReactNode;
}) {
  return (
    <div id={id} className="home-use" data-flip={flip || undefined}>
      <div className="home-use__copy">
        <p className="home-kit__eyebrow">{eyebrow}</p>
        <h3 className="home-use__title">{title}</h3>
        <p className="home-p">{text}</p>
        <div className="home-cta">{action}</div>
        {more}
      </div>
      <div className={flush ? "home-use__demo" : "doc-stage home-use__demo home-use__stage"}>{children}</div>
    </div>
  );
}

function MiniTable() {
  const columns = useMemo<DataTableColumnDef<Plot>[]>(() => [
    { accessorKey: "id", size: 88, meta: { title: "ID" }, header: ({ column }) => <DataTableColumnHeader column={column} title="ID" /> },
    { accessorKey: "crop", meta: { title: "Crop" }, filterFn: facetFilter as never, header: ({ column }) => <DataTableColumnHeader column={column} title="Crop" /> },
    { accessorKey: "status", meta: { title: "Status" }, filterFn: facetFilter as never, header: ({ column }) => <DataTableColumnHeader column={column} title="Status" />, cell: ({ row }) => <Badge variant={statusTone[row.original.status]}>{row.original.status}</Badge> },
    { accessorKey: "yield", meta: { title: "Yield", align: "end" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Yield" /> },
  ], []);
  return <DataTable aria-label="Plots preview" columns={columns} data={plots} pin={{ left: ["id"] }} facets={[{ column: "status", title: "Status" }]} pageSizes={[5, 10]} defaultSorting={[{ id: "yield", desc: true }]} maxHeight={320} />;
}

export function UseApp() {
  return (
    <UseBlock
      id="web-app" eyebrow="Web application" title="Dashboards and tools people enjoy using."
      text="Forms, tables, menus, dialogs and a full data table, all built on shadcn/ui and Radix: keyboard, screen readers and every palette included."
      action={<Button asChild><Link to="/docs/components/button"><NavIcon name="Grid3x3"/>Browse components</Link></Button>}
    >
      <div className="home-use__stack">
        <Card>
          <CardHeader><CardTitle>Settings</CardTitle><CardDescription>Switches, slider and a press.</CardDescription></CardHeader>
          <Label className="cursor-pointer"><Switch defaultChecked /> Music</Label>
          <div className="grid gap-1"><Label>Volume</Label><Slider defaultValue={[60]} aria-label="Volume" /></div>
          <div><Button onClick={() => toast.success("Harvested!", { description: "+120 coins, +8 XP" })}>Harvest</Button></div>
        </Card>
        <MiniTable />
      </div>
    </UseBlock>
  );
}

const Village = example("block-village-hud").Component;
const KIT_LINKS: [string, string][] = [["inventory", "Inventory"], ["shop", "Shop"], ["skill-tree", "Skill tree"], ["game-map", "World map"], ["quest-log", "Quest log"], ["crafting", "Crafting"]];

export function UseGame() {
  return (
    <UseBlock
      id="web-game" eyebrow="Web game" flip flush title="The UI of your game, already built."
      text={<>{GAME_COMPONENTS.length} game components: inventory, cards, map, shop, quests, crafting and more. Plain data in, events out, so they fit any state or engine.</>}
      action={<Button asChild variant="reward"><Link to="/docs/game-ui"><NavIcon name="Gamepad2"/>Build game UI</Link></Button>}
      more={<p className="home-use__links">{KIT_LINKS.map(([slug, label]) => <Link key={slug} to={`/docs/components/${slug}`}>{label}</Link>)}<a href="/play/tiny-farm/">Play Tiny Farm</a><a href="/play/">All games on goozz.io/play →</a></p>}
    >
      <Suspense fallback={<StageLoading />}><Village /></Suspense>
    </UseBlock>
  );
}

const PumpStation = example("demo-pump-station").Component;

/** Mounts a heavy lazy stage only after the visitor asks: until then nothing 3D is requested. */
function LazyStage({ Stage, label }: { Stage: ComponentType; label: string }) {
  const [on, setOn] = useState(false);
  if (on) return <Suspense fallback={<StageLoading />}><Stage /></Suspense>;
  return (
    <div className="home-lazy">
      <div className="home-lazy__art" aria-hidden="true"><Lantern /><Teapot /></div>
      <Button variant="reward" onClick={() => setOn(true)}>{label}</Button>
    </div>
  );
}

export function Use3d() {
  return (
    <UseBlock
      id="web-3d" eyebrow="3D" title="Turn a 3D surface into a working panel."
      text={<>Buttons, gauges, labels and panels as real meshes on React Three Fiber, from <code className="doc-inline">@goozz-ui/ui/spatial</code>. Works with three.js r159+ and drops into your existing scene. 2D apps never download three.js.</>}
      action={<Button asChild variant="reward"><Link to="/demos/pump-station"><NavIcon name="Activity"/>Open the Pump Station</Link></Button>}
      more={<p className="home-use__links"><Link to="/docs/spatial">Goozz Spatial docs</Link><Link to="/docs/installation#spatial">Install Spatial</Link></p>}
    >
      <LazyStage Stage={PumpStation} label="Start the 3D demo" />
    </UseBlock>
  );
}

type Support = "checking" | "yes" | "no";
function useXrSupport(mode: "immersive-vr" | "immersive-ar"): Support {
  const [s, setS] = useState<Support>("checking");
  useEffect(() => {
    let live = true;
    const xr = (navigator as Navigator & { xr?: { isSessionSupported(m: string): Promise<boolean> } }).xr;
    if (!xr) { setS("no"); return; }
    xr.isSessionSupported(mode).then((ok) => live && setS(ok ? "yes" : "no"), () => live && setS("no"));
    return () => { live = false; };
  }, [mode]);
  return s;
}

function XrRow({ name, mode, text }: { name: string; mode: "immersive-vr" | "immersive-ar"; text: string }) {
  const s = useXrSupport(mode);
  return (
    <li className="home-xr__row">
      <div><strong>{name}</strong><p className="home-xr__text">{text}</p></div>
      <Badge variant={s === "yes" ? "success" : "outline"}>{s === "yes" ? "On this device" : s === "no" ? "Not on this device" : "Checking…"}</Badge>
    </li>
  );
}

export function UseXr() {
  return (
    <UseBlock
      id="web-xr" eyebrow="AR / VR" flip title="The same controls, in a headset or on a table."
      text="One input model drives Desktop 3D, VR controller rays and AR placement, with keyboard and screen reader mirrors. This panel asks your browser what it can do."
      action={<Button asChild variant="reward"><Link to="/demos/pump-station"><NavIcon name="Globe"/>Try VR and AR modes</Link></Button>}
    >
      <ul className="home-xr" aria-label="WebXR support on this device">
        <XrRow name="VR" mode="immersive-vr" text="Point at a control with the controller ray." />
        <XrRow name="AR" mode="immersive-ar" text="Tap the tabletop to place the controls." />
        <li className="home-xr__row"><div><strong>Desktop 3D</strong><p className="home-xr__text">Mouse and touch, orbit around the scene.</p></div><Badge variant="success">Always</Badge></li>
      </ul>
    </UseBlock>
  );
}

export function UsesSection() {
  return (
    <section id="uses" className="home-section" aria-labelledby="uses-title">
      <div className="home-section__head">
        <p className="home-kit__eyebrow">Uses</p>
        <h2 id="uses-title" className="home-h2">Made for what you build.</h2>
        <p className="home-p">Web apps, web games, 3D scenes and AR / VR: one kit, one look, each with a live demo.</p>
      </div>
      <div className="home-uses">
        <UseApp /><UseGame /><Use3d /><UseXr />
      </div>
    </section>
  );
}
