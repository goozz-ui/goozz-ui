var e=`import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { MediaLibrary, type MediaItem } from "@/components/ui/media-library";
import { FILES } from "./media-library-files";

function Chooser({ label, several, onChosen }: { label: string; several?: boolean; onChosen: (items: MediaItem[]) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button>{label}</Button></DialogTrigger>
      <DialogContent aria-describedby={undefined}>
        <DialogTitle>{label}</DialogTitle>
        <MediaLibrary items={FILES} pageSize={12} chooseMultiple={several} onSelect={(items) => { onChosen(items); setOpen(false); }} />
      </DialogContent>
    </Dialog>
  );
}

export default function MediaLibraryChoose() {
  const [chosen, setChosen] = useState<MediaItem[]>([]);
  return (
    <div className="grid justify-items-center gap-3">
      <div className="flex flex-wrap justify-center gap-3">
        <Chooser label="Choose a cover" onChosen={setChosen} />
        <Chooser label="Choose for a post" several onChosen={setChosen} />
      </div>
      <p role="status" className="m-0 text-center text-sm text-[var(--gz-text-muted)]">
        {chosen.length ? \`Chosen: \${chosen.map((i) => i.name).join(", ")}\` : "Nothing chosen yet."}
      </p>
    </div>
  );
}
`;export{e as default};