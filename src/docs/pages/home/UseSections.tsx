import { NavIcon } from "../../site/nav-icons";
import { Suspense, useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardTitle } from "@/components/ui/card";
import { Combobox } from "@/components/ui/combobox";
import { DataTable, DataTableColumnHeader, facetFilter, type DataTableColumnDef } from "@/components/ui/data-table";
import { Field, FieldControl, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { NumberField } from "@/components/ui/number-field";
import { Switch } from "@/components/ui/switch";
import { example, GAME_COMPONENTS } from "../../content";
import { plots, statusTone, type Plot } from "../../examples/data-table-plots";
import { Link, withBase } from "../../site/router";
import { StageLoading } from "../../site/StageLoading";

/** One kind of project: words and one next step, and a live demo. Beside each other, or with `wide` the demo under the words at full width. */
function UseBlock({ id, title, text, action, more, flip, wide, flush, children }: {
  id: string; title: string; text: ReactNode; action: ReactNode; more?: ReactNode; flip?: boolean; wide?: boolean; flush?: boolean; children: ReactNode;
}) {
  return (
    <div id={id} className="home-use" data-flip={flip || undefined} data-wide={wide || undefined}>
      <div className="home-use__copy">
        <h3 className="home-use__title">{title}</h3>
        <p className="home-p">{text}</p>
        <div className="home-cta">{action}</div>
        {more}
      </div>
      <div className={flush ? "home-use__demo" : "doc-stage home-use__demo home-use__stage"}>{children}</div>
    </div>
  );
}

function PlotTable({ rows }: { rows: Plot[] }) {
  const columns = useMemo<DataTableColumnDef<Plot>[]>(() => [
    { accessorKey: "id", size: 88, meta: { title: "ID" }, header: ({ column }) => <DataTableColumnHeader column={column} title="ID" /> },
    { accessorKey: "crop", meta: { title: "Crop" }, filterFn: facetFilter as never, header: ({ column }) => <DataTableColumnHeader column={column} title="Crop" /> },
    { accessorKey: "status", meta: { title: "Status" }, filterFn: facetFilter as never, header: ({ column }) => <DataTableColumnHeader column={column} title="Status" />, cell: ({ row }) => <Badge variant={statusTone[row.original.status]}>{row.original.status}</Badge> },
    { accessorKey: "yield", meta: { title: "Yield", align: "end" }, header: ({ column }) => <DataTableColumnHeader column={column} title="Yield" /> },
  ], []);
  return <DataTable aria-label="Plots preview" columns={columns} data={rows} pin={{ left: ["id"] }} facets={[{ column: "status", title: "Status" }]} pageSizes={[5, 10]} defaultSorting={[{ id: "yield", desc: true }]} maxHeight={320} />;
}

const CROPS = [...new Set(plots.map((p) => p.crop))].filter((c) => c !== "—").map((c) => ({ value: c, label: c }));

/** A form and the table it writes to. */
function PlotDesk() {
  const [rows, setRows] = useState(plots);
  const [crop, setCrop] = useState<string | null>(null);
  const [harvest, setHarvest] = useState<number | null>(750);
  const [error, setError] = useState("");
  const add = (e: FormEvent) => {
    e.preventDefault();
    if (!crop) return setError("Choose a crop first.");
    const id = `P-${String(rows.length + 1).padStart(3, "0")}`;
    setRows([{ ...plots[0], id, crop, status: "Growing", yield: harvest ?? 0 }, ...rows]);
    setCrop(null);
    toast.success(`${id} added`, { description: `${crop}, now growing.` });
  };
  return (
    <div className="home-desk">
      <form className="gz-card" onSubmit={add} noValidate>
        <CardTitle>New plot</CardTitle>
        <Field required>
          <FieldLabel>Crop</FieldLabel>
          <FieldControl><Combobox options={CROPS} value={crop} onValueChange={(v) => { setCrop(v); setError(""); }} placeholder="Type to search" /></FieldControl>
          <FieldError>{error}</FieldError>
        </Field>
        <Field>
          <FieldLabel>Expected yield</FieldLabel>
          <FieldControl><NumberField value={harvest} onValueChange={setHarvest} min={0} max={999} step={10} /></FieldControl>
          <FieldDescription>Hold a button to go faster.</FieldDescription>
        </Field>
        <Label className="cursor-pointer"><Switch defaultChecked /> Water it at dawn</Label>
        <Button type="submit">Add plot</Button>
      </form>
      <PlotTable rows={rows} />
    </div>
  );
}

export function UseApp() {
  return (
    <UseBlock
      id="web-app" wide title="Dashboards and tools people enjoy using."
      text="Forms, tables, menus, dialogs and a full data table, all built on shadcn/ui and Radix: keyboard, screen readers and every palette included."
      action={<Button asChild><Link to="/docs/components/button"><NavIcon name="Grid3x3"/>Browse components</Link></Button>}
    >
      <PlotDesk />
    </UseBlock>
  );
}

const Village = example("block-village-hud").Component;
const KIT_LINKS: [string, string][] = [["inventory", "Inventory"], ["shop", "Shop"], ["skill-tree", "Skill tree"], ["game-map", "World map"], ["quest-log", "Quest log"], ["crafting", "Crafting"]];

export function UseGame() {
  return (
    <UseBlock
      id="web-game" flip flush title="The UI of your game, already built."
      text={<>{GAME_COMPONENTS.length} game components: inventory, cards, map, shop, quests, crafting and more. Plain data in, events out, so they fit any state or engine.</>}
      action={<Button asChild variant="reward"><Link to="/docs/game-ui"><NavIcon name="Gamepad2"/>Build game UI</Link></Button>}
      more={<p className="home-use__links">{KIT_LINKS.map(([slug, label]) => <Link key={slug} to={`/docs/components/${slug}`}>{label}</Link>)}<a href="/play/tiny-farm/">Play Tiny Farm</a><a href="/play/">All games on goozz.io/play</a></p>}
    >
      <Suspense fallback={<StageLoading />}><Village /></Suspense>
    </UseBlock>
  );
}

const PumpStation = example("demo-pump-station").Component;

/** Mounts the 3D scene only after the visitor asks: until then nothing 3D is requested, only a still of it. */
function LazyPumpStation() {
  const [on, setOn] = useState(false);
  if (on) return <div className="home-lazy__scene"><Suspense fallback={<StageLoading />}><PumpStation /></Suspense></div>;
  return (
    <div className="home-lazy">
      <img src={withBase("/media/spatial-stage.webp")} width={1920} height={1096} loading="lazy" alt="A pump in 3D with a gauge, buttons and a detail panel mounted on it, all from Goozz Spatial" />
      <Button size="lg" variant="reward" onClick={() => setOn(true)}><NavIcon name="Play" />Start the 3D demo</Button>
    </div>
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

export function Use3d() {
  return (
    <div className="home-spatial">
      <UseBlock
        id="web-3d" wide flush title="Working panels in 3D, in a headset or on a table."
        text={<>Buttons, gauges, labels and panels as real meshes on React Three Fiber, from <code className="doc-inline">@goozz-ui/ui/spatial</code>. They drop into your three.js r159+ scene, and 2D apps never download three.js.</>}
        action={<Button asChild variant="reward"><Link to="/docs/spatial"><NavIcon name="Globe"/>Read the Spatial docs</Link></Button>}
      >
        <LazyPumpStation />
      </UseBlock>
      <ul id="web-xr" className="home-xr" aria-label="WebXR support on this device">
        <li className="home-xr__row"><div><strong>Desktop 3D</strong><p className="home-xr__text">Mouse, touch and keyboard, orbiting the scene.</p></div><Badge variant="success">Always</Badge></li>
        <XrRow name="VR" mode="immersive-vr" text="Point at a control with the controller ray." />
        <XrRow name="AR" mode="immersive-ar" text="Tap the tabletop to place the controls." />
      </ul>
    </div>
  );
}

export function UsesSection() {
  return (
    <section id="uses" className="home-section" aria-labelledby="uses-title">
      <div className="home-section__head">
        <h2 id="uses-title" className="home-h2">Made for what you build.</h2>
        <p className="home-p">Web apps, web games, 3D scenes and AR / VR: one kit, one look, each with a live demo.</p>
      </div>
      <div className="home-uses">
        <UseApp /><UseGame /><Use3d />
      </div>
    </section>
  );
}
