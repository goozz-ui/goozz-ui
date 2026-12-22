var e=`import * as React from "react";
import { SpatialAlertDialog, SpatialButton } from "@/spatial";
import { GoozzConsole, SpatialDemoFrame } from "@/docs/spatial/demo-stage";

export default function SpatialAlertDialogDemo() {
  const [open, setOpen] = React.useState(true);
  const [busy, setBusy] = React.useState(false);
  const [removed, setRemoved] = React.useState(false);
  const timer = React.useRef(0);
  React.useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <SpatialDemoFrame
      status={busy ? "Removing the coop…" : open ? "A press outside does not close it: answer, or press Escape" : removed ? "The coop is gone" : "The coop stands"}
      camera={{ position: [0.1, 0.5, 1.55], fov: 38 }}
      target={[0, 0.3, 0]}
      orbit={{ minDistance: 0.6, maxDistance: 4.8 }}
    >
      <GoozzConsole />
      <SpatialAlertDialog
        trigger={<SpatialButton id="demo-alert-dialog-trigger" label="Remove coop" variant="destructive" width={0.42} position={[-0.42, 0.36, 0.02]} />}
        title="Remove the chicken coop?"
        description="The plot becomes empty again. Your hens move to the pond side; none are lost."
        actionLabel="Remove coop"
        cancelLabel="Keep it"
        pending={busy}
        open={open}
        onOpenChange={(next) => !busy && setOpen(next)}
        onAction={(event) => {
          event.preventDefault();
          setBusy(true);
          timer.current = window.setTimeout(() => {
            setBusy(false);
            setRemoved(true);
            setOpen(false);
          }, 1200);
        }}
        distance={2.2}
      />
    </SpatialDemoFrame>
  );
}
`;export{e as default};