import { Activity, Camera, Code, Droplet, FileText, Gamepad2, Globe, InventoryBag, Monitor, Palette, Pencil, Play, QuestScroll, Sparkles, Terminal, Volume2, Wrench, type GoozzIcon } from "@goozz-ui/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PLAY_BASE } from "../../play/config";
import { LIBRARY_GROUPS, sourceUrl } from "../../play/data/inventory";
import { LIBRARY } from "../../play/data/source";
import { NavIcon } from "../site/nav-icons";
import { Link } from "../site/router";

const STORE = `${PLAY_BASE}/`;
const ICONS: Record<string, GoozzIcon> = { Activity, Camera, Code, Droplet, FileText, Gamepad2, Globe, InventoryBag, Monitor, Palette, Pencil, Play, QuestScroll, Sparkles, Terminal, Volume2, Wrench };

const FEATURED: [string, string, string, string][] = [
  ["tiny-farm", "Tiny Farm", "Manage a growing village", "Gamepad2"],
  ["honeyhill", "Honeyhill", "Race a kart through the hills", "Gamepad2"],
  ["pump-station", "Pump Station", "Run a 3D control room", "Activity"],
];

const FILMS: [string, string, string][] = [
  ["launch-film", "Launch film", "37 seconds"],
  ["paper-film", "Paper in motion", "40 seconds"],
  ["aegon-film", "Animated short", "Made with Goozz"],
];

export function Showcase() {
  return (
    <div className="showcase">
      <section className="showcase-hero">
        <h1 className="home-title">Library showcase</h1>
        <p className="home-kit__eyebrow kit-eyebrow-pill"><NavIcon name="Sparkles" size={16} /> Built with Goozz UI</p>
        <p className="home-lead">
          Explore Goozz UI from a desktop workspace to a spatial control panel. Each collection includes documentation and source code.
          Complete games, apps and films live in <a href={STORE}>Made with Goozz</a>; interactive scenes live in the <Link to="/playground">Playground</Link>.
        </p>
        <div className="home-cta">
          <Button asChild size="lg" variant="reward"><a href={STORE}><NavIcon name="Sparkles" />Open Made with Goozz</a></Button>
          <Button asChild size="lg" variant="outline"><Link to="/playground"><NavIcon name="Play" />Open the Playground</Link></Button>
        </div>
      </section>

      <section className="showcase-band" aria-labelledby="featured-h">
        <div className="showcase-band__head">
          <p className="home-kit__eyebrow">Playable demos</p>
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
                  <span className="kit-card__arrow" aria-hidden="true">→</span>
                </strong>
                <span className="kit-card__focus">{caption}</span>
              </div>
            </Link>
          ))}
        </nav>
      </section>

      <section className="showcase-band" aria-labelledby="films-h">
        <div className="showcase-band__head">
          <p className="home-kit__eyebrow">Short films</p>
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
                  <span className="kit-card__arrow" aria-hidden="true">↗</span>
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
          <section key={g.id} className="showcase-band" aria-labelledby={`lib-${g.id}`}>
            <div className="showcase-band__head">
              <h2 className="home-h2" id={`lib-${g.id}`}>{g.title}</h2>
              <p className="home-p">{g.blurb}</p>
            </div>
            <ul className="showcase-grid">
              {list.map((i) => {
                const Icon = ICONS[i.art.icon] ?? Sparkles;
                return (
                  <li key={i.id}>
                    <Card className="showcase-card">
                      <CardContent className="showcase-card__body">
                        <div className="showcase-card__head">
                          <span className="showcase-card__icon" aria-hidden="true"><Icon size={22} /></span>
                          <div className="showcase-card__meta">
                            <h3 className="showcase-card__title" id={`lib-${i.id}`}>{i.title}</h3>
                            <Badge variant="outline" className="showcase-card__badge">{i.tagline}</Badge>
                          </div>
                        </div>
                        <p className="showcase-card__text">
                          {i.pitch}
                          {i.fact && <> {i.fact.split("`").map((part, k) => (k % 2 ? <code key={k} className="doc-inline">{part}</code> : part))}</>}
                        </p>
                        <div className="showcase-card__links">
                          <Link className="showcase-pill-link showcase-pill-link--primary" to={i.play.to}>{i.play.label} →</Link>
                          {i.docs && <Link className="showcase-pill-link" to={i.docs.to}>{i.docs.label}</Link>}
                          <a className="showcase-pill-link showcase-pill-link--muted" href={sourceUrl(i.source)} rel="noopener">Source</a>
                        </div>
                      </CardContent>
                    </Card>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}

      <aside className="kit-next-dock">
        <div>
          <p className="home-kit__eyebrow">Community</p>
          <h2 className="kit-next-dock__title">Made something with Goozz UI?</h2>
          <p className="home-p m-0">The store lists what lives in this repository. Tell us on GitHub if you built a game, app or film with Goozz UI.</p>
        </div>
        <div className="home-cta">
          <Button asChild><a href="https://github.com/goozz-ui/goozz-ui/issues/new/choose" rel="noopener">Share on GitHub →</a></Button>
          <Button asChild variant="outline"><a href={STORE}>Visit {PLAY_BASE}</a></Button>
        </div>
      </aside>
    </div>
  );
}
