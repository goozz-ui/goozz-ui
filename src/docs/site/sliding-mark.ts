import { useLayoutEffect, useRef, type RefObject } from "react";

/** Gives the current link of a list `--from`, the distance to the one it replaces: its mark slides over (doc-mark in docs.css).
 *  A new `scope` is another list, whose mark appears in place. */
export function useSlidingMark(root: RefObject<HTMLElement | null>, selector: string, key: string, scope: string) {
  const last = useRef<{ scope: string; top: number } | null>(null);
  useLayoutEffect(() => {
    const link = root.current?.querySelector<HTMLElement>(selector);
    if (!link) { last.current = null; return; }
    const top = link.offsetTop;
    link.style.setProperty("--from", last.current?.scope === scope ? `${last.current.top - top}px` : "0px");
    last.current = { scope, top };
  }, [root, selector, key, scope]);
}
