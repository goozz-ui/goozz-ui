var e=`import * as React from "react";
import { cn } from "@/lib/utils";

type HeroProps = Omit<React.ComponentProps<"div">, "title" | "children"> & {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  media?: React.ReactNode;
  align?: "start" | "center";
  heading?: "h1" | "h2";
};

/** The opening of a page: a title, a line about it, actions and a picture. It folds by its own width. */
function Hero({ title, description, actions, media, align = "start", heading: Heading = "h1", className, ...props }: HeroProps) {
  return (
    <div data-slot="hero" data-align={align} className={cn("gz-hero", className)} {...props}>
      <div className="gz-hero__body">
        <div className="gz-hero__text">
          <Heading className="gz-hero__title">{title}</Heading>
          {description && <p className="gz-hero__description">{description}</p>}
          {actions && <div className="gz-hero__actions">{actions}</div>}
        </div>
        {media && <div className="gz-hero__media">{media}</div>}
      </div>
    </div>
  );
}

export { Hero };
export type { HeroProps };
`;export{e as default};