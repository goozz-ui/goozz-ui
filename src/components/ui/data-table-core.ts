// The words of a data table, apart from TanStack Table: the 2D table and the Spatial one say the same.

export type DataTableLabels = {
  searchPlaceholder: string;
  error: string;
  /** `table` is the table's `aria-label`. */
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
  search: (table) => `Search ${table}`,
  filters: (table) => `${table} filters`,
  sortBy: (title, direction) => `Sort by ${title}${direction ? (direction === "asc" ? ", ascending" : ", descending") : ""}`,
  find: (title) => `Find ${title.toLowerCase()}`,
  noMatch: "No match.",
  clearFilter: "Clear filter",
  selected: (count) => `${count} selected`,
  selectPage: "Select all rows on this page",
  selectRow: "Select row",
  selectedRows: "Selected rows",
  clearSelection: "Clear selection",
  lastGood: (when) => `Last good data: ${when}`,
  retry: "Retry",
  noResults: "Nothing matches these filters.",
  empty: "Nothing here yet.",
  reset: "Reset",
  resetFilters: "Reset filters",
  rows: (count) => `${count} ${count === 1 ? "row" : "rows"}`,
  columns: "Columns",
  chooseColumns: "Choose columns",
  columnWidths: "Column widths",
  resetWidths: "Reset widths",
  pixels: (width) => `${width} pixels`,
  range: (from, to, total) => `${from}–${to} of ${total}`,
  rowsPerPage: "Rows per page",
  page: (page, pages) => `Page ${page} of ${pages}`,
  firstPage: "First page",
  previousPage: "Previous page",
  nextPage: "Next page",
  lastPage: "Last page",
};
