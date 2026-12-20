import { NPM_URL, VERSION } from "../content";

/** The current @goozz-ui/ui release, as the site's version badge. Every mention of the version on the site uses it. */
export function Version({ inline = false }: { inline?: boolean }) {
  return (
    <a className={inline ? "site-version site-version--inline" : "site-version"} href={NPM_URL} rel="noopener" title={`@goozz-ui/ui ${VERSION} on npm`}>
      v{VERSION}
    </a>
  );
}
