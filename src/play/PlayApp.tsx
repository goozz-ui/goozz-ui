// The store: its own layout (no docs header, sidebar or table of contents), its own router and its own styles. Mounted by
// src/docs/App.tsx for every path under PLAY_BASE today; at play.goozz.io it would be the whole app (see README.md).
import { lazy, Suspense, useEffect, useState } from "react";
import "./play.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PaperRuntime } from "@/docs/site/PaperRuntime";
import { ITEMS } from "./data/source";
import { DOCS_ORIGIN, playFileUrl, playUrl, REPO, stripPlayBase } from "./config";
import { playCard, playLd, playerIdOf, playMeta } from "./meta";
import { PlayLink, PlayRouter, usePlayRouter } from "./router";
import { ProgressProvider } from "./progress";
import { StoreProvider } from "./store";
import { TopBar } from "./components/TopBar";
import { StorePage } from "./pages/StorePage";
import { ItemPage } from "./pages/ItemPage";
import { NotFound } from "./pages/NotFound";

const CollectionPage = lazy(() => import("./pages/CollectionPage").then((m) => ({ default: m.CollectionPage })));
const PlayerPage = lazy(() => import("./pages/PlayerPage").then((m) => ({ default: m.PlayerPage })));
const HowToPage = lazy(() => import("./pages/HowToPage").then((m) => ({ default: m.HowToPage })));
const Toaster = lazy(() => import("@/components/ui/sonner").then((m) => ({ default: m.Toaster })));

/** Toasts mount after hydration, so the page never re-renders for them. */
function LazyToaster({ player }: { player: boolean }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready ? <Suspense fallback={null}><Toaster position={player ? "top-center" : "bottom-center"} /></Suspense> : null;
}

function Page({ path }: { path: string }) {
  if (path === "/") return <StorePage />;
  if (path === "/collection") return <CollectionPage />;
  if (path === "/how-to") return <HowToPage />;
  const player = playerIdOf(path);
  if (player) return ITEMS.some((i) => i.id === player && i.game) ? <PlayerPage id={player} key={player} /> : <NotFound />;
  const id = path.slice(1);
  if (ITEMS.some((i) => i.id === id)) return <ItemPage id={id} key={id} />;
  return <NotFound />;
}

function Shell() {
  const { path } = usePlayRouter();
  const player = playerIdOf(path) !== null;   // the player is its own full-viewport shell: no store header or footer around it
  useEffect(() => {
    const m = playMeta(path, ITEMS);
    document.title = m.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", m.description);
    const item = ITEMS.find(i => i.id === (playerIdOf(path) ?? path.slice(1)));
    const url = playUrl(path);
    const card = playCard(item);
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical?.href === url) return;
    canonical?.setAttribute("href", url);
    for (const [key, value] of Object.entries({ title: m.title, description: m.description, image: card.image, "image:alt": card.alt })) {
      document.querySelector(`meta[property="og:${key}"]`)?.setAttribute("content", value);
      document.querySelector(`meta[name="twitter:${key}"]`)?.setAttribute("content", value);
    }
    document.querySelector('meta[property="og:site_name"]')?.setAttribute("content", item ? "Goozz Play" : "Goozz UI");
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", url);
    document.querySelector('meta[property="og:image:type"]')?.setAttribute("content", item ? "image/jpeg" : "image/png");
    const noindex = player || path === "/collection" || (!item && path !== "/" && path !== "/how-to");
    document.querySelector('meta[name="robots"]')?.setAttribute("content", noindex ? "noindex" : "index, follow, max-image-preview:large");
    document.head.querySelectorAll('script[type="application/ld+json"], link[type="text/markdown"]').forEach(node => node.remove());
    if (!noindex) {
      const link = document.createElement("link");
      Object.assign(link, { rel: "alternate", type: "text/markdown", title: "Markdown", href: url.slice(0, -1) + ".md" });
      document.head.appendChild(link);
    }
    for (const block of playLd(path, ITEMS)) {
      const node = document.createElement("script");
      node.type = "application/ld+json";
      node.textContent = JSON.stringify(block);
      document.head.appendChild(node);
    }
  }, [path]);
  return (
    <TooltipProvider>
    <div className="play" data-player={player || undefined}>
      <LazyToaster player={player} />
      <PaperRuntime />
      <a href="#play-main" className="skip-link">Skip to content</a>
      {!player && <TopBar />}
      <main id="play-main" tabIndex={-1}>
        <Suspense fallback={<div className="pl-page pl-loading" role="status">Loading</div>}>
          <Page path={path} />
        </Suspense>
      </main>
      {!player && <footer className="pl-footer">
        <div className="pl-footer__inner">
          <p><strong>Goozz Play</strong>: finished games, apps and films made with <a href={DOCS_ORIGIN + "/"}>Goozz UI</a>. Free and open source (<a href={`${REPO}/blob/main/LICENSE`} rel="noopener">MIT</a>). No accounts, no ads, no tracking in this store: your progress lives in this browser only.</p>
          <p>
            <PlayLink to="/how-to">How to use Goozz</PlayLink> · <PlayLink to="/collection">Your collection</PlayLink> · <a href={`${DOCS_ORIGIN}/docs/`}>Docs</a> ·{" "}
            <a href={`${DOCS_ORIGIN}/llms.txt`}>llms.txt</a> · <a href={playFileUrl("catalog.json")}>catalog.json</a> · <a href={`${REPO}/issues/new/choose`} rel="noopener">Made something with Goozz? Submit it</a>
          </p>
        </div>
      </footer>}
    </div>
    </TooltipProvider>
  );
}

/** `path` is the full site path, store prefix included. */
export function PlayApp({ path }: { path: string }) {
  return (
    <PlayRouter initialPath={stripPlayBase(path)}>
      <StoreProvider items={ITEMS}>
        <ProgressProvider items={ITEMS}>
          <Shell />
        </ProgressProvider>
      </StoreProvider>
    </PlayRouter>
  );
}
