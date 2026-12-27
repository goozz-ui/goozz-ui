var e=`import { Hero } from "@/components/ui/hero";
import { Button } from "@/components/ui/button";
import { Sprout } from "@goozz-ui/icons";

export default function HeroDemo() {
  return (
    <div className="grid w-full gap-12">
      <Hero
        heading="h2"
        title="Warm bread from our street"
        description="A sample bakery that opens early and closes when the shelves are empty."
        actions={<><Button>See the loaves</Button><Button variant="outline">Find us</Button></>}
        media={<Sprout aria-hidden style={{ width: "12rem", height: "12rem" }} />}
      />
      <Hero heading="h2" align="center" title="Come and sit with us" description="Sample text for a centred opening without a picture." actions={<Button>Write to us</Button>} />
    </div>
  );
}
`;export{e as default};