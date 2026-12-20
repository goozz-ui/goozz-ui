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
    </article>
  );
}
