var e=`import * as React from "react";
import { SpatialFormField, SpatialNumberField } from "@/spatial";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";

export default function SpatialNumberFieldDemo() {
  const [disabled, setDisabled] = React.useState(false);
  const [sacks, setSacks] = React.useState<number | null>(3);
  const [water, setWater] = React.useState<number | null>(1.5);
  return (
    <SpatialDemoFrame
      toggles={[{ id: "disabled", label: "Disabled", checked: disabled, onChange: setDisabled }]}
      status={\`Sacks: \${sacks ?? "empty"} · Water: \${water ?? "empty"} l\`}
      camera={{ position: [0.14, 0.36, 1.4], fov: 38 }}
      target={[0, 0.25, 0]}
      orbit={{ minDistance: 0.7, maxDistance: 4.8 }}
    >
      <GoozzConsole />
      <SpatialFormField label="Sacks of rice" description={sacks ? \`\${sacks * 40} coins at the market.\` : "Nothing to sell yet."} disabled={disabled} position={[0, 0.43, 0.03]}>
        <SpatialNumberField id="demo-number-sacks" label="Sacks of rice" value={sacks} onValueChange={setSacks} min={0} max={99} />
      </SpatialFormField>
      <SpatialFormField label="Water, litres" disabled={disabled} position={[0, 0.05, 0.03]}>
        <SpatialNumberField id="demo-number-water" label="Water, litres" value={water} onValueChange={setWater} min={0} max={10} step={0.25} />
      </SpatialFormField>
    </SpatialDemoFrame>
  );
}
`;export{e as default};