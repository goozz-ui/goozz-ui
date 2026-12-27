/** A bicycle on the workshop floor, drawn with the palette's own colours. */
export function Bicycle() {
  return (
    <svg viewBox="0 0 320 220" className="w-full max-w-sm" role="img" aria-label="A bicycle on the workshop floor">
      <g fill="none" stroke="var(--gz-outline)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="78" cy="146" r="50" fill="var(--gz-surface)" />
        <circle cx="242" cy="146" r="50" fill="var(--gz-surface)" />
        <path d="M78 96v100M28 146h100M43 111l70 70M113 111l-70 70M242 96v100M192 146h100M207 111l70 70M277 111l-70 70" strokeWidth="1.5" opacity="0.4" />
        <path d="M78 146l48-72h84l-60 72zM126 74l24 72M242 146L206 58" stroke="var(--gz-primary)" strokeWidth="8" />
        <path d="M126 74l-6-18M102 54c12-5 26-5 38 0M206 58l-5-18c14-6 28-4 32 8" strokeWidth="6" />
        <circle cx="150" cy="146" r="12" fill="var(--gz-surface-sunken)" />
        <path d="M150 146l12 22m-9 0h18" strokeWidth="5" />
        <circle cx="78" cy="146" r="5" fill="var(--gz-surface-sunken)" />
        <circle cx="242" cy="146" r="5" fill="var(--gz-surface-sunken)" />
        <path d="M12 197c80 3 200-2 296 1" />
      </g>
    </svg>
  );
}
