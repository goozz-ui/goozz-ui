import * as Icons from "@goozz-ui/icons";
import { capsuleArt } from "../../play/art";
import { components } from "../content";
import { ICON_COUNT } from "./home/icon-count";
import { TintSentence } from "../site/TintSentence";
import { Link } from "../site/router";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

function Picture({ id }: { id: string }) {
  const art = capsuleArt(id);
  return art && <img src={art.src} srcSet={art.srcSet} sizes="(max-width: 640px) 100vw, 280px" alt={art.alt} loading="lazy" />;
}

export function Introduction() {
  return (
    <article>
      <h1 className="doc-h1">Introduction</h1>
      <p className="doc-lead">
        Goozz UI brings tactile controls to web apps, games, simulations and immersive scenes: {components.length} React
        components built on Radix UI and Tailwind CSS v4.
      </p>
      <p className="doc-p"><Link to="/docs/installation">Install it</Link> from npm or the zero-config shadcn GitHub Registry.</p>

      <h2 className="doc-h2">What you get</h2>
      <section className="doc-row">
        <div>
          <h3 className="doc-h3">Blocks you can press</h3>
          <p>Every control has depth. Hover lifts it, and pressing sinks it into its wall with a little squash and optional procedural Web Audio sound.</p>
        </div>
        <div className="doc-row__demo"><Button>Press me</Button><Button variant="secondary">Me too</Button><Switch defaultChecked aria-label="Demo switch" /></div>
      </section>
      <section className="doc-row">
        <div>
          <h3 className="doc-h3">Games &amp; simulations</h3>
          <p>A full 2D <Link to="/docs/game-ui">Game Kit</Link> (GameShell, inventory, cards, world map, shop, quests, crafting, farming) plus Knob, Gauge, StatusIndicator and TimeSeriesChart.</p>
        </div>
        <div className="doc-row__demo"><Picture id="tiny-farm" /></div>
      </section>
      <section className="doc-row">
        <div>
          <h3 className="doc-h3">3D, VR &amp; AR</h3>
          <p>Mount physical 3D buttons, gauges, labels and panels on objects in WebGL, VR and AR scenes with <Link to="/docs/spatial">Goozz Spatial</Link>. 2D apps load no Three.js.</p>
        </div>
        <div className="doc-row__demo"><Picture id="pump-station" /></div>
      </section>
      <section className="doc-row">
        <div>
          <h3 className="doc-h3">Seven palettes &amp; five materials</h3>
          <p>Every component works in each <Link to="/docs/palettes">palette</Link>, from pure White to pure Black, and in <Link to="/docs/materials">Plastic, Liquid Glass, Paper, Pencil and Business</Link>. All text pairs pass WCAG AA, and motion respects reduced motion.</p>
        </div>
        <div className="doc-row__demo">
          {["village", "meadow", "lotus", "river", "lantern", "white", "black"].map((p) => (
            <span key={p} data-palette={p} className="gz-badge gz-badge--primary">{p}</span>
          ))}
        </div>
      </section>
      <section className="doc-row">
        <div>
          <h3 className="doc-h3">Goozz Icons</h3>
          <p>{ICON_COUNT} line icons in <code className="doc-inline">@goozz-ui/icons</code>, with lucide-react names and props and a soft tint in your palette's colours. <TintSentence /> <Link to="/docs/icons">Browse the gallery</Link>.</p>
        </div>
        <div className="doc-row__demo">
          <Icons.House size={28} /><Icons.Heart size={28} /><Icons.Coin size={28} /><Icons.Sprout size={28} /><Icons.Bell size={28} /><Icons.MapPin size={28} />
        </div>
      </section>

      <h2 className="doc-h2">How it is built</h2>
      <ul>
        <li><strong className="font-normal">Tokens</strong> in one JSON file become CSS variables: base sizes, depth, motion, and colour roles per palette.</li>
        <li><strong className="font-normal">Type</strong> is <Link to="/docs/fonts/goozz-sans">Goozz Sans</Link> by default (Plastic, Glass) and <Link to="/docs/fonts/goozz-paper">Goozz Paper</Link> in the Paper material; <Link to="/docs/materials#typeface"><code className="doc-inline">data-font</code></Link> picks one over the material.</li>
        <li><strong className="font-normal">Skins</strong> are plain classes (<code className="doc-inline">gz-button</code>, <code className="doc-inline">gz-card</code>) in one stylesheet, <code className="doc-inline">goozz.css</code>. Tailwind is optional.</li>
        <li><strong className="font-normal">Components</strong> follow shadcn/ui and Radix UI conventions, paired with optional procedural Web Audio cues via <Link to="/docs/sound">GoozzSoundProvider</Link>.</li>
        <li><strong className="font-normal">Icons</strong> are <Link to="/docs/icons">Goozz Icons</Link> (<code className="doc-inline">@goozz-ui/icons</code>): the kit's components draw with them, and your app can too. They take lucide-react's names and props, so a shadcn/ui project swaps one import line.</li>
        <li><strong className="font-normal">Goozz Spatial</strong> lives at <code className="doc-inline">@goozz-ui/ui/spatial</code> on React Three Fiber and WebXR, sharing the exact same design tokens, version and callbacks across Desktop 3D, VR and AR.</li>
        <li>The class names map one-to-one to <Link to="/docs/unity">Unity UI Toolkit (USS)</Link>, for games that share the look across web and native engines.</li>
      </ul>
      <p className="doc-note mt-6">
        Goozz UI is MIT-licensed and can be used in commercial projects. The package includes Atelier, a standalone example of how to explain a physical interaction in context. It runs locally without an AI account.
      </p>
    </article>
  );
}
