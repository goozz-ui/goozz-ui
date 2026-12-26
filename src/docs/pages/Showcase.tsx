import { Activity, Camera, Code, Coin, Droplet, FileText, Gamepad2, Globe, Heart, House, InventoryBag, Monitor, Palette, Pencil, Play, QuestScroll, Sparkles, Sprout, Terminal, Volume2, Wrench, type GoozzIcon } from "@goozz-ui/icons";
import { Button } from "@/components/ui/button";
import { PLAY_BASE } from "../../play/config";
import { LIBRARY_GROUPS, sourceUrl } from "../../play/data/inventory";
import { LIBRARY } from "../../play/data/source";
import { NavIcon } from "../site/nav-icons";
import { palettes } from "../site/PaletteButton";
import { Link } from "../site/router";
import { readyMaterials } from "./home/materials-data";

const STORE = `${PLAY_BASE}/`;
const ICONS: Record<string, GoozzIcon> = { Activity, Camera, Code, Droplet, FileText, Gamepad2, Globe, InventoryBag, Monitor, Palette, Pencil, Play, QuestScroll, Sparkles, Terminal, Volume2, Wrench };

const FEATURED: [string, string, string, string][] = [
  ["tiny-farm", "Tiny Farm", "Manage a growing village", "Gamepad2"],
  ["honeyhill", "Honeyhill", "Race a kart through the hills", "Gamepad2"],
  ["pump-station", "Pump Station", "Run a 3D control room", "Activity"],
];

const FILMS: [string, string, string][] = [
  ["launch-film", "Launch film", "37 seconds"],
  ["paper-film", "Pencil in motion", "40 seconds"],
  ["aegon-film", "Animated short", "Made with Goozz"],
];

/** What the piece looks like where a look says more than an icon: its materials, colours, letters or icons. */
function Specimen({ id, icon }: { id: string; icon: string }) {
  if (id === "materials") return <>{readyMaterials().map((m) => <i key={m.id} data-material={m.id} className="gz-badge gz-badge--primary">Aa</i>)}</>;
  if (id === "palettes") return <>{palettes.map(([id]) => <i key={id} data-palette={id} className="showcase-row__dot" />)}</>;
  if (id === "icons") return <><House size={24} /><Heart size={24} /><Coin size={24} /><Sprout size={24} /></>;
  if (id.startsWith("goozz-")) return <b data-font={id === "goozz-paper" ? "paper" : "sans"}>Aa</b>;
  const Icon = ICONS[icon] ?? Sparkles;
  return <Icon size={30} />;
}

export function Showcase() {
  return (
    <div className="showcase">
      <section className="showcase-hero">
        <h1 className="home-title">Library showcase</h1>
        <p className="home-lead">
          Explore Goozz UI from a desktop workspace to a spatial control panel. Each collection includes documentation and source code.
          Complete games, apps and films live in <a href={STORE}>Made with Goozz</a>.
        </p>
        <div className="home-cta">
          <Button asChild size="lg" variant="reward"><a href={STORE}><NavIcon name="Sparkles" />Open Made with Goozz</a></Button>
          <Button asChild size="lg" variant="outline"><Link to="/docs"><NavIcon name="FileText" />Read the docs</Link></Button>
        </div>
      </section>

      <section className="showcase-band" aria-labelledby="featured-h">
        <div className="showcase-band__head">
          <h2 id="featured-h" className="home-h2">Featured projects</h2>
        </div>
        <nav aria-label="Featured projects" className="kit-shelf">
          {FEATURED.map(([slug, title, caption, icon]) => (
            <Link key={slug} to={"/demos/" + slug} className="kit-card">
              <div className="kit-card__media">
                <img alt="" src={"/play/art/" + slug + "@2x.webp"} />
              </div>
              <div className="kit-card__body">
                <strong className="kit-card__title">
                  <span className="kit-card__icon"><NavIcon name={icon} size={18} /></span>
                  {title}
                </strong>
                <span className="kit-card__focus">{caption}</span>
              </div>
            </Link>
          ))}
        </nav>
      </section>

      <section className="showcase-band" aria-labelledby="films-h">
        <div className="showcase-band__head">
          <h2 id="films-h" className="home-h2">Watch Goozz in motion</h2>
        </div>
        <nav className="kit-shelf" aria-label="Demo films">
          {FILMS.map(([slug, title, caption]) => (
            <a key={slug} href={STORE + slug + "/"} className="kit-card">
              <div className="kit-card__media">
                <img alt="" loading="lazy" src={"/play/art/" + slug + "@2x.webp"} />
              </div>
              <div className="kit-card__body">
                <strong className="kit-card__title">
                  <span className="kit-card__icon"><NavIcon name="Play" size={16} /></span>
                  {title}
                </strong>
                <span className="kit-card__focus">{caption}</span>
              </div>
            </a>
          ))}
        </nav>
      </section>

      {LIBRARY_GROUPS.map((g) => {
        const list = LIBRARY.filter((i) => i.category === g.id);
        if (!list.length) return null;
        return (
          <section key={g.id} className="showcase-band showcase-group" aria-labelledby={`lib-${g.id}`}>
            <div className="showcase-band__head">
              <h2 className="home-h2" id={`lib-${g.id}`}>{g.title}</h2>
              <p className="home-p">{g.blurb}</p>
            </div>
            <ul className="showcase-rows">
              {list.map((i) => (
                <li key={i.id} className="showcase-row">
                  <span className="showcase-row__art" aria-hidden="true"><Specimen id={i.id} icon={i.art.icon} /></span>
                  <div className="showcase-row__body">
                    <h3 className="showcase-row__title" id={`lib-${i.id}`}>{i.title}</h3>
                    <p className="showcase-row__text">
                      {i.pitch}
                      {i.fact && <> {i.fact.split("`").map((part, k) => (k % 2 ? <code key={k} className="doc-inline">{part}</code> : part))}</>}
                    </p>
                  </div>
                  <div className="showcase-row__links">
                    <Link to={i.play.to}>{i.play.label}</Link>
                    {i.docs && <Link to={i.docs.to}>{i.docs.label}</Link>}
                    <a href={sourceUrl(i.source)} rel="noopener">Source</a>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <aside className="kit-next-dock">
        <div>
          <h2 className="kit-next-dock__title">Made something with Goozz UI?</h2>
          <p className="home-p">The store lists what lives in this repository. Tell us on GitHub if you built a game, app or film with Goozz UI.</p>
        </div>
        <div className="home-cta">
          <Button asChild><a href="https://github.com/goozz-ui/goozz-ui/issues/new/choose" rel="noopener">Share on GitHub</a></Button>
          <Button asChild variant="outline"><a href={STORE}>Browse the store</a></Button>
        </div>
      </aside>
    </div>
  );
}
