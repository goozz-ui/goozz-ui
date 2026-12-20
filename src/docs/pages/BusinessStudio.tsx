import access from "../../../examples/business/Access.tsx?raw";
import { useState } from "react";
import { Button, Inline, Label, Stack } from "@/index";
import { BusinessWorkspace, type Settings, type Template } from "../examples/business";
import source from "../examples/business.tsx?raw";
import { NavIcon } from "../site/nav-icons";

const starters: Record<Template, string> = {
  CRM:"Users", Analytics:"Activity", Admin:"LayoutDashboard", Operations:"InventoryBag",
};

export function BusinessStudio() {
  const [settings,set] = useState<Settings>({template:"CRM",palette:"river",compact:true,pageSize:10});
  const [opened,remember] = useState<Template[]>(["CRM"]);
  const code = `"use client";
import "@goozz-ui/ui/styles.css";
import "@goozz-ui/ui/fonts.css";
${source.replace('from "@/index"', 'from "@goozz-ui/ui"')}
export default function App() {
  return <BusinessWorkspace settings={${JSON.stringify(settings)}} />;
}`;
  return <Stack className="business-studio">
    <p>Choose a starter. Each keeps its own sample records until reload. Exports include your configuration and original sample data only.</p>
    <Inline aria-label="Business templates">
      {(Object.keys(starters) as Template[]).map(template=>
        <Button key={template} variant={settings.template===template?"default":"outline"} aria-pressed={settings.template===template}
          onClick={()=>{
            if(!opened.includes(template)) remember([...opened,template]);
            set({...settings,template});
          }}><NavIcon name={starters[template]}/>{template}</Button>)}
    </Inline>
    <Inline gap={4}>
      <Label>Palette<select value={settings.palette} onChange={e=>set({...settings,palette:e.target.value as Settings["palette"]})}>
        {["river","lantern","village"].map(p=><option key={p}>{p}</option>)}</select></Label>
      <Label>Page size<select value={settings.pageSize} onChange={e=>set({...settings,pageSize:Number(e.target.value)})}>
        {[5,10,20].map(n=><option key={n}>{n}</option>)}</select></Label>
      <Label><input type="checkbox" checked={settings.compact} onChange={e=>set({...settings,compact:e.target.checked})}/>Compact rows</Label>
    </Inline>
    {opened.map(template=><div key={template} hidden={template!==settings.template}>
      <BusinessWorkspace settings={{...settings,template}}/>
    </div>)}
    <Inline>
      <Button asChild><a download="App.tsx" href={"data:text/plain;charset=utf-8,"+encodeURIComponent(code)}><NavIcon name="Download"/>Export React</a></Button>
      <Button asChild variant="outline"><a download="Access.tsx" href={"data:text/plain;charset=utf-8,"+encodeURIComponent(access)}><NavIcon name="Download"/>Sign-in and onboarding</a></Button>
      <Button asChild variant="outline"><a download="business.json" href={"data:application/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(settings,null,2))}><NavIcon name="Download"/>Export settings</a></Button>
    </Inline>
    <p>Install <code>@goozz-ui/ui</code> in a React TypeScript project and use the downloaded App.tsx as the entry component. Connect your own storage before using real records.</p>
    <p>Access.tsx uses React Hook Form and Zod. Install <code>react-hook-form @hookform/resolvers zod</code>. Supply your own submit handler and remount with a new key for each step. Verify sign-in on the server before showing onboarding.</p>
  </Stack>;
}
