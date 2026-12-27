# Prose

Typography for article or Markdown HTML: headings, lists, links, quotes, code, tables and pictures.

Docs: https://www.goozz.io/docs/components/prose/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/prose`

### Usage

```tsx
import { Prose } from "@/components/ui/prose"

<Prose dangerouslySetInnerHTML={{ __html: html }} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| ...props | `div props` | – | A wrapper only. Sanitise HTML you did not write before you pass it in. |

It works with or without Tailwind's preflight.

Links, lists, headings and tables that carry a class are left alone, so kit components inside keep their look.

Add tabIndex={0} to a pre that scrolls, so the keyboard reaches it.

### Example

```tsx
import { Prose } from "@/components/ui/prose";

export default function ProseDemo() {
  return (
    <Prose className="w-full">
      <h2>A slow loaf for a quiet Sunday</h2>
      <p>This is a sample article. Mix in the evening, let the dough rest overnight, and bake while the kettle is on. The <a href="#starter">starter</a> does most of the work.</p>
      <h3>What you need</h3>
      <ul>
        <li>Flour, water and salt</li>
        <li>A spoon of starter
          <ul>
            <li>fed the same morning</li>
          </ul>
        </li>
      </ul>
      <ol>
        <li>Mix until no dry flour is left.</li>
        <li>Fold twice, an hour apart.</li>
        <li>Bake in a covered pot.</li>
      </ol>
      <blockquote><p>Sample quote: the crust is ready when it sings.</p></blockquote>
      <h4>Scaling the recipe</h4>
      <p>A small helper, with <code>grams</code> as the unit. It also reads a very long word without breaking the page: overnightcoldfermentedcountrysourdoughwithtoastedsesame.</p>
      <pre tabIndex={0}><code>{`const water = (flour: number, hydration = 0.72) => Math.round(flour * hydration); // grams`}</code></pre>
      <table>
        <thead><tr><th>Ingredient</th><th>Small</th><th>Large</th></tr></thead>
        <tbody>
          <tr><td>Flour</td><td>250 g</td><td>500 g</td></tr>
          <tr><td>Water</td><td>180 g</td><td>360 g</td></tr>
          <tr><td>Salt</td><td>5 g</td><td>10 g</td></tr>
        </tbody>
      </table>
      <img src={`${import.meta.env.BASE_URL}art/game/forest-path.webp`} alt="A path between trees" />
      <hr />
      <h3>Before you start</h3>
      <p>No starter yet? Flour and water, a jar, and five days of patience make one.</p>
    </Prose>
  );
}
```

### Source (components/ui/prose.tsx)

```tsx
import * as React from "react";
import { cn } from "@/lib/utils";

/** Typography for article or Markdown HTML. A wrapper only: the styles live in components.css. */
function Prose({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="prose" className={cn("gz-prose", className)} {...props} />;
}

export { Prose };
```

npm: `import { Prose } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
