import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Knob } from "@/components/ui/knob";
import type { measure } from "@/benchmarks/browser";

type Timing = Awaited<ReturnType<typeof measure>>;
type Result = Timing & {
  version: string; date: string; environment: string;
  sizes: Record<string, number[]>;
  latency: Record<string, number>;
  heapDelta: number; spatial: {calls:number; triangles:number; frameMs:number} | null;
  ssr100Ms?: number;
  violations: number; keyboard: boolean;
};
const history = Object.values(import.meta.glob<Result>("../../../benchmarks/results/*.json", { eager: true, import: "default" }))
  .sort((a,b) => b.date.localeCompare(a.date));
const median = (v:number[]) => [...v].sort((a,b) => a-b)[1];

export default function Benchmarks() {
  const host = useRef<HTMLDivElement>(null);
  const [local, setLocal] = useState<Timing>();
  const [state, setState] = useState("Ready");
  const [index, setIndex] = useState(0);
  const result = history[index];
  const timing = local ?? result;
  const rows = timing?.rows.filter(r => r.component === "Button" && r.count === 500) ?? [];
  const max = Math.max(1, ...rows.map(r => median(r.mounts)));
  async function run() {
    setState("Running");
    try {
      const { measure } = await import("@/benchmarks/browser");
      setLocal(await measure(host.current!));
      setState("Complete");
    } catch (error) { setState(String(error)); }
  }
  return <article>
    <h1 className="doc-h1">Benchmarks</h1>
    <p className="doc-lead">Compare the same controls across four materials. Local runs stay in this browser. Keep this tab visible during the test. <a href="/docs/motion/#studio">Measure motion by profile</a>.</p>
    <h2 className="doc-h2">Rendering on {local ? "this device" : result ? "v" + result.version : "your device"}</h2>
    <div style={{display:"flex", flexWrap:"wrap", alignItems:"center", gap:"var(--gz-space-3)", marginBlock:"var(--gz-space-4)"}}>
    <Button id="bench-run" disabled={state === "Running"} onClick={run}>Run on this device</Button>{" "}
    <span role="status" id="bench-status">{state}</span>
    {local && <><button className="gz-button" onClick={() => {setLocal(undefined);setState("Ready");}}>Show baseline</button>
      <a id="bench-local" download="local.json" href={"data:application/json," + encodeURIComponent(JSON.stringify(local))}>Download local JSON</a></>}
    </div>
    <div ref={host} inert style={{ position:"fixed", left:"-2000px", top:0, width:640, display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))" }} />
    {timing && <>
      <div className="gz-card" style={{marginBlock:"var(--gz-space-5)",gap:"var(--gz-space-2)"}}>
      <h3 className="gz-card__title">500 buttons · median mount time</h3>
      {rows.map(r => <div key={r.material} style={{display:"grid",gridTemplateColumns:"5em 1fr 6em",alignItems:"center",gap:8,marginBlock:8}}>
        {r.material}<span style={{width:median(r.mounts)/max*100+"%",height:16,background:"var(--gz-primary)",borderRadius:"var(--gz-radius-sm)"}}/>{median(r.mounts)} ms
      </div>)}
      <p>{timing.fps} FPS · {timing.longFrames} of 60 frames over 25 ms during a button transform.</p>
      </div>
      <details><summary>All component timings</summary>
      <div className="doc-table-wrap" tabIndex={0}><table className="doc-table"><thead><tr><th>Control</th><th>Material</th><th>Count</th><th>Mount ms</th><th>Resize ms</th></tr></thead>
        <tbody>{timing.rows.map(r => <tr key={r.material+r.component+r.count}><td>{r.component}</td><td>{r.material}</td><td>{r.count}</td><td>{median(r.mounts)}</td><td>{median(r.layouts)}</td></tr>)}</tbody>
      </table></div></details>
    </>}
    <h2 className="doc-h2">Business grids</h2>
    <p>On a desktop, <a href="?grids=1">enable large grids</a> and run the test. Each table holds up to 100,000 records in memory. The scroll measurement ends when the final row enters the DOM.</p>
    {timing?.grids?.map(g => <p key={g.count}>{g.count} records · {g.mountMs} ms mount · {g.scrollMs} ms scroll · {g.rendered} DOM rows</p>)}
    <h2 className="doc-h2">Release history</h2>
    {history.map((r,i) => <p key={r.version}><button className="gz-button" aria-pressed={i===index} onClick={()=>{setIndex(i);setLocal(undefined);}}>v{r.version}</button>{" "}
      <a download={r.version+".json"} href={"/benchmarks/"+r.version+".json"}>Download JSON</a> · {r.date.slice(0,10)}</p>)}
    {result && <>
      <p>{result.environment}</p>
      <div className="doc-table-wrap" tabIndex={0}><table className="doc-table"><thead><tr><th>Bytes</th><th>Minified</th><th>Gzip</th><th>Brotli</th></tr></thead>
        <tbody>{Object.entries(result.sizes).map(([name,sizes])=><tr key={name}><td>{name}</td>{sizes.map((n,i)=><td key={i}>{n}</td>)}</tr>)}</tbody></table></div>
      <h3>Interaction to next animation callback</h3>
      {Object.entries(result.latency).map(([k,v])=><p key={k}>{k} · {v} ms</p>)}
      <p>Retained heap change after forced GC · {result.heapDelta} bytes. A single change cannot establish a leak.</p>
      <p>Keyboard activation · {result.keyboard ? "passed" : "failed"} · {result.violations} axe violations in the test controls.</p>
      {result.ssr100Ms != null && <p>Server render · {result.ssr100Ms} ms for 100 buttons, median of seven warm runs.</p>}
      <p>{result.spatial ? "WebGL · "+result.spatial.calls+" draw calls · "+result.spatial.triangles+" triangles · "+result.spatial.frameMs+" ms per frame" : "WebGL measurement unavailable"}</p>
    </>}
    <h2 className="doc-h2">Method</h2>
    <p>After one warm-up, each cell reports the median of three fresh React mounts through synchronous layout, then a CSS grid resize from 640 to 320 px. This excludes paint. Paper uses its CSS skin. Frame intervals above 25 ms are a proxy for missed frames at 60 Hz.</p>
    <p>Run <code>pnpm benchmark</code> for the full production suite. Bundle sizes exclude React and React DOM. Compare timings on matching hardware only. Headless WebGL is not a headset measurement.</p>
    <h3>Interaction samples</h3>
    <div id="bench-controls" style={{display:"flex", flexWrap:"wrap", gap:16,alignItems:"center"}}><Button onClick={e=>e.currentTarget.dataset.clicked="yes"}>Apply</Button><Input aria-label="Benchmark input"/><Knob label="Speed" defaultValue={30}/></div>
  </article>;
}
