var e=`import * as React from "react";
import { SpatialCombobox, SpatialFormField, type SpatialComboboxOption } from "@/spatial";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";

const crops: SpatialComboboxOption[] = [
  { value: "rice", label: "Rice", group: "Fields" },
  { value: "corn", label: "Corn", keywords: ["maize"], group: "Fields" },
  { value: "wheat", label: "Wheat", group: "Fields" },
  { value: "chilli", label: "Jalapeño", group: "Garden" },
  { value: "pumpkin", label: "Pumpkin", group: "Garden" },
  { value: "melon", label: "Melon (winter)", group: "Garden", disabled: true },
];

export default function SpatialComboboxDemo() {
  const [disabled, setDisabled] = React.useState(false);
  const [crop, setCrop] = React.useState<string | null>("rice");
  return (
    <SpatialDemoFrame
      toggles={[{ id: "disabled", label: "Disabled", checked: disabled, onChange: setDisabled }]}
      status={\`Crop: \${crop ?? "none"}\`}
      camera={{ position: [0.16, 0.24, 2.3], fov: 38 }}
      target={[0, 0.22, 0]}
      orbit={{ minDistance: 0.7, maxDistance: 4.8 }}
    >
      <GoozzConsole />
      <SpatialFormField label="Crop to plant" description="Try “maize”, or “jalapeno” without its accent." disabled={disabled} position={[0, 0.54, 0.03]}>
        <SpatialCombobox id="demo-combobox" label="Crop to plant" options={crops} value={crop} onValueChange={setCrop} placeholder="Type a crop" />
      </SpatialFormField>
    </SpatialDemoFrame>
  );
}
`;export{e as default};