import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const frame = () => new Promise<number>(resolve => requestAnimationFrame(resolve));
const round = (n: number) => Math.round(n * 100) / 100;
const samples = {
  Button: () => <Button>Save</Button>,
  Card: () => <Card>Garden</Card>,
  Input: () => <Input aria-label="Name" defaultValue="Mint" />,
};

export async function measure(host: HTMLElement) {
  const root = createRoot(host);
  const rows = [];
  try {
    await document.fonts.ready;
    for (const material of ["plastic", "glass", "paper", "business"]) {
      host.dataset.material = material;
      for (const [component, Item] of Object.entries(samples)) {
        for (const count of [100, 500, 1000]) {
          const mounts = [], layouts = [];
          for (let i = 0; i < 4; i++) {
            await frame();
            if (!host.isConnected) throw new Error("Page closed");
            const start = performance.now();
            flushSync(() => root.render(Array.from({ length: count }, (_, key) => <Item key={key} />)));
            void host.offsetHeight;
            const mounted = performance.now();
            host.style.width = "320px";
            void host.offsetHeight;
            if (i) {
              mounts.push(round(mounted - start));
              layouts.push(round(performance.now() - mounted));
            }
            flushSync(() => root.render(null));
            host.style.width = "640px";
          }
          rows.push({ material, component, count, mounts, layouts });
        }
      }
    }
    flushSync(() => root.render(<Button>Save</Button>));
    const button = host.querySelector("button")!;
    const frames = [];
    const start = await frame();
    let previous = start;
    for (let i = 0; i < 60; i++) {
      button.style.transform = "translateX(" + Math.sin(i / 10) * 30 + "px)";
      const now = await frame();
      frames.push(round(now - previous));
      previous = now;
    }
    return { rows, frames, fps: round(60000 / (previous - start)), longFrames: frames.filter(v => v > 25).length };
  } finally {
    root.unmount();
    host.removeAttribute("data-material");
    host.style.width = "640px";
  }
}
