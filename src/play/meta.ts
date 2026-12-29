// Titles and descriptions of the store's pages (client navigation and the prerender read the same function).
import type { PlayItem } from "./data/inventory";
import { releases, LAUNCH_VIDEO, PAPER_VIDEO, AEGON_VIDEO } from "./data/inventory";
import { DOCS_ORIGIN, playFileUrl, playUrl } from "./config";

export function playCard(item?: PlayItem) {
  return item
    ? { image: playFileUrl(`og/${item.id}.jpg`), alt: `${item.title} — ${item.tagline} · Goozz Play` }
    : { image: `${DOCS_ORIGIN}/og.png`, alt: "Goozz UI components for React and shadcn/ui" };
}

export function playEntity(item: PlayItem) {
  const release = releases[item.id];
  const game = item.category === "games";
  return {
    "@context": "https://schema.org",
    "@type": game ? "VideoGame" : item.category === "apps" ? "WebApplication" : "WebPage",
    name: item.title, description: item.description, url: playUrl(`/${item.id}`),
    image: playCard(item).image, keywords: item.tags, isAccessibleForFree: true,
    isPartOf: { "@type": "CollectionPage", name: "Goozz Play", url: playUrl() },
    ...(item.terms ? {} : { license: "https://opensource.org/licenses/MIT" }),
    ...(item.game ? {
      datePublished: release.at, genre: release.genre, operatingSystem: "Any",
      ...(item.downloads ? { downloadUrl: item.downloads.map(d => new URL(d.file, DOCS_ORIGIN).href) } : {}),
      ...(game ? { gamePlatform: "Web browser" } : { browserRequirements: "JavaScript enabled" }),
      potentialAction: { "@type": game ? "PlayAction" : "UseAction", target: playUrl(item.play.to) },
    } : {}),
  };
}


function filmLd(i: PlayItem) {
  // VideoObject only with data we hold: the title and the summary, the length, the poster or the YouTube thumbnail, and the file or the embed.
  // The launch film has no upload date here (it lives on YouTube), so none is claimed.
  if (i.id === "launch-film") return [{ "@context": "https://schema.org", "@type": "VideoObject", name: LAUNCH_VIDEO.title, description: LAUNCH_VIDEO.summary, thumbnailUrl: `https://i.ytimg.com/vi/${LAUNCH_VIDEO.id}/hqdefault.jpg`, embedUrl: LAUNCH_VIDEO.embed, url: LAUNCH_VIDEO.url, duration: `PT${LAUNCH_VIDEO.seconds}S`, width: LAUNCH_VIDEO.width, height: LAUNCH_VIDEO.height, license: "https://opensource.org/licenses/MIT", isAccessibleForFree: true }];
  // The Aegon film: its length and upload date are not known, so duration and uploadDate are left out (nothing is invented), and no licence is claimed for the video.
  if (i.id === "aegon-film") return [{ "@context": "https://schema.org", "@type": "VideoObject", name: AEGON_VIDEO.title, description: AEGON_VIDEO.summary, thumbnailUrl: `${DOCS_ORIGIN}${AEGON_VIDEO.poster}`, embedUrl: AEGON_VIDEO.embed, url: AEGON_VIDEO.url, author: { "@type": "Organization", name: AEGON_VIDEO.channel, url: AEGON_VIDEO.channelUrl }, isAccessibleForFree: true }];
  if (i.id === "paper-film") return [{ "@context": "https://schema.org", "@type": "VideoObject", name: PAPER_VIDEO.title, description: PAPER_VIDEO.summary, thumbnailUrl: `${DOCS_ORIGIN}${PAPER_VIDEO.poster}`, contentUrl: `${DOCS_ORIGIN}${PAPER_VIDEO.mp4}`, uploadDate: PAPER_VIDEO.uploaded, duration: `PT${PAPER_VIDEO.seconds}S`, width: PAPER_VIDEO.width, height: PAPER_VIDEO.height, encodingFormat: "video/mp4", license: "https://opensource.org/licenses/MIT", isAccessibleForFree: true }];
  return [];
}

export function playLd(path: string, items: readonly PlayItem[]) {
  const { title, description } = playMeta(path, items);
  const url = playUrl(path);
  const item = items.find(i => path === "/" + i.id);
  const crumbs = [{ name: "Goozz Play", item: playUrl() }];
  if (path !== "/") crumbs.push({ name: item?.title ?? title.split(" · ")[0], item: url });
  const breadcrumb = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, ...c })),
  };
  if (path === "/") return [breadcrumb, {
    "@context": "https://schema.org", "@type": "CollectionPage", name: title, description, url,
    hasPart: items.map(i => ({ "@type": playEntity(i)["@type"], name: i.title, image: playCard(i).image, description: i.pitch, url: playUrl("/" + i.id) })),
  }];
  return item ? [breadcrumb, ...filmLd(item), playEntity(item)] : [breadcrumb];
}

export type PlayMeta = { title: string; description: string };

/** The store's indexable routes, relative to PLAY_BASE: "/", "/collection", "/how-to" and "/<item id>". */
export const playRoutes = (items: readonly PlayItem[]) => ["/", "/how-to", "/collection", ...items.map((i) => `/${i.id}`)];

/** The player routes ("/<item id>/play"), one per game or app. They are prerendered (so a direct visit works) but noindex and not in the sitemap. */
export const playerRoutes = (items: readonly PlayItem[]) => items.filter((i) => i.game).map((i) => `/${i.id}/play`);

/** The item id of a player route ("/tiny-farm/play" -> "tiny-farm"), else null. */
export const playerIdOf = (path: string): string | null => path.match(/^\/([a-z0-9-]+)\/play$/)?.[1] ?? null;

export function playMeta(path: string, items: readonly PlayItem[]): PlayMeta {
  if (path === "/") return { title: "Goozz Play: everything made with Goozz", description: `A game-store style showcase of finished things made with Goozz UI: ${items.length} games, apps and films, free to explore. Play them, collect them, learn how to use Goozz UI yourself.` };
  if (path === "/how-to") return { title: "How to use Goozz · Goozz Play", description: "Install Goozz UI with npm, the shadcn registry, plain CSS, Goozz Icons, the MCP server or one AI-agent prompt, then theme it with materials, palettes and --gz-* tokens. Verified code samples for people and agents." };
  if (path === "/collection") return { title: "Your collection · Goozz Play", description: "Your Goozz Play progress: items collected, achievements, rank and the getting-started quest. Saved on your device only." };
  const playing = playerIdOf(path);
  if (playing) {
    const game = items.find((i) => i.id === playing && i.game);
    if (game) return { title: `Play ${game.title} · Goozz Play`, description: `Play ${game.title} in your browser, in fullscreen if you like: ${game.pitch}` };
  }
  const item = items.find((i) => `/${i.id}` === path);
  if (item) {
    const summary = item.id === "understory" ? "Explore a misty lake, spruce forest and mountain summit in a free-roaming 3D valley."
      : item.id === "pump-station" ? "Operate a 3D pump station, adjust the valves and follow the pressure chart in your browser or in VR."
      : item.id === "tiny-farm" ? "Plant crops, harvest rice and unlock upgrades in a small idle farming game."
      : item.pitch;
    const detail = item.downloads?.some(d => d.file.endsWith(".glb")) ? "Download the offline HTML and 3D model for free."
      : item.downloads ? "Download the offline HTML for free." : item.category === "games" ? "Play free in your browser." : "";
    return { title: `${item.title} · Goozz Play`, description: [summary, detail].filter(Boolean).join(" ") };
  }
  return { title: "Not found · Goozz Play", description: "That page is not in the Goozz Play store." };
}
