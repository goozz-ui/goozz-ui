import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { components, SPATIAL_SECTIONS } from "../content";
import { CodeBlock } from "../site/CodeBlock";
import { Link } from "../site/router";

// One card per component page, grouped like the sidebar. The words come from the page's entry file (`card`), so
// a new component is on this page from the moment its entry exists.
const SECTIONS = SPATIAL_SECTIONS.map(([title, slugs]) => ({
  title,
  items: slugs.map((slug) => {
    const doc = components.find((candidate) => candidate.slug === slug);
    if (!doc?.card) throw new Error(`${slug}: its entry has no card { what, props } for the Spatial overview page`);
    return { slug, name: doc.title.replace(/\s+/g, ""), ...doc.card };
  }),
}));

export function Spatial() {
  return (
    <article>
      <h1 className="doc-h1">Goozz Spatial (3D / VR / AR)</h1>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Badge variant="default">@goozz-ui/ui/spatial</Badge>
        <Badge variant="outline">three.js r159+ · React Three Fiber v9 · WebXR</Badge>
        <Badge variant="outline">Plastic &amp; Liquid Glass</Badge>
      </div>
      <p className="doc-lead">
        Mount a gauge on a machine or place a switch beside a virtual desk. Goozz Spatial brings controls into WebGL, VR and AR through{" "}
        <code className="doc-inline">@goozz-ui/ui/spatial</code> with shared system versioning, automatic{" "}
        <Link to="/docs/materials#spatial-glass">Liquid Glass</Link> support (<code className="doc-inline">data-material="glass"</code>), and zero Three.js footprint
        for 2D apps. Mouse, touch, VR controller rays and AR taps share one press/release/cancel rule set and a
        synchronized keyboard/screen-reader DOM mirror.
      </p>
      <p className="doc-p"><Link to="/3d-kit#spatial-studio">Open Spatial Studio</Link> to edit a live scene, inspect frame percentiles or download React source. Geometry load isolates instancing cost. Measure interactive controls separately.</p>
      <CodeBlock title="Spatial layout" code={`import { SpatialGrid, SpatialButton } from "@goozz-ui/ui/spatial"

// Inside a Canvas with SpatialProvider. Steps measure center-to-center spacing.
<SpatialGrid columns={2} unit="px" stepX={160} stepY={64} arc={24}>
  <SpatialButton label="Back" onPress={goBack} />
  <SpatialButton label="Next" onPress={goNext} />
</SpatialGrid>`}/>
      <p className="doc-p">Use SpatialStack for a column, SpatialInline for a row and SpatialFlex for wrapping within a width in metres. Grid accepts m, px or deg. For degrees set distance in metres. Arc bends each row up to 120 degrees.</p>
      <h2 className="doc-h2">Choose a rendering budget</h2>
      <p className="doc-p">Keep SpatialButton for individually lit, raised controls. Use SpatialButtonBoard for a flat, fixed grid of short labels. It shares a single texture and keeps a separate keyboard target for each action. Keep ids unique and use at most 32 columns and 64 rows. For large lists use SpatialScroller and SpatialList.</p>
      <CodeBlock title="Dense controls" code={`import { SpatialButtonBoard } from "@goozz-ui/ui/spatial"

<SpatialButtonBoard columns={2} width={1.4}
  actions={[{id:"prev",label:"Back"},{id:"next",label:"Next"}]}
  onAction={id=>console.log(id)} />`}/>
      <p className="doc-p">Compare both modes under Geometry load in Spatial Studio. Record the device, DPR and material alongside frame percentiles. On desktop use a demand canvas for static scenes and invalidate on changes. Keep a continuous frame loop for tracking, animation, video and immersive sessions.</p>
      <h2 className="doc-h2">Immersive controls</h2>
      <p className="doc-p">Pass onPerformance to SpatialStage for the average frame interval over 60 frames, the last draw call and triangle counts, and pixel ratio. A lost WebGL context shows the fallback until the browser restores it.</p>
      <p className="doc-p">SpatialStage accepts arScale, arYaw in degrees, posture and snapTurn in 30 degree increments. Enable environment to request session anchors, estimated lighting and GPU depth for occlusion. Permissions and runtime support vary. Placement falls back to a fixed position when anchors are unavailable. Anchors end with the session.</p>
      <p className="doc-p">Use tracked hand or controller rays, grab and touch pointers with the XR runtime. Enable dwellMs only on deliberate hover targets. Keep a confirmation step for destructive actions. SpatialVoiceInput starts dictation on a press and sends text to onTranscript for review. The browser may process speech remotely. Always provide a keyboard fallback.</p>
      <p className="doc-p">Use <Link to="/docs/components/spatial-floating-toolbar">the toolbar and keyboard</Link> for commands and <Link to="/docs/components/spatial-dashboard">the dashboard</Link> for panels, timelines and loading indicators. SpatialModelViewer takes a glTF URL. Wrap it with Suspense and an error boundary. Pass a video element to SpatialVideoPanel and enable panorama for equirectangular footage.</p>
      <h2 className="doc-h2">Light a control panel</h2>
      <p className="doc-p">
        Start with a broad light above the panel and a softer light behind it. Tilt the view until the rounded edge catches
        a highlight. Satin plastic spreads the light across the face, while the polished side wall draws a narrower line.
        For glass, check the label against both bright and dark objects behind the panel. Test a press at arm’s length
        before scaling the whole assembly.
      </p>
      <p className="doc-p">
        <strong>Works with three.js.</strong> Goozz Spatial is compatible with three.js r159 and newer through React Three Fiber v9 and{" "}
        <code className="doc-inline">@react-three/xr</code> v6. The controls are real meshes in your scene: they share its camera, lights and depth,
        so you can add them to an existing R3F project without changing how it renders.
      </p>

      <div className="my-5 flex flex-wrap items-center gap-3 rounded-2xl border-3 border-[var(--gz-outline)] bg-[var(--gz-surface)] p-5 shadow-md">
        <div className="min-w-[220px] flex-1">
          <div className="text-base font-bold text-[var(--gz-text)]">Interactive Pump Station Playground</div>
          <p className="m-0 mt-1 text-sm text-[var(--gz-text-muted)]">
            Try the 3D Test button mounted on the pump body, watch the 3D gauge needle and 2D time-series chart update
            together, orbit behind the pump for real occlusion, and switch between Desktop 3D, VR and AR placement.
          </p>
        </div>
        <Button asChild variant="reward">
          <Link to="/demos/pump-station" style={{ textDecoration: "none" }}>
            Open Pump Station →
          </Link>
        </Button>
      </div>

      <h2 className="doc-h2" id="components">Spatial components</h2>
      {SECTIONS.map(({ title, items }) => (
        <section key={title} className="mb-6">
          <h3 className="doc-h3 mb-3">{title}</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {items.map((item) => (
              <Link
                key={item.slug}
                to={`/docs/components/${item.slug}`}
                className="gz-card gz-card--interactive"
                style={{ gap: "var(--gz-space-2)", padding: "var(--gz-space-4)", textDecoration: "none" }}
              >
                <div className="flex items-center justify-between gap-2">
                  <strong className="text-[var(--gz-text)]">{item.name}</strong>
                  <Badge variant="outline">3D / XR</Badge>
                </div>
                <p className="m-0 text-xs leading-relaxed text-[var(--gz-text-muted)]">{item.what}</p>
                <div className="mt-1 flex flex-wrap gap-1">
                  {item.props.split(", ").map((p) => (
                    <code key={p} className="doc-inline text-[11px]">{p}</code>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}

      <h2 className="doc-h2" id="modes">Three modes, one callback</h2>
      <div className="doc-table-wrap">
        <table className="doc-table">
          <thead>
            <tr>
              <th>Mode</th>
              <th>Input &amp; Spatial behavior</th>
              <th>Accessibility</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Desktop 3D</strong></td>
              <td>Mouse &amp; touch pointer events + Three.js <code>OrbitControls</code> (automatically pauses orbit while pressing a 3D control).</td>
              <td><code>SpatialA11yMirror</code> mirrors every 3D button, gauge and panel into keyboard-focusable DOM controls.</td>
            </tr>
            <tr>
              <td><strong>VR</strong></td>
              <td>WebXR immersive-vr session via <code>@react-three/xr</code> controller rays driving the exact same <code>useSpatialControl</code> state machine.</td>
              <td>Generous hit colliders, oblique-readable high-DPI textures and shared callbacks.</td>
            </tr>
            <tr>
              <td><strong>AR</strong></td>
              <td><code>SpatialArPlacementRig</code> preview reticle → tap to place UI cluster in space → reposition anytime, with desktop tabletop preview fallback.</td>
              <td>Live region announces placement and telemetry updates.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 className="doc-h2" id="usage">Usage</h2>
      <p className="doc-p">
        For npm and shadcn GitHub Registry setup steps, see the unified{" "}
        <Link to="/docs/installation#spatial">Installation guide</Link>. Once installed, mount spatial controls directly inside your React Three Fiber{" "}
        <code className="doc-inline">&lt;Canvas&gt;</code>:
      </p>
      <CodeBlock
        title="PumpControls.tsx"
        code={`import { Canvas } from "@react-three/fiber"
import { GoozzSoundProvider } from "@goozz-ui/ui"
import {
  SpatialProvider,
  SpatialA11yMirror,
  SpatialButton,
  SpatialGauge,
  SpatialLabel,
  SpatialPanel,
  SpatialOrbitControls,
} from "@goozz-ui/ui/spatial"

export function PumpControls({ pressure, testing, onTest }: Props) {
  return (
    <GoozzSoundProvider>
      <SpatialProvider>
        <Canvas shadows camera={{ position: [0, 1.3, 3], fov: 42 }}>
          <SpatialGauge label="PRESSURE" value={pressure} min={0} max={10} unit="bar" position={[-0.22, 0.75, 0.48]} />
          <SpatialButton label="Test" variant="reward" pending={testing} position={[0.22, 0.78, 0.47]} onPress={onTest} />
          <SpatialLabel text="V-102" position={[0.95, 0.96, 0.04]} facing="camera" occlusion="hide" />
          <SpatialOrbitControls />
        </Canvas>
        <SpatialA11yMirror />
      </SpatialProvider>
    </GoozzSoundProvider>
  )
}`}
      />
    </article>
  );
}
