"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, SiteFooter, SiteHeader } from "@goozz-ui/ui";
import { Wrench } from "@goozz-ui/icons";

export function Chrome({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <div className="flex min-h-dvh flex-col [--gz-site-width:62rem]">
      <SiteHeader
        brand={<span className="inline-flex items-center gap-2"><Wrench aria-hidden />Willow Cycle Repair</span>}
        links={[
          { label: "Services", href: "/", current: path === "/" },
          { label: "Find us", href: "/visit", current: path === "/visit" },
        ]}
        actions={<Button asChild size="sm"><Link href="/book" aria-current={path === "/book" ? "page" : undefined}>Book</Link></Button>}
        linkAs={Link}
        skipTo="main"
        sticky
      />
      <div className="flex-1">{children}</div>
      <SiteFooter
        brand="Willow Cycle Repair"
        columns={[{ title: "Workshop", links: [{ label: "Book a time", href: "/book" }, { label: "Where and what to bring", href: "/visit" }] }]}
        linkAs={Link}
      >
        Sample content. Replace it with yours.
      </SiteFooter>
    </div>
  );
}
