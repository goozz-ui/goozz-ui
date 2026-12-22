var e=`// Web fonts for canvas text: a face only loads once something asks for it, and text painted before it has
// arrived is painted again. Needs react, so it lives apart from the painters of paint.ts, which the tests load
// without node_modules.
import * as React from "react";

/* ------------------------------------------------------------------ web fonts */

/** Each family and its weights asked for so far, true once loaded. A material can bring a family of its own (Paper does). */
const fonts = new Map<string, boolean>();
const fontWaiters = new Set<() => void>();
const fontKey = (family: string, weights: readonly number[]) => \`\${weights} \${family}\`;

/**
 * Text on a canvas needs its web font loaded before the first paint, and a font only loads once something
 * asks for it. Asks for each family on its first use and tells every waiting face when it has arrived, so text
 * painted before that moment is painted again.
 */
function requestFonts(family: string, weights: readonly number[]) {
  const key = fontKey(family, weights);
  if (typeof document === "undefined" || fonts.has(key)) return;
  fonts.set(key, !document.fonts);
  if (!document.fonts) return;
  const faces = weights.map((weight) => document.fonts.load(\`\${weight} 16px \${family}\`).catch(() => undefined));
  Promise.all(faces).then(() => {
    fonts.set(key, true);
    for (const waiter of fontWaiters) waiter();
  });
}

/** True once the family is loaded in \`weights\` and canvas text can be painted with it. */
export function useSpatialFontsReady(family: string, weights: readonly number[]): boolean {
  return React.useSyncExternalStore(
    (listener) => {
      requestFonts(family, weights);
      fontWaiters.add(listener);
      return () => fontWaiters.delete(listener);
    },
    () => fonts.get(fontKey(family, weights)) ?? false,
    () => false,
  );
}
`;export{e as default};