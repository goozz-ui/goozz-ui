import { Button } from "@/components/ui/button";
import tokens from "@/tokens/tokens.json";
import { NavIcon } from "../site/nav-icons";
import { Link } from "../site/router";

const COLOUR_ROLES = [
  { role: "primary", hint: "Main actions & focus" },
  { role: "secondary", hint: "Supporting surfaces" },
  { role: "success", hint: "Confirmations & live" },
  { role: "info", hint: "Neutral highlights" },
  { role: "reward", hint: "Milestones & boosts" },
  { role: "danger", hint: "Destructive actions" },
] as const;

const TYPE_SIZES = [
  { key: "xl", family: "Display", sample: "Greenhouse — tactile surfaces", role: "Section & card headings" },
  { key: "lg", family: "Text", sample: "Greenhouse — subheadings and callouts", role: "Lead lines & dialog titles" },
  { key: "md", family: "Text", sample: "Greenhouse — comfortable body copy across forms and docs", role: "Default body size" },
  { key: "sm", family: "Text", sample: "Greenhouse — compact labels, metadata and table cells", role: "Dense controls & captions" },
] as const;

const ELEVATIONS = [
  { key: "press", label: "Pressed", hint: "Active button depth" },
  { key: "lift-sm", label: "Subtle", hint: "Chips & compact pills" },
  { key: "lift", label: "Default", hint: "Buttons & resting cards" },
  { key: "lift-hover", label: "Hover", hint: "Lifted interactive state" },
] as const;

const MOTION_STEPS = [
  { key: "instant", label: "80 ms", hint: "Press feedback" },
  { key: "fast", label: "140 ms", hint: "Hover & focus" },
  { key: "base", label: "220 ms", hint: "Toggles & tabs" },
  { key: "slow", label: "360 ms", hint: "Dialogs & sheets" },
] as const;

const CONVENTIONS: [string, React.ReactNode][] = [
  ["Refs", <>2D components pass <code className="doc-inline">ref</code> to their root element (React 19). Spatial components in a scene pass <code className="doc-inline">ref</code> to their root <code className="doc-inline">THREE.Group</code>; overlays on a SpatialLayer and compound parts do not.</>],
  ["Controlled state", <><code className="doc-inline">value</code> / <code className="doc-inline">defaultValue</code> / <code className="doc-inline">onValueChange</code>; <code className="doc-inline">open</code> / <code className="doc-inline">defaultOpen</code> / <code className="doc-inline">onOpenChange(open)</code>; selection uses <code className="doc-inline">selectedId</code> / <code className="doc-inline">defaultSelectedId</code> / <code className="doc-inline">onSelect(entity | null)</code>. Pressing without selecting uses <code className="doc-inline">onActivate</code> or a verb such as <code className="doc-inline">onBuy</code>.</>],
  ["Busy & error", <><code className="doc-inline">pending</code> means an action is in flight; <code className="doc-inline">loading</code> (Leaderboard) draws skeleton rows. <code className="doc-inline">error</code> is <code className="doc-inline">boolean | string</code>; a string becomes the tooltip.</>],
  ["Sizes & tones", <><code className="doc-inline">size</code> is <code className="doc-inline">"sm" | "md" | "lg"</code> (<code className="doc-inline">"default"</code> aliases <code className="doc-inline">"md"</code> on Button, Avatar and Progress). <code className="doc-inline">variant</code> picks the skin (<code className="doc-inline">"destructive"</code>) and <code className="doc-inline">tone</code> picks a colour role (<code className="doc-inline">"danger"</code>). <code className="doc-inline">kind</code>, <code className="doc-inline">effect</code> and <code className="doc-inline">layout</code> name motion or particle types.</>],
  ["Strings & i18n", <>Translatable text lives in <code className="doc-inline">labels</code> (<code className="doc-inline">Partial&lt;XLabels&gt;</code>); <code className="doc-inline">title</code> and <code className="doc-inline">emptyText</code> are content. <code className="doc-inline">label</code> is visible text (and screen-reader mirror text in Spatial); icon-only controls take <code className="doc-inline">aria-label</code>.</>],
  ["Formatters & Spatial events", <>Formatters follow <code className="doc-inline">format&lt;Thing&gt;(value, ...)</code> (<code className="doc-inline">GameMenu.formatValue(setting, value)</code> keeps its order). Spatial uses <code className="doc-inline">onPress</code> / <code className="doc-inline">onRowPress</code> where 2D uses <code className="doc-inline">onClick</code> / <code className="doc-inline">onRowClick</code>. <code className="doc-inline">SpatialPurchaseDialog.error</code> takes a string (painted on canvas).</>],
  ["Kept exceptions", <><code className="doc-inline">Inventory</code> (<code className="doc-inline">selectedIndex</code>), <code className="doc-inline">SeasonCalendar</code> (<code className="doc-inline">selectedDay</code>), <code className="doc-inline">CharacterInfo</code> (<code className="doc-inline">selectedEquipment</code>), <code className="doc-inline">PerkPicker</code> (<code className="doc-inline">value</code>), <code className="doc-inline">GameMenu.values</code> (controlled), <code className="doc-inline">Calendar.disabled</code> (predicate), <code className="doc-inline">DataTable</code> (<code className="doc-inline">enableSelection</code>, <code className="doc-inline">onRowClick</code>), <code className="doc-inline">PaginationLink.isActive</code>, and internal <code className="doc-inline">PortalTheme</code>.</>],
];

export function Fundamentals() {
  return (
    <article className="fund-page">
      <header className="doc-hero-band">
        <h1 className="doc-h1">Fundamentals</h1>
        <p className="doc-eyebrow">Design system foundations</p>
        <p className="doc-lead">Build a page with the same roles and scales as Goozz controls. Switch the palette or material in the toolbar to compare every specimen live.</p>
      </header>

      <h2 className="doc-h2" id="colour">Colour</h2>
      <p className="doc-p">Pair each fill with its matching text role. For ordinary copy use <code className="doc-inline">--gz-text</code> on <code className="doc-inline">--gz-surface</code>. Explore all five themes in <Link to="/docs/palettes">Palettes</Link>.</p>
      <div className="fund-colour-grid">
        {COLOUR_ROLES.map(({ role, hint }) => (
          <div key={role} className="fund-colour-card">
            <div className="fund-colour-card__swatch" style={{ background: `var(--gz-${role})`, color: `var(--gz-${role}-text)` }}>
              <strong>{role}</strong>
              <span>Aa</span>
            </div>
            <div className="fund-colour-card__meta">
              <code className="doc-inline">--gz-{role}</code>
              <span>{hint}</span>
            </div>
          </div>
        ))}
      </div>

      <h2 className="doc-h2" id="type">Typography</h2>
      <p className="doc-p">Use the text family for body copy and the display family for titles of 24px and up. Keep paragraphs at <code className="doc-inline">sm</code> (14px) or larger.</p>
      <div className="fund-type-card">
        {TYPE_SIZES.map(({ key, family, sample, role }) => (
          <div key={key} className="fund-type-row">
            <div className="fund-type-row__meta">
              <code className="doc-inline">font-size-{key}</code>
              <span>{family} · {role}</span>
            </div>
            <span
              className="fund-type-row__sample"
              style={{
                fontSize: `var(--gz-font-size-${key})`,
                fontFamily: key === "xl" ? "var(--gz-font-family-display)" : undefined,
              }}
            >
              {sample}
            </span>
          </div>
        ))}
      </div>

      <h2 className="doc-h2" id="spacing">Spacing</h2>
      <p className="doc-p">Start with <code className="doc-inline">2</code> between related controls, <code className="doc-inline">4</code> between cards and <code className="doc-inline">6</code> between sections. Layout gap numbers map directly to these tokens.</p>
      <div className="fund-space-card">
        {Object.entries(tokens.base.space).map(([key, token]) => (
          <div key={key} className="fund-space-row">
            <code className="doc-inline">space-{key}</code>
            <span className="fund-space-row__val">{token.value}</span>
            <span className="fund-space-row__track">
              <span className="fund-space-row__bar" style={{ width: `var(--gz-space-${key})` }} />
            </span>
          </div>
        ))}
      </div>

      <h2 className="doc-h2" id="radius">Radius</h2>
      <p className="doc-p">Use <code className="doc-inline">md</code> for controls, <code className="doc-inline">lg</code> for cards and <code className="doc-inline">xl</code> for dialogs. Reserve <code className="doc-inline">full</code> for pills and circular controls.</p>
      <div className="fund-tile-grid">
        {Object.entries(tokens.base.radius).map(([key, token]) => (
          <div key={key} className="fund-tile">
            <span className="fund-tile__box" style={{ borderRadius: `var(--gz-radius-${key})` }} />
            <strong>{key}</strong>
            <span className="fund-tile__val">{token.value}</span>
          </div>
        ))}
      </div>

      <h2 className="doc-h2" id="elevation">Elevation</h2>
      <p className="doc-p">Use the depth scale for a solid tactile edge. Keep the shadow anchored to the surface below it; materials adapt how depth is rendered.</p>
      <div className="fund-elev-stage">
        {ELEVATIONS.map(({ key, label, hint }) => (
          <div key={key} className="fund-elev-item">
            <span className="fund-sample fund-elev-box" style={{ boxShadow: `0 var(--gz-depth-${key}) 0 var(--gz-outline)` }}>
              {label}
            </span>
            <code className="doc-inline">depth-{key}</code>
            <span className="fund-tile__val">{hint}</span>
          </div>
        ))}
      </div>

      <h2 className="doc-h2" id="motion">Motion</h2>
      <p className="doc-p">Press and hold to feel rest vs active states. Tune timing profiles and export presets in <Link to="/docs/motion#studio">Motion Studio</Link>.</p>
      <div className="fund-motion-card">
        <div className="fund-motion-card__demo">
          <Button type="button" size="lg">Press and hold</Button>
          <span>Compare rest, hover and press depth</span>
        </div>
        <div className="fund-motion-card__scale">
          {MOTION_STEPS.map(({ key, label, hint }) => (
            <div key={key} className="fund-motion-chip">
              <code className="doc-inline">{key}</code>
              <strong>{label}</strong>
              <span>{hint}</span>
            </div>
          ))}
        </div>
      </div>

      <h2 className="doc-h2" id="layout">2D layout</h2>
      <p className="doc-p">Center a page with <code className="doc-inline">Container</code>. Stack sections vertically with <code className="doc-inline">Stack</code>, wrap actions in <code className="doc-inline">Inline</code> and let <code className="doc-inline">Grid</code> fit columns to available width.</p>
      <div className="fund-links-grid">
        <Link className="fund-link-card" to="/docs/components/layout">
          <span className="fund-link-card__icon"><NavIcon name="LayoutDashboard" size={20} /></span>
          <div><strong>Layout examples &amp; API</strong><span>Container, Stack, Inline and Grid primitives</span></div>
          <span className="fund-link-card__arrow" aria-hidden="true">→</span>
        </Link>
        <Link className="fund-link-card" to="/docs/tokens">
          <span className="fund-link-card__icon"><NavIcon name="SlidersHorizontal" size={20} /></span>
          <div><strong>All design tokens</strong><span>Every radius, space, depth, type and motion variable</span></div>
          <span className="fund-link-card__arrow" aria-hidden="true">→</span>
        </Link>
      </div>

      <h2 className="doc-h2" id="api-conventions">API conventions</h2>
      <p className="doc-p">Props follow consistent rules across 2D and Goozz Spatial. Where a component differs, its docs page states the exception.</p>
      <div className="fund-conv-grid">
        {CONVENTIONS.map(([title, body]) => (
          <section key={title} className="fund-conv-card">
            <h3>{title}</h3>
            <p>{body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
