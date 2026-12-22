var e=`import * as React from "react";
import { SpatialFileUpload, SpatialFileUploadItem } from "@/spatial";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";

type Row = { name: string; size: number; progress?: number; error?: string };

export default function SpatialFileUploadDemo() {
  const [disabled, setDisabled] = React.useState(false);
  const [rows, setRows] = React.useState<Row[]>([
    { name: "terrace.jpg", size: 1_240_000, progress: 40 },
    { name: "harvest-report-from-the-upper-terraces-2026.pdf", size: 320_000, progress: 100 },
    { name: "drone.mp4", size: 82_000_000, error: "Larger than 5 MB" },
  ]);
  const add = (files: Row[]) => setRows((now) => [...now.filter((row) => !files.some((file) => file.name === row.name)), ...files].slice(-3));
  return (
    <SpatialDemoFrame
      toggles={[{ id: "disabled", label: "Disabled", checked: disabled, onChange: setDisabled }]}
      status={\`\${rows.length} files\`}
      camera={{ position: [0.16, 0.24, 2.1], fov: 38 }}
      target={[0, 0.22, 0]}
      orbit={{ minDistance: 0.7, maxDistance: 4.8 }}
    >
      <GoozzConsole />
      <SpatialFileUpload
        id="demo-upload"
        multiple
        accept="image/*,.pdf"
        maxSize={5_000_000}
        disabled={disabled}
        onFiles={(files) => add(files.map((file) => ({ name: file.name, size: file.size, progress: 100 })))}
        onReject={(rejected) => add(rejected.map(({ file, reason }) => ({ name: file.name, size: file.size, error: reason === "size" ? "Larger than 5 MB" : "Not a picture or a PDF" })))}
        position={[0, 0.5, 0.03]}
        scale={0.72}
      >
        Pictures and PDFs up to 5 MB
      </SpatialFileUpload>
      {rows.map((row, at) => (
        <SpatialFileUploadItem key={row.name} {...row} onRemove={() => setRows((now) => now.filter((other) => other.name !== row.name))} position={[0, 0.22 - at * 0.155, 0.04]} scale={0.72} />
      ))}
    </SpatialDemoFrame>
  );
}
`;export{e as default};