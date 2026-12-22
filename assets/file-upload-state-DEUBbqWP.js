var e=`// The arithmetic of .gz-dropzone and .gz-files (components.css, drawn in 3D by SpatialFileUpload and
// SpatialFileUploadItem). Dependency-free: pnpm test.

/** .gz-input.gz-dropzone: padding --gz-space-6 --gz-space-4, gap --gz-space-1; its icon 28px with --gz-space-1 under it, moved by the pointer. */
export const DROPZONE = { padY: 24, padX: 16, gap: 4, icon: 28, iconMargin: 4, hover: -2, over: -4, active: 2, disabledOpacity: 0.6, width: 384 } as const;

/** .gz-files__item: icon | name over note | check | button, --gz-space-3 apart, 56px at the least. */
export const FILE_ITEM = { minHeight: 56, gap: 12, rowGap: 2, icon: 22, done: 20, button: 36, glyph: 16, barHeight: 14, barMargin: 4 } as const;

/** Where the middle of the icon, the invitation and the small print stand, from the top of the zone, and how tall it is. */
export function dropzoneRows(label: number, hint: number, border: number): { icon: number; label: number; hint: number; height: number } {
  const top = border + DROPZONE.padY;
  const labelTop = top + DROPZONE.icon + DROPZONE.iconMargin + DROPZONE.gap;
  const hintTop = labelTop + label + DROPZONE.gap;
  return {
    icon: top + DROPZONE.icon / 2,
    label: labelTop + label / 2,
    hint: hintTop + hint / 2,
    height: (hint ? hintTop + hint : labelTop + label) + DROPZONE.padY + border,
  };
}

/** The columns of a file's row. A piece that is not there takes no column and no gap. */
export function fileItemColumns(width: number, done: boolean, button: boolean): { text: number; textWidth: number; done: number; button: number } {
  const buttonX = width - (button ? FILE_ITEM.button : 0);
  const doneX = (button ? buttonX - FILE_ITEM.gap : width) - (done ? FILE_ITEM.done : 0);
  const end = done ? doneX - FILE_ITEM.gap : button ? buttonX - FILE_ITEM.gap : width;
  const text = FILE_ITEM.icon + FILE_ITEM.gap;
  return { text, textWidth: Math.max(0, end - text), done: doneX, button: buttonX };
}
`;export{e as default};