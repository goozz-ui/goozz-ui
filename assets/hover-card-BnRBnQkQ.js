var e=`import { PortalTheme } from "./portal-theme";
import * as React from "react";
import { HoverCard as HoverCardPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

/** A preview of what a link leads to. A phone has no hover: keep nothing here that is not behind the link too. */
function HoverCard({ openDelay = 300, closeDelay = 150, ...props }: React.ComponentProps<typeof HoverCardPrimitive.Root>) {
  return <HoverCardPrimitive.Root data-slot="hover-card" openDelay={openDelay} closeDelay={closeDelay} {...props} />;
}
function HoverCardTrigger(props: React.ComponentProps<typeof HoverCardPrimitive.Trigger>) {
  return <HoverCardPrimitive.Trigger data-slot="hover-card-trigger" {...props} />;
}
function HoverCardContent({ className, align = "center", sideOffset = 8, children, ...props }: React.ComponentProps<typeof HoverCardPrimitive.Content>) {
  return (
    <PortalTheme>{(theme) => (
      <HoverCardPrimitive.Portal>
        <HoverCardPrimitive.Content {...theme} data-slot="hover-card-content" align={align} sideOffset={sideOffset} collisionPadding={8} className={cn("gz-popover gz-hover-card", className)} {...props}>
          {children}
          <HoverCardPrimitive.Arrow className="gz-popover__arrow" width={16} height={8} />
        </HoverCardPrimitive.Content>
      </HoverCardPrimitive.Portal>
    )}</PortalTheme>
  );
}

export { HoverCard, HoverCardTrigger, HoverCardContent };
`;export{e as default};