import { releases, type PlayItem } from "../data/inventory";
import { ART_BASE, capsuleArt } from "../art";
import { useProgress } from "../progress";
import { PlayLink } from "../router";
import { PlayButton } from "./PlayButton";

const date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export function Shelf({ items }: { items: PlayItem[] }) {
  const progress = useProgress();
  return (
    <ul className="pl-grid pl-board" aria-label="Latest releases first">
      {items.map((item, i) => {
        const art = capsuleArt(item.id);
        const { at, genre, still } = releases[item.id];
        const collected = progress.state.collected.includes(item.id);
        return (
          <li className="pl-tile" data-category={item.category} key={item.id} data-work={item.id}>
            <PlayLink to={`/${item.id}`} className="pl-tile__link">
              <div className="pl-poster"><img src={still ? `${ART_BASE}/gallery/${item.id}.webp?v=2` : art?.src} srcSet={still ? undefined : art?.srcSet} sizes="(max-width: 659px) 48vw, 320px" alt="" loading={i < 5 ? "eager" : "lazy"} /></div>
              <div className="pl-caption">
                <span className="pl-genre">{genre}{collected && <span aria-label="Collected"> ✓</span>}</span>
                <strong>{item.title}</strong>
                <time dateTime={at}>{date.format(new Date(at))}</time>
              </div>
            </PlayLink>
            <PlayButton item={item} />
          </li>
        );
      })}
    </ul>
  );
}
