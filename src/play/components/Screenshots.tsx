import { useState, type KeyboardEvent } from "react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight } from "./icons";
import { ART_BASE } from "../art";
import { screenshots } from "../data/screenshots";
import type { PlayItem } from "../data/inventory";

export function Screenshots({ item }: { item: PlayItem }) {
  const [index, setIndex] = useState(0);
  const captions = screenshots[item.id];
  const url = (i: number, small = false) => `${ART_BASE}/screens/${item.id}-${i + 1}${small ? "-sm" : ""}.webp`;
  const step = (d: number) => setIndex((i) => (i + d + captions.length) % captions.length);
  function onKeyDown(e: KeyboardEvent) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    e.stopPropagation();
    step(e.key === "ArrowLeft" ? -1 : 1);
  }
  const arrows = <>
    <button type="button" aria-label="Previous screenshot" onClick={() => step(-1)}><ChevronLeft aria-hidden /></button>
    <button type="button" aria-label="Next screenshot" onClick={() => step(1)}><ChevronRight aria-hidden /></button>
  </>;
  const image = <img src={url(index)} alt={captions[index]} fetchPriority="high" />;
  const count = `${index + 1} / ${captions.length}`;
  return (
    <section className="pl-shots" aria-label="Screenshots" onKeyDown={onKeyDown}>
      <Dialog>
        <DialogTrigger className="pl-shots__view" aria-label={`Enlarge screenshot ${count}. ${captions[index]}`}>
          {image}
          <span aria-live="polite">{count}</span>
        </DialogTrigger>
        <DialogContent className="pl-lightbox" aria-describedby={undefined} onKeyDown={onKeyDown}>
          <DialogTitle className="gz-sr-only">{item.title}</DialogTitle>
          {image}
          <div className="pl-shots__controls">
            {arrows}
            <span aria-live="polite">{count} · {captions[index]}</span>
          </div>
        </DialogContent>
      </Dialog>
      <div className="pl-shots__controls">
        {arrows}
        {captions.map((caption, i) => (
          <button type="button" key={caption} aria-label={caption} aria-pressed={i === index} onClick={() => setIndex(i)}>
            <img src={url(i, true)} alt="" />
          </button>
        ))}
      </div>
    </section>
  );
}
