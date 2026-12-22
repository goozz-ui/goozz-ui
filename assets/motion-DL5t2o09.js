var e=`import * as React from "react";

export type MotionProfile = "core" | "game" | "spatial" | "business";
export const ReducedMotionContext = React.createContext(false);

function subscribe(change: () => void) {
  const media = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  media?.addEventListener("change", change);
  return () => media?.removeEventListener("change", change);
}

export function useReducedMotion() {
  const system = React.useSyncExternalStore(subscribe,
    () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false, () => false);
  return React.useContext(ReducedMotionContext) || system;
}

/** A duration token in ms. A minified stylesheet writes 220ms as .22s. */
export function motionMs(value: string) {
  return (parseFloat(value) || 0) * (/[\\d.]s\\s*$/.test(value) ? 1000 : 1);
}

/** Keep the exiting subtree inert until its own CSS animation settles. */
export function MotionPresence({show, children}: {show:boolean; children:React.ReactNode}) {
  const [mounted, setMounted] = React.useState(show);
  const ref = React.useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  React.useLayoutEffect(() => {
    ref.current?.toggleAttribute("inert", !show);
    if (show || reduced) { setMounted(show); return; }
    const animations = (ref.current?.getAnimations?.() ?? []).filter(a => a.effect?.getComputedTiming().iterations !== Infinity);
    if (!animations.length) { setMounted(false); return; }
    let active = true;
    Promise.allSettled(animations.map(a=>a.finished)).then(()=>{ if(active) setMounted(false); });
    return () => { active=false; };
  }, [show,reduced]);
  if (!show && (!mounted || reduced)) return null;
  return <div ref={ref} className={show?"gz-motion-enter":"gz-motion-exit"}>{children}</div>;
}

/** Animate keyed siblings from their previous positions, without changing DOM order. */
export function useMotionLayout<T extends HTMLElement>(order: string) {
  const ref = React.useRef<T>(null);
  const previous = React.useRef(new Map<Element, [number,number]>());
  const reduced = useReducedMotion();
  React.useLayoutEffect(()=>{
    const node = ref.current;
    if (!node) return;
    const next = new Map<Element,[number,number]>();
    const running: Animation[] = [];
    const style = getComputedStyle(node);
    const duration = motionMs(style.getPropertyValue("--gz-motion-layout"));
    const easing = style.getPropertyValue("--gz-motion-ease-out").trim() || "ease-out";
    for (const child of Array.from(node.children)) {
      if (!(child instanceof HTMLElement)) continue;
      const x=child.offsetLeft, y=child.offsetTop;
      next.set(child,[x,y]);
      const old=previous.current.get(child);
      if (reduced || !duration || !old || (x===old[0] && y===old[1]) || !child.animate) continue;
      running.push(child.animate([{translate:(old[0]-x)+"px "+(old[1]-y)+"px"},{translate:"0 0"}],
        {duration,easing}));
    }
    previous.current=next;
    // A new order can come mid-glide: the next one starts from where a row is on screen, not from where it was going.
    return ()=>running.forEach(animation=>{
      const row=(animation.effect as KeyframeEffect).target as HTMLElement, at=next.get(row);
      const [x=0,y=0]=getComputedStyle(row).translate.split(" ").map(n=>parseFloat(n)||0);
      if(at) next.set(row,[at[0]+x,at[1]+y]);
      animation.cancel();
    });
  },[order,reduced]);
  return ref;
}

export function MotionNumber({value,formatValue=n=>String(Math.round(n))}:{value:number;formatValue?:(n:number)=>string}) {
  const ref=React.useRef<HTMLSpanElement>(null);
  const current=React.useRef(value);
  const reduced=useReducedMotion();
  const [display,setDisplay]=React.useState(value);
  React.useLayoutEffect(()=>{
    const from=current.current;
    if (!ref.current) return;
    const ms=motionMs(getComputedStyle(ref.current).getPropertyValue("--gz-motion-layout"));
    if(reduced || !ms || from===value){current.current=value;setDisplay(value);return;}
    const start=performance.now();
    let frame=0;
    function tick(now:number){
      const t=Math.max(0,Math.min(1,(now-start)/ms));
      current.current=t===1?value:from+(value-from)*(1-(1-t)**3);
      setDisplay(current.current);
      if(t<1) frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(frame);
  },[value,reduced]);
  return <span ref={ref} role="img" aria-label={formatValue(value)} style={{fontVariantNumeric:"tabular-nums"}}>{formatValue(display)}</span>;
}
`;export{e as default};