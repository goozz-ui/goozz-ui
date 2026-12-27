var e=`import { ShoppingBasket } from "@goozz-ui/icons";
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
`;export{e as default};