import{n as e}from"./rolldown-runtime-BLXQ4ufn.js";var t=e({default:()=>n}),n=`import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  Badge, Button, Card, Chart, CommandPalette, DataTable, DataTableColumnHeader, DatePicker, Field, FieldControl,
  FieldError, FieldLabel, GoozzProvider, IconAction, Inline, Input, MotionNumber, NumberField, OpenGlyph, Progress,
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Sheet, SheetContent, SheetDescription, SheetFooter,
  SheetHeader, SheetTitle, Stack, ToggleGroup, ToggleGroupItem, facetFilter, type DataTableColumnDef,
} from "@/index";

const panel = { display: "grid", gap: 16, minWidth: 0, padding: "var(--gz-space-5)", fontVariantNumeric: "tabular-nums" } as const;
const between = { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 } as const;
const heading = { margin: 0, fontSize: 18, fontWeight: 600, lineHeight: 1.3, outline: "none" } as const;
const muted = { margin: 0, fontSize: 14, color: "var(--gz-text-muted)" } as const;
const count = (n: number, word: string) => \`\${n.toLocaleString("en-US")} \${word}\${n === 1 ? "" : "s"}\`;
const seats = (rows: readonly Row[]) => rows.reduce((sum, row) => sum + row.amount, 0);

/* ---------- Revenue ---------- */

const quarters = [
  { name: "Q1", months: ["Jan", "Feb", "Mar"], subscriptions: [10, 13, 16], services: [4, 6, 8] },
  { name: "Q2", months: ["Apr", "May", "Jun"], subscriptions: [12, 18, 23], services: [6, 8, 9] },
];

export function Revenue() {
  const [quarter, setQuarter] = useState("Q2");
  const [month, setMonth] = useState("");
  const report = quarters.find((q) => q.name === quarter)!;
  const data = report.months.map((label, i) => ({ label, value: report.subscriptions[i] + report.services[i] }));
  const at = report.months.indexOf(month);
  return (
    <Card role="group" aria-label="Sample revenue" style={panel}>
      <div style={between}>
        <h3 style={heading}>Revenue</h3>
        <ToggleGroup type="single" aria-label="Quarter" value={quarter} onValueChange={(next) => { if (next) { setQuarter(next); setMonth(""); } }}>
          {quarters.map((q) => <ToggleGroupItem key={q.name} value={q.name}>{q.name}</ToggleGroupItem>)}
        </ToggleGroup>
      </div>
      <output style={{ fontSize: 32, fontWeight: 600, lineHeight: 1.1 }}>
        <MotionNumber value={data.reduce((sum, d) => sum + d.value, 0) * 1000} formatValue={(n) => "$" + Math.round(n).toLocaleString("en-US")} />
      </output>
      <Chart label="By month" data={data} formatValue={(n) => \`$\${n}k\`} />
      <div style={between}>
        <ToggleGroup type="single" aria-label="Month" value={month} onValueChange={setMonth}>
          {report.months.map((name) => <ToggleGroupItem key={name} value={name}>{name}</ToggleGroupItem>)}
        </ToggleGroup>
        <p role="status" style={muted}>
          {at < 0 ? "Pick a month to split it by source." : \`Subscriptions $\${report.subscriptions[at]}k · Services $\${report.services[at]}k\`}
        </p>
      </div>
    </Card>
  );
}

/* ---------- The four starters ---------- */

type Row = { id: string; name: string; owner: string; amount: number; date: string; done: boolean };
type Sample = [name: string, owner: string, amount: number, date: string, done?: true];

const templates = {
  CRM: {
    title: "Customer accounts", entity: "account", name: "Company", owner: "Owner", amount: "Seats", unit: "seat", date: "Renewal",
    open: "Due", done: "Renewed", action: "Renew", revert: "Reopen", reverted: "Reopened", tones: ["secondary", "success"],
    records: [
      ["Juniper Studio", "Minh", 48, "2027-01-12"], ["Harbour Books", "An", 12, "2027-01-15"], ["Orchid Labs", "Linh", 96, "2027-12-04", true],
      ["Northwind Clinic", "Minh", 64, "2027-01-20"], ["Cedar & Co", "An", 8, "2027-01-28"], ["Lantern Hotels", "Linh", 120, "2027-02-02"],
      ["Marble Coffee", "Minh", 16, "2027-11-30", true], ["Skylark Travel", "An", 35, "2027-02-11"], ["Rivergate School", "Linh", 72, "2027-10-18", true],
      ["Paper Crane", "Minh", 5, "2027-02-19"], ["Atrium Legal", "An", 27, "2027-03-01"], ["Fieldstone Farms", "Linh", 19, "2027-09-22", true],
    ],
  },
  Admin: {
    title: "Team access", entity: "user", name: "Email", owner: "Team", amount: "Licenses", unit: "license", date: "Last active",
    open: "Active", done: "Suspended", action: "Suspend", revert: "Restore", reverted: "Restored", tones: ["success", "destructive"],
    records: [
      ["alex@example.com", "Design", 2, "2026-12-21"], ["mai@example.com", "Sales", 3, "2026-12-22"], ["kim@example.com", "Engineering", 1, "2026-08-14", true],
      ["jordan@example.com", "Engineering", 4, "2026-12-22"], ["sam@example.com", "Sales", 2, "2026-12-18"], ["linh@example.com", "Design", 3, "2026-12-20"],
      ["noor@example.com", "Engineering", 4, "2026-12-22"], ["theo@example.com", "Sales", 1, "2026-10-02"], ["ana@example.com", "Design", 2, "2026-12-19"],
      ["ravi@example.com", "Engineering", 5, "2026-12-21"], ["ines@example.com", "Sales", 2, "2026-07-30", true], ["omar@example.com", "Design", 1, "2026-11-27"],
    ],
  },
  Operations: {
    title: "Dispatch queue", entity: "order", name: "Order ID", owner: "Warehouse", amount: "Units", unit: "unit", date: "Promised",
    open: "Queued", done: "Shipped", action: "Ship", revert: "Requeue", reverted: "Requeued", tones: ["secondary", "success"],
    records: [
      ["ORD-183", "East", 18, "2026-12-23"], ["ORD-184", "West", 9, "2026-12-23"], ["ORD-185", "East", 32, "2026-12-22", true],
      ["ORD-186", "North", 14, "2026-12-24"], ["ORD-187", "West", 26, "2026-12-22", true], ["ORD-188", "East", 7, "2026-12-24"],
      ["ORD-189", "North", 40, "2026-12-22", true], ["ORD-190", "West", 11, "2026-12-26"], ["ORD-191", "North", 5, "2026-12-26"],
      ["ORD-192", "East", 21, "2026-12-27"], ["ORD-193", "West", 16, "2026-12-28"], ["ORD-194", "North", 12, "2026-12-22", true],
    ],
  },
  Analytics: {
    title: "Reporting schedule", entity: "report", name: "Report", owner: "Analyst", amount: "Recipients", unit: "recipient", date: "Next run",
    open: "Draft", done: "Published", action: "Publish", revert: "Unpublish", reverted: "Unpublished", tones: ["secondary", "success"],
    records: [
      ["Quarterly revenue", "Mai", 8, "2027-01-04"], ["Acquisition", "Jordan", 4, "2027-01-05"], ["Retention", "Mai", 12, "2026-12-28", true],
      ["Churn reasons", "Jordan", 6, "2027-01-06"], ["Support load", "Noor", 9, "2026-12-29", true], ["Pipeline", "Mai", 15, "2027-01-08"],
      ["Trial conversion", "Noor", 5, "2027-01-11"], ["Regional sales", "Jordan", 11, "2026-12-30", true], ["Refunds", "Noor", 3, "2027-01-12"],
      ["Feature usage", "Mai", 18, "2027-01-13"], ["Invoice ageing", "Noor", 4, "2027-01-15"], ["Weekly digest", "Jordan", 32, "2026-12-28", true],
    ],
  },
} as const satisfies Record<string, { records: Sample[]; [text: string]: unknown }>;

export type Template = keyof typeof templates;
export type Settings = { template: Template; palette?: "village" | "meadow" | "lotus" | "river" | "lantern" | "white" | "black"; compact: boolean; pageSize: number };

const seed = (template: Template): Row[] =>
  (templates[template].records as readonly Sample[]).map(([name, owner, amount, date, done = false]) => ({ id: name, name, owner, amount, date, done }));
const normalize = (value: string) => value.trim().normalize("NFKC").replace(/\\s+/g, " ").toLowerCase();
const day = new Intl.DateTimeFormat("en-US", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const today = () => {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

/** What the records add up to. Each starter asks its own question, and every action below moves the answer. */
function Overview({ template, rows }: { template: Template; rows: Row[] }) {
  if (template === "Analytics") return <Revenue />;
  const open = rows.filter((row) => !row.done);
  if (template === "Admin") {
    const used = seats(open), limit = 40;
    return (
      <Card role="group" aria-label="Licenses" style={panel}>
        <div style={between}>
          <h3 style={heading}>{used} of {limit} licenses in use</h3>
          <p style={muted}>{used > limit ? \`\${count(used - limit, "license")} over the plan\` : \`\${count(limit - used, "license")} free\`}</p>
        </div>
        <Progress size="sm" tone={used > limit ? "danger" : "primary"} value={used} max={limit} aria-label="Licenses in use" />
        <p style={muted}>Suspending a user frees their licenses at once.</p>
      </Card>
    );
  }
  const owners = [...new Set(rows.map((row) => row.owner))].sort();
  if (template === "Operations") {
    return (
      <Card role="group" aria-label="Warehouses" style={{ ...panel, gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))", gap: 24 }}>
        {owners.map((owner) => {
          const lane = rows.filter((row) => row.owner === owner), waiting = lane.filter((row) => !row.done);
          return (
            <div key={owner} style={{ display: "grid", gap: 8, minWidth: 0 }}>
              <h3 style={{ ...heading, fontSize: 16, overflowWrap: "anywhere" }}>{owner}</h3>
              <Progress size="sm" tone="success" value={seats(lane) - seats(waiting)} max={seats(lane)} aria-label={\`\${owner}: units shipped\`} />
              <p style={muted}>{waiting.length ? \`\${count(waiting.length, "order")} waiting · \${count(seats(waiting), "unit")}\` : "All shipped"}</p>
            </div>
          );
        })}
      </Card>
    );
  }
  return (
    <Card role="group" aria-label="Renewals" style={{ ...panel, gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", alignItems: "center", gap: 24 }}>
      <div style={{ display: "grid", gap: 4 }}>
        <h3 style={{ ...muted, fontWeight: 400 }}>Up for renewal</h3>
        <strong style={{ fontSize: 28, fontWeight: 600, lineHeight: 1.2 }}>{count(seats(open), "seat")}</strong>
        <p style={muted}>in {count(open.length, "account")}, {Math.round((seats(open) / (seats(rows) || 1)) * 100)}% of all seats</p>
      </div>
      <Chart label="Due seats by owner" data={owners.map((owner) => ({ label: owner, value: seats(open.filter((row) => row.owner === owner)) }))} />
    </Card>
  );
}

/* ---------- Records ---------- */

type Stage = "all" | "open" | "done";

export function BusinessDemo({ template = "CRM", pageSize = 10, status = "ready", onRetry }: {
  template?: Template;
  pageSize?: number;
  /** Where your own request is: the table keeps its frame through all four. */
  status?: "ready" | "loading" | "empty" | "error";
  onRetry?: () => void;
}) {
  const t = templates[template];
  const [rows, setRows] = useState(() => seed(template));
  const [before, setBefore] = useState<Row[] | null>(null);
  const [message, setMessage] = useState("Sample data. Reloading resets it.");
  const [stage, setStage] = useState<Stage>("all");
  const [revision, setRevision] = useState(0);
  const [record, setRecord] = useState<Row>();
  const [editing, setEditing] = useState(false);
  const [errors, setErrors] = useState({ name: "", owner: "" });
  const [narrow, setNarrow] = useState(false);
  const board = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setNarrow(entry.contentRect.width < 540));
    observer.observe(board.current!);
    return () => observer.disconnect();
  }, []);

  const show = useCallback((row?: Row) => {
    opener.current = document.activeElement;
    setRecord(row);
    setErrors({ name: "", owner: "" });
    setEditing(true);
  }, []);
  const add = () => show();
  /** Every change goes through here, so every change can be undone. */
  function commit(next: Row[], text: string) {
    setBefore(rows);
    setRows(next);
    setMessage(text);
  }
  function filter(next: Stage) {
    setStage(next);
    setRevision((n) => n + 1); // a new table: its search, facets and page start over
    title.current?.focus();
  }
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget, data = new FormData(form);
    const text = (key: string) => String(data.get(key) ?? "").trim();
    const name = text("name"), owner = text("owner");
    const taken = rows.some((row) => row.id !== record?.id && normalize(row.name) === normalize(name));
    const found = {
      name: !name ? \`Enter the \${t.name.toLowerCase()}.\`
        : template === "Admin" && !/^\\S+@\\S+\\.\\S+$/.test(name) ? "Enter an email address, like alex@example.com."
        : taken ? \`\${name} is already in the list. Use another \${t.name.toLowerCase()}.\` : "",
      owner: owner ? "" : \`Enter the \${t.owner.toLowerCase()}.\`,
    };
    setErrors(found);
    if (found.name || found.owner) {
      (form.elements.namedItem(found.name ? "name" : "owner") as HTMLElement).focus();
      return;
    }
    const next: Row = {
      id: record?.id ?? crypto.randomUUID(), name, owner, done: text("status") === t.done,
      amount: Math.min(9999, Math.max(1, Math.round(Number(text("amount"))) || 1)), date: text("date") || record?.date || today(),
    };
    if (record) commit(rows.map((row) => (row.id === record.id ? next : row)), \`Saved \${name}.\`);
    else {
      commit([next, ...rows], \`Added \${name}.\`);
      setStage("all");
      setRevision((n) => n + 1);
    }
    setEditing(false);
  }

  const columns = useMemo<DataTableColumnDef<Row>[]>(() => [
    {
      accessorKey: "name", meta: { title: t.name, skeleton: "150px" }, size: 220, minSize: 180, enableHiding: false,
      header: ({ column }) => <DataTableColumnHeader column={column} title={t.name} />,
      cell: ({ row: { original: row } }) => (
        <div style={{ display: "grid", gap: 2, whiteSpace: "normal", overflowWrap: "anywhere" }}>
          <strong style={{ fontWeight: 600 }}>{row.name}</strong>
          {narrow && <span style={{ fontSize: 13, color: "var(--gz-text-muted)" }}>{row.owner} · {count(row.amount, t.unit)} · {row.done ? t.done : t.open}</span>}
        </div>
      ),
    },
    { accessorKey: "owner", size: 130, minSize: 110, filterFn: facetFilter as never, meta: { title: t.owner, skeleton: "72px" }, header: ({ column }) => <DataTableColumnHeader column={column} title={t.owner} /> },
    { accessorKey: "amount", size: 120, minSize: 110, meta: { title: t.amount, align: "end", skeleton: "48px" }, header: ({ column }) => <DataTableColumnHeader column={column} title={t.amount} /> },
    {
      accessorKey: "date", size: 140, minSize: 130, meta: { title: t.date, align: "end", skeleton: "84px" },
      header: ({ column }) => <DataTableColumnHeader column={column} title={t.date} />,
      cell: ({ row }) => day.format(new Date(row.original.date)),
    },
    {
      id: "status", size: 130, minSize: 120, accessorFn: (row) => (row.done ? t.done : t.open), meta: { title: "Status", skeleton: "76px" },
      header: ({ column }) => <DataTableColumnHeader column={column} title="Status" />,
      cell: ({ row }) => <Badge variant={t.tones[row.original.done ? 1 : 0]}>{row.original.done ? t.done : t.open}</Badge>,
    },
    {
      id: "actions", size: 64, enableSorting: false, enableHiding: false, enableResizing: false, meta: { title: "Actions", align: "end", skeleton: "32px" },
      header: () => <span className="gz-sr-only">Actions</span>,
      cell: ({ row }) => <div className="gz-dt__row-actions"><IconAction label={\`Open \${row.original.name}\`} onClick={() => show(row.original)}><OpenGlyph /></IconAction></div>,
    },
  ], [t, narrow, show]);

  const stages = { all: rows, open: rows.filter((row) => !row.done), done: rows.filter((row) => row.done) };
  const names = { all: "All", open: t.open, done: t.done };
  const empty = status === "empty" || !rows.length;

  return (
    <>
      <Overview template={template} rows={rows} />
      <Card style={panel}>
        <div style={between}>
          <div>
            <h3 ref={title} tabIndex={-1} style={heading}>{t.title}</h3>
            <p style={muted}>{count(rows.length, t.entity)} · {count(seats(rows), t.unit)}</p>
          </div>
          <Inline>
            <CommandPalette trigger={<Button variant="outline" size="sm">Commands</Button>} commands={[
              { id: "add", label: \`Add \${t.entity}\`, keywords: ["new", "create"], onSelect: add },
              ...(["all", "open", "done"] as const).map((key) => ({ id: key, label: \`Show \${names[key].toLowerCase()} \${t.entity}s\`, keywords: ["filter", "clear"], onSelect: () => filter(key) })),
              { id: "reset", label: "Reset sample data", onSelect: () => { commit(seed(template), "Sample data is back."); filter("all"); } },
              ...rows.map((row) => ({ id: row.id, label: \`Open \${row.name}\`, keywords: [row.owner], onSelect: () => show(row) })),
            ]} />
            <Button size="sm" onClick={add}>Add {t.entity}</Button>
          </Inline>
        </div>
        <div style={between}>
          <ToggleGroup type="single" aria-label="Status" value={stage} onValueChange={(next) => next && setStage(next as Stage)}>
            {(["all", "open", "done"] as const).map((key) => (
              <ToggleGroupItem key={key} value={key}>{names[key]} <span style={{ fontWeight: 400 }}>{stages[key].length}</span></ToggleGroupItem>
            ))}
          </ToggleGroup>
          <Inline style={{ minHeight: 36 }}>
            <span role="status" style={muted}>{message}</span>
            {before && <Button size="sm" variant="outline" onClick={() => { setRows(before); setBefore(null); setMessage("Undone."); title.current?.focus(); }}>Undo</Button>}
          </Inline>
        </div>
        <div ref={board} style={{ minWidth: 0 }}>
          <DataTable<Row>
            key={\`\${revision}-\${pageSize}\`}
            aria-label={t.title}
            className={narrow ? "gz-business-summary" : undefined}
            columns={columns}
            data={status === "empty" ? [] : stages[stage]}
            getRowId={(row) => row.id}
            resizable={!narrow}
            pin={narrow ? undefined : { left: ["name"], right: ["actions"] }}
            facets={[{ column: "owner", title: t.owner }]}
            pageSizes={[pageSize, pageSize * 2, pageSize * 5]}
            status={status === "empty" ? "ready" : status}
            onRetry={onRetry}
            onRowClick={show}
            labels={{ searchPlaceholder: \`Search \${t.entity}s\`, error: \`Couldn’t load the \${t.entity}s.\` }}
            emptyText={empty
              ? <span>No {t.entity}s yet. <Button size="sm" onClick={add}>Add {t.entity}</Button></span>
              : <span>No {t.entity}s match. <Button size="sm" variant="outline" onClick={() => filter("all")}>Show all {t.entity}s</Button></span>}
            bulkActions={(selected, clear) => {
              const mark = (done: boolean) => {
                const changed = selected.filter((row) => row.done !== done), ids = new Set(changed.map((row) => row.id));
                commit(rows.map((row) => (ids.has(row.id) ? { ...row, done } : row)),
                  \`\${done ? t.done : t.reverted} \${changed.length === 1 ? changed[0].name : count(changed.length, t.entity)}.\`);
                clear();
                title.current?.focus();
              };
              return (
                <Inline>
                  {selected.some((row) => !row.done) && <Button size="sm" onClick={() => mark(true)}>{t.action}</Button>}
                  {selected.some((row) => row.done) && <Button size="sm" variant="outline" onClick={() => mark(false)}>{t.revert}</Button>}
                </Inline>
              );
            }}
          />
        </div>
      </Card>

      <Sheet open={editing} onOpenChange={setEditing}>
        <SheetContent
          onOpenAutoFocus={(event) => { if (!record) (event.currentTarget as HTMLElement).querySelector("input")?.focus(); }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            const from = opener.current;
            (from instanceof HTMLElement && from.isConnected && from !== document.body ? from : title.current)?.focus();
          }}
        >
          <form noValidate onSubmit={save} style={{ display: "flex", flexDirection: "column", gap: 20, minHeight: "100%" }}>
            <SheetHeader>
              <SheetTitle>{record ? record.name : \`Add \${t.entity}\`}</SheetTitle>
              <SheetDescription>{record ? "Nothing changes until you save." : \`It goes to the top of \${t.title.toLowerCase()}.\`}</SheetDescription>
            </SheetHeader>
            <Field required>
              <FieldLabel>{t.name}</FieldLabel>
              <FieldControl><Input name="name" type={template === "Admin" ? "email" : "text"} autoComplete="off" maxLength={60} defaultValue={record?.name} onChange={() => setErrors((e) => ({ ...e, name: "" }))} /></FieldControl>
              <FieldError>{errors.name}</FieldError>
            </Field>
            <Field required>
              <FieldLabel>{t.owner}</FieldLabel>
              <FieldControl><Input name="owner" autoComplete="off" maxLength={40} defaultValue={record?.owner} onChange={() => setErrors((e) => ({ ...e, owner: "" }))} /></FieldControl>
              <FieldError>{errors.owner}</FieldError>
            </Field>
            <Field>
              <FieldLabel>{t.amount}</FieldLabel>
              <FieldControl><NumberField name="amount" min={1} max={9999} defaultValue={record?.amount ?? 1} /></FieldControl>
            </Field>
            <Field>
              <FieldLabel>{t.date}</FieldLabel>
              <FieldControl><DatePicker name="date" locale="en-US" defaultSelected={new Date((record?.date ?? today()) + "T00:00")} /></FieldControl>
            </Field>
            <Field>
              <FieldLabel>Status</FieldLabel>
              <Select name="status" defaultValue={record?.done ? t.done : t.open}>
                <FieldControl><SelectTrigger><SelectValue /></SelectTrigger></FieldControl>
                <SelectContent>{[t.open, t.done].map((name) => <SelectItem key={name} value={name}>{name}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
            <SheetFooter>
              <Button variant="outline" type="button" onClick={() => setEditing(false)}>Cancel</Button>
              <Button type="submit">{record ? "Save" : \`Add \${t.entity}\`}</Button>
            </SheetFooter>
          </form>
        </SheetContent>
      </Sheet>
    </>
  );
}

export function BusinessWorkspace({ settings, status, onRetry }: { settings: Settings } & Pick<Parameters<typeof BusinessDemo>[0], "status" | "onRetry">) {
  const gutter = settings.compact ? 5 : 6;
  return (
    <GoozzProvider material="business" data-font="sans" palette={settings.palette} density={settings.compact ? "compact" : "comfortable"} style={{
      background: "var(--gz-page)", color: "var(--gz-text)", boxSizing: "border-box",
      padding: \`var(--gz-space-\${gutter})\`, borderRadius: \`calc(10px + var(--gz-space-\${gutter}))\`,
    }}>
      <Stack gap={gutter}>
        <BusinessDemo template={settings.template} pageSize={settings.pageSize} status={status} onRetry={onRetry} />
      </Stack>
    </GoozzProvider>
  );
}
`;export{t as n,n as t};