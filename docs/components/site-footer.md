# Site Footer

The bottom of a site: the brand, columns of links and a last row.

Docs: https://www.goozz.io/docs/components/site-footer/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/site-footer`

### Usage

```tsx
import { SiteFooter } from "@/components/ui/site-footer"

<SiteFooter brand="Sample Bakery" columns={[{ title: "Visit", links: [{ label: "Find us", href: "/visit" }] }]}>
  <span>Sample footer text</span>
</SiteFooter>
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| brand | `ReactNode` | – | Shown beside the columns. |
| columns | `SiteFooterColumn[]` | – | A title and its links. Each column is a navigation named by its title. |
| children | `ReactNode` | – | The last row. |
| linkAs | `ElementType` | – | What renders a link. Default a; pass next/link. |

It has no built-in text, so there are no labels to translate.

### Example

```tsx
import { SiteFooter } from "@/components/ui/site-footer";

export default function SiteFooterDemo() {
  return (
    <div className="grid w-full gap-6">
      <SiteFooter
        brand="Sample Bakery"
        columns={[
          { title: "Shop", links: [{ label: "Bread", href: "#bread" }, { label: "Cakes", href: "#cakes" }, { label: "Gift cards", href: "#gifts" }] },
          { title: "Visit", links: [{ label: "Opening hours", href: "#hours" }, { label: "Find us", href: "#find" }] },
          { title: "About", links: [{ label: "Our story", href: "#story" }, { label: "Write to us", href: "#write" }] },
        ]}
      >
        <span>Sample footer text</span>
        <span>Baked every morning, except Monday</span>
      </SiteFooter>
      {/* nothing but the last row */}
      <SiteFooter>Sample footer text</SiteFooter>
    </div>
  );
}
```

### Source (components/ui/site-footer.tsx)

```tsx
import * as React from "react";
import { cn } from "@/lib/utils";

export type SiteFooterColumn = { title: string; links: readonly { label: React.ReactNode; href: string }[] };

type SiteFooterProps = React.ComponentProps<"footer"> & {
  brand?: React.ReactNode;
  columns?: readonly SiteFooterColumn[];
  /** What links are rendered with: pass next/link. */
  linkAs?: React.ElementType;
};

/** The bottom of a site: the brand, columns of links, and `children` as the last row. */
function SiteFooter({ brand, columns = [], linkAs: Link = "a", className, children, ...props }: SiteFooterProps) {
  return (
    <footer data-slot="site-footer" className={cn("gz-site-footer", className)} {...props}>
      {(brand || columns.length > 0) && (
        <div className="gz-site-footer__top">
          {brand && <div className="gz-site-footer__brand">{brand}</div>}
          {columns.length > 0 && (
            <div className="gz-site-footer__columns">
              {columns.map((column) => (
                <nav key={column.title} aria-label={column.title}>
                  <p className="gz-site-footer__title">{column.title}</p>
                  <ul>
                    {column.links.map((link) => (
                      <li key={link.href}><Link className="gz-site-footer__link" href={link.href}>{link.label}</Link></li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          )}
        </div>
      )}
      {children && <div className="gz-site-footer__bottom">{children}</div>}
    </footer>
  );
}

export { SiteFooter };
export type { SiteFooterProps };
```

npm: `import { SiteFooter } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).

Types: `import type { SiteFooterColumn } from "@goozz-ui/ui"`
