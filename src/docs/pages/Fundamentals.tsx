import { Button } from "@/components/ui/button";
import { Grid, Inline, Stack } from "@/components/ui/layout";
import tokens from "@/tokens/tokens.json";
import { Link } from "../site/router";

export function Fundamentals() {
  return (
    <article>
      <h1 className="doc-h1">Fundamentals</h1>
      <p className="doc-lead">Build a page with the same roles and scales as Goozz controls. Switch the palette or material in the toolbar to compare the samples.</p>
      <h2 className="doc-h2" id="colour">Colour</h2>
      <p className="doc-p">Pair each fill with its text role. For ordinary copy use --gz-text on --gz-surface. Explore the <Link to="/docs/palettes">palettes</Link>.</p>
      <Inline>{["primary", "secondary", "success", "info", "reward", "danger"].map(role =>
        <span key={role} className="fund-sample" style={{ background: `var(--gz-${role})`, color: `var(--gz-${role}-text)` }}>{role}</span>
      )}</Inline>
      <h2 className="doc-h2" id="type">Typography</h2>
      <p className="doc-p">Use the text family for body copy and the display family for titles. Keep paragraphs at sm or larger.</p>
      <Stack gap={2}>{["xl", "lg", "md", "sm"].map(size =>
        <span key={size} style={{ fontSize: `var(--gz-font-size-${size})`, fontFamily: size === "xl" ? "var(--gz-font-family-display)" : undefined }}>{size} · Greenhouse</span>
      )}</Stack>
      <h2 className="doc-h2" id="spacing">Spacing</h2>
      <p className="doc-p">Start with 2 between related controls, 4 between cards and 6 between sections. Gap numbers select spacing tokens.</p>
      <Inline>{Object.entries(tokens.base.space).map(([key, token]) =>
        <Stack key={key} gap={1}><span>{key}</span><span style={{ background: "var(--gz-primary)", height: "var(--gz-space-2)", width: `var(--gz-space-${key})` }} />{token.value}</Stack>
      )}</Inline>
      <h2 className="doc-h2" id="radius">Radius</h2>
      <p className="doc-p">Use md for controls, lg for cards and xl for dialogs. Reserve full for pills and circular controls.</p>
      <Inline>{Object.keys(tokens.base.radius).map(key =>
        <span key={key} className="fund-sample" style={{ borderRadius: `var(--gz-radius-${key})` }}>{key}</span>
      )}</Inline>
      <h2 className="doc-h2" id="elevation">Elevation</h2>
      <p className="doc-p">Use the depth scale for a solid edge. Keep the shadow on the surface below it. Materials can change how depth is drawn.</p>
      <Inline gap={4}>{["press", "lift-sm", "lift", "lift-hover"].map(key =>
        <span key={key} className="fund-sample" style={{ boxShadow: `0 var(--gz-depth-${key}) 0 var(--gz-outline)` }}>{key}</span>
      )}</Inline>
      <h2 className="doc-h2" id="motion">Motion</h2>
      <p className="doc-p">Press and hold to compare rest and active states. Use fast for hover, base for state changes and slow for larger transitions. Tune profiles and export presets in <Link to="/docs/motion#studio">Motion Studio</Link>.</p>
      <Button type="button">Press and hold</Button>
      <h2 className="doc-h2" id="layout">2D layout</h2>
      <p className="doc-p">Center a page with Container. Stack sections vertically, wrap actions in Inline and let Grid fit columns to the available width.</p>
      <Grid><Link to="/docs/components/layout">Layout examples and API</Link><Link to="/docs/tokens">All design tokens</Link></Grid>
      <h2 className="doc-h2" id="api-conventions">API conventions</h2>
      <p className="doc-p">Props follow the same rules in 2D and in Goozz Spatial. Where a component differs, its page says so.</p>
      <ul className="doc-p list-disc pl-5">
        <li><strong>Refs.</strong> 2D components pass <code>ref</code> to their root element (React 19). Spatial components that stand in the scene take <code>ref</code> to their root <code>THREE.Group</code>; overlays on a SpatialLayer and compound parts do not.</li>
        <li><strong>Controlled state.</strong> <code>value</code> / <code>defaultValue</code> / <code>onValueChange</code>; <code>open</code> / <code>defaultOpen</code> / <code>onOpenChange(open)</code>; selection is <code>selectedId</code> / <code>defaultSelectedId</code> / <code>onSelect(entity | null)</code>. <code>onSelect</code> only reports a change of selection; pressing an item without selecting it is <code>onActivate</code> or a verb such as <code>onBuy</code>.</li>
        <li><strong>Exceptions that stay.</strong> Inventory selects by slot, so <code>selectedIndex</code>. SeasonCalendar selects a day number, so <code>selectedDay</code>. CharacterInfo selects an equipment slot (<code>selectedEquipment</code>, <code>onEquipmentSelect</code>). PerkPicker is a form value (<code>value</code> / <code>onValueChange</code>). GameMenu <code>values</code> is controlled only: your app persists settings. Calendar <code>disabled</code> is a predicate <code>(day) =&gt; boolean</code> (react-day-picker). DataTable keeps <code>enableSelection</code> and <code>onRowClick</code> (TanStack naming).</li>
        <li><strong>Busy and error.</strong> <code>pending</code> means an action is in flight; <code>loading</code> (Leaderboard) means the data is not there yet and draws skeleton rows. <code>error</code> is <code>boolean | string</code>; a string becomes the tooltip.</li>
        <li><strong>Sizes and tones.</strong> <code>size</code> is <code>"sm" | "md" | "lg"</code> (<code>"default"</code> is accepted as <code>"md"</code> on Button, Avatar and Progress). Pixel sizes are named for what they size (<code>slotSize</code>); CharacterPortrait, MiniMap and Crosshair keep a pixel <code>size</code>, and so does SpatialCharacterPortrait. <code>variant</code> picks the skin and <code>"destructive"</code> is the danger skin; <code>tone</code> picks a colour role and <code>"danger"</code> is its danger value (ComboCounter and CharacterStatus accept both). <code>isActive</code> on PaginationLink stays for shadcn parity. <code>kind</code>, <code>effect</code> and <code>layout</code> (SpeedLines, SceneWeather, SceneTransition, RewardChip) name a motion or particle type, not a skin.</li>
        <li><strong>Strings.</strong> Translatable text goes in <code>labels</code> (<code>Partial&lt;XLabels&gt;</code>); <code>title</code> and <code>emptyText</code> are content. <code>label</code> is visible text (Knob, Gauge, GrowthTimer, ComboCounter); an accessible name without visible text is <code>aria-label</code>. In Spatial, <code>label</code> is the name the screen-reader mirror reads.</li>
        <li><strong>Formatters.</strong> <code>format&lt;Thing&gt;(value, ...)</code>. GameMenu <code>formatValue(setting, value)</code> keeps its argument order.</li>
        <li><strong>Events in Spatial.</strong> Spatial uses <code>onPress</code> and <code>onRowPress</code> where 2D uses <code>onClick</code> and <code>onRowClick</code>. SpatialPurchaseDialog <code>error</code> is a string (it is painted on the canvas); the 2D one takes a ReactNode.</li>
        <li><strong>Internal helper.</strong> <code>PortalTheme</code> carries the material and palette into Radix overlays. It is importable but not part of the stable surface.</li>
      </ul>
    </article>
  );
}
