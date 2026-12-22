var e=`// The arithmetic of the kit's rating (src/components/ui/rating.tsx, drawn by .gz-rating). Dependency-free.

export const RATING = {
  /** --star, and a star that can be picked: calc(var(--star) + 8px) wide, --gz-size-touch tall. */
  star: 32,
  pick: 40,
  /** .gz-rating__star path: stroke-width 1.6px, on the icon's 24 grid. */
  stroke: 1.6,
  /** button.gz-rating__star:active: scale 0.88. */
  pressed: 0.88,
  /** :disabled opacity. */
  disabled: 0.55,
  /** The star under the pointer and the ones before it. */
  tint: "color-mix(in srgb, var(--gz-reward) 55%, var(--gz-surface-sunken))",
} as const;

export const RATING_SCORE = (value: number, max: number) => \`\${value} of \${max}\`;

/** How much of star \`n\` (from 1) is lit by \`value\`: 0 to 1. */
export const ratingPart = (value: number, n: number) => Math.min(1, Math.max(0, value - n + 1));

/** Whether star \`n\` was lit by the last pick, which moved the score from \`from\` to \`value\`: it lands. Going down lands nothing. */
export const ratingLanded = (n: number, value: number, from: number) => n <= value && n > from;

/** The read-only rating is one picture: "Pumpkin soup: 4.3 of 5". */
export const ratingName = (name: string | undefined, score: string) => [name, score].filter(Boolean).join(": ");
`;export{e as default};