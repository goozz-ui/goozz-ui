import { useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Knob } from "@/components/ui/knob";
import type { measure } from "@/benchmarks/browser";
import { NavIcon } from "../site/nav-icons";

type Timing = Awaited<ReturnType<typeof measure>>;
type Result = Timing & {
  version: string;
  date: string;
  environment: string;
  sizes: Record<string, number[]>;
  latency: Record<string, number>;
  heapDelta: number;
  spatial: { calls: number; triangles: number; frameMs: number } | null;
  ssr100Ms?: number;
  violations: number;
  keyboard: boolean;
};

const history = Object.values(import.meta.glob<Result>("../../../benchmarks/results/*.json", { eager: true, import: "default" }))
  .sort((a, b) => b.date.localeCompare(a.date));
const median = (v: number[]) => [...v].sort((a, b) => a - b)[1];
const fmtBytes = (n: number) => (n >= 1024 ? (n / 1024).toFixed(1) + " kB" : n + " B");

export default function Benchmarks() {
  const host = useRef<HTMLDivElement>(null);
  const [local, setLocal] = useState<Timing>();
  const [state, setState] = useState("Ready");
  const [index, setIndex] = useState(0);
  const result = history[index];
  const timing = local ?? result;
  const rows = timing?.rows.filter((r) => r.component === "Button" && r.count === 500) ?? [];
  const max = Math.max(1, ...rows.map((r) => median(r.mounts)));

  async function run() {
    setState("Running");
    try {
      const { measure } = await import("@/benchmarks/browser");
      setLocal(await measure(host.current!));
      setState("Complete");
    } catch (error) {
      setState(String(error));
    }
  }

  return (
    <article className="bench-page">
      <header className="doc-hero-band">
        <h1 className="doc-h1">Benchmarks</h1>
        <p className="doc-eyebrow">Reproducible performance suite</p>
        <p className="doc-lead">
          Compare the same controls across four materials. Local runs stay in this browser; keep this tab visible during measurement.{" "}
          <a href="/docs/motion/#studio">Measure motion by profile →</a>
        </p>
      </header>

      <h2 className="doc-h2" id="rendering">Rendering on {local ? "this device" : result ? "v" + result.version : "your device"}</h2>

      <div className="bench-bar">
        <Button id="bench-run" disabled={state === "Running"} onClick={run}>
          <NavIcon name="Play" size={16} />
          Run on this device
        </Button>
        <Badge variant={state === "Complete" ? "success" : state === "Running" ? "reward" : "outline"} role="status" id="bench-status">
          {state}
        </Badge>
        {local && (
          <div className="bench-bar__end">
            <Button size="sm" variant="outline" onClick={() => { setLocal(undefined); setState("Ready"); }}>
              Show baseline
            </Button>
            <Button asChild size="sm" variant="outline">
              <a id="bench-local" download="local.json" href={"data:application/json," + encodeURIComponent(JSON.stringify(local))}>
                <NavIcon name="Download" size={15} />
                Download local JSON
              </a>
            </Button>
          </div>
        )}
      </div>

      <div ref={host} inert style={{ position: "fixed", left: "-2000px", top: 0, width: 640, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))" }} />

      {timing && (
        <>
          <div className="bench-chart-card">
            <div className="bench-chart-card__head">
              <h3>500 buttons · median mount time</h3>
              <span className="bench-chart-card__sub">Lower is faster · synchronous React mount</span>
            </div>
            <div className="bench-bars">
              {rows.map((r) => {
                const ms = median(r.mounts);
                return (
                  <div key={r.material} className="bench-bar-row">
                    <span className="bench-bar-row__name">{r.material}</span>
                    <span className="bench-bar-row__track">
                      <span className="bench-bar-row__fill" style={{ width: (ms / max) * 100 + "%" }} />
                    </span>
                    <span className="bench-bar-row__val">{ms} ms</span>
                  </div>
                );
              })}
            </div>
            <div className="bench-fps-strip">
              <div><strong>{timing.fps} FPS</strong><span>during button transform</span></div>
              <div><strong>{timing.longFrames} / 60</strong><span>frames over 25 ms</span></div>
            </div>
          </div>

          <details className="bench-details">
            <summary>All component timings ({timing.rows.length} rows)</summary>
            <div className="doc-table-wrap" tabIndex={0}>
              <table className="doc-table">
                <thead>
                  <tr><th>Control</th><th>Material</th><th>Count</th><th>Mount ms</th><th>Resize ms</th></tr>
                </thead>
                <tbody>
                  {timing.rows.map((r) => (
                    <tr key={r.material + r.component + r.count}>
                      <td>{r.component}</td>
                      <td>{r.material}</td>
                      <td>{r.count}</td>
                      <td>{median(r.mounts)}</td>
                      <td>{median(r.layouts)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </>
      )}

      <h2 className="doc-h2" id="business-grids">Business grids</h2>
      <p className="doc-p">
        On a desktop, <a href="?grids=1">enable large grids</a> and run the test. Each table holds up to 100,000 records in memory; scroll timing ends when the final row enters the DOM.
      </p>
      {timing?.grids && timing.grids.length > 0 && (
        <div className="bench-kpi-grid">
          {timing.grids.map((g) => (
            <div key={g.count} className="bench-kpi">
              <span className="bench-kpi__label">{g.count.toLocaleString()} records</span>
              <strong>{g.mountMs} ms</strong>
              <span>mount · {g.scrollMs} ms scroll · {g.rendered} DOM rows</span>
            </div>
          ))}
        </div>
      )}

      <h2 className="doc-h2" id="release-history">Release history</h2>
      <div className="bench-history-bar">
        {history.map((r, i) => (
          <div key={r.version} className="bench-history-item">
            <Button size="sm" variant={i === index ? "default" : "outline"} aria-pressed={i === index} onClick={() => { setIndex(i); setLocal(undefined); }}>
              v{r.version}
            </Button>
            <span className="bench-history-item__date">{r.date.slice(0, 10)}</span>
            <Button asChild size="sm" variant="outline">
              <a download={r.version + ".json"} href={"/benchmarks/" + r.version + ".json"}>
                <NavIcon name="Download" size={14} />JSON
              </a>
            </Button>
          </div>
        ))}
      </div>

      {result && (
        <>
          <p className="bench-env">{result.environment}</p>

          <div className="bench-kpi-grid">
            <div className="bench-kpi">
              <span className="bench-kpi__label">Accessibility &amp; keyboard</span>
              <strong>{result.violations} violations</strong>
              <span>Keyboard activation: {result.keyboard ? "passed" : "failed"}</span>
            </div>
            {result.ssr100Ms != null && (
              <div className="bench-kpi">
                <span className="bench-kpi__label">Server render (100 buttons)</span>
                <strong>{result.ssr100Ms} ms</strong>
                <span>Median of 7 warm runs</span>
              </div>
            )}
            <div className="bench-kpi">
              <span className="bench-kpi__label">Heap delta after GC</span>
              <strong>{fmtBytes(result.heapDelta)}</strong>
              <span>Single run · not leak proof</span>
            </div>
            <div className="bench-kpi">
              <span className="bench-kpi__label">WebGL spatial</span>
              <strong>{result.spatial ? result.spatial.frameMs + " ms" : "N/A"}</strong>
              <span>{result.spatial ? `${result.spatial.calls} draw calls · ${result.spatial.triangles} tris` : "Measurement unavailable"}</span>
            </div>
          </div>

          <h3 className="doc-h3 mt-8 mb-3">Bundle sizes</h3>
          <div className="doc-table-wrap" tabIndex={0}>
            <table className="doc-table">
              <thead>
                <tr><th>Asset</th><th>Minified</th><th>Gzip</th><th>Brotli</th></tr>
              </thead>
              <tbody>
                {Object.entries(result.sizes).map(([name, sizes]) => (
                  <tr key={name}>
                    <td><code>{name}</code></td>
                    {sizes.map((n, i) => <td key={i}>{fmtBytes(n)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="doc-h3 mt-8 mb-3">Interaction to next animation callback</h3>
          <div className="bench-kpi-grid">
            {Object.entries(result.latency).map(([k, v]) => (
              <div key={k} className="bench-kpi bench-kpi--compact">
                <span className="bench-kpi__label">{k}</span>
                <strong>{v} ms</strong>
              </div>
            ))}
          </div>
        </>
      )}

      <h2 className="doc-h2" id="method">Method</h2>
      <div className="bench-method">
        <p className="doc-p">After one warm-up, each cell reports the median of three fresh React mounts through synchronous layout, then a CSS grid resize from 640 to 320 px (excluding paint). Paper uses its CSS skin. Frame intervals above 25 ms proxy missed frames at 60 Hz.</p>
        <p className="doc-p m-0">Run <code className="doc-inline">pnpm benchmark</code> for the full production suite. Bundle sizes exclude React and React DOM. Compare timings on matching hardware only.</p>
      </div>

      <h3 className="doc-h3 mt-8 mb-3">Interaction samples</h3>
      <div id="bench-controls" className="bench-samples">
        <Button onClick={(e) => { e.currentTarget.dataset.clicked = "yes"; }}>Apply</Button>
        <Input aria-label="Benchmark input" placeholder="Type to test input latency…" />
        <Knob label="Speed" defaultValue={30} />
      </div>
    </article>
  );
}
