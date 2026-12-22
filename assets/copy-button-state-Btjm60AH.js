var e=`// What the kit's copy button does (src/components/ui/copy-button.tsx): the clipboard, and how long it says so.
// Dependency-free: pnpm test.

export const COPY = {
  /** How long the check, or the failure, stays. */
  resetMs: 2000,
  icon: 16,
  /** The glyph that is not shown: scale 0.4 (.gz-copy). */
  hidden: 0.4,
} as const;

export const COPY_LABELS = { copy: "Copy", copied: "Copied", failed: "Could not copy" };
export type SpatialCopyButtonLabels = typeof COPY_LABELS;

/** Puts \`value\` on the clipboard. A page without one (an insecure origin) fails as a refused write does. */
export async function copyText(clipboard: { writeText: (value: string) => Promise<void> } | undefined, value: string): Promise<"copied" | "failed"> {
  try {
    await clipboard!.writeText(value);
    return "copied";
  } catch {
    return "failed";
  }
}
`;export{e as default};