import * as React from "react";
import { ExternalLink, File as FileIcon, FileText, Grid3x3, Image as ImageIcon, List, Play, Search, Trash, Upload, Volume2, X } from "@goozz-ui/icons";
import { cn } from "@/lib/utils";
import { formatBytes, sortFiles, type FileRejection } from "@/lib/file-accept";
import { filterMedia, isReady, isUploading, MEDIA_KINDS, mediaKind, mediaMonths, mediaTime, safeMediaUrl, sortMedia, type MediaKind } from "@/lib/media";
import { useLocale } from "@/lib/use-locale";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "./alert-dialog";
import { Button } from "./button";
import { Checkbox } from "./checkbox";
import { CopyButton } from "./copy-button";
import { FileUpload } from "./file-upload";
import { Input } from "./input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "./input-group";
import { Label } from "./label";
import { Progress } from "./progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";
import { Sheet, SheetContent, SheetTitle } from "./sheet";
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
  details: "File details",
  close: "Close",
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
  /** Locale of dates and sizes. Default: the browser's. */
  locale?: string;
  /** Built-in strings (localisation). */
  labels?: Partial<MediaLibraryLabels>;
};

/** The widths, of the library itself, from which the list shows every column, the details stand beside the files and the toolbar is one row. */
const LIST_AT = 520, WIDE_AT = 600, ROW_AT = 720;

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
  if (url && kind === "audio") return <audio className="gz-media__audio" src={url} controls preload="metadata" aria-label={item.name} />;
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
function MediaLibrary({ items, onFiles, onReject, accept, maxSize, multiple = true, onEdit, onDelete, onSelect, chooseMultiple = false, defaultView = "grid", locale: localeProp, labels, className, ...props }: MediaLibraryProps) {
  const L = { ...DEFAULT_MEDIA_LIBRARY_LABELS, ...labels };
  const locale = useLocale(localeProp);
  const [view, setView] = React.useState<MediaView>(defaultView);
  const [query, setQuery] = React.useState("");
  const [kindWanted, setKind] = React.useState("all");
  const [monthWanted, setMonth] = React.useState("all");
  const [checked, setChecked] = React.useState<ReadonlySet<string>>(new Set());
  const [openId, setOpenId] = React.useState<string | null>(null);
  const [asking, setAsking] = React.useState<string[] | null>(null);
  const [over, setOver] = React.useState(false);
  const [width, setWidth] = React.useState(0);
  const root = React.useRef<HTMLDivElement>(null);
  const file = React.useRef<HTMLInputElement>(null);
  const search = React.useRef<HTMLInputElement>(null);
  const anchor = React.useRef<string | null>(null);
  const shift = React.useRef(false);
  const asker = React.useRef<HTMLElement | null>(null);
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
  const wide = width >= WIDE_AT;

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
  const columns = width - (wide && open ? 272 : 0) >= LIST_AT; // the details take their width from the list
  const last = React.useRef<string | null>(null); // the file last open: its tile gets the focus back from the sheet
  if (openId) last.current = openId;
  const choosable = (picked.length ? picked : open ? [open] : []).filter(isReady);

  const tile = (id: string | null) => [...(root.current?.querySelectorAll<HTMLElement>("[data-open-id]") ?? [])].find((el) => el.dataset.openId === id);
  const close = () => { tile(openId)?.focus(); setOpenId(null); };
  const clearFilters = () => { setQuery(""); setKind("all"); setMonth("all"); search.current?.focus(); };
  const ask = (list: string[]) => { asker.current = document.activeElement as HTMLElement | null; setAsking(list); };

  // Escape closes the details, then clears the selection. It is read on the window, ahead of a Dialog around the library.
  const escape = React.useRef<(e: KeyboardEvent) => void>(undefined);
  escape.current = (e) => {
    if (e.key !== "Escape" || e.defaultPrevented || !root.current?.contains(e.target as Node)) return;
    if (open) close();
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
    if (kept.length) onFiles?.(kept);
    if (rejected.length) onReject?.(rejected);
  };

  const check = (id: string, on: boolean) => {
    if (single) return setChecked(new Set(on ? [id] : []));
    const order = shown.map((i) => i.id);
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
    "aria-current": item.id === openId || undefined,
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
      [L.name, item.name],
      [L.type, item.type],
      [L.size, item.size === undefined ? undefined : formatBytes(item.size, locale)],
      [L.dimensions, item.width && item.height ? `${item.width} × ${item.height}` : undefined],
      [L.uploaded, date(item)],
    ];
    const fields: [keyof MediaEdit, string][] = [["alt", L.alt], ["title", L.title], ["caption", L.caption]];
    return (
      <div className="gz-media__info" key={item.id}>
        <Preview item={item} />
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
        setOver(true);
      }}
      onDragLeave={(e) => { props.onDragLeave?.(e); if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOver(false); }}
      onDrop={(e) => {
        props.onDrop?.(e);
        setOver(false);
        if (!onFiles || e.defaultPrevented) return; // the empty library's drop area has taken it
        e.preventDefault();
        take(e.dataTransfer.files);
      }}
    >
      <div className="gz-media__bar">
        <InputGroup className="gz-media__search">
          <InputGroupAddon aria-hidden><Search tint={false} /></InputGroupAddon>
          <InputGroupInput ref={search} type="search" aria-label={L.search} placeholder={L.search} value={query} onChange={(e) => setQuery(e.target.value)} />
          {query && <Button type="button" variant="ghost" size="icon-sm" aria-label={L.clearSearch} onClick={() => { setQuery(""); search.current?.focus(); }}><X tint={false} strokeWidth={3.2} /></Button>}
        </InputGroup>
        {kinds.length > 0 && (
          <Select value={kind} onValueChange={setKind}>
            <SelectTrigger aria-label={L.kind}><SelectValue /></SelectTrigger>
            <SelectContent>
              {(["all", ...kinds] as const).map((k) => <SelectItem key={k} value={k}>{L.kinds[k]}</SelectItem>)}
            </SelectContent>
          </Select>
        )}
        {months.length > 0 && (
          <Select value={month} onValueChange={setMonth}>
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
        <p role="status" className="gz-hint">{L.count(shown.length)}</p>
        {picked.length > 0 && (
          <div className="gz-media__selection">
            <span role="status">{L.selected(picked.length)}</span>
            <Button type="button" variant="ghost" size="sm" onClick={() => { setChecked(new Set()); search.current?.focus(); }}>{L.clear}</Button>
            {onDelete && <Button type="button" variant="destructive" size="sm" onClick={() => ask(picked.map((i) => i.id))}>{L.delete}</Button>}
          </div>
        )}
      </div>

      <div className="gz-media__body">
        <div className="gz-media__main">
          {!items.length ? (
            onFiles
              ? <FileUpload className="gz-media__invite" label={L.invite} accept={accept} maxSize={maxSize} multiple={multiple} onFiles={onFiles} onReject={onReject}>{L.empty}</FileUpload>
              : <p className="gz-media__none">{L.empty}</p>
          ) : !shown.length ? (
            <div className="gz-media__none">
              <p>{L.noMatch}</p>
              <Button type="button" variant="secondary" onClick={clearFilters}>{L.clearFilters}</Button>
            </div>
          ) : view === "grid" ? (
            <ul className="gz-media__grid" aria-label={L.library}>
              {shown.map((item) => (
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
                {shown.map((item) => (
                  <TableRow key={item.id} data-state={checked.has(item.id) || item.id === openId ? "selected" : undefined}>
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
        {wide && open && (
          <section className="gz-media__panel" aria-label={L.details}>
            <Button type="button" variant="ghost" size="icon-sm" className="gz-media__close" aria-label={L.close} onClick={close}><X tint={false} strokeWidth={3.2} /></Button>
            {details(open)}
          </section>
        )}
      </div>

      {onSelect && <div className="gz-media__foot">{chooseButton}</div>}

      <Sheet open={!wide && !!open} onOpenChange={(o) => { if (!o) setOpenId(null); }}>
        <SheetContent
          side="bottom"
          className="gz-media__sheet"
          closeLabel={L.close}
          aria-describedby={undefined}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            (tile(last.current) ?? search.current)?.focus();
          }}
        >
          <SheetTitle>{L.details}</SheetTitle>
          {/* the details scroll, not the sheet: a sheet's drawn or glass face stays whole */}
          <div className="gz-media__scroll">{open && details(open)}</div>
          {onSelect && <div className="gz-media__foot">{chooseButton}</div>}
        </SheetContent>
      </Sheet>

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
