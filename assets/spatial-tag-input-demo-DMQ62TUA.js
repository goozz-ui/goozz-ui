var e=`import * as React from "react";
import { SpatialFormField, SpatialTagInput } from "@/spatial";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";

export default function SpatialTagInputDemo() {
  const [disabled, setDisabled] = React.useState(false);
  const [tags, setTags] = React.useState<string[]>(["rice", "terraces", "rainy season"]);
  return (
    <SpatialDemoFrame
      toggles={[{ id: "disabled", label: "Disabled", checked: disabled, onChange: setDisabled }]}
      status={\`\${tags.length} of 8 tags\`}
      camera={{ position: [0.16, 0.24, 2.1], fov: 38 }}
      target={[0, 0.22, 0]}
      orbit={{ minDistance: 0.7, maxDistance: 4.8 }}
    >
      <GoozzConsole />
      <SpatialFormField label="Labels" description="Enter or a comma makes a tag." disabled={disabled} position={[0, 0.32, 0.03]}>
        <SpatialTagInput id="demo-tags" label="Labels" value={tags} onValueChange={setTags} maxTags={8} placeholder="Add a label" />
      </SpatialFormField>
    </SpatialDemoFrame>
  );
}
`;export{e as default};