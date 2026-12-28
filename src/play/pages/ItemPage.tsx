import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Tags } from "../components/Tags";
import { Check, Download, ExternalLink } from "@goozz-ui/icons";
import { CodeBlock } from "@/docs/site/CodeBlock";
import { PAPER_VIDEO, releaseDate, releases, SHELVES, sourceUrl, type PlayItem } from "../data/inventory";
import { docsUrl, playUrl } from "../config";
import { PlayLink } from "../router";
import { useProgress } from "../progress";
import { useStore } from "../store";
import { Cover } from "../components/Cover";
import { LaunchVideo, isYouTubeFilm } from "../components/LaunchVideo";
import { PlayButton } from "../components/PlayButton";
import { Screenshots } from "../components/Screenshots";
import { NotFound } from "./NotFound";

function Media({ item, onFilm }: { item: PlayItem; onFilm: () => void }) {
  if (isYouTubeFilm(item.id)) return <LaunchVideo id={item.id} className="pl-video--page" />;
  if (item.id === "paper-film") {
    return (
      <video className="pl-video__file" src={PAPER_VIDEO.mp4} poster={PAPER_VIDEO.poster} width={1280} height={720} controls preload="none" playsInline onPlay={onFilm}
        aria-label={`${PAPER_VIDEO.title}: a 40-second tour of the Pencil material`} />
    );
  }
  return <Screenshots item={item} />;
}

export function ItemPage({ id }: { id: string }) {
  const { items, setQ, setShelf } = useStore();
  const progress = useProgress();
  const item = items.find((i) => i.id === id);
  const open = progress.open;
  useEffect(() => { if (item) open(item.id); }, [item?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!item) return <NotFound />;
  const shelf = SHELVES.find((s) => s.id === item.category)!;
  const more = items.filter((i) => i.category === item.category && i.id !== item.id).slice(0, 4);
  const { at, genre } = releases[id];
  const browse = (category: "all" | typeof shelf.id) => { setQ(""); setShelf(category); };
  const kind = item.category === "apps" ? "app" : item.category === "games" ? "game" : "film";
  return (
    <div className="pl-item">
      <div className="pl-item__backdrop" aria-hidden><Cover item={item} size="page" /></div>
      <div className="pl-page">
        <nav aria-label="Breadcrumb" className="pl-crumbs">
          <ol>
            <li><PlayLink to="/" onClick={() => browse("all")}>Store</PlayLink></li>
            <li><PlayLink to="/" onClick={() => browse(shelf.id)}>{shelf.title}</PlayLink></li>
            <li aria-current="page">{item.title}</li>
          </ol>
        </nav>
        <header className="pl-item__title">
          <h1 className="pl-h1">{item.title}</h1>
          {progress.state.collected.includes(id) && (
            <PlayLink to="/collection"><Check size={16} tint={false} aria-hidden /> In your collection</PlayLink>
          )}
        </header>
        <div className="pl-item__layout">
          <Media item={item} onFilm={progress.video} />
          <section className="pl-summary" aria-label="Overview">
            <Cover item={item} size="thumb" eager />
            <p>{item.pitch}</p>
            <dl>
              <dt>Release date</dt><dd><time dateTime={at}>{releaseDate.format(new Date(at))}</time></dd>
              <dt>Genre</dt><dd>{genre}</dd>
              <dt>Platform</dt><dd>{item.game ? "Web browser" : isYouTubeFilm(id) ? "YouTube" : "Goozz Play"}</dd>
            </dl>
            <Tags tags={item.tags} label="Tags" />
          </section>
          {item.game && (
            <div className="pl-launch">
              <strong>{item.play.label} {item.title}</strong>
              <div><span>Free</span><PlayButton item={item} variant="success" size="lg">{item.category === "apps" ? "Launch app" : "Play game"}</PlayButton></div>
            </div>
          )}
          <aside className="pl-item__side" aria-label="Downloads and links">
            {item.downloads && (
              <section>
                <h2>Free downloads</h2>
                {item.downloads.map(({ file, label }) => (
                  <Button asChild key={file} variant="secondary">
                    <a href={file} download><Download size={18} tint={false} aria-hidden />{label}</a>
                  </Button>
                ))}
                <p>{item.get.note}</p>
              </section>
            )}
            <section>
              <h2>Links</h2>
              {item.docs && <a href={docsUrl(item.docs.to)}>{item.docs.label}</a>}
              {item.external && <a href={item.external.href} rel="noopener">{item.external.label} <ExternalLink size={14} aria-hidden /></a>}
              <a href={sourceUrl(item.source)} rel="noopener">Source on GitHub <ExternalLink size={14} aria-hidden /></a>
              <a href={playUrl(`/${item.id}`)}>Permanent link</a>
            </section>
          </aside>
          <div className="pl-item__main">
            <section>
              <h2>About this {kind}</h2>
              <p>{item.description}</p>
              <ul className="pl-inside">{item.inside.map((line) => <li key={line}>{line}</li>)}</ul>
            </section>
            <section className="pl-get">
              <h2>{item.get.samples.length ? "Build with Goozz UI" : "Source and licence"}</h2>
              {!item.downloads && item.get.note && <p>{item.get.note}</p>}
              {item.get.install && <CodeBlock title="Terminal" code={item.get.install} />}
              {item.get.samples.map((s) => <CodeBlock key={s.title + s.code} title={s.title} code={s.code} />)}
              <p>{item.terms ?? "Free and open source (MIT)."} <a href={sourceUrl(item.source)} rel="noopener"><code>{item.source}</code></a></p>
            </section>
          </div>
        </div>
        {more.length > 0 && (
          <section className="pl-more" aria-labelledby="more-h">
            <h2 id="more-h">More in {shelf.title}</h2>
            <ul>{more.map((m) => (
              <li key={m.id}><PlayLink to={`/${m.id}`}><Cover item={m} size="thumb" /><span>{m.title}</span></PlayLink></li>
            ))}</ul>
          </section>
        )}
        <PlayLink className="pl-back" to="/">Back to the store</PlayLink>
      </div>
    </div>
  );
}
