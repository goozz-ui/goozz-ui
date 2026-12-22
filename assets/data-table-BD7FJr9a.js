var e=`import { useMotionLayout } from "./motion";
import * as React from "react";
import {
  type Column,
  type ColumnDef,
  type ColumnFiltersState,
  type FilterFn,
  type PaginationState,
  type Row,
  type RowSelectionState,
  type SortingState,
  type ColumnVisibilityState,
  type RowData,
  columnFacetingFeature,
  columnFilteringFeature,
  columnOrderingFeature,
  columnPinningFeature,
  columnResizingFeature,
  columnSizingFeature,
  columnVisibilityFeature,
  createFacetedRowModel,
  createFacetedUniqueValues,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_arrIncludes,
  filterFn_equals,
  filterFn_includesString,
  filterFn_inNumberRange,
  filterFn_weakEquals,
  flexRender,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_datetime,
  sortFn_text,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { useControllable } from "@/lib/controllable";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { Checkbox } from "./checkbox";
import {
  DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "./dropdown-menu";
import { ArrowUpGlyph, ChevronGlyph, ChevronsGlyph, CloseGlyph, ColumnsGlyph, FilterGlyph, RefreshGlyph, SearchGlyph } from "./glyphs";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";
import { Skeleton } from "./skeleton";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip";

// Module level so the feature set keeps one identity across renders.
const features = tableFeatures({
  rowSortingFeature,
  columnFilteringFeature,
  globalFilteringFeature,
  columnFacetingFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  columnVisibilityFeature,
  columnPinningFeature,
  columnOrderingFeature,
  columnSizingFeature,
  columnResizingFeature,
  sortedRowModel: createSortedRowModel(),
  filteredRowModel: createFilteredRowModel(),
  facetedRowModel: createFacetedRowModel(),
  facetedUniqueValues: createFacetedUniqueValues(),
  paginatedRowModel: createPaginatedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric, text: sortFn_text, datetime: sortFn_datetime, basic: sortFn_basic },
  filterFns: {
    includesString: filterFn_includesString,
    arrIncludes: filterFn_arrIncludes,
    equals: filterFn_equals,
    weakEquals: filterFn_weakEquals,
    inNumberRange: filterFn_inNumberRange,
  },
});
export type DataTableFeatures = typeof features;
export type DataTableColumnDef<T extends RowData> = ColumnDef<DataTableFeatures, T, any>;

/* ==========================================================================
   DataTable — a full data table on TanStack Table v9:
   - full width; chosen columns frozen left (id/name) and right (actions), the middle scrolls
   - sticky header; every column sorts (arrow on the active column only)
   - toolbar: search, one faceted filter per fixed-value column (with counts), Reset, the count
   - row selection with a bulk-action bar inside the table board
   - pagination with rows per page; column visibility
   - row click (or Enter) opens the item; sort, filters and page can live in the URL
   - loading, empty and error states keep the table's frame
   ========================================================================== */

export type DataTableColumnMeta = {
  /** Header text, also used in "Columns" and filter labels. */
  title?: string;
  /** "end" right-aligns numbers and dates. */
  align?: "start" | "end";
  /** Width of a loading bar in this column, e.g. "60%". */
  skeleton?: string;
};

export type DataTableFacet = {
  /** Column id to filter. The column should use \`filterFn: facetFilter\`. */
  column: string;
  title: string;
  /** Fixed options; defaults to the column's unique values. */
  options?: { label: string; value: string }[];
};

/** Filter function for faceted columns: keeps rows whose value is one of the chosen values. */
export const facetFilter: FilterFn<DataTableFeatures, any> = (row, id, value: string[]) =>
  !value?.length || value.includes(String(row.getValue(id)));

export type DataTableLabels = {
  searchPlaceholder: string;
  error: string;
  /** \`table\` is the table's \`aria-label\`. */
  search: (table: string) => string;
  filters: (table: string) => string;
  sortBy: (title: string, direction: "asc" | "desc" | false) => string;
  find: (title: string) => string;
  noMatch: string;
  clearFilter: string;
  /** The count of chosen filter values, and of selected rows. */
  selected: (count: number) => string;
  selectPage: string;
  selectRow: string;
  selectedRows: string;
  clearSelection: string;
  lastGood: (when: string) => string;
  retry: string;
  noResults: string;
  empty: string;
  reset: string;
  resetFilters: string;
  rows: (count: number) => string;
  columns: string;
  chooseColumns: string;
  columnWidths: string;
  resetWidths: string;
  pixels: (width: number) => string;
  range: (from: number, to: number, total: number) => string;
  rowsPerPage: string;
  page: (page: number, pages: number) => string;
  firstPage: string;
  previousPage: string;
  nextPage: string;
  lastPage: string;
};

export const DEFAULT_DATA_TABLE_LABELS: DataTableLabels = {
  searchPlaceholder: "Search…",
  error: "Couldn’t load this list.",
  search: (table) => \`Search \${table}\`,
  filters: (table) => \`\${table} filters\`,
  sortBy: (title, direction) => \`Sort by \${title}\${direction ? (direction === "asc" ? ", ascending" : ", descending") : ""}\`,
  find: (title) => \`Find \${title.toLowerCase()}\`,
  noMatch: "No match.",
  clearFilter: "Clear filter",
  selected: (count) => \`\${count} selected\`,
  selectPage: "Select all rows on this page",
  selectRow: "Select row",
  selectedRows: "Selected rows",
  clearSelection: "Clear selection",
  lastGood: (when) => \`Last good data: \${when}\`,
  retry: "Retry",
  noResults: "Nothing matches these filters.",
  empty: "Nothing here yet.",
  reset: "Reset",
  resetFilters: "Reset filters",
  rows: (count) => \`\${count} \${count === 1 ? "row" : "rows"}\`,
  columns: "Columns",
  chooseColumns: "Choose columns",
  columnWidths: "Column widths",
  resetWidths: "Reset widths",
  pixels: (width) => \`\${width} pixels\`,
  range: (from, to, total) => \`\${from}–\${to} of \${total}\`,
  rowsPerPage: "Rows per page",
  page: (page, pages) => \`Page \${page} of \${pages}\`,
  firstPage: "First page",
  previousPage: "Previous page",
  nextPage: "Next page",
  lastPage: "Last page",
};

// headers and filters are drawn by the caller's column definitions, out of reach of a prop
const LabelsContext = React.createContext(DEFAULT_DATA_TABLE_LABELS);

type DataTableProps<T extends RowData> = {
  /** Accessible name of the table, e.g. "Plots". */
  "aria-label": string;
  columns: DataTableColumnDef<T>[];
  data: T[];
  getRowId?: (row: T, index: number) => string;
  /** Column ids frozen to the left and right edges. The selection column is added to the left automatically. */
  pin?: { left?: string[]; right?: string[] };
  facets?: DataTableFacet[];
  /** The table's own words, visible and for screen readers. Pass the ones to change. */
  labels?: Partial<DataTableLabels>;
  /** Turns on row selection; renders bulk actions for the selected rows. */
  bulkActions?: (rows: T[], clear: () => void) => React.ReactNode;
  enableSelection?: boolean;
  /** Called on row click or Enter. Clicks on buttons, links and checkboxes inside the row are ignored. */
  onRowClick?: (row: T) => void;
  /** Mirror sort, search, filters, page and page size in the URL query, prefixed with this key. */
  urlKey?: string;
  /** Sort when the table arrives; the URL value wins over it. */
  defaultSorting?: SortingState;
  /** Controlled sort: pass the state and update it in \`onSortingChange\`. */
  sorting?: SortingState;
  onSortingChange?: (sorting: SortingState) => void;
  /** Initially selected rows (by \`getRowId\`); uncontrolled unless \`rowSelection\` is given. */
  defaultRowSelection?: RowSelectionState;
  rowSelection?: RowSelectionState;
  onRowSelectionChange?: (selection: RowSelectionState) => void;
  pageSizes?: number[];
  /** Initial page; the URL value wins over it. Default: the first page of \`pageSizes\`. */
  defaultPagination?: PaginationState;
  /** Controlled page and page size: pass the state and update it in \`onPaginationChange\`. */
  pagination?: PaginationState;
  onPaginationChange?: (pagination: PaginationState) => void;
  /** "loading" draws bars at real size; "error" shows the error inside the frame. */
  status?: "ready" | "loading" | "error";
  /** When the data was last good, shown with an error, e.g. "10:42". */
  lastGood?: string;
  onRetry?: () => void;
  /** Replaces the default empty message. */
  emptyText?: React.ReactNode;
  /** Extra controls at the right end of the toolbar. */
  toolbarEnd?: React.ReactNode;
  /** Height of the scrolling body; the header sticks inside it. */
  maxHeight?: number | string;
  /** Opt in to windowing fixed-height, read-only rows. Requires numeric maxHeight. */
  virtualRowHeight?: number;
  /** Allow keyboard and pointer adjustment of column widths. */
  resizable?: boolean;
  className?: string;
};
export type { DataTableProps };

/* ---------- URL state ---------- */

type UrlState = { q: string; sorting: SortingState; filters: ColumnFiltersState; page: number; size?: number };

function readUrl(key: string | undefined): Partial<UrlState> {
  if (!key || typeof window === "undefined") return {};
  try {
    const p = new URLSearchParams(window.location.search);
    const out: Partial<UrlState> = {};
    const q = p.get(\`\${key}.q\`);
    if (q) out.q = q;
    const s = p.get(\`\${key}.sort\`);
    if (s) {
      const [id, dir] = s.split(".");
      out.sorting = [{ id, desc: dir === "desc" }];
    }
    const filters: ColumnFiltersState = [];
    p.forEach((v, k) => {
      if (k.startsWith(\`\${key}.f.\`) && v) filters.push({ id: k.slice(key.length + 3), value: v.split(",") });
    });
    if (filters.length) out.filters = filters;
    const page = Number(p.get(\`\${key}.page\`));
    if (page > 1) out.page = page - 1;
    const size = Number(p.get(\`\${key}.size\`));
    if (size > 0) out.size = size;
    return out;
  } catch {
    return {};
  }
}

function writeUrl(key: string | undefined, st: UrlState, defaultSize: number) {
  if (!key || typeof window === "undefined") return;
  try {
    const url = new URL(window.location.href);
    const p = url.searchParams;
    [...p.keys()].filter((k) => k.startsWith(\`\${key}.\`)).forEach((k) => p.delete(k));
    if (st.q) p.set(\`\${key}.q\`, st.q);
    if (st.sorting[0]) p.set(\`\${key}.sort\`, \`\${st.sorting[0].id}.\${st.sorting[0].desc ? "desc" : "asc"}\`);
    st.filters.forEach((f) => {
      const v = f.value as string[];
      if (v?.length) p.set(\`\${key}.f.\${f.id}\`, v.join(","));
    });
    if (st.page > 0) p.set(\`\${key}.page\`, String(st.page + 1));
    if (st.size && st.size !== defaultSize) p.set(\`\${key}.size\`, String(st.size));
    window.history.replaceState(window.history.state, "", url);
  } catch {
    /* sandboxed history: keep state in memory only */
  }
}

/* ---------- Small parts ---------- */

/** An icon-only action with a tooltip; the tooltip text is also its accessible name. */
export function IconAction({ label, children, className, variant = "ghost", ...props }: React.ComponentProps<typeof Button> & { label: string }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant={variant} size="icon-sm" aria-label={label} className={cn("gz-dt__action", className)} {...props}>
          {children}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

/** Sortable header. Click cycles ascending → descending → off. */
export function DataTableColumnHeader<T extends RowData>({ column, title }: { column: Column<DataTableFeatures, T, unknown>; title: string }) {
  const L = React.useContext(LabelsContext);
  if (!column.getCanSort()) return <span>{title}</span>;
  const dir = column.getIsSorted();
  return (
    <button
      type="button"
      className="gz-table__sort"
      data-dir={dir || "none"}
      onClick={column.getToggleSortingHandler()}
      aria-label={L.sortBy(title, dir)}
    >
      {title}
      {dir && <ArrowUpGlyph />}
    </button>
  );
}

function FacetFilter<T extends RowData>({ column, title, options }: { column: Column<DataTableFeatures, T, unknown>; title: string; options?: DataTableFacet["options"] }) {
  const L = React.useContext(LabelsContext);
  const counts = column.getFacetedUniqueValues();
  const opts = options ?? [...counts.keys()].map((v) => ({ label: String(v), value: String(v) })).sort((a, b) => a.label.localeCompare(b.label));
  const chosen = new Set((column.getFilterValue() as string[] | undefined) ?? []);
  const [q, setQ] = React.useState("");
  const shown = opts.filter((o) => o.label.toLowerCase().includes(q.toLowerCase()));
  const set = (next: Set<string>) => column.setFilterValue(next.size ? [...next] : undefined);
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button type="button" className="gz-dt__facet" data-active={chosen.size > 0 || undefined}>
          <FilterGlyph />
          {title}
          {chosen.size > 0 && (
            <span className="gz-dt__facet-values">
              {chosen.size > 2 ? (
                <span className="gz-dt__chip">{L.selected(chosen.size)}</span>
              ) : (
                [...chosen].map((v) => <span key={v} className="gz-dt__chip">{opts.find((o) => o.value === v)?.label ?? v}</span>)
              )}
            </span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="gz-dt__pop">
        {opts.length > 6 && <input className="gz-input gz-dt__pop-search" placeholder={\`\${L.find(title)}…\`} value={q} onChange={(e) => setQ(e.target.value)} aria-label={L.find(title)} />}
        <div className="gz-dt__pop-list" role="group" aria-label={title}>
          {shown.map((o) => {
            const on = chosen.has(o.value);
            return (
              <label key={o.value} className="gz-dt__pop-item">
                <Checkbox
                  checked={on}
                  onCheckedChange={() => {
                    const next = new Set(chosen);
                    on ? next.delete(o.value) : next.add(o.value);
                    set(next);
                  }}
                />
                <span className="min-w-0 flex-1 truncate">{o.label}</span>
                <span className="gz-dt__count">{counts.get(o.value) ?? 0}</span>
              </label>
            );
          })}
          {shown.length === 0 && <p className="m-0 px-2 py-3 text-sm text-text-muted">{L.noMatch}</p>}
        </div>
        {chosen.size > 0 && (
          <div className="gz-dt__pop-foot">
            <Button size="sm" variant="ghost" className="w-full" onClick={() => set(new Set())}>{L.clearFilter}</Button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}

const isInteractive = (el: EventTarget | null) =>
  el instanceof Element && !!el.closest("button, a, input, select, textarea, label, [role='checkbox'], [role='menuitem'], [data-no-row-click]");

/* ---------- The table ---------- */

export function DataTable<T extends RowData>({
  "aria-label": label,
  columns: userColumns,
  data,
  getRowId,
  pin,
  facets = [],
  labels: labelsProp,
  bulkActions,
  enableSelection = !!bulkActions,
  onRowClick,
  urlKey,
  defaultSorting = [],
  sorting: sortingProp,
  onSortingChange,
  defaultRowSelection = {},
  rowSelection: rowSelectionProp,
  onRowSelectionChange,
  pageSizes = [10, 20, 50],
  defaultPagination = { pageIndex: 0, pageSize: pageSizes[0] },
  pagination: paginationProp,
  onPaginationChange,
  status = "ready",
  lastGood,
  onRetry,
  emptyText,
  toolbarEnd,
  maxHeight = 560,
  virtualRowHeight,
  resizable = false,
  className,
}: DataTableProps<T>) {
  const L = { ...DEFAULT_DATA_TABLE_LABELS, ...labelsProp };
  const fromUrl = React.useMemo(() => readUrl(urlKey), [urlKey]);
  const [sorting, setSortingValue] = useControllable<SortingState>(sortingProp, fromUrl.sorting ?? defaultSorting, onSortingChange);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(fromUrl.filters ?? []);
  const [globalFilter, setGlobalFilter] = React.useState(fromUrl.q ?? "");
  const [columnVisibility, setColumnVisibility] = React.useState<ColumnVisibilityState>({});
  const [rowSelection, setRowSelectionValue] = useControllable<RowSelectionState>(rowSelectionProp, defaultRowSelection, onRowSelectionChange);
  const [pagination, setPaginationValue] = useControllable<PaginationState>(
    paginationProp,
    { pageIndex: fromUrl.page ?? defaultPagination.pageIndex, pageSize: fromUrl.size ?? defaultPagination.pageSize },
    onPaginationChange,
  );

  // On narrow boards (phones) only the first left pin and the right pins stay frozen,
  // so the middle always has room to scroll.
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [compact, setCompact] = React.useState(false);
  React.useLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setCompact(e.contentRect.width < 560));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const leftPins = [...(enableSelection ? ["select"] : []), ...(compact ? (pin?.left ?? []).slice(0, 1) : pin?.left ?? [])];

  const columns = React.useMemo<DataTableColumnDef<T>[]>(() => {
    if (!enableSelection) return userColumns;
    const select: DataTableColumnDef<T> = {
      id: "select",
      size: 52,
      enableSorting: false,
      enableHiding: false,
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected() ? true : table.getIsSomePageRowsSelected() ? "indeterminate" : false}
          onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)}
          aria-label={L.selectPage}
        />
      ),
      cell: ({ row }) => (
        <Checkbox checked={row.getIsSelected()} onCheckedChange={(v) => row.toggleSelected(!!v)} aria-label={L.selectRow} />
      ),
    };
    return [select, ...userColumns];
  }, [enableSelection, userColumns, L.selectPage, L.selectRow]);

  const table = useTable({
    features,
    data,
    columns,
    getRowId,
    state: {
      sorting,
      columnFilters,
      globalFilter,
      columnVisibility,
      rowSelection,
      pagination,
      columnPinning: { start: leftPins, end: pin?.right ?? [] },
    },
    enableRowSelection: enableSelection,
    onSortingChange: (u) => setSortingValue(typeof u === "function" ? u(sorting) : u),
    onColumnFiltersChange: (u) => { setColumnFilters(u); setPaginationValue({ ...pagination, pageIndex: 0 }); },
    onGlobalFilterChange: (u) => { setGlobalFilter(u); setPaginationValue({ ...pagination, pageIndex: 0 }); },
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: (u) => setRowSelectionValue(typeof u === "function" ? u(rowSelection) : u),
    onPaginationChange: (u) => setPaginationValue(typeof u === "function" ? u(pagination) : u),
    globalFilterFn: "includesString",
    autoResetPageIndex: false,
  });

  React.useEffect(() => {
    writeUrl(urlKey, { q: globalFilter, sorting, filters: columnFilters, page: pagination.pageIndex, size: pagination.pageSize }, pageSizes[0]);
  }, [urlKey, globalFilter, sorting, columnFilters, pagination, pageSizes]);

  // keep the page in range when filters shrink the list
  const pageCount = Math.max(1, table.getPageCount());
  React.useEffect(() => {
    if (pagination.pageIndex > pageCount - 1) setPaginationValue({ ...pagination, pageIndex: pageCount - 1 });
  }, [pageCount, pagination]);

  const filtered = table.getFilteredRowModel().rows.length;
  const selected = table.getFilteredSelectedRowModel().rows.map((r) => r.original);
  const isFiltered = !!globalFilter || columnFilters.length > 0;
  const reset = () => { setGlobalFilter(""); setColumnFilters([]); };
  const visibleColumns = table.getVisibleLeafColumns().length;
  const meta = (c: Column<DataTableFeatures, T, unknown>) => (c.columnDef.meta ?? {}) as DataTableColumnMeta;

  const pinStyle = (c: Column<DataTableFeatures, T, unknown>): React.CSSProperties => {
    const side = c.getIsPinned();
    if (!side) return {};
    const edge = side === "start" ? "left" : "right";
    return {
      position: "sticky",
      [edge]: side === "start" ? c.getStart("start") : c.getAfter("end"),
      width: c.getSize(),
      minWidth: c.getSize(),
    };
  };
  const pinClass = (c: Column<DataTableFeatures, T, unknown>) =>
    cn(
      c.getIsPinned() && "is-pinned",
      c.getIsPinned() === "start" && c.getIsLastColumn("start") && "is-pinned-edge-start",
      c.getIsPinned() === "end" && c.getIsFirstColumn("end") && "is-pinned-edge-end",
      meta(c).align === "end" && "is-num",
    );

  const rows = table.getRowModel().rows;
  const [offset, setOffset] = React.useState(0);
  const height = virtualRowHeight && Number.isFinite(virtualRowHeight) && virtualRowHeight >= 44
    && typeof maxHeight === "number" && maxHeight > 0 && !onRowClick && !enableSelection
    ? virtualRowHeight : 0;
  React.useLayoutEffect(() => {
    if (height && scrollRef.current) scrollRef.current.scrollTop = 0;
    setOffset(0);
  }, [height, pagination.pageIndex, pagination.pageSize, sorting, globalFilter, columnFilters]);
  const limit = height ? Math.ceil(Number(maxHeight) / height) + 10 : rows.length;
  const start = height ? Math.max(0, Math.min(rows.length - limit, offset - 5)) : 0;
  const visible = height ? rows.slice(start, start + limit) : rows;
  const layout = useMotionLayout<HTMLTableSectionElement>(height ? "virtual" : JSON.stringify(rows.map(row=>row.id)));
  const spacer = (count: number) => count > 0 && (
    <tr aria-hidden="true"><td colSpan={visibleColumns} style={{height: count * height, padding: 0, border: 0}} /></tr>
  );

  const body = () => {
    if (status === "loading") {
      return Array.from({ length: Math.min(pagination.pageSize, 8) }, (_, i) => (
        <tr key={i} className="gz-table__row" aria-hidden>
          {table.getVisibleLeafColumns().map((c) => (
            <td key={c.id} className={cn("gz-table__cell", pinClass(c))} style={pinStyle(c)}>
              <Skeleton className={cn("h-4", meta(c).align === "end" && "ml-auto")} style={{ width: c.id === "select" ? 22 : meta(c).skeleton ?? "70%" }} />
            </td>
          ))}
        </tr>
      ));
    }
    if (status === "error") {
      return (
        <tr className="gz-table__row">
          <td className="gz-table__cell" colSpan={visibleColumns}>
            <div className="gz-dt__state gz-dt__state--error" role="alert">
              <CloseGlyph />
              <div className="grid">
                <span>{L.error}</span>
                {lastGood && <span className="text-sm text-text-muted">{L.lastGood(lastGood)}</span>}
              </div>
              {onRetry && <IconAction label={L.retry} variant="outline" onClick={onRetry}><RefreshGlyph /></IconAction>}
            </div>
          </td>
        </tr>
      );
    }
    if (rows.length === 0) {
      return (
        <tr className="gz-table__row">
          <td className="gz-table__cell" colSpan={visibleColumns}>
            <div className="gz-dt__state">
              {emptyText ?? (
                <>
                  <span>{isFiltered ? L.noResults : L.empty}</span>
                  {isFiltered && <IconAction label={L.resetFilters} variant="outline" onClick={reset}><RefreshGlyph /></IconAction>}
                </>
              )}
            </div>
          </td>
        </tr>
      );
    }
    return <>{spacer(start)}{visible.map((row: Row<DataTableFeatures, T>, index) => (
      <tr
        key={row.id}
        aria-rowindex={height ? start + index + 2 : undefined}
        style={height ? {height} : undefined}
        className={cn("gz-table__row", onRowClick && "is-clickable")}
        data-state={row.getIsSelected() ? "selected" : undefined}
        tabIndex={onRowClick ? 0 : undefined}
        onClick={onRowClick ? (e) => !isInteractive(e.target) && onRowClick(row.original) : undefined}
        onKeyDown={onRowClick ? (e) => e.key === "Enter" && e.target === e.currentTarget && onRowClick(row.original) : undefined}
      >
        {row.getVisibleCells().map((cell) => (
          <td key={cell.id} className={cn("gz-table__cell", pinClass(cell.column))} style={{...pinStyle(cell.column), ...(height ? {height} : {}), ...(resizable && {overflow:"hidden",textOverflow:"ellipsis"})}}>
            {flexRender(cell.column.columnDef.cell, cell.getContext())}
          </td>
        ))}
      </tr>
    ))}{spacer(rows.length - start - visible.length)}</>;
  };

  const { pageIndex, pageSize } = pagination;
  const from = filtered === 0 ? 0 : pageIndex * pageSize + 1;
  const to = Math.min(filtered, (pageIndex + 1) * pageSize);

  return (
    <LabelsContext.Provider value={L}>
    <TooltipProvider>
      <div data-slot="data-table" className={cn("gz-dt", className)}>
        <div className="gz-dt__toolbar" role="toolbar" aria-label={L.filters(label)}>
          <label className="gz-dt__search">
            <SearchGlyph aria-hidden />
            <input
              className="gz-input"
              placeholder={L.searchPlaceholder}
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
              aria-label={L.search(label)}
            />
          </label>
          {facets.map((f) => {
            const col = table.getColumn(f.column);
            return col ? <FacetFilter key={f.column} column={col} title={f.title} options={f.options} /> : null;
          })}
          {isFiltered && <Button variant="ghost" size="sm" onClick={reset}>{L.reset}</Button>}
          <span className="gz-dt__total">{L.rows(filtered)}</span>
          {toolbarEnd}
          <DropdownMenu>
            <Tooltip>
              <TooltipTrigger asChild>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="icon-sm" aria-label={L.chooseColumns} className="gz-dt__action"><ColumnsGlyph /></Button>
                </DropdownMenuTrigger>
              </TooltipTrigger>
              <TooltipContent>{L.chooseColumns}</TooltipContent>
            </Tooltip>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>{L.columns}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {table.getAllLeafColumns().filter((c) => c.getCanHide()).map((c) => (
                <DropdownMenuCheckboxItem key={c.id} checked={c.getIsVisible()} onCheckedChange={(v) => c.toggleVisibility(!!v)} onSelect={(e) => e.preventDefault()}>
                  {meta(c).title ?? c.id}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {resizable && <details className="gz-dt__widths">
          <summary>{L.columnWidths}</summary>
          <div className="gz-dt__widths-grid">
            {table.getVisibleLeafColumns().filter(c=>c.id !== "select" && c.getCanResize()).map(c=>{
              const min = Math.max(1, c.columnDef.minSize ?? 20);
              const max = Math.max(min, Math.min(c.columnDef.maxSize ?? 800, Math.max(800, c.columnDef.size ?? 0)));
              return <label key={c.id} className="gz-dt__width-item">
                <span>{meta(c).title ?? c.id}</span>
                <span className="gz-dt__width-val">{c.getSize()} px</span>
                <input type="range" min={min} max={max} value={c.getSize()}
                  aria-valuetext={L.pixels(c.getSize())} onChange={e=>{
                    const size=e.currentTarget.valueAsNumber;
                    table.setColumnSizing(current=>({...current,[c.id]:size}));
                  }}/>
              </label>;
            })}
          </div>
          <Button size="sm" variant="outline" onClick={()=>table.resetColumnSizing()}>{L.resetWidths}</Button>
        </details>}
        <div className="gz-dt__board">
          {selected.length > 0 && bulkActions && (
            <div className="gz-dt__select-bar" role="region" aria-label={L.selectedRows}>
              <span>{L.selected(selected.length)}</span>
              <div className="flex items-center gap-1">{bulkActions(selected, () => table.resetRowSelection())}</div>
              <IconAction label={L.clearSelection} className="ml-auto" onClick={() => table.resetRowSelection()}><CloseGlyph /></IconAction>
            </div>
          )}
          <div ref={scrollRef} onScroll={height ? e => setOffset(Math.floor(e.currentTarget.scrollTop / height)) : undefined} className="gz-dt__scroll" style={{ maxHeight }}>
            <table className="gz-table gz-table--data" style={resizable ? {tableLayout:"fixed", width:table.getTotalSize(), minWidth:"100%"} : undefined} aria-label={label} aria-rowcount={height ? rows.length + 1 : undefined} aria-busy={status === "loading" || undefined}>
              {resizable && <colgroup>{table.getVisibleLeafColumns().map(c=><col key={c.id} style={{width:c.getSize()}}/>)}</colgroup>}
              <thead className="gz-table__header">
                {table.getHeaderGroups().map((hg) => (
                  <tr key={hg.id}>
                    {hg.headers.map((h) => (
                      <th
                        key={h.id}
                        className={cn("gz-table__head", pinClass(h.column))}
                        style={pinStyle(h.column)}
                        aria-sort={h.column.getIsSorted() === "asc" ? "ascending" : h.column.getIsSorted() === "desc" ? "descending" : undefined}
                      >
                        {h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody ref={layout} className="gz-table__body">{body()}</tbody>
            </table>
          </div>
        </div>

        <div className="gz-dt__pager">
          <span className="gz-dt__range">{L.range(from, to, filtered)}</span>
          <div className="gz-dt__pager-controls">
            <span className="gz-dt__size">
              <span className="hidden sm:inline">{L.rowsPerPage}</span>
              <Select value={String(pageSize)} onValueChange={(v) => table.setPageSize(Number(v))}>
                <SelectTrigger aria-label={L.rowsPerPage} className="gz-dt__size-trigger"><SelectValue /></SelectTrigger>
                <SelectContent>{pageSizes.map((s) => <SelectItem key={s} value={String(s)}>{s}</SelectItem>)}</SelectContent>
              </Select>
            </span>
            <span className="tabular-nums whitespace-nowrap">{L.page(pageIndex + 1, pageCount)}</span>
            <div className="flex gap-3">
              <IconAction label={L.firstPage} variant="outline" disabled={!table.getCanPreviousPage()} onClick={() => table.firstPage()}><ChevronsGlyph style={{ rotate: "180deg" }} /></IconAction>
              <IconAction label={L.previousPage} variant="outline" disabled={!table.getCanPreviousPage()} onClick={() => table.previousPage()}><ChevronGlyph style={{ rotate: "180deg" }} /></IconAction>
              <IconAction label={L.nextPage} variant="outline" disabled={!table.getCanNextPage()} onClick={() => table.nextPage()}><ChevronGlyph /></IconAction>
              <IconAction label={L.lastPage} variant="outline" disabled={!table.getCanNextPage()} onClick={() => table.lastPage()}><ChevronsGlyph /></IconAction>
            </div>
          </div>
        </div>
      </div>
    </TooltipProvider>
    </LabelsContext.Provider>
  );
}
`;export{e as default};