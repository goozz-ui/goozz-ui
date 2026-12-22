var e=`import * as React from "react";
import { Search, X } from "@goozz-ui/icons";
import { SpatialFormField, SpatialInputGroup } from "@/spatial";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";

export default function SpatialInputGroupDemo() {
  const [disabled, setDisabled] = React.useState(false);
  const [search, setSearch] = React.useState("rice");
  const [copied, setCopied] = React.useState(0);
  return (
    <SpatialDemoFrame
      toggles={[{ id: "disabled", label: "Disabled", checked: disabled, onChange: setDisabled }]}
      status={\`Search: \${search || "empty"} · Copied \${copied} times\`}
      camera={{ position: [0.16, 0.24, 2.1], fov: 38 }}
      target={[0, 0.22, 0]}
      orbit={{ minDistance: 0.7, maxDistance: 4.8 }}
    >
      <GoozzConsole />
      <SpatialInputGroup id="demo-group-search" label="Search crops" placeholder="Search crops" value={search} onValueChange={setSearch} disabled={disabled} before={<Search tint={false} />} action={{ label: "Clear", icon: <X tint={false} />, onPress: () => setSearch("") }} position={[0, 0.58, 0.03]} />
      <SpatialFormField label="Price" disabled={disabled} position={[0, 0.3, 0.03]}>
        <SpatialInputGroup id="demo-group-price" label="Price" defaultValue="12" after="coins / kg" />
      </SpatialFormField>
      <SpatialInputGroup id="demo-group-link" label="Village link" defaultValue="village.goozz.io" before="https://" action={{ label: "Copy", onPress: () => setCopied((n) => n + 1) }} disabled={disabled} position={[0, -0.02, 0.03]} />
    </SpatialDemoFrame>
  );
}
`;export{e as default};