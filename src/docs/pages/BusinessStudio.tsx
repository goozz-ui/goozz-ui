import access from "../../../examples/business/Access.tsx?raw";
import { useState } from "react";
import { Button, Inline, Label, Stack } from "@/index";
import { BusinessWorkspace, type Settings, type Template } from "../examples/business";
import source from "../examples/business.tsx?raw";
import { NavIcon } from "../site/nav-icons";

const starters: Record<Template, string> = {
  CRM: "Users",
  Analytics: "Activity",
  Admin: "LayoutDashboard",
  Operations: "InventoryBag",
};

export function BusinessStudio() {
  const [settings, set] = useState<Settings>({ template: "CRM", palette: "village", compact: true, pageSize: 10 });
  const [opened, remember] = useState<Template[]>(["CRM"]);
  const code = `"use client";
import "@goozz-ui/ui/styles.css";
import "@goozz-ui/ui/fonts.css";
${source.replace('from "@/index"', 'from "@goozz-ui/ui"')}
export default function App() {
  return <BusinessWorkspace settings={${JSON.stringify(settings)}} />;
}`;
  return (
    <Stack className="business-studio">
      <div className="business-studio__bar">
        <div className="business-studio__bar-head">
          <p className="business-studio__note">Choose a starter. Each keeps its own sample records until reload. Exports include your configuration and original sample data only.</p>
          <Inline aria-label="Business templates" gap={2}>
            {(Object.keys(starters) as Template[]).map((template) => (
              <Button
                key={template}
                size="sm"
                variant={settings.template === template ? "default" : "outline"}
                aria-pressed={settings.template === template}
                onClick={() => {
                  if (!opened.includes(template)) remember([...opened, template]);
                  set({ ...settings, template });
                }}
              >
                <NavIcon name={starters[template]} size={15} />
                {template}
              </Button>
            ))}
          </Inline>
        </div>
        <div className="business-studio__controls">
          <Label className="business-studio__field">
            <span>Palette</span>
            <select value={settings.palette} onChange={(e) => set({ ...settings, palette: e.target.value as Settings["palette"] })}>
              {["village", "river", "lantern"].map((p) => <option key={p}>{p}</option>)}
            </select>
          </Label>
          <Label className="business-studio__field">
            <span>Page size</span>
            <select value={settings.pageSize} onChange={(e) => set({ ...settings, pageSize: Number(e.target.value) })}>
              {[5, 10, 20].map((n) => <option key={n}>{n}</option>)}
            </select>
          </Label>
          <Label className="studio-toggle" data-checked={settings.compact || undefined}>
            <input type="checkbox" checked={settings.compact} onChange={(e) => set({ ...settings, compact: e.target.checked })} />
            <span>Compact rows</span>
          </Label>
        </div>
      </div>

      {opened.map((template) => (
        <div key={template} hidden={template !== settings.template}>
          <BusinessWorkspace settings={{ ...settings, template }} />
        </div>
      ))}

      <div className="business-studio__export">
        <Inline gap={2}>
          <Button asChild size="sm"><a download="App.tsx" href={"data:text/plain;charset=utf-8," + encodeURIComponent(code)}><NavIcon name="Download" size={15} />Export React</a></Button>
          <Button asChild size="sm" variant="outline"><a download="Access.tsx" href={"data:text/plain;charset=utf-8," + encodeURIComponent(access)}><NavIcon name="Download" size={15} />Sign-in and onboarding</a></Button>
          <Button asChild size="sm" variant="outline"><a download="business.json" href={"data:application/json;charset=utf-8," + encodeURIComponent(JSON.stringify(settings, null, 2))}><NavIcon name="Download" size={15} />Export settings</a></Button>
        </Inline>
        <p className="business-studio__hint">Install <code className="doc-inline">@goozz-ui/ui</code> in a React TypeScript project and use the downloaded <code className="doc-inline">App.tsx</code> as the entry component. Connect your own storage before using real records.</p>
        <p className="business-studio__hint"><code className="doc-inline">Access.tsx</code> uses React Hook Form and Zod (<code className="doc-inline">react-hook-form @hookform/resolvers zod</code>). Supply your own submit handler and verify sign-in on the server before showing onboarding.</p>
      </div>
    </Stack>
  );
}
