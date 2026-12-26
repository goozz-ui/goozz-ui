/** A bowl on a shelf, drawn with the palette's own colours. */
export function Bowl() {
  return (
    <svg viewBox="0 0 320 280" className="w-full max-w-sm" role="img" aria-label="A glazed bowl on a wooden shelf, with a fern beside it">
      <g fill="none" stroke="var(--gz-outline)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M58 132c2 56 34 96 92 98 58 1 93-40 94-99" fill="var(--gz-surface)" />
        <path d="M62 160c16 14 30-6 48 4s16 26 34 22 14-24 34-26 24 14 40 8 16-14 24-16c-10 46-42 76-90 75-48-1-80-27-90-67z" fill="var(--gz-primary)" opacity="0.6" />
        <ellipse cx="151" cy="131" rx="93" ry="19" fill="var(--gz-surface-sunken)" />
        <path d="M118 229l-4 12h74l-4-13" />
        <path d="M22 243c70-4 190 3 278-2" />
        <path d="M270 240c-2-46 4-86 24-118M274 208c-12-2-20-9-23-20 13 0 21 8 23 20zm1-28c11-4 19-12 20-24-13 2-20 12-20 24zm4-27c-11-3-17-10-18-21 12 1 18 10 18 21z" stroke="var(--gz-success)" />
        <path d="M130 88c-10-14 10-22 0-38M164 92c-8-12 8-20 0-34" opacity="0.5" />
      </g>
    </svg>
  );
}
