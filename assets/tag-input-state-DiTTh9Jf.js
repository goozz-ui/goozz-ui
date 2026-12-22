var e=`// The arithmetic of .gz-tags (components.css, drawn in 3D by SpatialTagInput): tags and the text you type in, in
// rows that wrap, in one well that grows. All in design px from the top-left corner of the well's face.
// Dependency-free: the PR workflow runs the tests without node_modules.

/**
 * .gz-input.gz-tags: padding-block 6px, row-gap 6px, --gz-space-2 between pieces. .gz-tags__tag: min-height 30px,
 * --gz-space-3 before its text, --gz-space-1 (the badge's gap) to its 26px remove button, or --gz-space-2 after
 * the text of a tag that has none.
 */
export const TAGS = { paddingY: 6, rowGap: 6, gap: 8, row: 30, padStart: 12, padEnd: 8, buttonGap: 4, remove: 26, glyph: 13, minHeight: 48 } as const;

export type TagBox = { x: number; y: number; width: number; height: number; textWidth: number };

export function layoutTags({ width, inset, border, tagBorder, texts, removable, inputMin }: {
  /** The well's width. */
  width: number;
  /** From the well's edge to its first piece: its border and its padding. */
  inset: number;
  /** The well's border. */
  border: number;
  tagBorder: number;
  /** The measured width of each tag's text. */
  texts: readonly number[];
  removable: boolean;
  /** The least room the text field takes before it starts a row of its own (.gz-input-group__control: flex-basis 6ch). */
  inputMin: number;
}): { tags: TagBox[]; input: { x: number; y: number; width: number }; rows: number; height: number } {
  const room = Math.max(0, width - 2 * inset);
  const around = TAGS.padStart + (removable ? TAGS.buttonGap + TAGS.remove : TAGS.padEnd) + 2 * tagBorder;
  const top = (row: number) => border + TAGS.paddingY + row * (TAGS.row + TAGS.rowGap);
  let x = 0;
  let row = 0;
  const tags = texts.map((text) => {
    const wide = Math.min(room, Math.ceil(text) + around);
    if (x > 0 && x + wide > room) {
      x = 0;
      row++;
    }
    const tag = { x: inset + x, y: top(row), width: wide, height: TAGS.row, textWidth: Math.max(0, wide - around) };
    x += wide + TAGS.gap;
    return tag;
  });
  if (x > 0 && room - x < inputMin) {
    x = 0;
    row++;
  }
  const rows = row + 1;
  return {
    tags,
    input: { x: inset + x, y: top(row), width: room - x },
    rows,
    height: Math.max(TAGS.minHeight, 2 * (border + TAGS.paddingY) + rows * TAGS.row + row * TAGS.rowGap),
  };
}
`;export{e as default};