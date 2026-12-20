import { NavIcon } from "../../site/nav-icons";
import { Suspense, useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StageLoading } from "../../site/StageLoading";
import { components, example } from "../../content";
import { palettes } from "../../site/PaletteButton";
import { Link, withBase } from "../../site/router";
import { ICON_COUNT } from "./icon-count";
import { MATERIALS, readyMaterials } from "./materials-data";
import { Version } from "../../site/Version";

/** The Paper video (video/, GoozzPaper): muted autoplay loop with a sound toggle; a still poster under reduced motion. */
function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.play().then(() => setPlaying(true)).catch(() => {});
  }, []);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) { v.play(); setPlaying(true); } else { v.pause(); setPlaying(false); }
  };
  return (
    <figure className="home-video">
      <video
        ref={ref}
        className="home-video__media"
        src={withBase("/media/goozz-ui-paper.mp4")}
        poster={withBase("/media/goozz-ui-paper.jpg")}
        width={1280}
        height={720}
        muted={muted}
        loop
        playsInline
        preload="metadata"
        onClick={toggle}
        aria-label="A 40-second tour of Paper: the three ways components appear (at once, drawn in, drawn in with the pencil), switching material and palette, pressing buttons and toasts"
      />
      <div className="home-video__bar">
        <Button size="sm" variant="secondary" onClick={toggle}>{playing ? "Pause" : "Play"}</Button>
        <Button size="sm" variant="secondary" onClick={() => { setMuted((m) => !m); if (ref.current?.paused) toggle(); }} aria-pressed={!muted}>{muted ? "Sound on" : "Sound off"}</Button>
      </div>
    </figure>
  );
}

const PumpStation = example("demo-pump-station").Component;

export function Hero() {
  const [badgeReady, setBadgeReady] = useState(false);
  const badge = useRef<HTMLAnchorElement>(null);
  function checkBadge() {
    const images = badge.current?.querySelectorAll("img");
    setBadgeReady(!!images?.length && Array.from(images).every((img) => img.naturalWidth > 0));
  }
  useEffect(checkBadge, []);
  const [spatial, setSpatial] = useState(false);
  const ready = readyMaterials().map((m) => m.name).join(" · ");
  return (
    <section className="home-hero">
      <div className="home-hero__copy">
        <Link to="/3d-kit" className="home-pill">
          <Badge variant="primary"><NavIcon name="Globe" size={14} />3D Kit</Badge>
          <span>Explore Spatial UI →</span>
        </Link>
        <h1 className="home-title">Goozz UI for apps, games and 3D.</h1>
        <p className="home-lead">
          From a settings panel to a village HUD, build with four kits that share one design system.
          Choose from {MATERIALS.length} materials on the web and bring tactile controls into VR and AR.
        </p>
        <div className="home-cta">
          <Button asChild size="lg"><Link to="/playground"><NavIcon name="Play" />Play with Goozz</Link></Button>
          <Button asChild size="lg" variant="outline"><a href="#install-with-ai"><NavIcon name="Sparkles" />Install with AI</a></Button>
        </div>
        <div className="home-meta home-meta--chips" aria-label="Library facts">
          <Version inline />
          <span>Free &amp; MIT</span>
          <span>{components.length} components</span>
          <span>{ready}</span>
          <span>{palettes.length} palettes</span>
          <Link to="/docs/icons">{ICON_COUNT} icons</Link>
          <span>3D / VR / AR</span>
        </div>
        <a ref={badge} data-ready={badgeReady} className="home-ph" href="https://www.producthunt.com/posts/goozz-ui?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-goozz-ui" target="_blank" rel="noopener noreferrer" aria-label={badgeReady ? "Goozz UI on Product Hunt" : undefined}>
          {!badgeReady && <span className="ph-fallback"><b aria-hidden="true">P</b>Goozz UI on Product Hunt</span>}
          <img className="home-ph__light" src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1345855&theme=light" alt="" width={250} height={54} onLoad={checkBadge} />
          <img className="home-ph__dark" src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1345855&theme=dark" alt="" width={250} height={54} onLoad={checkBadge} />
        </a>
      </div>
      <div className="home-preview">
        <div className="home-preview__top">
          <span className="home-preview__label">{spatial ? "Interactive 3D Stage" : "Material Tour · 40s"}</span>
          <div className="home-preview__switch" role="group" aria-label="Preview">
            <Button size="sm" variant={spatial ? "outline" : "default"} aria-pressed={!spatial} onClick={() => setSpatial(false)}><NavIcon name="Play" size={14} />Paper film</Button>
            <Button size="sm" variant={spatial ? "default" : "outline"} aria-pressed={spatial} onClick={() => setSpatial(true)}><NavIcon name="Globe" size={14} />Try 3D</Button>
          </div>
        </div>
        {spatial ? <Suspense fallback={<StageLoading />}><PumpStation /></Suspense> : <HeroVideo />}
      </div>
    </section>
  );
}
