var e=`import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";

export default function HoverCardDemo() {
  return (
    <p className="m-0 max-w-sm">
      The rice in this order was grown by{" "}
      <HoverCard>
        <HoverCardTrigger href="#mai" className="whitespace-nowrap underline underline-offset-4">Mai of Cloudvale</HoverCardTrigger>
        <HoverCardContent>
          <div className="flex gap-3">
            <Avatar><AvatarFallback>M</AvatarFallback></Avatar>
            <div className="grid gap-1">
              <strong>Mai</strong>
              <span className="gz-hint">Grows rice and luffa on 12 plots by the river. Farmer since spring 2024.</span>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
      .
    </p>
  );
}
`;export{e as default};