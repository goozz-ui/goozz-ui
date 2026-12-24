# Photo Gallery

A grid of pictures that open in a big view, with an uploader when you want one.

Docs: https://www.goozz.io/docs/components/photo-gallery/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/photo-gallery`

### Usage

```tsx
import { PhotoGallery } from "@/components/ui/photo-gallery"

<PhotoGallery
  photos={photos}            // { id?, src, alt, thumb?, caption?, progress?, error? }
  onFiles={upload}           // leave out for a plain gallery
  onReject={explain}
  onRemove={(photo) => remove(photo.id)}
  maxSize={5_000_000}
/>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| photos | `Photo[]` | – | { id?, src, alt, thumb?, caption?, progress?, error? }. thumb is the grid picture; default src. |
| openIndex / defaultOpenIndex / onOpenIndexChange | `number \| null` | – | The photo in the big view, as an index into photos. |
| size | `number` | – | Minimum thumbnail width in px. Default 132. |
| onFiles | `(files: File[]) => void` | – | Turns the uploader on: an add tile and dropping anywhere on the gallery. |
| accept / multiple / maxSize / disabled / onReject | `as File Upload` | – | Same meaning. accept is image/* and multiple is true by default. |
| progress / error | `number / ReactNode` | – | On a photo. Under 100 the tile shows a bar; an error is shown and read out. Neither opens. |
| onRemove | `(photo, index) => void` | – | Puts a remove button on each tile. |
| labels | `Partial<PhotoGalleryLabels>` | – | gallery, add, photo, count, remove, previous, next and close. |

The kit never sends files. You keep photos, do the upload and set progress and error. You revoke object URLs.

This is the preview grid of an uploader. For the place that keeps every file of an app, use [Media Library](/docs/components/media-library).

This is for pictures. For a collection book of found and locked entries, use [Gallery](/docs/components/gallery).

### Example

```tsx
import { PhotoGallery } from "@/components/ui/photo-gallery";

/** A drawn scene, so the demo needs no picture files. Use your own URLs. */
const scene = (sky: string, hill: string, sunX: number) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><path fill="${sky}" d="M0 0h800v600H0z"/><circle fill="#ffd95e" cx="${sunX}" cy="170" r="70"/><path fill="${hill}" d="M0 390q200-150 420-10t380-40v260H0z"/></svg>`)}`;

const PHOTOS = [
  { src: scene("#9fd4f5", "#6fb357", 610), alt: "Rice terraces at noon", caption: "The north terraces, a week before harvest." },
  { src: scene("#f7b58a", "#7a5c8e", 200), alt: "Dusk over the hills" },
  { src: scene("#cfe8d8", "#3f8f7a", 420), alt: "Morning at the pond", caption: "The ducks are just out of the picture." },
  { src: scene("#2f3b66", "#1d2440", 660), alt: "Night by the barn" },
  { src: scene("#bfe3ff", "#d9a441", 140), alt: "The wheat field" },
];

export default function PhotoGalleryDemo() {
  return <PhotoGallery className="w-full max-w-lg" size={110} photos={PHOTOS} />;
}
```

### Source (components/ui/photo-gallery.tsx)

```tsx
import * as React from "react";
import { cn } from "@/lib/utils";
import { useControllable } from "@/lib/controllable";
import { sortFiles, type FileRejection } from "@/lib/file-accept";
import { Button } from "./button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./carousel";
import { Dialog, DialogContent, DialogTitle } from "./dialog";
import { FileUpload } from "./file-upload";
import { CloseGlyph } from "./glyphs";
import { Progress } from "./progress";

export type Photo = {
  id?: string;
  src: string;
  alt: string;
  /** A smaller picture for the grid. Default `src`. */
  thumb?: string;
  caption?: React.ReactNode;
  /** 0 to 100 while you upload it. Under 100 the tile shows a bar and does not open. */
  progress?: number;
  /** Why the upload failed. The tile shows it and does not open. */
  error?: React.ReactNode;
};

export type PhotoGalleryLabels = {
  gallery: string; add: string; photo: (n: number) => string; count: (n: number, total: number) => string;
  remove: (name: string) => string; previous: string; next: string; close: string;
};
export const DEFAULT_PHOTO_GALLERY_LABELS: PhotoGalleryLabels = {
  gallery: "Photos", add: "Add a photo", photo: (n) => `Photo ${n}`, count: (n, total) => `${n} of ${total}`,
  remove: (name) => `Remove ${name}`, previous: "Previous photo", next: "Next photo", close: "Close",
};

export type PhotoGalleryProps = Omit<React.ComponentProps<"div">, "children" | "onError"> & {
  photos: readonly Photo[];
  /** The photo open in the big view, as an index into `photos`; null for none. */
  openIndex?: number | null;
  defaultOpenIndex?: number | null;
  onOpenIndexChange?: (index: number | null) => void;
  /** Minimum thumbnail width in px; thumbnails grow to fill the row. Default 132. */
  size?: number;
  /** Turns the uploader on: an add tile, and files dropped on the gallery. You add them to `photos` and send them. */
  onFiles?: (files: File[]) => void;
  /** The files turned away, each with its reason: "type", "size" or "count". */
  onReject?: (rejected: FileRejection[]) => void;
  /** Which files the uploader takes. Default "image/*". */
  accept?: string;
  /** Largest size of one file, in bytes. */
  maxSize?: number;
  /** More than one file at a time. Default true. */
  multiple?: boolean;
  /** Turns the add tile and dropping off. */
  disabled?: boolean;
  /** Shows a remove button on each tile. */
  onRemove?: (photo: Photo, index: number) => void;
  /** Built-in strings (localisation). */
  labels?: Partial<PhotoGalleryLabels>;
};

/** A grid of pictures that open in a big view. With `onFiles` it also takes new ones; it never sends them itself. */
function PhotoGallery({ photos, openIndex, defaultOpenIndex = null, onOpenIndexChange, size = 132, onFiles, onReject, accept = "image/*", maxSize, multiple = true, disabled, onRemove, labels, className, style, ...props }: PhotoGalleryProps) {
  const L = { ...DEFAULT_PHOTO_GALLERY_LABELS, ...labels };
  const [open, setOpen] = useControllable<number | null>(openIndex, defaultOpenIndex, onOpenIndexChange);
  const [over, setOver] = React.useState(false);
  const grid = React.useRef<HTMLUListElement>(null);
  const removed = React.useRef<number | null>(null);
  const last = React.useRef(0); // the photo last shown: still drawn while the view closes, and its thumbnail gets the focus back

  const name = (i: number) => photos[i]?.alt || L.photo(i + 1);
  // Photos still uploading, or failed, are not part of the big view.
  const ready = photos.map((photo, i) => ({ photo, i })).filter(({ photo: p }) => !p.error && (p.progress === undefined || p.progress >= 100));
  const at = ready.findIndex((r) => r.i === open);
  if (at >= 0) last.current = ready[at].i;
  const pos = Math.max(0, ready.findIndex((r) => r.i === last.current));

  // After a removal the focus goes to the tile that took its place, or the one before, or the add tile.
  React.useLayoutEffect(() => {
    const i = removed.current;
    if (i === null) return;
    removed.current = null;
    if (document.activeElement !== document.body) return;
    const tiles = grid.current?.children;
    if (tiles?.length) tiles[Math.min(i, tiles.length - 1)].querySelector<HTMLElement>("button, input")?.focus();
  }, [photos.length]);

  if (!photos.length && !onFiles) return null;

  return (
    <>
      <div
        data-slot="photo-gallery"
        data-over={over || undefined}
        className={cn("gz-photos", className)}
        style={{ "--photos-min": `${size}px`, ...style } as React.CSSProperties}
        {...props}
        onDragOver={(e) => {
          props.onDragOver?.(e);
          if (!onFiles || !e.dataTransfer.types.includes("Files")) return;
          if (!e.defaultPrevented) e.dataTransfer.dropEffect = disabled ? "none" : "copy";
          e.preventDefault(); // also when disabled: the browser would open the file in place of the page
          setOver(!disabled);
        }}
        onDragLeave={(e) => { props.onDragLeave?.(e); if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(false); }}
        onDrop={(e) => {
          props.onDrop?.(e);
          setOver(false);
          if (!onFiles || e.defaultPrevented) return; // the add tile has taken it
          e.preventDefault();
          if (disabled) return;
          const { kept, rejected } = sortFiles([...e.dataTransfer.files], { accept, maxSize, multiple });
          if (kept.length) onFiles(kept);
          if (rejected.length) onReject?.(rejected);
        }}
      >
        <ul ref={grid} className="gz-photos__grid" aria-label={L.gallery}>
          {photos.map((photo, i) => {
            const failed = !!photo.error;
            const busy = !failed && photo.progress !== undefined && photo.progress < 100;
            const img = <img src={photo.thumb ?? photo.src} alt={failed || busy ? name(i) : ""} loading="lazy" draggable={false} />;
            return (
              <li key={photo.id ?? photo.src} data-slot="photo-gallery-item">
                {failed || busy ? (
                  <div className="gz-photos__thumb" data-state={failed ? "error" : "uploading"}>
                    {img}
                    {failed
                      ? <span role="alert" className="gz-photos__status gz-hint gz-hint--error">{photo.error}</span>
                      : <Progress className="gz-photos__status" size="sm" value={photo.progress} aria-label={name(i)} />}
                  </div>
                ) : (
                  <button type="button" className="gz-photos__thumb" aria-label={name(i)} aria-haspopup="dialog" onClick={() => setOpen(i)}>{img}</button>
                )}
                {onRemove && (
                  <Button type="button" variant="secondary" size="icon-sm" className="gz-photos__remove" aria-label={L.remove(name(i))} onClick={() => { removed.current = i; onRemove(photo, i); }}>
                    <CloseGlyph />
                  </Button>
                )}
              </li>
            );
          })}
          {onFiles && (
            <li>
              <FileUpload className="gz-photos__add" label={L.add} accept={accept} maxSize={maxSize} multiple={multiple} disabled={disabled} onFiles={onFiles} onReject={onReject} />
            </li>
          )}
        </ul>
      </div>
      <Dialog open={at >= 0} onOpenChange={(o) => { if (!o) setOpen(null); }}>
        <DialogContent
          className="gz-photos__view"
          closeLabel={L.close}
          aria-describedby={undefined}
          onOpenAutoFocus={(e) => (e.currentTarget as HTMLElement).querySelector<HTMLElement>(".gz-carousel__viewport")?.focus()}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            grid.current?.children[last.current]?.querySelector<HTMLElement>("button")?.focus();
          }}
          onKeyDown={(e) => {
            // the view itself takes the arrows; this is for when the focus is on a button
            if (e.defaultPrevented || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
            const ahead = (e.key === "ArrowRight") === (getComputedStyle(e.currentTarget).direction !== "rtl") ? 1 : -1;
            if (ready[pos + ahead]) setOpen(ready[pos + ahead].i);
          }}
        >
          <DialogTitle className="gz-sr-only">{name(last.current)}</DialogTitle>
          <Carousel index={pos} onIndexChange={(p) => { if (at >= 0 && ready[p]) setOpen(ready[p].i); }} labels={{ carousel: L.gallery, previous: L.previous, next: L.next, slide: L.count }}>
            <CarouselContent>
              {ready.map(({ photo, i }, p) => (
                <CarouselItem key={photo.id ?? photo.src}>
                  <div className="gz-photos__slide">{Math.abs(p - pos) <= 1 && <img src={photo.src} alt={name(i)} draggable={false} />}</div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            {ready.length > 1 && <p className="gz-photos__count" dir="auto" aria-live="polite">{L.count(pos + 1, ready.length)}</p>}
            <CarouselNext />
          </Carousel>
          {ready[pos]?.photo.caption && <p className="gz-photos__caption" dir="auto">{ready[pos].photo.caption}</p>}
        </DialogContent>
      </Dialog>
    </>
  );
}

export { PhotoGallery };
```

npm: `import { PhotoGallery, DEFAULT_PHOTO_GALLERY_LABELS } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { Photo } from "@goozz-ui/ui"`
