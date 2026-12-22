var e=`import { useState } from "react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

export default function AlertDialogPending() {
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  return (
    <AlertDialog open={open} onOpenChange={(o) => !saving && setOpen(o)}>
      <AlertDialogTrigger asChild><Button variant="secondary">End the season</Button></AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>End the season now?</AlertDialogTitle>
          <AlertDialogDescription>Crops still in the ground are harvested as they are, and winter starts.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={saving}>Keep growing</AlertDialogCancel>
          <AlertDialogAction
            variant="primary"
            pending={saving}
            onClick={(e) => {
              e.preventDefault(); // stay open until the work is done
              setSaving(true);
              setTimeout(() => { setSaving(false); setOpen(false); }, 1200);
            }}
          >
            End the season
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
`;export{e as default};