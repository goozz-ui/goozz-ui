var e=`import * as React from "react";
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import { Star } from "@goozz-ui/icons";
import { cn } from "@/lib/utils";
import { useControllable } from "@/lib/controllable";
import { useOptionalGoozzSound } from "./sound";

export type RatingLabels = { /** Name of one score. Default "3 of 5". */ score: (value: number, max: number) => string };
export const DEFAULT_RATING_LABELS: RatingLabels = { score: (value, max) => \`\${value} of \${max}\` };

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

/** \`part\` of the star is lit: 0 to 1. */
const Shape = ({ part }: { part: number }) => (
  <>
    <Star size={16} tint={false} aria-hidden />
    <span className="gz-rating__lit" style={{ clipPath: \`inset(0 \${(1 - Math.min(1, Math.max(0, part))) * 100}% 0 0)\` }} aria-hidden><Star size={16} tint={false} /></span>
  </>
);

/** A score in stars: pick one with a click or the arrow keys, or show an average with \`readOnly\`. */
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
`;export{e as default};