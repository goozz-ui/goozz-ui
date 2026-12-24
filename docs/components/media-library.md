# Media Library

Every file an app has: search and filter them, read and describe them, delete, upload and choose.

Docs: https://www.goozz.io/docs/components/media-library/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/media-library`

### Usage

```tsx
import { MediaLibrary } from "@/components/ui/media-library"

<MediaLibrary
  items={files}              // { id, name, type, src, thumb?, size?, width?, height?, uploadedAt?, alt?, title?, caption?, progress?, error? }
  onFiles={upload}           // leave a callback out and its controls are not shown
  onEdit={(id, edit) => save(id, edit)}
  onDelete={(ids) => remove(ids)}
  onSelect={(chosen) => insert(chosen)}
  maxSize={5_000_000}
/>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| items | `MediaItem[]` | – | { id, name, type, src, thumb?, size?, width?, height?, uploadedAt?, alt?, title?, caption?, progress?, error? }. type is the MIME type. Newest first. |
| onFiles / onReject / accept / maxSize / multiple | `as File Upload` | – | The Upload button and dropping. multiple is true by default. |
| onEdit | `(id, { alt?, title?, caption? }) => void` | – | Makes the text fields editable. Saved on leaving a field, and on Enter in a one-line field. |
| onDelete | `(ids: string[]) => void` | – | Shows Delete, for one file or the ticked ones. Called after a confirmation. |
| onSelect / chooseMultiple | `(items: MediaItem[]) => void / boolean` | – | Shows Choose: the ticked files, or the open one. One file unless chooseMultiple. |
| defaultView | `"grid" \| "list"` | – | Default grid. |
| pageSize | `number` | – | Files on one page. Default 24. |
| openId / defaultOpenId / onOpenIdChange | `string \| null` | – | The file open on its own page: give each file an address. An id that is not in items shows the files. |
| locale / labels | `string / Partial<MediaLibraryLabels>` | – | Dates and sizes, and every built-in string. |

This is where an app keeps every uploaded file. To show the pictures of one upload or one post in a grid, use [Photo Gallery](/docs/components/photo-gallery).

The kit never sends, stores or deletes files. You keep items and do the network. You revoke object URLs.

A link or a player is only made for http(s), blob, data: pictures, video and sound, and relative URLs. Check uploaded files again on your server.

A file opens on its own page inside the library, with breadcrumbs back. Page, search, filters and ticked files are kept. The page has two columns when the library is 600 px wide or more.

### Example

```tsx
import { useEffect, useRef, useState } from "react";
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
        onReject={(rejected) => setNote(rejected.map((r) => `${r.file.name}: ${r.reason === "size" ? "larger than 5 MB" : "not taken"}.`).join(" "))}
        onEdit={(id, edit) => setItems((all) => all.map((i) => (i.id === id ? { ...i, ...edit } : i)))}
        onDelete={remove}
      />
      <p role="status" className="m-0 text-sm text-[var(--gz-text-muted)]">{note || "Files up to 5 MB."}</p>
    </div>
  );
}
```

### Source (components/ui/media-library.tsx)

```tsx
import * as React from "react";
import { ExternalLink, File as FileIcon, FileText, Grid3x3, Image as ImageIcon, List, Play, Search, Trash, Upload, Volume2, X } from "@goozz-ui/icons";
import { cn } from "@/lib/utils";
import { formatBytes, sortFiles, type FileRejection } from "@/lib/file-accept";
import { filterMedia, isReady, isUploading, MEDIA_KINDS, mediaKind, mediaMonths, mediaTime, pageList, safeMediaUrl, sortMedia, type MediaKind } from "@/lib/media";
import { useControllable } from "@/lib/controllable";
import { useLocale } from "@/lib/use-locale";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "./alert-dialog";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "./breadcrumb";
import { Button } from "./button";
import { Checkbox } from "./checkbox";
import { CopyButton } from "./copy-button";
import { FileUpload } from "./file-upload";
import { Input } from "./input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "./input-group";
import { Label } from "./label";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "./pagination";
import { Progress } from "./progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./table";
import { Textarea } from "./textarea";
import { ToggleGroup, ToggleGroupItem } from "./toggle-group";

export type MediaItem = {
  id: string;
  name: string;
  /** MIME type. */
  type: string;
  src: string;
  /** A smaller picture for the grid and the list. Default `src`. */
  thumb?: string;
  /** In bytes. */
  size?: number;
  width?: number;
  height?: number;
  uploadedAt?: Date | string | number;
  alt?: string;
  title?: string;
  caption?: string;
  /** 0 to 100 while you upload it. */
  progress?: number;
  /** Why the upload failed. */
  error?: React.ReactNode;
};
export type MediaEdit = Partial<Pick<MediaItem, "alt" | "title" | "caption">>;
export type MediaView = "grid" | "list";

export const DEFAULT_MEDIA_LIBRARY_LABELS = {
  library: "Media library",
  search: "Search files",
  clearSearch: "Clear search",
  kind: "File type",
  kinds: { all: "All types", image: "Images", video: "Video", audio: "Audio", document: "Documents" } as Record<MediaKind | "all", string>,
  kindName: { image: "Image", video: "Video", audio: "Audio", document: "Document" } as Record<MediaKind, string>,
  month: "Upload month",
  allMonths: "All dates",
  view: "View",
  grid: "Grid",
  list: "List",
  upload: "Upload",
  drop: "Drop files to upload",
  invite: "Drop files here, or choose them",
  count: (n: number) => (n === 1 ? "1 file" : `${n} files`),
  range: (from: number, to: number, total: number) => `${from}–${to} of ${total} files`,
  pages: "Pages",
  page: (n: number) => `Page ${n}`,
  previousPage: "Previous page",
  nextPage: "Next page",
  empty: "No files yet",
  noMatch: "Nothing found",
  clearFilters: "Clear filters",
  select: (name: string) => `Select ${name}`,
  selected: (n: number) => `${n} selected`,
  clear: "Clear",
  selection: "Selection",
  delete: "Delete",
  cancel: "Cancel",
  confirmOne: (name: string) => `Delete ${name}?`,
  confirmMany: (n: number) => `Delete ${n} files?`,
  confirmText: "This cannot be undone.",
  choose: (n: number) => (n > 1 ? `Choose ${n} files` : "Choose"),
  name: "Name",
  type: "Type",
  size: "Size",
  dimensions: "Dimensions",
  uploaded: "Uploaded",
  alt: "Alternative text",
  title: "Title",
  caption: "Caption",
  copy: "Copy link",
  copied: "Link copied",
  open: "Open file",
};
export type MediaLibraryLabels = typeof DEFAULT_MEDIA_LIBRARY_LABELS;

export type MediaLibraryProps = Omit<React.ComponentProps<"div">, "children" | "onError" | "onSelect"> & {
  /** Every file. You keep them, send them and store them. */
  items: readonly MediaItem[];
  /** Turns uploading on: the Upload button and files dropped on the library. */
  onFiles?: (files: File[]) => void;
  /** The files turned away, each with its reason: "type", "size" or "count". */
  onReject?: (rejected: FileRejection[]) => void;
  /** Which files the uploader takes. Default: any. */
  accept?: string;
  /** Largest size of one file, in bytes. */
  maxSize?: number;
  /** More than one file at a time. Default true. */
  multiple?: boolean;
  /** Makes alternative text, title and caption editable. */
  onEdit?: (id: string, edit: MediaEdit) => void;
  /** Shows Delete. It is called after the reader has confirmed. */
  onDelete?: (ids: string[]) => void;
  /** Shows the Choose button, for a library that picks files. */
  onSelect?: (items: MediaItem[]) => void;
  /** More than one file can be chosen. Default false. */
  chooseMultiple?: boolean;
  defaultView?: MediaView;
  /** Files on one page. Default 24. */
  pageSize?: number;
  /** The file open on its own page, for an app that gives each file an address. An id not in `items` shows the files. */
  openId?: string | null;
  defaultOpenId?: string | null;
  onOpenIdChange?: (id: string | null) => void;
  /** Locale of dates and sizes. Default: the browser's. */
  locale?: string;
  /** Built-in strings (localisation). */
  labels?: Partial<MediaLibraryLabels>;
};

/** The widths, of the library itself, from which the list shows every column, a file's page has two columns and the toolbar is one row. */
const LIST_AT = 520, TWO_AT = 600, ROW_AT = 720;

const kindIcon = { image: ImageIcon, video: Play, audio: Volume2, document: FileText };

/** The picture of an item, or the icon of its kind when it has none or it does not load. */
function Thumb({ item, className }: { item: MediaItem; className?: string }) {
  const src = item.thumb ?? (mediaKind(item.type) === "image" ? item.src : undefined);
  const [broken, setBroken] = React.useState<string>();
  if (src && src !== broken) return <img className={className} src={src} alt="" loading="lazy" draggable={false} onError={() => setBroken(src)} />;
  const Icon = kindIcon[mediaKind(item.type)] ?? FileIcon;
  return <Icon className={className} tint={false} aria-hidden />;
}

function Preview({ item }: { item: MediaItem }) {
  const kind = mediaKind(item.type);
  const url = safeMediaUrl(item.src);
  if (url && kind === "video") return <video className="gz-media__preview" src={url} controls preload="metadata" aria-label={item.name} />;
  if (url && kind === "audio") return (
    <div className="gz-media__preview gz-media__preview--audio">
      <Volume2 tint={false} aria-hidden />
      <audio className="gz-media__audio" src={url} controls preload="metadata" aria-label={item.name} />
    </div>
  );
  return <div className="gz-media__preview"><Thumb key={item.id} item={kind === "image" ? { ...item, thumb: undefined } : item} /></div>;
}

/** A text field that saves on blur, on Enter in one line, and when it goes away with unsaved text. */
function MediaField({ label, value, multiline, onSave }: { label: string; value: string; multiline?: boolean; onSave: (value: string) => void }) {
  const id = React.useId();
  const [state, setState] = React.useState({ value, draft: value });
  if (state.value !== value) setState({ value, draft: value }); // the app's value changed: show it
  const latest = React.useRef({ draft: value, saved: value, onSave });
  latest.current.onSave = onSave;
  if (state.value === value) latest.current.draft = state.draft;
  React.useEffect(() => { latest.current.saved = value; }, [value]);
  const save = React.useCallback(() => {
    const { draft, saved, onSave } = latest.current;
    if (draft === saved) return;
    latest.current.saved = draft;
    onSave(draft);
  }, []);
  React.useEffect(() => save, [save]);
  const props = { id, value: state.draft, onChange: (e: { target: { value: string } }) => setState({ value, draft: e.target.value }), onBlur: save };
  return (
    <div className="gz-field">
      <Label htmlFor={id}>{label}</Label>
      {multiline
        ? <Textarea rows={3} {...props} />
        : <Input {...props} onKeyDown={(e) => { if (e.key === "Enter" && !e.nativeEvent.isComposing) { e.preventDefault(); save(); } }} />}
    </div>
  );
}

/** Every file of an app, to search, look at, describe, delete and choose from. It never sends or stores anything itself. */
function MediaLibrary({ items, onFiles, onReject, accept, maxSize, multiple = true, onEdit, onDelete, onSelect, chooseMultiple = false, defaultView = "grid", pageSize = 24, openId: openProp, defaultOpenId = null, onOpenIdChange, locale: localeProp, labels, className, ...props }: MediaLibraryProps) {
  const L = { ...DEFAULT_MEDIA_LIBRARY_LABELS, ...labels };
  const locale = useLocale(localeProp);
  const [view, setView] = React.useState<MediaView>(defaultView);
  const [query, setQuery] = React.useState("");
  const [kindWanted, setKind] = React.useState("all");
  const [monthWanted, setMonth] = React.useState("all");
  const [checked, setChecked] = React.useState<ReadonlySet<string>>(new Set());
  const [openId, setOpenId] = useControllable<string | null>(openProp, defaultOpenId, onOpenIdChange);
  const [page, setPage] = React.useState(1);
  const [asking, setAsking] = React.useState<string[] | null>(null);
  const [over, setOver] = React.useState(false);
  const [width, setWidth] = React.useState(0);
  const root = React.useRef<HTMLDivElement>(null);
  const file = React.useRef<HTMLInputElement>(null);
  const search = React.useRef<HTMLInputElement>(null);
  const anchor = React.useRef<string | null>(null);
  const shift = React.useRef(false);
  const asker = React.useRef<HTMLElement | null>(null);
  const main = React.useRef<HTMLDivElement>(null);
  const heading = React.useRef<HTMLHeadingElement>(null);
  const turned = React.useRef(false);
  const ids = React.useRef(new Set<string>());
  ids.current = new Set(items.map((i) => i.id));

  React.useLayoutEffect(() => {
    const el = root.current!;
    const measure = () => setWidth(el.clientWidth);
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const kinds = MEDIA_KINDS.filter((k) => items.some((i) => mediaKind(i.type) === k));
  const months = mediaMonths(items);
  // a filter whose last file has gone no longer filters
  const kind = kinds.includes(kindWanted as MediaKind) ? kindWanted : "all";
  const month = months.includes(monthWanted) ? monthWanted : "all";
  const shown = filterMedia(sortMedia(items), { query, kind: kind === "all" ? undefined : kind, month: month === "all" ? undefined : month });

  const checkable = !!(onDelete || onSelect);
  const single = !!onSelect && !chooseMultiple;
  const picked = items.filter((i) => checked.has(i.id));
  const open = items.find((i) => i.id === openId);
  const columns = width >= LIST_AT;
  const choosable = (picked.length ? picked : open ? [open] : []).filter(isReady);

  const pages = Math.max(1, Math.ceil(shown.length / pageSize));
  const current = Math.min(page, pages);
  if (page > pages && shown.length) setPage(pages); // the last page was emptied: stay on the one before
  const from = (current - 1) * pageSize;
  const visible = shown.slice(from, from + pageSize);
  const goTo = (n: number) => {
    if (n < 1 || n > pages || n === current) return;
    turned.current = true;
    setPage(n);
  };
  // a new page starts at its top; the focus stays on the pages
  React.useLayoutEffect(() => {
    const el = main.current;
    if (!turned.current || !el) return;
    turned.current = false;
    el.scrollTop = 0;
    if (el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start" });
  }, [current]);

  // Opening a file moves the focus to its page; coming back, to the tile it came from. Not when the focus is elsewhere in the app.
  const shownId = open?.id ?? null;
  const before = React.useRef(shownId);
  React.useLayoutEffect(() => {
    const was = before.current;
    before.current = shownId;
    const el = root.current!;
    if (was === shownId || !(document.activeElement === document.body || el.contains(document.activeElement) || el.closest('[role="dialog"]') === document.activeElement)) return;
    if (shownId) {
      heading.current?.focus({ preventScroll: true });
      if (el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start" });
    } else (tile(was) ?? search.current)?.focus();
  }, [shownId]);

  const tile = (id: string | null) => [...(root.current?.querySelectorAll<HTMLElement>("[data-open-id]") ?? [])].find((el) => el.dataset.openId === id);
  const back = () => setOpenId(null);
  const filter = <V,>(set: (v: V) => void) => (value: V) => { set(value); setPage(1); };
  const clearFilters = () => { setQuery(""); setKind("all"); setMonth("all"); setPage(1); search.current?.focus(); };
  const ask = (list: string[]) => { asker.current = document.activeElement as HTMLElement | null; setAsking(list); };

  // Escape closes the details, then clears the selection. It is read on the window, ahead of a Dialog around the library.
  const escape = React.useRef<(e: KeyboardEvent) => void>(undefined);
  escape.current = (e) => {
    const el = root.current, at = e.target as Node;
    // inside the library, or on the Dialog that holds it
    if (e.key !== "Escape" || e.defaultPrevented || e.isComposing || !el || !(el.contains(at) || el.closest('[role="dialog"]') === at)) return;
    if (open) back();
    else if (picked.length) setChecked(new Set());
    else return;
    e.preventDefault();
  };
  React.useEffect(() => {
    const listen = (e: KeyboardEvent) => escape.current?.(e);
    window.addEventListener("keydown", listen, true);
    return () => window.removeEventListener("keydown", listen, true);
  }, []);

  const take = (list: FileList) => {
    const { kept, rejected } = sortFiles([...list], { accept, maxSize, multiple });
    if (kept.length) { setPage(1); onFiles?.(kept); }
    if (rejected.length) onReject?.(rejected);
  };

  const check = (id: string, on: boolean) => {
    if (single) return setChecked(new Set(on ? [id] : []));
    const order = visible.map((i) => i.id); // a range stays inside the page
    const from = shift.current && anchor.current ? order.indexOf(anchor.current) : -1;
    const to = order.indexOf(id);
    const range = from < 0 ? [id] : order.slice(Math.min(from, to), Math.max(from, to) + 1);
    anchor.current = id;
    setChecked((was) => {
      const next = new Set([...was].filter((x) => ids.current.has(x)));
      for (const x of range) if (on) next.add(x); else next.delete(x);
      return next;
    });
  };
  const checkbox = (item: MediaItem) => checkable && (
    <Checkbox
      className="gz-media__check"
      aria-label={L.select(item.name)}
      checked={checked.has(item.id)}
      onClick={(e) => { shift.current = e.shiftKey; }}
      onCheckedChange={(on) => check(item.id, on === true)}
    />
  );
  const status = (item: MediaItem) => item.error
    ? <span role="alert" className="gz-photos__status gz-hint gz-hint--error">{item.error}</span>
    : isUploading(item) && <Progress className="gz-photos__status" size="sm" value={item.progress} aria-label={item.name} />;
  const opener = (item: MediaItem) => ({
    type: "button" as const,
    "data-open-id": item.id,
    onClick: () => setOpenId(item.id),
  });

  const date = (item: MediaItem) => {
    const at = mediaTime(item);
    return at === undefined ? undefined : new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(at);
  };
  const monthName = (key: string) => new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(new Date(Number(key.slice(0, 4)), Number(key.slice(5)) - 1, 1));

  const chooseButton = onSelect && (
    <Button type="button" variant="success" disabled={!choosable.length} onClick={() => onSelect(choosable)}>{L.choose(choosable.length)}</Button>
  );

  const details = (item: MediaItem) => {
    const url = safeMediaUrl(item.src);
    const facts: [string, React.ReactNode][] = [
      [L.name, item.title ? item.name : undefined], // without a title the heading says it
      [L.type, item.type],
      [L.size, item.size === undefined ? undefined : formatBytes(item.size, locale)],
      [L.dimensions, item.width && item.height ? `${item.width} × ${item.height}` : undefined],
      [L.uploaded, date(item)],
    ];
    const fields: [keyof MediaEdit, string][] = [["alt", L.alt], ["title", L.title], ["caption", L.caption]];
    return (
      <div className="gz-media__sub" data-two={width >= TWO_AT || undefined} key={item.id}>
        <Preview item={item} />
        <div className="gz-media__info">
          <h2 ref={heading} tabIndex={-1} className="gz-media__title" dir="auto">{item.title || item.name}</h2>
          {item.error
            ? <p className="gz-hint gz-hint--error gz-media__text">{item.error}</p>
            : isUploading(item) && <Progress size="sm" value={item.progress} aria-label={item.name} />}
          <dl className="gz-media__facts">
            {facts.map(([term, value]) => value !== undefined && <React.Fragment key={term}><dt>{term}</dt><dd dir="auto">{value}</dd></React.Fragment>)}
          </dl>
          {fields.map(([field, label]) => {
            if (field === "alt" && mediaKind(item.type) !== "image") return null;
            if (onEdit) return <MediaField key={field} label={label} multiline={field === "caption"} value={item[field] ?? ""} onSave={(value) => { if (ids.current.has(item.id)) onEdit(item.id, { [field]: value }); }} />;
            return item[field] ? <p key={field} className="gz-media__text" dir="auto"><span className="gz-hint">{label}</span>{item[field]}</p> : null;
          })}
          <div className="gz-media__actions">
            {url && <CopyButton value={url} labels={{ copy: L.copy, copied: L.copied }}>{L.copy}</CopyButton>}
            {url && !url.startsWith("data:") && <Button asChild variant="outline" size="sm"><a href={url} target="_blank" rel="noreferrer"><ExternalLink tint={false} aria-hidden />{L.open}</a></Button>}
            {onDelete && <Button type="button" variant="destructive" size="sm" onClick={() => ask([item.id])}><Trash tint={false} aria-hidden />{L.delete}</Button>}
          </div>
        </div>
      </div>
    );
  };

  // the question keeps its words while it closes, after the files are gone
  const question = React.useRef("");
  if (asking) question.current = asking.length === 1 ? L.confirmOne(items.find((i) => i.id === asking[0])?.name ?? "") : L.confirmMany(asking.length);

  return (
    <div
      ref={root}
      data-slot="media-library"
      role="group"
      aria-label={L.library}
      data-checking={picked.length ? "" : undefined}
      data-narrow={width >= ROW_AT ? undefined : ""}
      data-over={over ? L.drop : undefined}
      className={cn("gz-media", className)}
      {...props}
      onDragOver={(e) => {
        props.onDragOver?.(e);
        if (!onFiles || !e.dataTransfer.types.includes("Files")) return;
        e.preventDefault();
        if (open) e.dataTransfer.dropEffect = "none"; // a file's own page takes no uploads
        else setOver(true);
      }}
      onDragLeave={(e) => { props.onDragLeave?.(e); if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(false); }}
      onDrop={(e) => {
        props.onDrop?.(e);
        setOver(false);
        if (!onFiles || e.defaultPrevented) return; // the empty library's drop area has taken it
        e.preventDefault();
        if (!open) take(e.dataTransfer.files);
      }}
    >
      {open ? (
        <div className="gz-media__page">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem><BreadcrumbLink asChild><button type="button" onClick={back}>{L.library}</button></BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem className="gz-media__crumb"><BreadcrumbPage title={open.name} dir="auto">{open.name}</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="gz-media__scroll">{details(open)}</div>
        </div>
      ) : (
        <>
          <div className="gz-media__bar">
            <InputGroup className="gz-media__search">
              <InputGroupAddon aria-hidden><Search tint={false} /></InputGroupAddon>
              <InputGroupInput ref={search} type="search" aria-label={L.search} placeholder={L.search} value={query} onChange={(e) => filter(setQuery)(e.target.value)} />
              {query && <Button type="button" variant="ghost" size="icon-sm" aria-label={L.clearSearch} onClick={() => { filter(setQuery)(""); search.current?.focus(); }}><X tint={false} strokeWidth={3.2} /></Button>}
            </InputGroup>
            {kinds.length > 0 && (
              <Select value={kind} onValueChange={filter(setKind)}>
                <SelectTrigger aria-label={L.kind}><SelectValue /></SelectTrigger>
                <SelectContent>
                  {(["all", ...kinds] as const).map((k) => <SelectItem key={k} value={k}>{L.kinds[k]}</SelectItem>)}
                </SelectContent>
              </Select>
            )}
            {months.length > 0 && (
              <Select value={month} onValueChange={filter(setMonth)}>
                <SelectTrigger aria-label={L.month}><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{L.allMonths}</SelectItem>
                  {months.map((m) => <SelectItem key={m} value={m}>{monthName(m)}</SelectItem>)}
                </SelectContent>
              </Select>
            )}
            <ToggleGroup type="single" value={view} onValueChange={(v) => { if (v) setView(v as MediaView); }} aria-label={L.view}>
              <ToggleGroupItem value="grid" aria-label={L.grid}><Grid3x3 tint={false} aria-hidden /></ToggleGroupItem>
              <ToggleGroupItem value="list" aria-label={L.list}><List tint={false} aria-hidden /></ToggleGroupItem>
            </ToggleGroup>
            {onFiles && (
              <>
                <Button type="button" onClick={() => file.current?.click()}><Upload tint={false} aria-hidden />{L.upload}</Button>
                <input ref={file} type="file" hidden accept={accept} multiple={multiple} onChange={(e) => { if (e.target.files) take(e.target.files); e.target.value = ""; }} />
              </>
            )}
          </div>
          <div className="gz-media__status">
            <p role="status" className="gz-hint">{pages > 1 ? L.range(from + 1, from + visible.length, shown.length) : L.count(shown.length)}</p>
            {picked.length > 0 && (
              <div className="gz-media__selection">
                <span role="status">{L.selected(picked.length)}</span>
                <Button type="button" variant="ghost" size="sm" onClick={() => { setChecked(new Set()); search.current?.focus(); }}>{L.clear}</Button>
                {onDelete && <Button type="button" variant="destructive" size="sm" onClick={() => ask(picked.map((i) => i.id))}>{L.delete}</Button>}
              </div>
            )}
          </div>

          <div className="gz-media__main" ref={main}>
            {!items.length ? (
              onFiles
                ? <FileUpload className="gz-media__invite" label={L.invite} accept={accept} maxSize={maxSize} multiple={multiple} onFiles={(list) => { setPage(1); onFiles(list); }} onReject={onReject}>{L.empty}</FileUpload>
                : <p className="gz-media__none">{L.empty}</p>
            ) : !shown.length ? (
              <div className="gz-media__none">
                <p>{L.noMatch}</p>
                <Button type="button" variant="secondary" onClick={clearFilters}>{L.clearFilters}</Button>
              </div>
            ) : view === "grid" ? (
              <ul className="gz-media__grid" aria-label={L.library}>
                {visible.map((item) => (
                  <li key={item.id} data-checked={checked.has(item.id) || undefined}>
                    <button {...opener(item)} className="gz-photos__thumb" data-state={item.error ? "error" : isUploading(item) ? "uploading" : undefined} aria-label={item.name}>
                      <Thumb item={item} />
                      {mediaKind(item.type) !== "image" && isReady(item) && <span className="gz-media__name" dir="auto">{item.name}</span>}
                    </button>
                    {status(item)}
                    {checkbox(item)}
                  </li>
                ))}
              </ul>
            ) : (
              <Table className="gz-media__table" aria-label={L.library}>
                <TableHeader>
                  <TableRow>
                    {checkable && <TableHead><span className="gz-sr-only">{L.selection}</span></TableHead>}
                    <TableHead>{L.name}</TableHead>
                    {columns && <TableHead>{L.type}</TableHead>}
                    <TableHead className="is-num">{L.size}</TableHead>
                    {columns && <TableHead>{L.uploaded}</TableHead>}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {visible.map((item) => (
                    <TableRow key={item.id} data-state={checked.has(item.id) ? "selected" : undefined}>
                      {checkable && <TableCell>{checkbox(item)}</TableCell>}
                      <TableCell className="gz-media__cell">
                        <button {...opener(item)} className="gz-media__row"><Thumb item={item} className="gz-files__thumb" /><span dir="auto">{item.name}</span></button>
                        {item.error
                          ? <span role="alert" className="gz-hint gz-hint--error">{item.error}</span>
                          : isUploading(item) && <Progress size="sm" value={item.progress} aria-label={item.name} />}
                      </TableCell>
                      {columns && <TableCell>{L.kindName[mediaKind(item.type)]}</TableCell>}
                      <TableCell className="is-num">{item.size === undefined ? "" : formatBytes(item.size, locale)}</TableCell>
                      {columns && <TableCell>{date(item)}</TableCell>}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>
        </>
      )}

      {(onSelect || (!open && pages > 1)) && (
        <div className="gz-media__foot">
          {!open && pages > 1 && (
            <Pagination aria-label={L.pages}>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious asChild aria-label={L.previousPage} aria-disabled={current === 1 || undefined} onClick={() => goTo(current - 1)}><button type="button" /></PaginationPrevious>
                </PaginationItem>
                {pageList(current, pages, columns ? 1 : 0).map((n, i) => (
                  <PaginationItem key={n ?? `gap-${i}`}>
                    {n === null
                      ? <PaginationEllipsis />
                      : <PaginationLink asChild isActive={n === current}><button type="button" aria-label={L.page(n)} onClick={() => goTo(n)}>{n}</button></PaginationLink>}
                  </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationNext asChild aria-label={L.nextPage} aria-disabled={current === pages || undefined} onClick={() => goTo(current + 1)}><button type="button" /></PaginationNext>
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
          {chooseButton}
        </div>
      )}

      <AlertDialog open={!!asking} onOpenChange={(o) => { if (!o) setAsking(null); }}>
        <AlertDialogContent
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            (asker.current?.isConnected ? asker.current : search.current)?.focus();
          }}
        >
          <AlertDialogHeader>
            <AlertDialogTitle>{question.current}</AlertDialogTitle>
            <AlertDialogDescription>{L.confirmText}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{L.cancel}</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                const gone = asking!;
                asker.current = null;
                setChecked((was) => new Set([...was].filter((id) => !gone.includes(id))));
                if (openId && gone.includes(openId)) setOpenId(null);
                onDelete?.(gone);
              }}
            >
              {L.delete}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export { MediaLibrary };
```

npm: `import { MediaLibrary, DEFAULT_MEDIA_LIBRARY_LABELS } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { MediaItem, MediaEdit, MediaView } from "@goozz-ui/ui"`
