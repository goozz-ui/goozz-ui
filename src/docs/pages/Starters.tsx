import { CodeBlock } from "../site/CodeBlock";
import { Link, withBase } from "../site/router";
import { REGISTRY_NAMESPACE } from "../content";
import { STARTERS } from "../starters";

export function Starters() {
  return (
    <article>
      <h1 className="doc-h1">Starters</h1>
      <p className="doc-lead">
        Four Next.js App Router projects that open already looking like Goozz. One command creates the project and installs{" "}
        <code className="doc-inline">@goozz-ui/ui</code>. Their names and text are sample content: replace them with yours.
      </p>
      <p className="doc-p">
        The pictures are the starters as they build, in the Village palette. Every page follows the system to Lantern at night.
        To add Goozz UI to a project you already have, see <Link to="/docs/installation">Installation</Link>.
      </p>
      {STARTERS.map((s) => (
        <section key={s.name}>
          <h2 className="doc-h2" id={s.name}>{s.title}</h2>
          <img className="my-3 h-auto w-full rounded-[var(--gz-radius-md)] border border-[var(--gz-outline-soft)]" src={withBase(`/starters/${s.name}.jpg`)} alt={`The home page of ${s.title}`} width={1280} height={844} loading="lazy" />
          <p className="doc-p">{s.description}</p>
          <p className="doc-p">Routes: {s.routes.map((r, i) => <span key={r}>{i > 0 && ", "}<code className="doc-inline">{r}</code></span>)}</p>
          <CodeBlock code={`npx shadcn@latest init ${REGISTRY_NAMESPACE}/${s.name} -t next -n my-project`} />
          <p className="doc-p mt-3">Yours to fill in: {s.handlers}</p>
        </section>
      ))}
    </article>
  );
}
