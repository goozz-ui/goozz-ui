# Hover Card

A preview of what a link leads to, on hover or keyboard focus.

Docs: https://www.goozz.io/docs/components/hover-card/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/hover-card`

### Usage

```tsx
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@/components/ui/hover-card"
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| HoverCardTrigger · href | `string` | – | The trigger is a link. Use asChild for your router's. |
| openDelay / closeDelay | `number` | `300 / 150` | Milliseconds before it opens and closes. |
| HoverCardContent · side / align | `"top" \| "right" \| "bottom" \| "left" / "start" \| "center" \| "end"` | – | Where it stands. |

A phone has no hover, so the card holds nothing that is not on the page behind the link. For content people need, use Popover; for the name of an icon, Tooltip.

### Example

```tsx
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
```

### Source (components/ui/hover-card.tsx)

```tsx
import { PortalTheme } from "./portal-theme";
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
```

npm: `import { HoverCard, HoverCardTrigger, HoverCardContent } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
