# Spatial Alert Dialog

3D twin of AlertDialog: the framed board bounces in over a dimmed scene with Cancel and a named action. A press outside does nothing, Escape cancels, the focus starts on Cancel, and a pending action shows its ring.

Docs: https://www.goozz.io/docs/components/spatial-alert-dialog/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/spatial-alert-dialog`

### Usage

```tsx
import { SpatialAlertDialog, SpatialButton } from "@goozz-ui/ui/spatial"

<SpatialAlertDialog
  trigger={<SpatialButton label="Remove coop" variant="destructive" />}
  title="Remove the chicken coop?"
  description="The plot becomes empty again."
  actionLabel="Remove coop"
  cancelLabel="Keep it"
  onAction={removeCoop}
/>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| trigger | `ReactElement` | `required` | The one control that opens the dialog. |
| title / description | `string` | `required / -` | The question and what will happen. |
| actionLabel / cancelLabel | `string` | `required / Cancel` | Name the act, never "OK". |
| actionVariant | `SpatialButtonVariant` | `destructive` | Red by default; give another for an act that destroys nothing. |
| onAction | `(event: { preventDefault }) => void` | – | Called by the action. The dialog closes after it unless preventDefault() is called. |
| onCancel | `() => void` | – | Called by Cancel (not by Escape). |
| pending | `boolean` | `false` | The action shows its ring and Cancel is disabled. |
| open / defaultOpen / onOpenChange | `` | – | As SpatialDialog. |
| distance / material | `` | – | As SpatialDialog. |

Unlike the 2D one it is one component with props, not AlertDialogContent, Header, Footer and the rest, and its two buttons are the only controls on the board.

The buttons stand side by side at the right, or the action over Cancel on a board narrower than 340px inside.

### Example

```tsx
import * as React from "react";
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
```

### Source (spatial/components/spatial-alert-dialog.tsx)

```tsx
// The kit's alert dialog (src/components/ui/alert-dialog.tsx, on the Dialog's rules): a question that needs an
// answer. A press outside does not close it, Escape and Cancel do, and the focus starts on Cancel.
import * as React from "react";
import { ALERT_DIALOG, alertDialogFooter } from "../alert-dialog-state";
import { BUTTON, buttonWidth } from "../button-state";
import { reduceSpatialDialog } from "../dialog-state";
import { SpatialTriggerContext, SpatialTriggerOpensContext, useOptionalSpatialContext, useSpatialNote, useSpatialTrigger } from "../input";
import { SpatialLayer } from "../layer";
import { LAYER_RULE } from "../layer-rule";
import { mirrorNoteDom } from "../mirror-state";
import { useSpatialMeasure } from "../text";
import { useGoozzSpatialTheme, type GoozzSpatialMaterial } from "../theme";
import { SpatialButton, type SpatialButtonVariant } from "./spatial-button";
import { SpatialBoardBody, useBoardOpen, useSpatialDialogFlow } from "./spatial-dialog";

export type SpatialAlertDialogProps = {
  /** The one control that opens the dialog. */
  trigger: React.ReactElement;
  title: string;
  /** What will happen, under the title. A screen reader hears it with the question. */
  description?: string;
  /** Names the act ("Remove coop"), never "OK". */
  actionLabel: string;
  cancelLabel?: string;
  /** Red by default: give another for an act that destroys nothing. */
  actionVariant?: SpatialButtonVariant;
  /** Called by the action. The dialog closes after it, unless it calls preventDefault(), as on the 2D button. */
  onAction?: (event: { preventDefault: () => void }) => void;
  onCancel?: () => void;
  /** The act is being done: the action shows its ring and Cancel is out of reach. Keep `open` yourself until it is done. */
  pending?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  distance?: number;
  material?: GoozzSpatialMaterial;
};

type FooterProps = Pick<SpatialAlertDialogProps, "actionLabel" | "actionVariant" | "pending" | "material"> & {
  id: string;
  under: number;
  cancelLabel: string;
  onAction: () => void;
  onCancel: () => void;
};

function Footer({ id, under, actionLabel, cancelLabel, actionVariant = "destructive", pending = false, material, onAction, onCancel }: FooterProps) {
  const flow = useSpatialDialogFlow();
  const measure = useSpatialMeasure();
  const { colors } = useGoozzSpatialTheme(material);
  const focus = useOptionalSpatialContext()?.focusMirror;
  const cancelId = `${id}-cancel`;
  const there = Boolean(flow);
  React.useEffect(() => {
    if (there) focus?.(cancelId);
  }, [there, focus, cancelId]);
  if (!flow) return null;
  const wide = (label: string) => buttonWidth(measure(label, "label").width, "md", colors.isGlass);
  const boxes = alertDialogFooter(flow.width, flow.at + under, wide(cancelLabel), wide(actionLabel), BUTTON.minHeight.md);
  return (
    <>
      <SpatialButton id={cancelId} label={cancelLabel} variant="secondary" box={boxes.cancel} disabled={pending} material={material} onPress={onCancel} />
      <SpatialButton id={`${id}-action`} label={actionLabel} variant={actionVariant} box={boxes.action} pending={pending} material={material} onPress={onAction} />
    </>
  );
}

/** The question for a screen reader, inside the board's own node of the mirror. */
function Question({ id, text }: { id: string; text: string }) {
  useSpatialNote(id, "text", text);
  return null;
}

/**
 * 3D alert dialog: the dialog's framed board asking to confirm an act, with Cancel and the named action. A press
 * outside does not close it, the focus starts on Cancel, and a pending action holds it.
 */
function SpatialAlertDialog({ trigger, title, description, actionLabel, cancelLabel = "Cancel", actionVariant, onAction, onCancel, pending, open: controlledOpen, defaultOpen = false, onOpenChange, distance, material }: SpatialAlertDialogProps) {
  const id = `spatial-alert-dialog-${React.useId()}`;
  const boardTrigger = useSpatialTrigger();
  const { tokens } = useGoozzSpatialTheme(material);
  const [open, setWanted] = useBoardOpen(boardTrigger, controlledOpen, defaultOpen, onOpenChange);
  const opens = React.useMemo(() => ({ haspopup: "dialog" as const, expanded: open, onActivate: () => setWanted((state) => reduceSpatialDialog(state, { type: "trigger" })) }), [open, setWanted]);
  const close = () => setWanted((state) => reduceSpatialDialog(state, { type: "close" }));
  return (
    <>
      <SpatialTriggerOpensContext.Provider value={opens}>
        <SpatialTriggerContext.Provider value={boardTrigger.context}>{trigger}</SpatialTriggerContext.Provider>
      </SpatialTriggerOpensContext.Provider>
      <SpatialLayer
        kind="dialog"
        role="alertdialog"
        size={{ width: LAYER_RULE.dialog.width, height: "auto" }}
        open={open}
        onOpenChange={(next) => setWanted({ open: next })}
        closeOnOutside={false}
        autoFocus={false}
        describedby={description ? mirrorNoteDom(`${id}-description`) : undefined}
        label={title}
        distance={distance}
        material={material}
      >
        {description && <Question id={`${id}-description`} text={description} />}
        <SpatialBoardBody title={title} description={description} gap={ALERT_DIALOG.headGap}>
          <Footer
            id={id}
            // The header keeps gap-2 inside; the footer is the dialog grid's next item, --gz-space-4 under it.
            under={tokens.space["4"] - ALERT_DIALOG.headGap}
            actionLabel={actionLabel}
            cancelLabel={cancelLabel}
            actionVariant={actionVariant}
            pending={pending}
            material={material}
            onCancel={() => {
              onCancel?.();
              close();
            }}
            onAction={() => {
              let kept = false;
              onAction?.({ preventDefault: () => (kept = true) });
              if (!kept) close();
            }}
          />
        </SpatialBoardBody>
      </SpatialLayer>
    </>
  );
}

export { SpatialAlertDialog };
```

npm: `import { SpatialAlertDialog } from "@goozz-ui/ui/spatial"` (after `npm install @goozz-ui/ui three @react-three/fiber @react-three/xr`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
