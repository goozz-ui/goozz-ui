import { withBase } from "../../site/router";

export function ProductVisual({ slug }: { slug: string }) {
  if (slug === "core-ui") {
    return (
      <div className="kit-art kit-art--core" aria-hidden="true">
        <div className="kit-art__card">
          <div className="kit-art__row">
            <span className="kit-art__pill kit-art__pill--primary">Plastic</span>
            <span className="kit-art__pill">Glass</span>
            <span className="kit-art__pill">Paper</span>
          </div>
          <div className="kit-art__controls">
            <span className="kit-art__toggle"><i /></span>
            <span className="kit-art__slider"><i /></span>
            <span className="kit-art__btn">Deploy</span>
          </div>
        </div>
      </div>
    );
  }
  if (slug === "business") {
    return (
      <div className="kit-art kit-art--business" aria-hidden="true">
        <div className="kit-art__dash">
          <div className="kit-art__dash-head"><span>Q2 Revenue</span><b>$76k</b></div>
          <div className="kit-art__bars">
            <i style={{ width: "54%" }} />
            <i style={{ width: "76%" }} />
            <i style={{ width: "96%" }} />
          </div>
          <div className="kit-art__dash-foot"><span>Goozz Sans</span><span>River · Compact</span></div>
        </div>
      </div>
    );
  }
  if (slug === "game-kit") {
    return <img src={withBase("/play/art/tiny-farm@2x.webp")} alt="" loading="lazy" />;
  }
  return <img src={withBase("/play/art/pump-station@2x.webp")} alt="" loading="lazy" />;
}
