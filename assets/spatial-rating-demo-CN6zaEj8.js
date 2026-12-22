var e=`import * as React from "react";
import { SpatialRating, SpatialText } from "@/spatial";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";

export default function SpatialRatingDemo() {
  const [score, setScore] = React.useState(0);
  const [disabled, setDisabled] = React.useState(false);
  return (
    <SpatialDemoFrame
      toggles={[{ id: "disabled", label: "Disabled", checked: disabled, onChange: setDisabled }]}
      status={score ? \`You gave it \${score} of 5\` : "Pick a star"}
      camera={{ position: [0, 0.22, 2], fov: 38 }}
      target={[0, 0.22, 0]}
      orbit={{ minDistance: 0.6, maxDistance: 4.8 }}
    >
      <GoozzConsole />
      <SpatialText position={[0, 0.55, 0.04]}>Rate the pumpkin soup</SpatialText>
      <SpatialRating id="demo-rating" label="Rate the pumpkin soup" value={score} onValueChange={setScore} disabled={disabled} position={[0, 0.34, 0.04]} />
      <SpatialText position={[0, 0.12, 0.04]} tone="muted" variant="small">The village average: 4.3 of 5</SpatialText>
      <SpatialRating id="demo-rating-average" label="Pumpkin soup" value={4.3} readOnly position={[0, -0.04, 0.04]} />
    </SpatialDemoFrame>
  );
}
`;export{e as default};