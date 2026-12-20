import { NavIcon } from "../site/nav-icons";
// The docs home: hero, product kits, uses (app, game, 3D, AR/VR), Goozz Icons, install, proof, FAQ.
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { TooltipProvider } from "@/components/ui/tooltip";
import { REGISTRY_NAMESPACE, products } from "../content";
import { AgentPromptConfigurator } from "../site/AgentPromptConfigurator";
import { BrandCta } from "../site/BrandCta";
import { CodeBlock } from "../site/CodeBlock";
import { CommunityQuest } from "../site/CommunityQuest";
import { Link } from "../site/router";
import { faq } from "./home/faq";
import { Hero } from "./home/Hero";
import { IconsSection } from "./home/IconsSection";
import { ProductVisual } from "./home/ProductVisual";
import { UsesSection } from "./home/UseSections";

export { faq };

export function Home() {
  return (
    <TooltipProvider>
      <div className="home">
        <Hero />
        <section className="home-kits-band" aria-labelledby="kits-title">
          <div className="home-section__head">
            <p className="home-kit__eyebrow">Four kits · One design system</p>
            <h2 id="kits-title" className="home-h2">Pick the kit your project needs.</h2>
            <p className="home-p">Every surface shares the same tokens, materials, palettes and accessibility guarantees.</p>
          </div>
          <ProductShelf />
        </section>
        <UsesSection />
        <IconsSection />

        <section className="home-install-band" id="install-with-ai" aria-labelledby="install-title">
          <div className="home-install-band__head">
            <p className="home-kit__eyebrow">Zero-friction setup</p>
            <h2 id="install-title" className="home-h2">Install it in one prompt.</h2>
            <p className="home-p">Paste this into Claude Code, Cursor or Copilot. Your agent picks npm, the shadcn registry or plain CSS, wires the imports and checks the build. Prefer doing it yourself? It is one command.</p>
          </div>
          <AgentPromptConfigurator className="home-install" />
          <CodeBlock className="home-install" code={`npm install @goozz-ui/ui\n# or copy the source with the shadcn CLI\nnpx shadcn@latest add ${REGISTRY_NAMESPACE}/goozz-theme ${REGISTRY_NAMESPACE}/button`} />
        </section>

        <CommunityQuest />

        <section className="home-faq" aria-labelledby="faq">
          <p className="home-kit__eyebrow">FAQ</p>
          <h2 id="faq" className="home-h2">Questions</h2>
          <Accordion type="multiple" defaultValue={["q0"]}>
            {faq.map((f, i) => (
              <AccordionItem key={f.q} value={`q${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
        <BrandCta />
      </div>
    </TooltipProvider>
  );
}

export function ProductShelf() {
  return (
    <nav className="kit-shelf kit-products" aria-label="Explore products">
      {products.map((p) => (
        <Link key={p.path} to={p.path} className="kit-card">
          <div className="kit-card__media">
            <ProductVisual slug={p.slug} />
          </div>
          <div className="kit-card__body">
            <strong className="kit-card__title">
              <span className="kit-card__icon"><NavIcon name={p.icon} size={18} /></span>
              {p.title}
              <span className="kit-card__arrow" aria-hidden="true">→</span>
            </strong>
            <span className="kit-card__focus">{p.focus}</span>
          </div>
        </Link>
      ))}
    </nav>
  );
}
