import { CodeBlock } from "../site/CodeBlock";
import { inline, Lines, MIGRATED, releases } from "../site/changelog";
import { Link } from "../site/router";

// The breaking parts of each release come straight from CHANGELOG.md, so this page and the changelog never drift.
const RELEASES = [
  { from: "0.32", to: "0.33.0" },
  { from: "0.31", to: "0.32.0" },
];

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
        const { intro, sections } = releases.find((r) => r.version === to)!;
        const id = `to-${to.replace(/\.0$/, "").replace(".", "-")}`;
        return (
          <section key={to}>
            <h2 className="doc-h2" id={id}>{from} → {to.replace(/\.0$/, "")}</h2>
            {intro && <p className="doc-p">{inline(intro)}</p>}
            {sections.filter((s) => MIGRATED.includes(s.title)).map((s) => (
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
        <Link to="/docs/changelog">changelog</Link>.
      </p>
    </article>
  );
}
