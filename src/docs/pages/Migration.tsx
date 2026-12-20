import type { ReactNode } from "react";
import changelog from "../../../CHANGELOG.md?raw";
import { CodeBlock } from "../site/CodeBlock";

// The breaking parts of each release come straight from CHANGELOG.md, so this page and the changelog never drift.
const RELEASES = [
  { from: "0.32", to: "0.33.0" },
  { from: "0.31", to: "0.32.0" },
];
const KEEP = ["Breaking changes / migration", "Behaviour changes"];

function release(version: string) {
  const body = changelog.split(/^## /m).find((part) => part.startsWith(`${version} `)) ?? "";
  const [head, ...parts] = body.split(/^### /m);
  const intro = head.split("\n").slice(1).join("\n").trim();
  const sections = parts
    .map((part) => ({ title: part.slice(0, part.indexOf("\n")).trim(), lines: part.slice(part.indexOf("\n") + 1).trim().split("\n") }))
    .filter((s) => KEEP.includes(s.title));
  return { intro, sections };
}

/** `code` spans of a changelog line as <code>. */
const inline = (text: string): ReactNode[] =>
  text.split("`").map((piece, i) => (i % 2 ? <code key={i} className="doc-inline">{piece}</code> : piece));

function Lines({ lines }: { lines: string[] }) {
  const rows = lines.filter((l) => l.startsWith("|")).map((l) => l.split("|").slice(1, -1).map((c) => c.trim()));
  const bullets = lines.filter((l) => l.startsWith("- ")).map((l) => l.slice(2));
  return (
    <>
      {rows.length > 2 && (
        <div className="doc-table-wrap">
          <table className="doc-table">
            <thead><tr>{rows[0].map((c) => <th key={c}>{c}</th>)}</tr></thead>
            <tbody>{rows.slice(2).map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{inline(c)}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )}
      {bullets.length > 0 && <ul className="doc-p list-disc pl-5">{bullets.map((b, i) => <li key={i}>{inline(b)}</li>)}</ul>}
    </>
  );
}

const INSTALL = `npm install @goozz-ui/ui@latest @goozz-ui/icons@latest react@19 react-dom@19
# Spatial (3D / VR / AR) also needs
npm install three @react-three/fiber@9 @react-three/xr@6`;

const DATA_TABLE = `// 0.32: TanStack Table 8
import type { ColumnDef } from "@tanstack/react-table";
const columns: ColumnDef<Plot>[] = [/* … */];

// 0.33: TanStack Table 9
import { DataTable, type DataTableColumnDef } from "@goozz-ui/ui";
const columns: DataTableColumnDef<Plot>[] = [/* … */];
<DataTable columns={columns} data={plots} pin={{ left: ["id"], right: ["actions"] }} />`;

export function Migration() {
  return (
    <article>
      <h1 className="doc-h1">Migration guide</h1>
      <p className="doc-lead">
        What to change when you upgrade Goozz UI. Goozz UI is still 0.x, so a minor release can break the API. Each break is listed here, with the old and the new name. Old names are removed, with no deprecated aliases.
      </p>

      <h2 className="doc-h2" id="steps">Upgrade steps</h2>
      <ol className="doc-p list-decimal pl-5">
        <li>Use React 19 and React DOM 19. React 18 is not supported since 0.32.</li>
        <li>Update the packages together, so <code className="doc-inline">@goozz-ui/ui</code> and <code className="doc-inline">@goozz-ui/icons</code> match.</li>
        <li>Run your type check (<code className="doc-inline">tsc --noEmit</code>). Renamed and removed props show up as type errors. Fix them with the tables below, one release at a time.</li>
        <li>Projects that copied components from the shadcn registry: add them again (<code className="doc-inline">npx shadcn@latest add</code>), or apply the same renames to your copies.</li>
      </ol>
      <CodeBlock code={INSTALL} title="Terminal" />

      {RELEASES.map(({ from, to }) => {
        const { intro, sections } = release(to);
        const id = `to-${to.replace(/\.0$/, "").replace(".", "-")}`;
        return (
          <section key={to}>
            <h2 className="doc-h2" id={id}>{from} → {to.replace(/\.0$/, "")}</h2>
            {intro && <p className="doc-p">{inline(intro)}</p>}
            {sections.map((s) => (
              <div key={s.title}>
                <h3 className="doc-h3">{s.title === "Breaking changes / migration" ? "What breaks and how to migrate" : s.title}</h3>
                <Lines lines={s.lines} />
              </div>
            ))}
            {to === "0.33.0" && <CodeBlock code={DATA_TABLE} title="DataTable columns" />}
          </section>
        );
      })}

      <p className="doc-p">
        Everything else in each release, including what was added, is in the{" "}
        <a href="https://github.com/goozz-ui/goozz-ui/blob/main/CHANGELOG.md" rel="noopener">changelog</a>.
      </p>
    </article>
  );
}
