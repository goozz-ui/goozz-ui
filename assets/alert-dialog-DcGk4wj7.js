var e=`import { PortalTheme } from "./portal-theme";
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
/** Does it. Name the act ("Remove coop"), never "OK". Red by default: pass \`variant\` for an act that destroys nothing. */
function AlertDialogAction({ variant = "destructive", ...props }: ButtonProps) {
  return <AlertDialogPrimitive.Action asChild><Button variant={variant} {...props} /></AlertDialogPrimitive.Action>;
}
function AlertDialogCancel({ variant = "secondary", ...props }: ButtonProps) {
  return <AlertDialogPrimitive.Cancel asChild><Button variant={variant} {...props} /></AlertDialogPrimitive.Cancel>;
}

export {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
};
`;export{e as default};