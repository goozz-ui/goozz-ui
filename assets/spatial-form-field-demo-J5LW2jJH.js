var e=`import * as React from "react";
import { SpatialFormField, SpatialInput, SpatialNumberField } from "@/spatial";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";

export default function SpatialFormFieldDemo() {
  const [disabled, setDisabled] = React.useState(false);
  const [name, setName] = React.useState("Cloudvale");
  const [plots, setPlots] = React.useState<number | null>(14);
  return (
    <SpatialDemoFrame
      toggles={[{ id: "disabled", label: "Disabled", checked: disabled, onChange: setDisabled }]}
      status={\`Village: "\${name}" · Plots: \${plots ?? "none"}\`}
      camera={{ position: [0.14, 0.33, 1.5], fov: 38 }}
      target={[0, 0.22, 0]}
      orbit={{ minDistance: 0.7, maxDistance: 4.8 }}
    >
      <GoozzConsole />
      <SpatialFormField label="Village name" description="Up to 12 letters, on the sign at the gate." error={name.trim() ? undefined : "The village needs a name."} required disabled={disabled} position={[0, 0.46, 0.03]}>
        <SpatialInput id="demo-form-name" label="Village name" value={name} onValueChange={setName} maxLength={12} />
      </SpatialFormField>
      <SpatialFormField label="Plots" error={(plots ?? 0) > 12 ? "Your land holds 12 plots." : undefined} disabled={disabled} position={[0, -0.02, 0.03]}>
        <SpatialNumberField id="demo-form-plots" label="Plots" value={plots} onValueChange={setPlots} min={1} max={40} />
      </SpatialFormField>
    </SpatialDemoFrame>
  );
}
`;export{e as default};