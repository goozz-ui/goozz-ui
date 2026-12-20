import{n as e}from"./rolldown-runtime-BLXQ4ufn.js";var t=e({default:()=>n}),n=`"use client";
import { useId, useRef, useState, useEffect } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/components/ui/motion";

export function SharedMotion() {
  const [expanded, setExpanded] = useState(false);
  const reduced = useReducedMotion();
  const name = "order-" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const active = useRef<ViewTransition | null>(null);
  useEffect(() => {
    if (reduced) active.current?.skipTransition();
    return () => active.current?.skipTransition();
  }, [reduced]);
  function change() {
    const commit = () => setExpanded(value => !value);
    active.current?.skipTransition();
    if (reduced || !document.startViewTransition) return commit();
    const transition = document.startViewTransition(() => flushSync(commit));
    active.current = transition;
    void transition.finished.finally(() => {
      if (active.current === transition) active.current = null;
    });
  }
  return <section>
    <Button onClick={change} aria-expanded={expanded} aria-controls={name}>Order details</Button>
    <div id={name} style={{marginBlock:16}}>
      <strong className="gz-badge" style={{viewTransitionName:name, display:"inline-flex",
        fontSize:expanded?"1.5em":"1em"}}>Order #128</strong>
      {expanded && <p>3 items · Ready for pickup</p>}
    </div>
  </section>;
}
`;export{t as n,n as t};