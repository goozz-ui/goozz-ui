var e=`import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export default function SheetDrawer() {
  return (
    <Sheet>
      <SheetTrigger asChild><Button variant="outline">Open the drawer</Button></SheetTrigger>
      <SheetContent side="bottom">
        <SheetHeader>
          <SheetTitle>Share this harvest</SheetTitle>
          <SheetDescription>Pull the bar down, or flick it, to close.</SheetDescription>
        </SheetHeader>
        <div className="grid gap-3 sm:grid-cols-3">
          <SheetClose asChild><Button variant="outline">Send to a friend</Button></SheetClose>
          <SheetClose asChild><Button variant="outline">Post on the board</Button></SheetClose>
          <SheetClose asChild><Button variant="outline">Save the picture</Button></SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
`;export{e as default};