"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, SiteFooter, SiteHeader } from "@goozz-ui/ui";
import { Sprout } from "@goozz-ui/icons";

const links = [
  { label: "Classes", href: "/#classes" },
  { label: "Prices", href: "/#prices" },
  { label: "Journal", href: "/journal" },
  { label: "Visit", href: "/visit" },
];

export function Chrome({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <div className="flex min-h-dvh flex-col [--gz-site-width:62rem]">
      <SiteHeader
        brand={<span className="inline-flex items-center gap-2"><Sprout aria-hidden />Fern Hollow Pottery</span>}
        links={links.map((l) => ({ ...l, current: l.href === path }))}
        actions={<Button asChild size="sm"><Link href="/visit"><span>Book<span className="hidden sm:inline"> a wheel</span></span></Link></Button>}
        linkAs={Link}
        skipTo="main"
        sticky
      />
      <div className="flex-1">{children}</div>
      <SiteFooter
        brand="Fern Hollow Pottery"
        columns={[
          { title: "Studio", links: [{ label: "Classes", href: "/#classes" }, { label: "Prices", href: "/#prices" }, { label: "Journal", href: "/journal" }] },
          { title: "Visit", links: [{ label: "Address and message", href: "/visit" }] },
        ]}
        linkAs={Link}
      >
        Sample content. Replace it with yours.
      </SiteFooter>
    </div>
  );
}
