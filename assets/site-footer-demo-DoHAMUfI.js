var e=`import { SiteFooter } from "@/components/ui/site-footer";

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
`;export{e as default};