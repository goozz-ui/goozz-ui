/** A jam jar with a cloth lid. `fill` is the colour of what is in it. */
export function Jar({ fill, className }: { fill: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 140" className={className} aria-hidden="true">
      <g stroke="var(--gz-outline)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" fill="none">
        <path d="M30 38c-14 9-14 17-14 30v48c0 10 7 16 18 16h52c11 0 18-6 18-16V68c0-13 0-21-14-30z" fill="var(--gz-surface)" />
        <path d="M18 66c20 7 62-6 84 2v48c0 9-6 14-16 14H34c-10 0-16-5-16-14z" fill={fill} stroke="none" opacity="0.75" />
        <path d="M24 24c-4 8-8 14-9 20 8 4 11-2 17 1s9 6 17 2 13 2 21 1 10-7 18-3 11 4 17-1c-3-7-6-12-10-20-20-9-52-9-71 0z" fill="var(--gz-reward)" />
        <path d="M27 38c22 5 44 5 66 0" />
        <path d="M34 78h52v30c-18 4-34 4-52 0z" fill="var(--gz-surface)" />
        <path d="M45 90h30M50 99h20" />
      </g>
    </svg>
  );
}
