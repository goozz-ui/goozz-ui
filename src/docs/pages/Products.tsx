import { lazy, Suspense, useState } from "react";
import { Button } from "@/components/ui/button";
import { TooltipProvider } from "@/components/ui/tooltip";
import { products } from "../content";
import { Revenue } from "../examples/business";
import { CodeBlock } from "../site/CodeBlock";
import { NavIcon } from "../site/nav-icons";
import { Link } from "../site/router";
import { BusinessStudio } from "./BusinessStudio";
import { GameStudio } from "./GameStudio";
import { ProductVisual } from "./home/ProductVisual";
import { IconsSection } from "./home/IconsSection";
import { MaterialsSection } from "./home/MaterialsSection";
import { UseApp, UseGame, Use3d, UseXr } from "./home/UseSections";

const SpatialStudio = lazy(() => import("./SpatialStudio"));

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
            <p className="home-kit__eyebrow kit-eyebrow-pill"><NavIcon name={product.icon} size={16} />{product.focus}</p>
            <p className="home-lead">{product.description}</p>
            <div className="home-cta">
              <Button asChild size="lg"><a href="#try"><NavIcon name="Play" />{business ? "Try the workspace" : "Try " + product.title}</a></Button>
              <Button asChild size="lg" variant="outline"><Link to={product.docs}><NavIcon name="FileText" />Read the docs</Link></Button>
            </div>
          </div>
          {business ? (
            <Revenue />
          ) : (
            <div className="kit-cover-frame">
              <ProductVisual slug={product.slug} />
            </div>
          )}
        </section>

        <section id="try" className="home-section kit-try-section">
          <div className="home-section__head">
            <p className="home-kit__eyebrow">{business ? "Interactive workspace" : "Live demo"}</p>
            <h2 className="home-h2">{business ? "Business Studio" : product.demo}</h2>
          </div>
          <div className="home-uses">
            {business ? <BusinessStudio /> : path === "/core-ui" ? <UseApp /> : path === "/game-kit" ? <UseGame /> : <><Use3d /><UseXr /></>}
          </div>
        </section>

        {path === "/game-kit" && <GameStudio />}

        {path === "/3d-kit" && (
          <section id="spatial-studio" className="home-section kit-panel">
            <div className="home-section__head">
              <p className="home-kit__eyebrow">3D / WebXR Builder</p>
              <h2 className="home-h2">Spatial Studio</h2>
              <p className="home-p">Assemble a spatial panel, test controller rays or tabletop AR, and export ready-to-run React Three Fiber code.</p>
            </div>
            <Button onClick={() => setOpen(!open)} aria-expanded={open}>{open ? "Close studio" : "Open Spatial Studio"}</Button>
            {open && <div className="mt-6"><Suspense fallback={<p>Loading 3D controls…</p>}><SpatialStudio /></Suspense></div>}
          </section>
        )}

        {business && (
          <section className="home-section kit-panel">
            <div className="home-section__head">
              <p className="home-kit__eyebrow">Drop-in preset</p>
              <h2 className="home-h2">Use the Business preset</h2>
              <p className="home-p">Load the styles and fonts once. Apply this preset to one workspace to keep the rest of your app unchanged.</p>
            </div>
            <CodeBlock
              title="Workspace.tsx"
              code={`import { GoozzProvider } from "@goozz-ui/ui";
import "@goozz-ui/ui/styles.css";
import "@goozz-ui/ui/fonts.css";

<GoozzProvider material="business" data-font="sans" palette="river">
  {/* Your workspace */}
</GoozzProvider>`}
            />
            <div className="home-use__links mt-4">
              <Link to="/docs/components/dashboard"><NavIcon name="LayoutDashboard" size={16} /> Dashboard</Link>
              <Link to="/docs/components/data-table"><NavIcon name="Table" size={16} /> Data table</Link>
              <Link to="/docs/components/app-shell"><NavIcon name="PanelLeft" size={16} /> App shell</Link>
            </div>
          </section>
        )}

        {path === "/core-ui" && <><MaterialsSection /><IconsSection /></>}

        <aside className="kit-next-dock">
          <div>
            <p className="home-kit__eyebrow">Next step</p>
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
