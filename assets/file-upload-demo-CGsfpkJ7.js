var e=`import { useEffect, useRef, useState } from "react";
import { FileUpload, FileUploadItem, FileUploadList } from "@/components/ui/file-upload";

type Upload = { id: number; name: string; size: number; progress: number; error?: string; preview?: string };

const TERRACE = \`data:image/svg+xml,\${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8"><path fill="#9fd4f5" d="M0 0h8v8H0z"/><path fill="#6fb357" d="M0 5q4-3 8 0v3H0z"/></svg>')}\`;

export default function FileUploadDemo() {
  const [files, setFiles] = useState<Upload[]>([
    { id: 1, name: "rice-terrace-north.jpg", size: 1_240_000, progress: 100, preview: TERRACE },
    { id: 2, name: "harvest-video.mov", size: 88_400_000, progress: 0, error: "Larger than 5 MB." },
  ]);
  const busy = files.some((f) => !f.error && f.progress < 100);

  // Nothing is sent here: a timer moves the bars. Put your upload in its place.
  useEffect(() => {
    if (!busy) return;
    const timer = setInterval(() => setFiles((all) => all.map((f) => (f.error ? f : { ...f, progress: Math.min(100, f.progress + 12) }))), 250);
    return () => clearInterval(timer);
  }, [busy]);

  // Each object URL holds its file in memory until it is revoked: on removal, and when the list goes.
  const urls = useRef(new Set<string>());
  useEffect(() => () => urls.current.forEach(URL.revokeObjectURL), []);

  const add = (more: File[], error?: (file: File) => string) => {
    const rows = more.map((f, i) => {
      const preview = f.type.startsWith("image/") ? URL.createObjectURL(f) : undefined;
      if (preview) urls.current.add(preview);
      return { id: Date.now() + i + (error ? 0.5 : 0), name: f.name, size: f.size, progress: 0, error: error?.(f), preview };
    });
    setFiles((all) => [...all, ...rows]);
  };

  const remove = (file: Upload) => {
    if (file.preview && urls.current.delete(file.preview)) URL.revokeObjectURL(file.preview);
    setFiles((all) => all.filter((x) => x.id !== file.id));
  };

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
        {files.map((f) => <FileUploadItem key={f.id} name={f.name} preview={f.preview} size={f.size} progress={f.progress} error={f.error} onRemove={() => remove(f)} />)}
      </FileUploadList>
    </div>
  );
}
`;export{e as default};