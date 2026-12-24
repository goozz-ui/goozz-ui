var e=`import * as React from "react";
import { cn } from "@/lib/utils";
import { useControllable } from "@/lib/controllable";
import { Button } from "./button";
import { ChevronGlyph } from "./glyphs";

export type CarouselLabels = { carousel: string; previous: string; next: string; slide: (n: number, total: number) => string; goTo: (n: number) => string };
export const DEFAULT_CAROUSEL_LABELS: CarouselLabels = { carousel: "Carousel", previous: "Previous slide", next: "Next slide", slide: (n, total) => \`\${n} of \${total}\`, goTo: (n) => \`Go to slide \${n}\` };

export type CarouselProps = React.ComponentProps<"div"> & {
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  /** Built-in strings (localisation). */
  labels?: Partial<CarouselLabels>;
};

type Ctx = {
  index: number; count: number; setCount: (n: number) => void; go: (n: number) => void; labels: CarouselLabels;
  viewport: React.RefObject<HTMLDivElement | null>; target: React.RefObject<number | null>; report: (n: number) => void;
};
const CarouselContext = React.createContext<Ctx | null>(null);
const SlideContext = React.createContext("");
function useCarousel() {
  const ctx = React.useContext(CarouselContext);
  if (!ctx) throw new Error("Carousel parts must be inside <Carousel>");
  return ctx;
}

/** How far slide \`i\` is from the start edge of the view. The sign is the way to scroll, also right to left. */
function offsetOf(view: HTMLElement, i: number) {
  const slide = view.children[i];
  if (!slide) return 0;
  const edge = getComputedStyle(view).direction === "rtl" ? "right" : "left";
  return slide.getBoundingClientRect()[edge] - view.getBoundingClientRect()[edge];
}

/** True when the view shows slide \`i\`, or has scrolled as far towards it as it can: a last slide may never reach the start edge. */
function arrived(view: HTMLElement, i: number) {
  const max = view.scrollWidth - view.clientWidth;
  const rtl = getComputedStyle(view).direction === "rtl";
  const to = Math.min(rtl ? 0 : max, Math.max(rtl ? -max : 0, view.scrollLeft + offsetOf(view, i)));
  return Math.abs(to - view.scrollLeft) < 2; // scrollWidth and clientWidth are rounded
}

/** Moves the view to slide \`i\`. */
function scrollToSlide(view: HTMLElement, i: number, smooth: boolean) {
  const still = !smooth || matchMedia("(prefers-reduced-motion: reduce)").matches || !!view.closest('[data-motion="reduced"]');
  view.scrollBy({ left: offsetOf(view, i), behavior: still ? "auto" : "smooth" });
}

/** Slides that snap: swipe, drag, arrow keys, buttons and dots. It never moves by itself. */
function Carousel({ className, index: indexProp, defaultIndex = 0, onIndexChange, labels, children, ...props }: CarouselProps) {
  const L = { ...DEFAULT_CAROUSEL_LABELS, ...labels };
  const [index, setIndex] = useControllable(indexProp, defaultIndex, onIndexChange);
  const [count, setCount] = React.useState(0);
  const viewport = React.useRef<HTMLDivElement>(null);
  const target = React.useRef<number | null>(null); // where a move is heading, so the slides it passes are not reported
  const at = React.useRef(index); // the slide the view shows
  const first = React.useRef(true);

  const report = (n: number) => { at.current = n; setIndex(n); };
  const go = (n: number) => {
    const next = Math.max(0, Math.min(count - 1, n));
    const view = viewport.current;
    if (view) {
      target.current = arrived(view, next) ? null : next;
      scrollToSlide(view, next, true);
    }
    report(next);
  };

  // An index set from outside (and the starting one) moves the view.
  React.useLayoutEffect(() => {
    const view = viewport.current;
    if (!view || !count) return;
    if (first.current || at.current !== index) {
      at.current = index;
      target.current = first.current || arrived(view, index) ? null : index;
      scrollToSlide(view, index, !first.current);
      first.current = false;
    }
  }, [index, count]);

  return (
    <CarouselContext.Provider value={{ index, count, setCount, go, labels: L, viewport, target, report }}>
      <div data-slot="carousel" role="region" aria-roledescription="carousel" aria-label={L.carousel} className={cn("gz-carousel", className)} {...props}>
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

/** The view that scrolls. Its children are CarouselItem. */
function CarouselContent({ className, children, onScroll, onKeyDown, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onClickCapture, onDragStart, ...props }: React.ComponentProps<"div">) {
  const { index, count, setCount, go, labels, viewport, target, report } = useCarousel();
  const drag = React.useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const items = React.Children.toArray(children);
  React.useLayoutEffect(() => setCount(items.length), [items.length, setCount]);

  const release = (e: React.PointerEvent<HTMLDivElement>) => {
    const view = e.currentTarget;
    const moved = drag.current?.moved;
    if (!moved) { drag.current = null; return; }
    let near = 0;
    for (let i = 1; i < view.children.length; i++) if (Math.abs(offsetOf(view, i)) < Math.abs(offsetOf(view, near))) near = i;
    go(near);
    if (target.current === null) delete view.dataset.dragging; // else snapping returns when the slide arrives
    setTimeout(() => { drag.current = null; }); // after the click that ends the drag
  };

  return (
    <div
      ref={viewport}
      data-slot="carousel-content"
      className={cn("gz-carousel__viewport", className)}
      tabIndex={0}
      {...props}
      onScroll={(e) => {
        onScroll?.(e);
        const view = e.currentTarget;
        if (drag.current?.moved && target.current === null) return;
        if (target.current !== null) {
          if (arrived(view, target.current)) { target.current = null; delete view.dataset.dragging; }
          return;
        }
        let near = 0;
        for (let i = 1; i < view.children.length; i++) if (Math.abs(offsetOf(view, i)) < Math.abs(offsetOf(view, near))) near = i;
        // shortcut: at the far end the last slide counts as shown; slides narrower than half the view would need stops instead.
        if (Math.abs(view.scrollLeft) >= view.scrollWidth - view.clientWidth - 1 && view.scrollWidth > view.clientWidth) near = view.children.length - 1;
        if (near !== index) report(near);
      }}
      onWheel={() => { target.current = null; }}
      onTouchStart={() => { target.current = null; }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.defaultPrevented || e.target !== e.currentTarget) return;
        const ahead = getComputedStyle(e.currentTarget).direction === "rtl" ? -1 : 1;
        const to = e.key === "ArrowRight" ? index + ahead : e.key === "ArrowLeft" ? index - ahead : e.key === "Home" ? 0 : e.key === "End" ? count - 1 : null;
        if (to === null) return;
        e.preventDefault();
        go(to);
      }}
      onPointerDown={(e) => {
        onPointerDown?.(e);
        target.current = null;
        drag.current = null;
        if (e.defaultPrevented || e.pointerType !== "mouse" || e.button !== 0 || (e.target as Element).closest('input,textarea,select,[role="slider"]')) return; // touch scrolls natively
        drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, moved: false };
      }}
      onPointerMove={(e) => {
        onPointerMove?.(e);
        const d = drag.current;
        if (!d || !(e.buttons & 1)) return;
        if (!d.moved) {
          if (Math.abs(e.clientX - d.x) <= 5) return;
          d.moved = true;
          e.currentTarget.dataset.dragging = "";
          e.currentTarget.setPointerCapture(e.pointerId);
        }
        e.currentTarget.scrollLeft = d.left - (e.clientX - d.x);
      }}
      onPointerUp={(e) => { onPointerUp?.(e); release(e); }}
      onPointerCancel={(e) => { onPointerCancel?.(e); release(e); }}
      onClickCapture={(e) => {
        onClickCapture?.(e);
        if (drag.current?.moved) { e.preventDefault(); e.stopPropagation(); }
      }}
      onDragStart={(e) => { onDragStart?.(e); e.preventDefault(); }}
    >
      {items.map((item, i) => (
        <SlideContext.Provider key={(item as React.ReactElement).key ?? i} value={labels.slide(i + 1, items.length)}>{item}</SlideContext.Provider>
      ))}
    </div>
  );
}

function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  const label = React.useContext(SlideContext);
  return <div data-slot="carousel-item" role="group" aria-roledescription="slide" aria-label={label} className={cn("gz-carousel__item", className)} {...props} />;
}

/* At an end the button is aria-disabled, not disabled, so keyboard focus stays on it. */
function CarouselStep({ step, className, onClick, ...props }: React.ComponentProps<typeof Button> & { step: 1 | -1 }) {
  const { index, count, go, labels } = useCarousel();
  if (count < 2) return null;
  const off = step < 0 ? index <= 0 : index >= count - 1;
  return (
    <Button
      variant="secondary"
      size="icon"
      data-slot={step < 0 ? "carousel-previous" : "carousel-next"}
      aria-label={step < 0 ? labels.previous : labels.next}
      {...props}
      aria-disabled={off || undefined}
      className={cn(step < 0 ? "gz-carousel__prev" : "gz-carousel__next", className)}
      onClick={(e) => { onClick?.(e); if (!e.defaultPrevented && !off) go(index + step); }}
    >
      {props.children ?? <ChevronGlyph style={step < 0 ? { rotate: "180deg" } : undefined} />}
    </Button>
  );
}
function CarouselPrevious(props: React.ComponentProps<typeof Button>) {
  return <CarouselStep step={-1} {...props} />;
}
function CarouselNext(props: React.ComponentProps<typeof Button>) {
  return <CarouselStep step={1} {...props} />;
}

function CarouselDots({ className, ...props }: React.ComponentProps<"div">) {
  const { index, count, go, labels } = useCarousel();
  if (count < 2) return null;
  return (
    <div data-slot="carousel-dots" className={cn("gz-carousel__dots", className)} {...props}>
      {Array.from({ length: count }, (_, i) => (
        <button key={i} type="button" className="gz-carousel__dot" aria-label={labels.goTo(i + 1)} aria-current={i === index || undefined} onClick={() => go(i)} />
      ))}
    </div>
  );
}

export { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, CarouselDots };
`;export{e as default};