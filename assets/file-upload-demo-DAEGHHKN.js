var e=`import { useEffect, useState } from "react";
import { FileUpload, FileUploadItem, FileUploadList } from "@/components/ui/file-upload";

type Upload = { id: number; name: string; size: number; progress: number; error?: string };

export default function FileUploadDemo() {
  const [files, setFiles] = useState<Upload[]>([
    { id: 1, name: "rice-terrace-north.jpg", size: 1_240_000, progress: 100 },
    { id: 2, name: "harvest-video.mov", size: 88_400_000, progress: 0, error: "Larger than 5 MB." },
  ]);
  const busy = files.some((f) => !f.error && f.progress < 100);

  // Nothing is sent here: a timer moves the bars. Put your upload in its place.
  useEffect(() => {
    if (!busy) return;
    const timer = setInterval(() => setFiles((all) => all.map((f) => (f.error ? f : { ...f, progress: Math.min(100, f.progress + 12) }))), 250);
    return () => clearInterval(timer);
  }, [busy]);

  const add = (more: File[], error?: (file: File) => string) =>
    setFiles((all) => [...all, ...more.map((f, i) => ({ id: Date.now() + i + (error ? 0.5 : 0), name: f.name, size: f.size, progress: 0, error: error?.(f) }))]);

  return (
    <div className="grid w-full max-w-md gap-4">
      <FileUpload
        multiple accept="image/*" maxSize={5_000_000}
        onFiles={(kept) => add(kept)}
        onReject={(rejected) => add(rejected.map((r) => r.file), (f) => (rejected.find((r) => r.file === f)?.reason === "size" ? "Larger than 5 MB." : "Not a picture."))}
      >
        Pictures up to 5 MB
      </FileUpload>
      <FileUploadList>
        {files.map((f) => <FileUploadItem key={f.id} name={f.name} size={f.size} progress={f.progress} error={f.error} onRemove={() => setFiles((all) => all.filter((x) => x.id !== f.id))} />)}
      </FileUploadList>
    </div>
  );
}
`;export{e as default};