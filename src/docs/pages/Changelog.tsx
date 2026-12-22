import { inline, Lines, MIGRATED, releases } from "../site/changelog";
import { Link } from "../site/router";

const day = (iso: string) => new Date(iso).toLocaleDateString("en", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function Changelog() {
  return (
    <article>
      <h1 className="doc-h1">Changelog</h1>
      <p className="doc-lead">What is new, changed and fixed in each release of <code className="doc-inline">@goozz-ui/ui</code>.</p>

      {releases.map(({ version, date, intro, sections }) => {
        const guide = sections.some((s) => MIGRATED.includes(s.title));
        return (
          <section key={version}>
            <h2 className="doc-h2" id={`v${version.replaceAll(".", "-")}`}>{version}</h2>
            <p className="doc-p text-sm text-text-muted"><time dateTime={date}>{day(date)}</time></p>
            {intro && <p className="doc-p">{inline(intro)}</p>}
            {guide && (
              <p className="doc-p">
                This release renames or removes parts of the API. <Link to={`/docs/migration#to-${version.replace(/\.0$/, "").replace(".", "-")}`}>See what to change</Link>.
              </p>
            )}
            {sections.filter((s) => !MIGRATED.includes(s.title)).map((s) => (
              <div key={s.title}>
                {s.title && <h3 className="mt-5 mb-2 text-base font-semibold">{s.title}</h3>}
                <Lines lines={s.lines} />
              </div>
            ))}
          </section>
        );
      })}

      <p className="doc-p mt-10">
        Older versions are listed as <a href="https://github.com/goozz-ui/goozz-ui/tags" rel="noopener">tags on GitHub</a>.
      </p>
    </article>
  );
}
