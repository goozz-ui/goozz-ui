var e=`import * as React from "react";
import { SpatialAvatar, SpatialButton, SpatialHoverCard, SpatialText, useSpatialMeasure } from "@/spatial";
import { useSpatialFrame } from "@/spatial/surface";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";

const ABOUT = "Grows rice and luffa on 12 plots by the river. Farmer since spring 2024.";

function About() {
  const frame = useSpatialFrame();
  const measure = useSpatialMeasure();
  if (!frame) return null;
  const x = 52;
  const width = frame.width - x;
  const name = measure("Mai", "strong").height;
  const about = measure(ABOUT, "small", width).height;
  // The avatar is a group in metres from the centre of the card's content.
  const centre = frame.place({ x: 0, y: 0, width: 40, height: 40 });
  return (
    <>
      <group position={centre}>
        <SpatialAvatar fallback="M" />
      </group>
      <SpatialText variant="strong" box={{ x, y: 0, width, height: name }}>Mai</SpatialText>
      <SpatialText variant="small" tone="muted" box={{ x, y: name + 4, width, height: about }} maxWidth={width}>{ABOUT}</SpatialText>
    </>
  );
}

export default function SpatialHoverCardDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <SpatialDemoFrame status={open ? "Card open" : "Point at the name, or Tab to it"} camera={{ position: [0, 0.2, 2.3], fov: 38 }} target={[0, 0.2, 0]} orbit={{ minDistance: 0.6, maxDistance: 4.8 }}>
      <GoozzConsole />
      <SpatialText position={[0, 0.66, 0.04]}>The rice in this order was grown by</SpatialText>
      <SpatialHoverCard trigger={<SpatialButton id="demo-hover-card" label="Mai of Cloudvale" variant="outline" width={0.8} position={[0, 0.48, 0.04]} />} label={\`Mai. \${ABOUT}\`} onOpenChange={setOpen}>
        <About />
      </SpatialHoverCard>
    </SpatialDemoFrame>
  );
}
`;export{e as default};