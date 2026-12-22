import type { ComponentDoc } from "../content";

export const doc: ComponentDoc = {
  slug: "spatial-alert-dialog",
  title: "Spatial Alert Dialog",
  file: "spatial-alert-dialog",
  section: "Overlays",
  order: 22,
  short: "3D alert dialog: a question that needs an answer. A press outside does not close it.",
  card: {
    what: "The dialog's board asking to confirm an act, with the focus on Cancel.",
    props: "trigger, title, actionLabel, onAction, pending",
  },
  dependencies: ["three", "@react-three/fiber"],
  description:
    "3D twin of AlertDialog: the framed board bounces in over a dimmed scene with Cancel and a named action. A press outside does nothing, Escape cancels, the focus starts on Cancel, and a pending action shows its ring.",
  examples: [{ id: "spatial-alert-dialog-demo", description: "Remove a coop, open from the start. Press outside: it stays." }],
  usage: `import { SpatialAlertDialog, SpatialButton } from "@goozz-ui/ui/spatial"

<SpatialAlertDialog
  trigger={<SpatialButton label="Remove coop" variant="destructive" />}
  title="Remove the chicken coop?"
  description="The plot becomes empty again."
  actionLabel="Remove coop"
  cancelLabel="Keep it"
  onAction={removeCoop}
/>`,
  props: [
    { name: "trigger", type: "ReactElement", default: "required", description: "The one control that opens the dialog." },
    { name: "title / description", type: "string", default: "required / -", description: "The question and what will happen." },
    { name: "actionLabel / cancelLabel", type: "string", default: "required / Cancel", description: "Name the act, never \"OK\"." },
    { name: "actionVariant", type: "SpatialButtonVariant", default: "destructive", description: "Red by default; give another for an act that destroys nothing." },
    { name: "onAction", type: "(event: { preventDefault }) => void", default: "", description: "Called by the action. The dialog closes after it unless preventDefault() is called." },
    { name: "onCancel", type: "() => void", default: "", description: "Called by Cancel (not by Escape)." },
    { name: "pending", type: "boolean", default: "false", description: "The action shows its ring and Cancel is disabled." },
    { name: "open / defaultOpen / onOpenChange", type: "", default: "", description: "As SpatialDialog." },
    { name: "distance / material", type: "", default: "", description: "As SpatialDialog." },
  ],
  notes: [
    "Unlike the 2D one it is one component with props, not AlertDialogContent, Header, Footer and the rest, and its two buttons are the only controls on the board.",
    "The buttons stand side by side at the right, or the action over Cancel on a board narrower than 340px inside.",
  ],
};
