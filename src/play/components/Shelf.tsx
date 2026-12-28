import type { PlayItem } from "../data/inventory";
import { ART_BASE, capsuleArt } from "../art";
import { useProgress } from "../progress";
import { PlayLink } from "../router";
import { PlayButton } from "./PlayButton";

// Full-bleed stills avoid cropping the headlines on the wider store covers.
const gallery: Record<string, boolean> = {
  "guong-nuoc": false,
  "last-vesper": true,
  "mochi-moon": false,
  "ben-gio": false,
  "duck-siege": true,
  "memory-match": true,
  "understory": true,
  "pump-station": true,
  "bop-the-mole": true,
  "honeyhill": true,
  "paper-film": true,
  "tiny-farm": true,
  "aegon-film": true,
  "bloomguard": true,
  "launch-film": true,
};

export function Shelf({ items }: { items: PlayItem[] }) {
  const progress = useProgress();
  const order = Object.keys(gallery);
  const rank = (id: string) => order.includes(id) ? order.indexOf(id) : order.length;
  return (
    <ul className="pl-grid pl-board" aria-label="Browse works">
      {[...items].sort((a, b) => rank(a.id) - rank(b.id)).map((item, i) => {
        const art = capsuleArt(item.id);
        const still = gallery[item.id];
        const collected = progress.state.collected.includes(item.id);
        return (
          <li className="pl-tile" key={item.id} data-work={item.id}>
            <PlayLink to={`/${item.id}`} className="pl-tile__link">
              <img src={still ? `${ART_BASE}/gallery/${item.id}.webp` : art?.src} srcSet={still ? undefined : art?.srcSet} sizes="(max-width: 659px) 48vw, 320px" alt="" loading={i < 5 ? "eager" : "lazy"} />
              <span>{item.title}{collected && <small>Collected</small>}</span>
            </PlayLink>
            <PlayButton item={item} />
          </li>
        );
      })}
    </ul>
  );
}
