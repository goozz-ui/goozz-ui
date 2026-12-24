import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { MediaLibrary, type MediaItem } from "@/components/ui/media-library";
import { FILES } from "./media-library-files";

export default function MediaLibraryChoose() {
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState<MediaItem[]>([]);
  return (
    <div className="grid justify-items-center gap-3">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild><Button>Choose for a post</Button></DialogTrigger>
        <DialogContent aria-describedby={undefined}>
          <DialogTitle>Choose for a post</DialogTitle>
          <MediaLibrary items={FILES} chooseMultiple onSelect={(items) => { setChosen(items); setOpen(false); }} />
        </DialogContent>
      </Dialog>
      <p role="status" className="m-0 text-center text-sm text-[var(--gz-text-muted)]">
        {chosen.length ? `Chosen: ${chosen.map((i) => i.name).join(", ")}` : "Nothing chosen yet."}
      </p>
    </div>
  );
}
