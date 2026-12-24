var e=`import { useEffect, useRef, useState } from "react";
import { PhotoGallery, type Photo } from "@/components/ui/photo-gallery";

const scene = (sky: string, hill: string) =>
  \`data:image/svg+xml,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><path fill="\${sky}" d="M0 0h800v600H0z"/><circle fill="#ffd95e" cx="580" cy="170" r="70"/><path fill="\${hill}" d="M0 390q200-150 420-10t380-40v260H0z"/></svg>\`)}\`;

export default function PhotoGalleryUpload() {
  const [photos, setPhotos] = useState<Photo[]>([
    { id: "terrace", src: scene("#9fd4f5", "#6fb357"), alt: "Rice terraces" },
    { id: "field", src: scene("#f7c59f", "#b5803f"), alt: "Dry field", progress: 12 },
    { id: "pond", src: scene("#cfe8d8", "#3f8f7a"), alt: "Pond", error: "Upload failed." },
  ]);
  const [note, setNote] = useState("");
  const urls = useRef(new Set<string>());
  const busy = photos.some((p) => !p.error && p.progress !== undefined && p.progress < 100);

  useEffect(() => () => urls.current.forEach(URL.revokeObjectURL), []);

  // Nothing is sent here: a timer moves the bars. Put your upload in its place.
  useEffect(() => {
    if (!busy) return;
    const timer = setInterval(() => setPhotos((all) => all.map((p) => {
      if (p.error || p.progress === undefined || p.progress >= 100) return p;
      const progress = p.progress + 12;
      return /fail/i.test(p.alt) && progress >= 60 ? { ...p, error: "Upload failed." } : { ...p, progress: Math.min(100, progress) };
    })), 250);
    return () => clearInterval(timer);
  }, [busy]);

  const add = (files: File[]) => {
    const more = files.map((file) => {
      const src = URL.createObjectURL(file);
      urls.current.add(src);
      return { id: src, src, alt: file.name, progress: 0 };
    });
    setNote("");
    setPhotos((all) => [...all, ...more]);
  };

  const remove = (photo: Photo) => {
    if (urls.current.delete(photo.src)) URL.revokeObjectURL(photo.src);
    setPhotos((all) => all.filter((p) => p.id !== photo.id));
  };

  return (
    <div className="grid w-full max-w-lg gap-3">
      <PhotoGallery
        size={110}
        photos={photos}
        maxSize={5_000_000}
        onFiles={add}
        onReject={(rejected) => setNote(rejected.map((r) => \`\${r.file.name}: \${r.reason === "size" ? "larger than 5 MB" : "not a picture"}.\`).join(" "))}
        onRemove={remove}
      />
      <p role="status" className="m-0 text-sm text-[var(--gz-text-muted)]">{note || "Pictures up to 5 MB."}</p>
    </div>
  );
}
`;export{e as default};