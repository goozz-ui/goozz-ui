var e=`// The dashed border of the drop zone (.gz-input.gz-dropzone: border-style dashed, solid while files are over it),
// painted over the well's face. Dependency-free: pnpm test.
import { drawRoundedRect } from "./paint";
import { SELECT_DASH } from "./select-paint";

export function paintDropzoneBorder(ctx: CanvasRenderingContext2D, k: number, { width, height, radius, border, color, dashed }: { width: number; height: number; radius: number; border: number; color: string; dashed: boolean }) {
  const line = border * k;
  drawRoundedRect(ctx, line / 2, line / 2, width * k - line, height * k - line, Math.max(0, radius * k - line / 2));
  ctx.lineWidth = line;
  ctx.strokeStyle = color;
  ctx.setLineDash(dashed ? [SELECT_DASH.dash * line, SELECT_DASH.gap * line] : []);
  ctx.stroke();
  ctx.setLineDash([]);
}
`;export{e as default};