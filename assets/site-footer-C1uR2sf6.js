var e=`import * as React from "react";
import { cn } from "@/lib/utils";

export type SiteFooterColumn = { title: string; links: readonly { label: React.ReactNode; href: string }[] };

type SiteFooterProps = React.ComponentProps<"footer"> & {
  brand?: React.ReactNode;
  columns?: readonly SiteFooterColumn[];
  /** What links are rendered with: pass next/link. */
  linkAs?: React.ElementType;
};

/** The bottom of a site: the brand, columns of links, and \`children\` as the last row. */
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
`;export{e as default};