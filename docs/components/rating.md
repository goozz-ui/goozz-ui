# Rating

A score in stars. Pick one with a click or the arrow keys, or show an average down to a part of a star.

Docs: https://www.goozz.io/docs/components/rating/

Install: `npx shadcn@latest add goozz-ui/goozz-ui/rating`

### Usage

```tsx
import { Rating } from "@/components/ui/rating"

<Rating aria-label="Rate the soup" onValueChange={(score) => save(score)} />
<Rating readOnly aria-label="Soup" value={4.6} />
```

### Props

| Prop | Type | Default | Description |
|---|---|---|---|
| value / defaultValue | `number` | `0` | The score. 0 is not rated. |
| onValueChange | `(value: number) => void` | – | Called when a star is picked. |
| max | `number` | `5` | How many stars. |
| readOnly | `boolean` | `false` | Shows a score nobody can change here. |
| labels | `Partial<RatingLabels>` | – | score: the name of a score, for other languages. |

Set --star for another size: style={{ "--star": "20px" }}.

### Example

```tsx
import { useState } from "react";
import { Rating } from "@/components/ui/rating";

export default function RatingDemo() {
  const [score, setScore] = useState(0);
  return (
    <div className="grid justify-items-center gap-2">
      <Rating aria-label="Rate the pumpkin soup" value={score} onValueChange={setScore} />
      <span className="gz-hint">{score ? `You gave it ${score} of 5.` : "Pick a star."}</span>
    </div>
  );
}
```

### Source (components/ui/rating.tsx)

```tsx
import * as React from "react";
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import { Star } from "@goozz-ui/icons";
import { cn } from "@/lib/utils";
import { useControllable } from "@/lib/controllable";
import { useOptionalGoozzSound } from "./sound";

export type RatingLabels = { /** Name of one score. Default "3 of 5". */ score: (value: number, max: number) => string };
export const DEFAULT_RATING_LABELS: RatingLabels = { score: (value, max) => `${value} of ${max}` };

type RatingProps = Omit<React.ComponentProps<typeof RadioGroupPrimitive.Root>, "value" | "defaultValue" | "onValueChange" | "asChild" | "children"> & {
  /** 0 is not rated. A read-only rating takes parts of a star too. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** How many stars. */
  max?: number;
  /** Shows a score, such as an average, that nobody can change here. */
  readOnly?: boolean;
  /** Built-in strings (localisation). */
  labels?: Partial<RatingLabels>;
  /** Play a tactile cue when a star is picked inside GoozzSoundProvider (default true). */
  sound?: boolean;
};

/** `part` of the star is lit: 0 to 1. */
const Shape = ({ part }: { part: number }) => (
  <>
    <Star size={16} tint={false} aria-hidden />
    <span className="gz-rating__lit" style={{ clipPath: `inset(0 ${(1 - Math.min(1, Math.max(0, part))) * 100}% 0 0)` }} aria-hidden><Star size={16} tint={false} /></span>
  </>
);

/** A score in stars: pick one with a click or the arrow keys, or show an average with `readOnly`. */
function Rating({ value: valueProp, defaultValue = 0, onValueChange, max = 5, readOnly, labels, sound = true, className, ...props }: RatingProps) {
  const L = { ...DEFAULT_RATING_LABELS, ...labels };
  const sfx = useOptionalGoozzSound();
  const [value, setValue] = useControllable<number>(valueProp, defaultValue, onValueChange);
  // the stars above the old score land one after another; going down is immediate
  const [from, setFrom] = React.useState(max);
  const stars = Array.from({ length: max }, (_, i) => i + 1);

  if (readOnly) {
    const { "aria-label": name, id, style } = props;
    return (
      <span role="img" data-slot="rating" id={id} style={style} aria-label={[name, L.score(value, max)].filter(Boolean).join(": ")} className={cn("gz-rating", className)}>
        {stars.map((n) => <span key={n} className="gz-rating__star"><Shape part={value - n + 1} /></span>)}
      </span>
    );
  }
  return (
    <RadioGroupPrimitive.Root
      data-slot="rating"
      orientation="horizontal"
      className={cn("gz-rating", className)}
      value={value ? String(value) : ""}
      onValueChange={(next) => {
        if (sound) sfx?.play("press");
        setFrom(value);
        setValue(Number(next));
      }}
      {...props}
    >
      {stars.map((n) => (
        <RadioGroupPrimitive.Item
          key={n}
          value={String(n)}
          aria-label={L.score(n, max)}
          className="gz-rating__star"
          data-lit={n <= value || undefined}
          data-landed={(n <= value && n > from) || undefined}
          style={{ "--gz-index": n - from - 1 } as React.CSSProperties}
        >
          <Shape part={n <= value ? 1 : 0} />
        </RadioGroupPrimitive.Item>
      ))}
    </RadioGroupPrimitive.Root>
  );
}

export { Rating };
export type { RatingProps };
```

npm: `import { Rating, DEFAULT_RATING_LABELS } from "@goozz-ui/ui"` (after `npm install @goozz-ui/ui`, `import "@goozz-ui/ui/fonts.css"` and `import "@goozz-ui/ui/styles.css"`, or `"@goozz-ui/ui/goozz.css"` on Tailwind CSS v4).
