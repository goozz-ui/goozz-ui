# Hero

The opening of a page: a title, a line about it, actions and a picture.

Docs: https://www.goozz.io/docs/components/hero/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/hero`

### Usage

```tsx
import { Hero } from "@/components/ui/hero"

<Hero title="Warm bread from our street" description="Sample text." actions={<Button>See the loaves</Button>} media={<img src="/loaf.jpg" alt="A round loaf" />} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| title | `ReactNode` | – | The heading. |
| description | `ReactNode` | – | A short line under the title. |
| actions | `ReactNode` | – | Buttons or links. |
| media | `ReactNode` | – | A picture. It sits beside the text when there is room, else below it. |
| align | `"start" \| "center"` | `"start"` | center keeps everything in one centred column. |
| heading | `"h1" \| "h2"` | `"h1"` | Use h2 when the page already has its h1. |

It makes two columns when it is 48rem wide or more, by its own width and not the window's.

It has no built-in text, no background and no space around it.

### Example

```tsx
import { Hero } from "@/components/ui/hero";
import { Button } from "@/components/ui/button";
import { Sprout } from "@goozz-ui/icons";

export default function HeroDemo() {
  return (
    <div className="grid w-full gap-12">
      <Hero
        heading="h2"
        title="Warm bread from our street"
        description="A sample bakery that opens early and closes when the shelves are empty."
        actions={<><Button>See the loaves</Button><Button variant="outline">Find us</Button></>}
        media={<Sprout aria-hidden style={{ width: "12rem", height: "12rem" }} />}
      />
      <Hero heading="h2" align="center" title="Come and sit with us" description="Sample text for a centred opening without a picture." actions={<Button>Write to us</Button>} />
    </div>
  );
}
```

### Source (components/ui/hero.tsx)

```tsx
import * as React from "react";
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
```

npm: `import { Hero } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
