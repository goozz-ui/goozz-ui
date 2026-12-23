import access from "../../../examples/business/Access.tsx?raw";
import { useId, useState } from "react";
import { Button, Inline, Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Stack, Switch, ToggleGroup, ToggleGroupItem } from "@/index";
import { BusinessWorkspace, type Settings, type Template } from "../examples/business";
import source from "../examples/business.tsx?raw";
import { CodeBlock } from "../site/CodeBlock";
import { NavIcon } from "../site/nav-icons";
import { setPalette, usePalette } from "../site/palette";

const starters: Record<Template, string> = {
  CRM: "Users",
  Analytics: "Activity",
  Admin: "LayoutDashboard",
  Operations: "InventoryBag",
};
const states = ["ready", "loading", "empty", "error"] as const;

function Choice<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: readonly T[]; onChange: (value: T) => void }) {
  const id = useId();
  return (
    <div className="business-studio__field">
      <Label htmlFor={id}>{label}</Label>
      <Select value={value} onValueChange={(next) => onChange(next as T)}>
        <SelectTrigger id={id}><SelectValue /></SelectTrigger>
        <SelectContent>{options.map((o) => <SelectItem key={o} value={o}>{o[0].toUpperCase() + o.slice(1)}</SelectItem>)}</SelectContent>
      </Select>
    </div>
  );
}

export function BusinessStudio() {
  const compact = useId();
  const [chosen, set] = useState<Settings>({ template: "CRM", compact: true, pageSize: 10 });
  const palette = usePalette() as NonNullable<Settings["palette"]> | "auto";   // the site's palette, so the starter never disagrees with the page
  const settings: Settings = { ...chosen, palette: palette === "auto" ? undefined : palette };
  const [state, setState] = useState<(typeof states)[number]>("ready");
  const [opened, remember] = useState<Template[]>(["CRM"]);
  const code = `"use client";
import "@goozz-ui/ui/styles.css";
import "@goozz-ui/ui/fonts.css";
${source.replace('from "@/index"', 'from "@goozz-ui/ui"')}
export default function App() {
  return <BusinessWorkspace settings={${JSON.stringify(settings)}} />;
}`;
  const file = (name: string, text: string, label: string, main = false) => (
    <Button asChild size="sm" variant={main ? "default" : "outline"}>
      <a download={name} href={"data:text/plain;charset=utf-8," + encodeURIComponent(text)}><NavIcon name="Download" size={15} />{label}</a>
    </Button>
  );
  return (
    <Stack className="business-studio" gap={5}>
      <div className="business-studio__bar">
        <ToggleGroup
          type="single" aria-label="Starter" value={settings.template}
          onValueChange={(next) => {
            const template = next as Template;
            if (!template) return;
            if (!opened.includes(template)) remember([...opened, template]);
            set({ ...chosen, template });
          }}
        >
          {(Object.keys(starters) as Template[]).map((template) => (
            <ToggleGroupItem key={template} value={template}><NavIcon name={starters[template]} size={15} />{template}</ToggleGroupItem>
          ))}
        </ToggleGroup>
        {file("App.tsx", code, "Download App.tsx", true)}
      </div>
      <div className="business-studio__controls">
        <Choice label="Palette" value={palette} options={["auto", "village", "meadow", "lotus", "river", "lantern", "white", "black"]} onChange={setPalette} />
        <Choice label="Page size" value={String(settings.pageSize)} options={["5", "10", "20"]} onChange={(size) => set({ ...chosen, pageSize: Number(size) })} />
        <Choice label="Table state" value={state} options={states} onChange={setState} />
        <div className="business-studio__switch">
          <Switch id={compact} checked={settings.compact} onCheckedChange={(on) => set({ ...chosen, compact: on })} />
          <Label htmlFor={compact}>Compact rows</Label>
        </div>
      </div>

      {opened.map((template) => (
        <div key={template} hidden={template !== settings.template}>
          <BusinessWorkspace settings={{ ...settings, template }} status={state} onRetry={() => setState("ready")} />
        </div>
      ))}

      <div className="business-studio__export">
        <div>
          <h3>Run it in your app</h3>
          <p>Install the package, then use the downloaded <code className="doc-inline">App.tsx</code> as your entry component. It carries the starter, palette and row size chosen above, with the sample records. Connect your own storage before you use real ones.</p>
          <CodeBlock code="npm install @goozz-ui/ui" />
        </div>
        <div>
          <h3>Add sign-in</h3>
          <p>A sign-in and onboarding form that checks its fields with React Hook Form and Zod. Bring your own submit handler, and verify the sign-in on your server.</p>
          <CodeBlock code="npm install react-hook-form @hookform/resolvers zod" />
          <Inline>{file("Access.tsx", access, "Download Access.tsx")}</Inline>
        </div>
      </div>
    </Stack>
  );
}
