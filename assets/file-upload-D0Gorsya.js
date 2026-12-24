var e=`import * as React from "react";
import { Check, File as FileIcon, Upload, X } from "@goozz-ui/icons";
import { cn } from "@/lib/utils";
import { formatBytes, sortFiles, type FileRejection } from "@/lib/file-accept";
import { useLocale } from "@/lib/use-locale";
import { Button } from "./button";
import { Progress } from "./progress";

type FileUploadProps = Omit<React.ComponentPropsWithoutRef<"input">, "type" | "value" | "defaultValue" | "onChange" | "size" | "name"> & {
  /** The files that pass \`accept\`, \`maxSize\` and \`multiple\`. Keep them in your state and send them. */
  onFiles: (files: File[]) => void;
  /** The files turned away, each with its reason: "type", "size" or "count". */
  onReject?: (rejected: FileRejection[]) => void;
  /** Largest size of one file, in bytes. */
  maxSize?: number;
  /** The invitation. Default "Drop files here, or choose them". */
  label?: React.ReactNode;
};

/** A place to drop files, or to press and choose them. \`children\` is the small print: which files, how large. */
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
export const DEFAULT_FILE_UPLOAD_ITEM_LABELS: FileUploadItemLabels = { remove: (name) => \`Remove \${name}\`, done: "Uploaded" };

type FileUploadItemProps = Omit<React.ComponentProps<"li">, "children"> & {
  name: string;
  /** A picture URL, shown small in place of the file icon. With \`URL.createObjectURL\`, you revoke it. */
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
`;export{e as default};