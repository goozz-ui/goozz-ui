import { lazy, Suspense, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Combobox } from "@/components/ui/combobox";
import { Field, FieldControl, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NumberField } from "@/components/ui/number-field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { TooltipProvider } from "@/components/ui/tooltip";
import { products } from "../content";
import { capsuleArt, SIZES } from "../../play/art";
import { playHref } from "../../play/config";
import { ITEMS } from "../../play/data/source";
import { Revenue } from "../examples/business";
import { CodeBlock } from "../site/CodeBlock";
import { NavIcon } from "../site/nav-icons";
import { Link, withBase } from "../site/router";
import { BusinessStudio } from "./BusinessStudio";
import { ProductVisual } from "./home/ProductVisual";
import { IconsSection } from "./home/IconsSection";
import { MaterialsSection } from "./home/MaterialsSection";
import { UseApp, UseGame, Use3d } from "./home/UseSections";

const SpatialStudio = lazy(() => import("./SpatialStudio"));
const PLAYABLE_GAMES = ITEMS.filter((i) => i.category === "games");

const TEMPLATES = ["Blank", "Customer portal", "Dashboard", "Internal tool", "Landing page", "Mobile app"].map((t) => ({ value: t, label: t }));

/** The Core UI hero: the kit's own form controls, live. */
function CoreForm() {
  const [name, setName] = useState("Lotus Pond");
  const [tried, setTried] = useState(false);
  const missing = tried && !name.trim();
  return (
    <form
      className="gz-card kit-hero-form"
      aria-label="Example form"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setTried(true);
        if (name.trim()) toast.success("Project created", { description: name.trim() });
      }}
    >
      <Field required>
        <FieldLabel>Project name</FieldLabel>
        <FieldControl><Input value={name} onChange={(e) => setName(e.target.value)} autoComplete="off" /></FieldControl>
        <FieldError>{missing && "Give the project a name."}</FieldError>
      </Field>
      <Field>
        <FieldLabel>Template</FieldLabel>
        <FieldControl><Combobox options={TEMPLATES} defaultValue="Dashboard" /></FieldControl>
      </Field>
      <Field>
        <FieldLabel>Seats</FieldLabel>
        <FieldControl><NumberField defaultValue={5} min={1} max={50} /></FieldControl>
      </Field>
      <Field>
        <FieldLabel>Region</FieldLabel>
        <Select defaultValue="sgp">
          <FieldControl><SelectTrigger><SelectValue /></SelectTrigger></FieldControl>
          <SelectContent><SelectItem value="sgp">Singapore</SelectItem><SelectItem value="fra">Frankfurt</SelectItem><SelectItem value="iad">Virginia</SelectItem></SelectContent>
        </Select>
      </Field>
      <div className="kit-hero-form__foot">
        <Label className="cursor-pointer"><Switch defaultChecked /> Weekly summary</Label>
        <Button type="submit">Create project</Button>
      </div>
    </form>
  );
}

export default function Products({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const product = products.find((p) => p.path === path)!;
  const business = path === "/business";
  return (
    <TooltipProvider>
      <div className="home kit-product-page" {...(business ? { "data-material": "business", "data-font": "sans" } : {})}>
        <section className="home-hero kit-product-hero">
          <div className="home-hero__copy">
            <h1 className="home-title">{product.title}</h1>
            <p className="home-lead">{product.description}</p>
            <div className="home-cta">
              <Button asChild size="lg"><a href="#try"><NavIcon name="Play" />{business ? "Try the workspace" : "Try " + product.title}</a></Button>
              <Button asChild size="lg" variant="outline"><Link to={product.docs}><NavIcon name="FileText" />Read the docs</Link></Button>
            </div>
          </div>
          {business ? <Revenue /> : path === "/core-ui" ? <CoreForm /> : (
            <div className="kit-cover-frame">
              {path === "/3d-kit"
                ? <img src={withBase("/media/spatial-island.webp")} width={1280} height={720} alt="A small island with a house and trees, rendered in 3D by Goozz Spatial" />
                : <ProductVisual slug={product.slug} />}
            </div>
          )}
        </section>

        <section id="try" className="home-section kit-try-section">
          {business && (
            <div className="home-section__head">
              <h2 className="home-h2">Business Studio</h2>
              <p className="home-p">Pick a starter, add and change records, then take the code with you. Each starter keeps its records until you reload.</p>
            </div>
          )}
          <div className="home-uses">
            {business ? <BusinessStudio /> : path === "/core-ui" ? <UseApp /> : path === "/game-kit" ? <UseGame /> : <Use3d />}
          </div>
        </section>

        {path === "/game-kit" && (
          <section className="home-section">
            <div className="home-section__head">
              <h2 className="home-h2">Play all {PLAYABLE_GAMES.length} games</h2>
              <p className="home-p">Every game below is built with Goozz Game Kit and runs right in your browser on <a href={playHref("/")}>goozz.io/play</a>.</p>
            </div>
            <nav aria-label="Playable games" className="kit-shelf kit-products">
              {PLAYABLE_GAMES.map((g) => {
                const art = capsuleArt(g.id);
                return (
                  <a key={g.id} href={playHref("/" + g.id)} className="kit-card">
                    {art && (
                      <div className="kit-card__media">
                        <img src={art.src} srcSet={art.srcSet} sizes={SIZES.tile} alt="" loading="lazy" />
                      </div>
                    )}
                    <div className="kit-card__body">
                      <strong className="kit-card__title">
                        <span className="kit-card__icon"><NavIcon name={g.art.icon} size={18} /></span>
                        {g.title}
                      </strong>
                      <span className="kit-card__focus">{g.tagline}</span>
                    </div>
                  </a>
                );
              })}
            </nav>
          </section>
        )}

        {path === "/3d-kit" && (
          <section id="spatial-studio" className="home-section kit-panel">
            <div className="kit-panel__row">
              <div>
                <h2 className="home-h2">Spatial Studio</h2>
                <p className="home-p">Assemble a spatial panel, test controller rays or tabletop AR, and export ready-to-run React Three Fiber code.</p>
              </div>
              <Button size="lg" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? "Close studio" : "Open Spatial Studio"}</Button>
            </div>
            {open && <div className="mt-6"><Suspense fallback={<p>Loading 3D controls…</p>}><SpatialStudio /></Suspense></div>}
          </section>
        )}

        {business && (
          <section className="home-section kit-panel home-use">
            <div className="home-use__copy">
              <h2 className="home-h2">Use the Business preset</h2>
              <p className="home-p">Load the styles and fonts once. Apply this preset to one workspace to keep the rest of your app unchanged.</p>
              <div className="home-use__links">
                <Link to="/docs/components/dashboard"><NavIcon name="LayoutDashboard" size={16} /> Dashboard</Link>
                <Link to="/docs/components/data-table"><NavIcon name="Table" size={16} /> Data table</Link>
                <Link to="/docs/components/app-shell"><NavIcon name="PanelLeft" size={16} /> App shell</Link>
              </div>
            </div>
            <CodeBlock
              title="Workspace.tsx"
              code={`import { GoozzProvider } from "@goozz-ui/ui";
import "@goozz-ui/ui/styles.css";
import "@goozz-ui/ui/fonts.css";

<GoozzProvider material="business" data-font="sans">
  {/* Your workspace */}
</GoozzProvider>`}
            />
          </section>
        )}

        {path === "/core-ui" && <><MaterialsSection /><IconsSection /></>}

        <aside className="kit-next-dock">
          <div>
            <h2 className="kit-next-dock__title">Ready to build with {product.title}?</h2>
          </div>
          <div className="home-cta">
            <Button asChild><Link to={product.next}><NavIcon name={product.icon} />{product.action}</Link></Button>
            <Button asChild variant="outline"><Link to="/showcase"><NavIcon name="Sparkles" />Explore the showcase</Link></Button>
          </div>
        </aside>
      </div>
    </TooltipProvider>
  );
}
