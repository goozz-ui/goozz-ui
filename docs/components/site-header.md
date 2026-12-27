# Site Header

The top of a site: brand, links with optional drop-downs and actions. When it gets narrow, the links move into a sheet.

Docs: https://www.goozz.io/docs/components/site-header/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/site-header`

### Usage

```tsx
import { SiteHeader } from "@/components/ui/site-header"

<SiteHeader
  sticky
  skipTo="main"
  brand="Sample Bakery"
  links={[{ label: "Home", href: "/", current: true }, { label: "Visit", href: "/visit" }]}
  actions={<Button size="sm">Order</Button>}
/>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| brand / brandHref | `ReactNode / string` | – | The name or logo, and where it leads. brandHref is "/". |
| links | `SiteLink[]` | – | label, href, current and, for a drop-down, links. The parent's own href is the first item. |
| actions | `ReactNode` | – | Buttons that stay visible at every width. |
| sticky | `boolean` | – | Keeps it at the top. Targets and controls inside main stop below it. |
| skipTo | `string` | – | Id of the page's main element: adds a skip link, seen on focus. |
| linkAs | `ElementType` | – | What renders a link. Default a; pass next/link. |
| labels | `Partial<SiteHeaderLabels>` | – | nav, menu and skip. |

It collapses by its own width (48rem), not the window's, with CSS alone.

current adds aria-current and an underline; a parent of the current page is marked too.

Set current from your router.

The bar fills its parent. Set --gz-site-width on a parent (62rem, say) to line its content, and Site Footer's, up with your page column.

This preview is narrow, so it shows the sheet. Open it in fullscreen on a wide screen to see the links.

### Example

```tsx
import { ShoppingBasket } from "@goozz-ui/icons";
import { Button } from "@/components/ui/button";
import { SiteHeader, type SiteLink } from "@/components/ui/site-header";

const LINKS: SiteLink[] = [
  { label: "Home", href: "#home", current: true },
  { label: "Menu", href: "#menu", links: [{ label: "Bread", href: "#bread" }, { label: "Cakes", href: "#cakes" }] },
  { label: "Visit", href: "#visit" },
];

export default function SiteHeaderDemo() {
  return (
    <div className="grid w-full gap-6">
      <SiteHeader
        brand="Sample Bakery"
        brandHref="#home"
        links={LINKS}
        skipTo="home"
        actions={
          <>
            <Button variant="ghost" size="icon" aria-label="Basket"><ShoppingBasket aria-hidden /></Button>
            <Button size="sm">Order</Button>
          </>
        }
      />
      <div id="home" className="max-w-[360px]">
        <SiteHeader brand="A sample bakery with a very long name" brandHref="#home" links={LINKS} actions={<Button size="sm">Order</Button>} />
      </div>
      {/* a site with one page: no links, so no menu */}
      <SiteHeader brand="Sample Studio" brandHref="#home" />
    </div>
  );
}
```

### Source (components/ui/site-header.tsx)

```tsx
import * as React from "react";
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

/** `page` for the current page itself, `true` for the parent of the current page. */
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
      {skipTo && <a className="gz-site-header__skip" href={`#${skipTo}`}>{L.skip}</a>}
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
```

npm: `import { SiteHeader, DEFAULT_SITE_HEADER_LABELS } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { SiteLink } from "@goozz-ui/ui"`
