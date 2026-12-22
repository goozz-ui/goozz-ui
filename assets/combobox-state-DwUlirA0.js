var e=`// The arithmetic of the combobox (src/components/ui/combobox.tsx): which options a typed text leaves, which one
// the arrows light next, and the numbers of .gz-combobox and .gz-menu--combobox. Folding is the menu's own
// (foldMenuText), held to src/lib/fold.ts by tests/spatial-combobox.test.mjs.
// Dependency-free: the PR workflow runs the tests without node_modules.
import { foldMenuText } from "./menu-state";

export type SpatialComboboxOption = {
  value: string;
  label: string;
  /** Other words that find it. */
  keywords?: readonly string[];
  /** Options with the same group sit under its name. Keep them next to each other. */
  group?: string;
  disabled?: boolean;
};

/**
 * .gz-combobox__toggle: width var(--gz-size-touch), its svg 18px, pressed to 0.86; it points down (90deg) and up
 * while open. .gz-menu--combobox: at least 180px wide, at most 320px tall, 6px under the field (sideOffset).
 */
export const COMBOBOX = { toggle: 44, chevron: 18, pressed: 0.86, turn: 90, minWidth: 180, maxHeight: 320 } as const;

/** The options whose label or keywords hold every typed word. */
export function comboboxSearch<O extends SpatialComboboxOption>(options: readonly O[], query: string): O[] {
  const words = foldMenuText(query.trim()).split(/\\s+/);
  return options.filter((option) => {
    const text = foldMenuText([option.label, ...(option.keywords ?? [])].join(" "));
    return words.every((word) => text.includes(word));
  });
}

/** The next option that can be chosen from \`from\`, going round; -1 when none can. */
export function comboboxNext(among: readonly SpatialComboboxOption[], from: number, dir: 1 | -1): number {
  for (let k = 1; k <= among.length; k++) {
    const at = (((from + dir * k) % among.length) + among.length) % among.length;
    if (!among[at].disabled) return at;
  }
  return -1;
}

/** The rows of the list: each option, after the name of its group where the group begins. */
export function comboboxRows<O extends SpatialComboboxOption>(matches: readonly O[]): ({ group: string } | { option: O; index: number })[] {
  return matches.flatMap((option, index) => [...(option.group && option.group !== matches[index - 1]?.group ? [{ group: option.group }] : []), { option, index }]);
}
`;export{e as default};