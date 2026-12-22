var e=`import { SpatialCopyButton, SpatialText } from "@/spatial";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";

export default function SpatialCopyButtonDemo() {
  return (
    <SpatialDemoFrame status="Press a button, then paste" camera={{ position: [0, 0.22, 1.8], fov: 38 }} target={[0, 0.22, 0]} orbit={{ minDistance: 0.6, maxDistance: 4.8 }}>
      <GoozzConsole />
      <SpatialText position={[-0.1, 0.4, 0.04]}>CLOUD-VALE-2026</SpatialText>
      <SpatialCopyButton id="demo-copy-code" value="CLOUD-VALE-2026" position={[0.34, 0.4, 0.04]} />
      <SpatialCopyButton id="demo-copy-link" value="https://www.goozz.io" label="Copy link" position={[0, 0.12, 0.04]} />
    </SpatialDemoFrame>
  );
}
`;export{e as default};