import { useState, type CSSProperties } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { GoozzProvider, Inline, Stack } from "@/components/ui/layout";
import tokens from "@/tokens/tokens.json";
import { CodeBlock } from "../site/CodeBlock";
import { NavIcon } from "../site/nav-icons";
import { Link } from "../site/router";

const components = { Button, Card, Badge, Input };
type Kind = keyof typeof components;
type Block = { kind: Kind; text: string };
const templates: Record<string, Block[]> = {
  "Farm shop": [{ kind: "Badge", text: "Spring market" }, { kind: "Card", text: "Carrot seeds · 20 coins" }, { kind: "Button", text: "Add to basket" }],
  "Task list": [{ kind: "Card", text: "Today's garden" }, { kind: "Input", text: "New task" }, { kind: "Button", text: "Add task" }],
  "Score board": [{ kind: "Badge", text: "Round one" }, { kind: "Card", text: "Harvest points" }, { kind: "Button", text: "Score a point" }],
};
const materials = ["plastic", "glass", "paper", "business"] as const;
type Palette = keyof typeof tokens.palettes;
const palettes = Object.keys(tokens.palettes) as Palette[];

const download = (file: string, text: string) => (
  <Button key={file} asChild size="sm" variant="outline">
    <a download={file} href={"data:text/plain;charset=utf-8," + encodeURIComponent(text)}>
      <NavIcon name="Download" size={15} />
      {file}
    </a>
  </Button>
);

export default function Studio() {
  const [template, setTemplate] = useState("Farm shop");
  const [drafts, setDrafts] = useState(templates);
  const blocks = drafts[template];
  function setBlocks(next: Block[]) {
    setDrafts({ ...drafts, [template]: next });
  }
  const [palette, setPalette] = useState<Palette>("village");
  const [material, setMaterial] = useState<(typeof materials)[number]>("plastic");
  const [compact, setCompact] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [sound, setSound] = useState(false);
  const [haptics, setHaptics] = useState(false);
  const [fontSize, setFontSize] = useState(16);
  const [lift, setLift] = useState<number>();
  const [duration, setDuration] = useState(220);
  const [radius, setRadius] = useState(12);
  const [gap, setGap] = useState(16);
  const [accent, setAccent] = useState<string>();
  const [width, setWidth] = useState("100%");
  const [items, setItems] = useState<string[]>([]);
  const tasks = template === "Task list";
  const unit = template === "Farm shop" ? "Basket" : "Score";
  const primary = accent ?? tokens.palettes[palette].colors.primary;
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(primary.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  const light = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const vars = {
    ...(fontSize === 16
      ? {}
      : {
          "--gz-font-size-md": fontSize + "px",
          "--gz-font-size-sm": fontSize - 2 + "px",
          "--gz-font-size-lg": fontSize + 4 + "px",
        }),
    ...(lift === undefined
      ? {}
      : {
          "--gz-depth-lift": lift + "px",
          "--gz-depth-lift-hover": (lift ? lift + 2 : 0) + "px",
          "--gz-depth-lift-sm": Math.max(0, lift - 2) + "px",
          "--gz-depth-press": Math.min(1, lift) + "px",
        }),
    ...(duration === 220 && !reduced
      ? {}
      : Object.fromEntries(["base", "layout", "enter"].map((key) => ["--gz-motion-" + key, (reduced ? 1 : duration) + "ms"]))),
    "--gz-primary": primary,
    "--gz-primary-text": light > 0.179 ? "#000000" : "#ffffff",
    "--gz-radius-md": radius + "px",
    "--gz-space-4": gap + "px",
  };
  const config = {
    palette,
    material,
    density: compact ? ("compact" as const) : ("comfortable" as const),
    motion: reduced ? ("reduced" as const) : ("system" as const),
    sound,
    haptics,
    gamepad: true,
  };
  const css = ".my-theme {\n" + Object.entries(vars).map(([k, v]) => "  " + k + ": " + v + ";").join("\n") + "\n}";
  function insert(kind: Kind, at = blocks.length) {
    setBlocks([...blocks.slice(0, at), { kind, text: kind }, ...blocks.slice(at)]);
  }
  function move(from: number, to: number) {
    const copy = blocks.slice();
    copy.splice(to, 0, ...copy.splice(from, 1));
    setBlocks(copy);
  }
  const code = `import { useState, type CSSProperties } from "react";
import { GoozzProvider, Stack, Button, Card, Badge, Input } from "@goozz-ui/ui";
import "@goozz-ui/ui/styles.css";
import "@goozz-ui/ui/paper.css";

export default function App() {
  const [items, setItems] = useState<string[]>([]);
  function add(form: HTMLFormElement) {
    const entry = ${tasks ? 'new FormData(form).getAll("field").map(String).join(" ").trim()' : '"1"'};
    if (entry) setItems([...items, entry]);
    form.reset();
  }
  return <GoozzProvider {...${JSON.stringify(config)} as const} style={${JSON.stringify(vars)} as CSSProperties}>
    <Stack asChild><form onSubmit={event => { event.preventDefault(); add(event.currentTarget); }}>
${blocks
  .map(({ kind, text: label }) => {
    const text = label.trim() || kind;
    return kind === "Input"
      ? `      <Input aria-label={${JSON.stringify(text)}} placeholder={${JSON.stringify(text)}} name="field" />`
      : `      <${kind}${kind === "Button" ? ' type="submit"' : ""}>{${JSON.stringify(text)}}</${kind}>`;
  })
  .join("\n")}
      <output>${tasks ? '{items.join(" · ")}' : unit + ": {items.length}"}</output>
    </form></Stack>
  </GoozzProvider>;
}`;

  return (
    <article className="studio">
      <header className="doc-hero-band">
        <h1 className="doc-h1">Goozz Studio</h1>
        <p className="doc-eyebrow">Interactive theme &amp; component builder</p>
        <p className="doc-lead">Choose a starter, tune palette, material and layout tokens, arrange blocks and export a working React component.</p>
      </header>

      <section className="studio-panel" aria-labelledby="studio-templates-h">
        <div className="studio-panel__head">
          <h2 id="studio-templates-h" className="studio-panel__title">Templates</h2>
          <span className="studio-panel__hint">Each starter keeps its edits until reload</span>
        </div>
        <div className="studio-toolbar">
          <Inline gap={2}>
            {Object.keys(templates).map((t) => (
              <Button key={t} size="sm" variant={template === t ? "default" : "outline"} aria-pressed={template === t} onClick={() => { setTemplate(t); setItems([]); }}>
                {t}
              </Button>
            ))}
          </Inline>
          <Button size="sm" variant="outline" disabled={blocks === templates[template]} onClick={() => { setBlocks(templates[template]); setItems([]); }}>
            Reset blocks
          </Button>
        </div>
      </section>

      <section className="studio-stage-card" aria-labelledby="studio-preview-h">
        <div className="studio-stage-card__bar">
          <h2 id="studio-preview-h" className="studio-panel__title">Live preview</h2>
          <div className="studio-meta-pills">
            <span>{palette}</span>
            <span>{material}</span>
            <span>{width === "100%" ? "Fill" : width}</span>
          </div>
        </div>
        <div className="studio-stage-card__well">
          <GoozzProvider {...config} className="studio-preview" style={{ ...vars, width } as CSSProperties}>
            <Stack asChild>
              <form
                key={template}
                onSubmit={(event) => {
                  event.preventDefault();
                  const form = event.currentTarget;
                  const entry = tasks ? new FormData(form).getAll("field").map(String).join(" ").trim() : "1";
                  if (entry) setItems([...items, entry]);
                  form.reset();
                }}
              >
                {blocks.map(({ kind, text: label }, i) => {
                  const text = label.trim() || kind;
                  if (kind === "Input") return <Input key={i} aria-label={text} placeholder={text} name="field" />;
                  if (kind === "Button") return <Button key={i} type="submit">{text}</Button>;
                  const Tag = components[kind];
                  return <Tag key={i}>{text}</Tag>;
                })}
                <output className="studio-output">{tasks ? items.join(" · ") : unit + ": " + items.length}</output>
              </form>
            </Stack>
          </GoozzProvider>
        </div>
      </section>

      <section className="studio-panel" aria-labelledby="studio-theme-h">
        <div className="studio-panel__head">
          <h2 id="studio-theme-h" className="studio-panel__title">Theme builder</h2>
          <span className="studio-panel__hint">Controls update the preview and exported CSS live</span>
        </div>
        <div className="studio-controls-grid">
          <label className="studio-field">
            <span className="studio-field__label">Palette</span>
            <select value={palette} onChange={(e) => { setPalette(e.target.value as Palette); setAccent(undefined); }}>
              {palettes.map((p) => <option key={p}>{p}</option>)}
            </select>
          </label>
          <label className="studio-field">
            <span className="studio-field__label">Material</span>
            <select value={material} onChange={(e) => setMaterial(e.target.value as typeof material)}>
              {materials.map((m) => <option key={m}>{m}</option>)}
            </select>
          </label>
          <label className="studio-field">
            <span className="studio-field__label">Primary <code>{primary}</code></span>
            <span className="studio-color-wrap">
              <input type="color" value={primary} onChange={(e) => setAccent(e.target.value)} />
              <span className="studio-color-hex">{primary}</span>
            </span>
          </label>
          <label className="studio-field">
            <span className="studio-field__label">Preview width</span>
            <select value={width} onChange={(e) => setWidth(e.target.value)}>
              <option value="100%">Fill</option>
              <option>320px</option>
              <option>480px</option>
            </select>
          </label>
          <label className="studio-field">
            <span className="studio-field__label">Radius <code>{radius}px</code></span>
            <input type="range" min="0" max="32" value={radius} onChange={(e) => setRadius(+e.target.value)} />
          </label>
          <label className="studio-field">
            <span className="studio-field__label">Spacing <code>{gap}px</code></span>
            <input type="range" min="4" max="32" value={gap} onChange={(e) => setGap(+e.target.value)} />
          </label>
        </div>
        <div className="studio-toggles">
          {([["Compact", compact, setCompact], ["Reduce motion", reduced, setReduced], ["Sound", sound, setSound], ["Haptics", haptics, setHaptics]] as const).map(([label, on, set]) => (
            <label key={label} className="studio-toggle" data-checked={on || undefined}>
              <input type="checkbox" checked={on} onChange={(e) => set(e.target.checked)} />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </section>

      <section className="studio-panel" aria-labelledby="studio-compose-h">
        <div className="studio-panel__head">
          <h2 id="studio-compose-h" className="studio-panel__title">Compose</h2>
          <span className="studio-panel__hint">Click to append or drag a control onto a row</span>
        </div>
        <div className="studio-palette-bar">
          {(Object.keys(components) as Kind[]).map((k) => (
            <Button key={k} size="sm" variant="outline" draggable onDragStart={(e) => e.dataTransfer.setData("text/plain", k)} onClick={() => insert(k)}>
              + {k}
            </Button>
          ))}
        </div>
        <div className="studio-rows">
          {blocks.map(({ kind, text }, i) => (
            <div
              className="studio-row"
              key={i}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const k = e.dataTransfer.getData("text/plain") as Kind;
                if (Object.hasOwn(components, k)) insert(k, i);
              }}
            >
              <label className="studio-row__field">
                <span className="studio-row__kind">{kind}</span>
                <Input value={text} onChange={(e) => setBlocks(blocks.map((b, j) => (j === i ? { ...b, text: e.target.value } : b)))} />
              </label>
              <Button size="sm" variant="outline" disabled={!i} aria-label={"Move up " + (i + 1)} onClick={() => move(i, i - 1)}>↑</Button>
              <Button size="sm" variant="outline" disabled={i === blocks.length - 1} aria-label={"Move down " + (i + 1)} onClick={() => move(i, i + 1)}>↓</Button>
              <Button size="sm" variant="outline" aria-label={"Remove " + (i + 1)} onClick={() => setBlocks(blocks.filter((_, j) => j !== i))}>×</Button>
            </div>
          ))}
        </div>
      </section>

      <section className="studio-panel" aria-labelledby="studio-scale-h">
        <div className="studio-panel__head">
          <h2 id="studio-scale-h" className="studio-panel__title">Typography, elevation and motion</h2>
          <span className="studio-panel__hint">Fine-tune base scale overrides</span>
        </div>
        <div className="studio-controls-grid">
          <label className="studio-field">
            <span className="studio-field__label">Body type <code>{fontSize}px</code></span>
            <input type="range" min="14" max="22" value={fontSize} onChange={(e) => setFontSize(+e.target.value)} />
          </label>
          <label className="studio-field">
            <span className="studio-field__label">Elevation</span>
            <select value={lift ?? ""} onChange={(e) => setLift(e.target.value === "" ? undefined : +e.target.value)}>
              <option value="">Material default</option>
              {[0, 3, 5, 7, 9].map((n) => <option value={n} key={n}>{n}px</option>)}
            </select>
          </label>
          <label className="studio-field">
            <span className="studio-field__label">Transition <code>{reduced ? 1 : duration}ms</code></span>
            <input type="range" disabled={reduced} min="80" max="500" step="20" value={duration} onChange={(e) => setDuration(+e.target.value)} />
          </label>
        </div>
      </section>

      <section className="studio-panel" aria-labelledby="studio-export-h">
        <div className="studio-panel__head">
          <h2 id="studio-export-h" className="studio-panel__title">Export</h2>
          <Link className="studio-panel__link" to="/docs/motion#studio">Open Motion Studio →</Link>
        </div>
        <div className="studio-downloads">
          {download("App.tsx", code)}
          {download("theme.css", css)}
          {download("theme.ts", "export const theme = " + JSON.stringify({ ...config, vars }, null, 2) + " as const;\n")}
          {download("theme.json", JSON.stringify({ ...config, vars }, null, 2))}
        </div>
        <CodeBlock code={code} title="App.tsx" maxHeight={360} />
        <CodeBlock code={css} title="theme.css" />
      </section>
    </article>
  );
}
