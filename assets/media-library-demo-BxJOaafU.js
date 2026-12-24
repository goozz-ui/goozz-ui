var e=`import { useEffect, useRef, useState } from "react";
import { MediaLibrary, type MediaItem } from "@/components/ui/media-library";
import { FILES } from "./media-library-files";

export default function MediaLibraryDemo() {
  const [items, setItems] = useState(FILES);
  const [note, setNote] = useState("");
  const urls = useRef(new Set<string>());
  const busy = items.some((i) => !i.error && i.progress !== undefined && i.progress < 100);

  useEffect(() => () => urls.current.forEach(URL.revokeObjectURL), []);

  // Nothing is sent here: a timer moves the bars. Put your upload in its place.
  useEffect(() => {
    if (!busy) return;
    const timer = setInterval(() => setItems((all) => all.map((i) => {
      if (i.error || i.progress === undefined || i.progress >= 100) return i;
      const progress = i.progress + 8;
      return /fail/i.test(i.name) && progress >= 60 ? { ...i, error: "Upload failed." } : { ...i, progress: Math.min(100, progress) };
    })), 250);
    return () => clearInterval(timer);
  }, [busy]);

  const add = (files: File[]) => {
    const more = files.map((file): MediaItem => {
      const src = URL.createObjectURL(file);
      urls.current.add(src);
      return { id: src, name: file.name, type: file.type, src, size: file.size, uploadedAt: new Date(), progress: 0 };
    });
    setNote("");
    setItems((all) => [...more, ...all]);
  };

  const remove = (ids: string[]) => {
    for (const item of items) if (ids.includes(item.id) && urls.current.delete(item.src)) URL.revokeObjectURL(item.src);
    setItems((all) => all.filter((i) => !ids.includes(i.id)));
  };

  return (
    <div className="grid w-full min-w-0 gap-3">
      <MediaLibrary
        items={items}
        pageSize={12}
        maxSize={5_000_000}
        onFiles={add}
        onReject={(rejected) => setNote(rejected.map((r) => \`\${r.file.name}: \${r.reason === "size" ? "larger than 5 MB" : "not taken"}.\`).join(" "))}
        onEdit={(id, edit) => setItems((all) => all.map((i) => (i.id === id ? { ...i, ...edit } : i)))}
        onDelete={remove}
      />
      <p role="status" className="m-0 text-sm text-[var(--gz-text-muted)]">{note || "Files up to 5 MB."}</p>
    </div>
  );
}
`;export{e as default};