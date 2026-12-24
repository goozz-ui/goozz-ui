var e=`import { useState } from "react";
import { Mushroom, Rice, Seed, Sprout } from "@goozz-ui/icons";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const CROPS = [
  { name: "Rice", note: "Likes a flooded paddy. Ready in 4 days.", price: 12, Icon: Rice },
  { name: "Mushroom", note: "Grows in the shade of the barn.", price: 20, Icon: Mushroom },
  { name: "Luffa", note: "Climbs the trellis by the well.", price: 9, Icon: Sprout },
  { name: "Sesame", note: "Wants a dry, sunny bed.", price: 15, Icon: Seed },
];

export default function CarouselDemo() {
  const [index, setIndex] = useState(0);
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Carousel index={index} onIndexChange={setIndex} labels={{ carousel: "Seeds for sale" }}>
        <CarouselContent>
          {CROPS.map(({ name, note, price, Icon }) => (
            <CarouselItem key={name}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>{name}</CardTitle>
                  <CardDescription>{note}</CardDescription>
                </CardHeader>
                <CardContent className="flex items-end justify-between">
                  <Icon width={72} height={72} aria-hidden />
                  <Badge variant="reward">{price} coins</Badge>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselDots />
        <CarouselNext />
      </Carousel>
      <p className="m-0 text-center text-sm text-[var(--gz-text-muted)]">Looking at {CROPS[index].name}. Swipe, drag or use the arrow keys.</p>
    </div>
  );
}
`;export{e as default};