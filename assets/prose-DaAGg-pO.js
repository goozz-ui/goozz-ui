var e=`import * as React from "react";
import { cn } from "@/lib/utils";

/** Typography for article or Markdown HTML. A wrapper only: the styles live in components.css. */
function Prose({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="prose" className={cn("gz-prose", className)} {...props} />;
}

export { Prose };
`;export{e as default};