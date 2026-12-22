import * as React from "react";
import { useRouter } from "./router";
import { useSlidingMark } from "./sliding-mark";

type Item = { id: string; text: string; level: number };
/** Past this many headings the list shows the subheadings of the section in view only. */
const LONG = 14;
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** "On this page": built from the article's h2/h3 after render; highlights the section in view. */
export function Toc() {
  const { path } = useRouter();
  const [items, setItems] = React.useState<Item[]>([]);
  const [active, setActive] = React.useState("");
  const ref = React.useRef<HTMLElement>(null);
  useSlidingMark(ref, "a[aria-current]", active, path);

  React.useEffect(() => {
    const article = document.querySelector(".doc-article");
    if (!article) return;
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-80px 0px -65% 0px" },
    );
    const read = () => {
      io.disconnect();
      const hs = [...article.querySelectorAll<HTMLElement>("h2, h3.doc-h3")];
      const used = new Set<string>();
      setItems(hs.map((h) => {
        let id = h.id || slug(h.textContent ?? "");
        while (used.has(id)) id += "-2";
        used.add(id);
        h.id = id;
        return { id, text: h.textContent ?? "", level: h.tagName === "H2" ? 2 : 3 };
      }));
      setActive("");
      hs.forEach((h) => io.observe(h));
    };
    read();
    // Pages load lazily: the headings of the new page can arrive after the path has changed.
    const swapped = new MutationObserver(read);
    swapped.observe(article, { childList: true });
    return () => { io.disconnect(); swapped.disconnect(); };
  }, [path]);

  if (items.length < 2) return null;
  const sectionAt = (at: number) => items.slice(0, at + 1).filter((i) => i.level === 2).at(-1)?.id;
  const section = sectionAt(items.findIndex((i) => i.id === active));
  return (
    <nav ref={ref} className="doc-toc" aria-label="On this page">
      <p className="doc-toc__title">On this page</p>
      <ul>
        {items.map((i, at) => (
          <li key={i.id} data-level={i.level} hidden={items.length > LONG && i.level === 3 && sectionAt(at) !== section}>
            <a href={`#${i.id}`} aria-current={active === i.id ? "location" : undefined}>{i.text}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
