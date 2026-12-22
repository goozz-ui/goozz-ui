var e=`import * as React from "react";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./button";
import { ChevronGlyph, DotsGlyph } from "./glyphs";

function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
  return <nav role="navigation" aria-label="Pagination" data-slot="pagination" className={cn("gz-pagination", className)} {...props} />;
}
function PaginationContent({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="pagination-content" className={cn("gz-pagination__list", className)} {...props} />;
}
function PaginationItem(props: React.ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />;
}

type PaginationLinkProps = { isActive?: boolean; /** Put your router's link inside: \`<PaginationLink asChild><Link to="?page=2">2</Link></PaginationLink>\`. */ asChild?: boolean } & React.ComponentProps<"a">;

function PaginationLink({ className, isActive, asChild, ...props }: PaginationLinkProps) {
  const Comp = asChild ? Slot.Root : "a";
  return (
    <Comp
      aria-current={isActive ? "page" : undefined}
      data-slot="pagination-link"
      data-active={isActive}
      className={cn(buttonVariants({ variant: isActive ? "default" : "outline", size: "icon-sm" }), "no-underline", className)}
      {...props}
    />
  );
}
/** The text beside the arrow. On a phone only the arrow stays, so name the link with aria-label when you translate it. */
const word = (children: React.ReactNode, asChild?: boolean) =>
  asChild ? <Slot.Slottable>{children}</Slot.Slottable> : <span className="hidden sm:inline">{children}</span>;

function PaginationPrevious({ className, children = "Previous", ...props }: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink aria-label="Previous page" className={cn("w-auto gap-1 px-3", className)} {...props}>
      <ChevronGlyph style={{ rotate: "180deg" }} />
      {word(children, props.asChild)}
    </PaginationLink>
  );
}
function PaginationNext({ className, children = "Next", ...props }: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink aria-label="Next page" className={cn("w-auto gap-1 px-3", className)} {...props}>
      {word(children, props.asChild)}
      <ChevronGlyph />
    </PaginationLink>
  );
}
function PaginationEllipsis({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span aria-hidden data-slot="pagination-ellipsis" className={cn("gz-pagination__ellipsis", className)} {...props}>
      <DotsGlyph />
    </span>
  );
}

export { Pagination, PaginationContent, PaginationLink, PaginationItem, PaginationPrevious, PaginationNext, PaginationEllipsis };
`;export{e as default};