# Alert Dialog

A question that needs an answer: before a delete, a purchase or anything that cannot be undone. Focus starts on the safe answer, and a click outside does not close it.

Docs: https://www.goozz.io/docs/components/alert-dialog/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/alert-dialog`

### Usage

```tsx
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from "@/components/ui/alert-dialog"
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| open / defaultOpen / onOpenChange | `boolean / boolean / (open: boolean) => void` | – | Control or initialize visibility. |
| AlertDialogAction | `ButtonProps` | – | The button that does it. Red unless you pass variant. |
| AlertDialogCancel | `ButtonProps` | – | The way out. It takes the focus when the dialog opens. |

Name the act on its button (Remove coop), never OK or Yes.

Always give it an AlertDialogDescription that says what will happen.

### Example

```tsx
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

export default function AlertDialogDemo() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild><Button variant="destructive">Remove coop</Button></AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Remove the chicken coop?</AlertDialogTitle>
          <AlertDialogDescription>The plot becomes empty again. Your hens move to the pond side; none are lost.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep it</AlertDialogCancel>
          <AlertDialogAction>Remove coop</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
```

### Source (components/ui/alert-dialog.tsx)

```tsx
import { PortalTheme } from "./portal-theme";
import * as React from "react";
import { AlertDialog as AlertDialogPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";
import { Button, type ButtonProps } from "./button";

function AlertDialog(props: React.ComponentProps<typeof AlertDialogPrimitive.Root>) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />;
}
function AlertDialogTrigger(props: React.ComponentProps<typeof AlertDialogPrimitive.Trigger>) {
  return <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />;
}
/** Focus starts on the cancel button, and a click outside does not close it: the question needs an answer. */
function AlertDialogContent({ className, ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Content>) {
  return (
    <PortalTheme>{(theme) => (
      <AlertDialogPrimitive.Portal>
        <AlertDialogPrimitive.Overlay data-slot="alert-dialog-overlay" className="gz-overlay" />
        <AlertDialogPrimitive.Content {...theme} data-slot="alert-dialog-content" className={cn("gz-dialog", className)} {...props} />
      </AlertDialogPrimitive.Portal>
    )}</PortalTheme>
  );
}
function AlertDialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-dialog-header" className={cn("grid gap-2", className)} {...props} />;
}
function AlertDialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-dialog-footer" className={cn("flex flex-col-reverse gap-3 sm:flex-row sm:justify-end", className)} {...props} />;
}
function AlertDialogTitle({ className, ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Title>) {
  return <AlertDialogPrimitive.Title data-slot="alert-dialog-title" className={cn("gz-dialog__title", className)} {...props} />;
}
function AlertDialogDescription({ className, ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Description>) {
  return <AlertDialogPrimitive.Description data-slot="alert-dialog-description" className={cn("gz-dialog__description", className)} {...props} />;
}
/** Does it. Name the act ("Remove coop"), never "OK". Red by default: pass `variant` for an act that destroys nothing. */
function AlertDialogAction({ variant = "destructive", ...props }: ButtonProps) {
  return <AlertDialogPrimitive.Action asChild><Button variant={variant} {...props} /></AlertDialogPrimitive.Action>;
}
function AlertDialogCancel({ variant = "secondary", ...props }: ButtonProps) {
  return <AlertDialogPrimitive.Cancel asChild><Button variant={variant} {...props} /></AlertDialogPrimitive.Cancel>;
}

export {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
};
```

npm: `import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
