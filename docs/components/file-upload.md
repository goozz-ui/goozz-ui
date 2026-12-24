# File Upload

Drop files or press to choose them, with a row for each: its size, its progress, its check or what went wrong.

Docs: https://www.goozz.io/docs/components/file-upload/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/file-upload`

### Usage

```tsx
import { FileUpload, FileUploadList, FileUploadItem } from "@/components/ui/file-upload"

<FileUpload multiple accept="image/*" maxSize={5_000_000} onFiles={send} onReject={explain}>
  Pictures up to 5 MB
</FileUpload>
<FileUploadList>
  <FileUploadItem name="terrace.jpg" size={1_240_000} progress={40} onRemove={cancel} />
</FileUploadList>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| onFiles | `(files: File[]) => void` | – | The files that pass accept, maxSize and multiple. You keep and send them. |
| onReject | `(rejected: { file, reason }[]) => void` | – | The files turned away, for "type", "size" or "count". |
| accept / multiple / maxSize | `string / boolean / number` | – | Which files, more than one, and the most bytes of one file. They hold for a drop too. |
| label / children | `ReactNode` | – | The invitation, and the small print under it. |
| FileUploadItem · progress | `number` | – | 0 to 100. A bar until it is 100, then a check. |
| FileUploadItem · error | `ReactNode` | – | Why this file failed. Takes the place of the bar. |
| FileUploadItem · preview | `string` | – | A picture URL, shown small in place of the file icon. You revoke an object URL when the row goes. |

One file or many: without multiple it hands over one file, and you replace the one you had.

The kit never sends files. You keep them and do the upload.

For a grid of pictures with the same rules, use [Photo Gallery](/docs/components/photo-gallery).

accept is read from the name and the type the browser reports. Check the content of a file again on your server.

### Example

```tsx
import { useEffect, useRef, useState } from "react";
import { FileUpload, FileUploadItem, FileUploadList } from "@/components/ui/file-upload";

type Upload = { id: number; name: string; size: number; progress: number; error?: string; preview?: string };

const TERRACE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8"><path fill="#9fd4f5" d="M0 0h8v8H0z"/><path fill="#6fb357" d="M0 5q4-3 8 0v3H0z"/></svg>')}`;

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
```

### Source (components/ui/file-upload.tsx)

```tsx
import * as React from "react";
import { Check, File as FileIcon, Upload, X } from "@goozz-ui/icons";
import { cn } from "@/lib/utils";
import { formatBytes, sortFiles, type FileRejection } from "@/lib/file-accept";
import { useLocale } from "@/lib/use-locale";
import { Button } from "./button";
import { Progress } from "./progress";

type FileUploadProps = Omit<React.ComponentPropsWithoutRef<"input">, "type" | "value" | "defaultValue" | "onChange" | "size" | "name"> & {
  /** The files that pass `accept`, `maxSize` and `multiple`. Keep them in your state and send them. */
  onFiles: (files: File[]) => void;
  /** The files turned away, each with its reason: "type", "size" or "count". */
  onReject?: (rejected: FileRejection[]) => void;
  /** Largest size of one file, in bytes. */
  maxSize?: number;
  /** The invitation. Default "Drop files here, or choose them". */
  label?: React.ReactNode;
};

/** A place to drop files, or to press and choose them. `children` is the small print: which files, how large. */
const FileUpload = React.forwardRef<HTMLInputElement, FileUploadProps>(function FileUpload(
  { onFiles, onReject, maxSize, accept, multiple, disabled, label = "Drop files here, or choose them", className, children, ...props }, ref,
) {
  const [over, setOver] = React.useState(false);
  const take = (files: FileList) => {
    const { kept, rejected } = sortFiles([...files], { accept, maxSize, multiple });
    if (kept.length) onFiles(kept);
    if (rejected.length) onReject?.(rejected);
  };
  return (
    <label
      data-slot="file-upload"
      data-over={over || undefined}
      className={cn("gz-input gz-dropzone", className)}
      onDragOver={(e) => {
        if (!e.dataTransfer.types.includes("Files")) return;
        e.preventDefault(); // also when disabled: the browser would open the file in place of the page
        e.dataTransfer.dropEffect = disabled ? "none" : "copy";
        if (!disabled) setOver(true);
      }}
      onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(false); }}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        if (!disabled) take(e.dataTransfer.files);
      }}
    >
      <Upload tint={false} aria-hidden />
      <span>{label}</span>
      {children && <span className="gz-hint">{children}</span>}
      <input
        ref={ref}
        type="file"
        className="gz-sr-only"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        {...props}
        onChange={(e) => {
          if (e.target.files) take(e.target.files);
          e.target.value = ""; // the same file can be chosen again after it was removed
        }}
      />
    </label>
  );
});

function FileUploadList({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="file-upload-list" className={cn("gz-files", className)} {...props} />;
}

export type FileUploadItemLabels = { remove: (name: string) => string; done: string };
export const DEFAULT_FILE_UPLOAD_ITEM_LABELS: FileUploadItemLabels = { remove: (name) => `Remove ${name}`, done: "Uploaded" };

type FileUploadItemProps = Omit<React.ComponentProps<"li">, "children"> & {
  name: string;
  /** A picture URL, shown small in place of the file icon. With `URL.createObjectURL`, you revoke it. */
  preview?: string;
  /** In bytes. */
  size?: number;
  /** 0 to 100. Shows a bar until it is 100, then a check. */
  progress?: number;
  /** Why this file failed. Takes the place of the bar. */
  error?: React.ReactNode;
  onRemove?: () => void;
  /** Locale of the size. Default: the browser's. */
  locale?: string;
  /** Built-in strings (localisation). */
  labels?: Partial<FileUploadItemLabels>;
};

function FileUploadItem({ name, preview, size, progress, error, onRemove, locale: localeProp, labels, className, ...props }: FileUploadItemProps) {
  const L = { ...DEFAULT_FILE_UPLOAD_ITEM_LABELS, ...labels };
  const locale = useLocale(localeProp);
  const done = !error && progress !== undefined && progress >= 100;
  const [broken, setBroken] = React.useState<string>();
  return (
    <li data-slot="file-upload-item" data-error={error ? true : undefined} className={cn("gz-files__item", className)} {...props}>
      {preview && preview !== broken
        ? <img className="gz-files__thumb" src={preview} alt="" onError={() => setBroken(preview)} />
        : <FileIcon tint={false} aria-hidden />}
      <span className="gz-files__name" title={name}>{name}</span>
      {error
        ? <span role="alert" className="gz-files__note gz-hint gz-hint--error">{error}</span>
        : progress !== undefined && !done
          ? <Progress className="gz-files__note" size="sm" value={progress} aria-label={name} />
          : size !== undefined && <span className="gz-files__note gz-hint">{formatBytes(size, locale)}</span>}
      {done && <span role="img" aria-label={L.done} className="gz-files__done"><Check tint={false} strokeWidth={3.2} /></span>}
      {onRemove && <Button type="button" variant="ghost" size="icon-sm" aria-label={L.remove(name)} onClick={onRemove}><X tint={false} strokeWidth={3.2} /></Button>}
    </li>
  );
}

export { FileUpload, FileUploadItem, FileUploadList };
export type { FileRejection, FileUploadItemProps, FileUploadProps };
```

npm: `import { FileUpload, FileUploadItem, FileUploadList, DEFAULT_FILE_UPLOAD_ITEM_LABELS } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
