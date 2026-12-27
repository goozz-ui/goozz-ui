"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, SiteFooter, SiteHeader } from "@goozz-ui/ui";
import { ShoppingBasket } from "@goozz-ui/icons";
import { useBasket } from "./basket";

export function Chrome({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const count = useBasket().items.reduce((n, i) => n + i.quantity, 0);
  return (
    <div className="flex min-h-dvh flex-col [--gz-site-width:62rem]">
      <SiteHeader
        brand="Bramble Preserves"
        links={[
          { label: "Jars", href: "/", current: path === "/" },
          { label: "Delivery", href: "/delivery", current: path === "/delivery" },
        ]}
        actions={
          <Button asChild size="sm" variant="outline">
            <Link href="/basket" aria-current={path === "/basket" ? "page" : undefined}><ShoppingBasket aria-hidden /><span><span className="sr-only sm:not-sr-only">Basket </span>({count})</span></Link>
          </Button>
        }
        linkAs={Link}
        skipTo="main"
        sticky
      />
      <div className="flex-1">{children}</div>
      <SiteFooter
        brand="Bramble Preserves"
        columns={[{ title: "Shop", links: [{ label: "Jars", href: "/" }, { label: "Basket", href: "/basket" }, { label: "Delivery and returns", href: "/delivery" }] }]}
        linkAs={Link}
      >
        Sample content. Replace it with yours.
      </SiteFooter>
    </div>
  );
}
