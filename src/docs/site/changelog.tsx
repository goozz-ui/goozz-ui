import type { ReactNode } from "react";
import changelog from "../../../CHANGELOG.md?raw";

/** Every release of CHANGELOG.md, newest first: "## 0.34.1 · 2026-12-22", an intro, then "### New", "### Fixed"… or bare bullets. */
export const releases = changelog.split(/^## /m).filter((part) => /^\d/.test(part)).map((part) => {
  const [head, ...rest] = part.split(/^### /m);
  const [title, ...body] = head.trim().split("\n");
  const [version, date] = title.split(" · ");
  return {
    version,
    date,
    intro: body.filter((l) => !l.startsWith("- ")).join(" ").trim(),
    sections: [
      { title: "", lines: body.filter((l) => l.startsWith("- ")) },
      ...rest.map((s) => { const [name, ...lines] = s.trim().split("\n"); return { title: name.trim(), lines }; }),
    ].filter((s) => s.lines.length),
  };
});

/** The sections of a release the migration guide covers; the changelog page links there. */
export const MIGRATED = ["Breaking changes / migration", "Behaviour changes"];

/** `code` spans of a changelog line as <code>. */
export const inline = (text: string): ReactNode[] =>
  text.split("`").map((piece, i) => (i % 2 ? <code key={i} className="doc-inline">{piece}</code> : piece));

/** The table and the bullets of one section. */
export function Lines({ lines }: { lines: string[] }) {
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
