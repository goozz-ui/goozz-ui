var e=`import * as React from "react";
import { ChevronDown, Menu } from "@goozz-ui/icons";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./dropdown-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "./sheet";

export type SiteLink = {
  label: React.ReactNode;
  href: string;
  current?: boolean;
  links?: readonly { label: React.ReactNode; href: string; current?: boolean }[];
};
export type SiteHeaderLabels = { nav: string; menu: string; skip: string };
export const DEFAULT_SITE_HEADER_LABELS: SiteHeaderLabels = { nav: "Main", menu: "Menu", skip: "Skip to content" };

type SiteHeaderProps = Omit<React.ComponentProps<"header">, "children"> & {
  brand: React.ReactNode;
  brandHref?: string;
  links?: readonly SiteLink[];
  /** Buttons that stay visible at every width. */
  actions?: React.ReactNode;
  sticky?: boolean;
  /** Id of the page's <main>: renders a skip link first. */
  skipTo?: string;
  /** What links are rendered with: pass next/link. */
  linkAs?: React.ElementType;
  /** Built-in strings (localisation). */
  labels?: Partial<SiteHeaderLabels>;
};

/** \`page\` for the current page itself, \`true\` for the parent of the current page. */
const currentOf = (link: SiteLink) => (link.current ? "page" : link.links?.some((sub) => sub.current) ? "true" : undefined);

/** The top of a site. It collapses by its own width, in CSS, so the server renders it as the browser shows it. */
function SiteHeader({ brand, brandHref = "/", links = [], actions, sticky, skipTo, linkAs: Link = "a", labels, className, ...props }: SiteHeaderProps) {
  const L = { ...DEFAULT_SITE_HEADER_LABELS, ...labels };
  const [open, setOpen] = React.useState(false);

  const sheetLink = (link: SiteLink, current: "page" | "true" | undefined) => (
    <Button asChild variant="ghost" className="gz-site-header__link">
      <Link href={link.href} aria-current={current}>{link.label}</Link>
    </Button>
  );

  return (
    <header data-slot="site-header" data-sticky={sticky || undefined} className={cn("gz-site-header", className)} {...props}>
      {skipTo && <a className="gz-site-header__skip" href={\`#\${skipTo}\`}>{L.skip}</a>}
      <div className="gz-site-header__bar">
        <Link className="gz-site-header__brand" href={brandHref}>{brand}</Link>
        {links.length > 0 && (
          <nav className="gz-site-header__nav" aria-label={L.nav}>
            <ul>
              {links.map((link) => (
                <li key={link.href}>
                  {link.links?.length ? (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="gz-site-header__link" aria-current={currentOf(link)}>
                          {link.label}
                          <ChevronDown tint={false} aria-hidden />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start">
                        {[{ label: link.label, href: link.href, current: link.current }, ...link.links].map((sub, i) => (
                          <DropdownMenuItem key={i} asChild className="gz-site-header__item">
                            <Link href={sub.href} aria-current={sub.current ? "page" : undefined}>{sub.label}</Link>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  ) : (
                    sheetLink(link, currentOf(link))
                  )}
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div className="gz-site-header__end">
          {actions}
          {links.length > 0 && (
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="gz-site-header__menu" aria-label={L.menu}>
                  <Menu tint={false} aria-hidden />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" aria-describedby={undefined}>
                <SheetTitle>{L.menu}</SheetTitle>
                {/* a client-side router does not unmount the sheet, so any link closes it */}
                <ul className="gz-site-header__list" onClick={(e) => { if ((e.target as Element).closest("a")) setOpen(false); }}>
                  {links.map((link) => (
                    <li key={link.href}>
                      {sheetLink(link, currentOf(link))}
                      {link.links?.length ? (
                        <ul>
                          {link.links.map((sub) => <li key={sub.href}>{sheetLink(sub, sub.current ? "page" : undefined)}</li>)}
                        </ul>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </SheetContent>
            </Sheet>
          )}
        </div>
      </div>
    </header>
  );
}

export { SiteHeader };
export type { SiteHeaderProps };
`;export{e as default};