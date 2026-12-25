var e=`// The painter of the kit's map board: what the 2D component draws in an <svg> over its background (the dotted
// outlines of the regions, the routes that cross them, the blank of the undiscovered and the names over all of
// it), painted on the face of the board the way SpatialPaint paints a piece — a canvas the renderer draws as a
// texture. Every colour and length arrives resolved from game-map-state.ts (mapLook), which reads the
// rule through the theme; nothing is designed here. Dependency-free: pnpm test.
import { MAP_BOARD, MAP_MARK, MAP_PANEL, type MapRegionName } from "./game-map-state";
import { MAP_SHAPES, roundedCorners, type MapPoint } from "./map-path";
import { traceDisc } from "./geometry";
import { drawRoundedRect, measureTextBlock, paintPolyline, paintTextBlock, textDecorReach, type StrokeStyle, type TextBlock } from "./paint";
import { fitImage } from "./layout";

/** One region of the board: its polygon and the colours its rule mixes of --rc. */
export type MapRegionPaint = { points: readonly MapPoint[]; fill: string; stroke: string; radius?: number };

/** One route across the board: its line, its width and whether it is the dashed one. */
export type MapPathPaint = { points: readonly MapPoint[]; colour: string; width: number; dashed: boolean };

/** How the letters of a region name are set: the rule's own sizes, colour and stroke. */
export type MapNameStyle = {
  size: number;
  weight: number;
  lineHeight: number;
  family: string;
  colour: string;
  /** The -webkit-text-stroke, as paint-order: stroke fill draws it. */
  stroke: { width: number; color: string };
  /** The letter-spacing, as a share of the size. */
  spacing: number;
};

/** Everything one painting of the board is drawn from, resolved and in design px. */
export type MapBoardPaint = {
  /** The board's inner box — inside the border, the 2D viewport — in canvas px, and its rounded corners. */
  box: { x: number; y: number; w: number; h: number };
  radius: number;
  /** The sheet the board shows where nothing else is drawn (--gz-map-paper). */
  paper: string;
  /** The background art of .gz-map__bg, once it has loaded: an <img> at object-fit: cover. */
  background: HTMLImageElement | null;
  /** Canvas px per map unit: the zoom the 2D world's --z stands for, one on a board that shows the whole map. */
  unit: number;
  /** Where the map's point (0, 0) stands, in canvas px. Default: the box's top-left corner (the whole map in the box). */
  origin?: { x: number; y: number };
  /** The size of the whole map, in canvas px, that the background art covers. Default: the box. */
  mapSize?: { w: number; h: number };
  regions: readonly MapRegionPaint[];
  paths: readonly MapPathPaint[];
  /** The undiscovered polygons, drawn over the regions and the paths, in the 2D component's order. */
  fog: readonly { points: readonly MapPoint[]; radius?: number }[];
  /** The blank they are left (--gz-map-fog). */
  fogColour: string;
  names: readonly MapRegionName[];
  name: MapNameStyle;
};

/**
 * Traces a polygon of the map, from the inner box's top left corner, at \`unit\` canvas px to a map unit, its corners
 * rounded by \`radius\` map units as the 2D component rounds them (0 keeps them sharp).
 */
function tracePolygon(ctx: CanvasRenderingContext2D, points: readonly MapPoint[], origin: { x: number; y: number }, unit: number, radius?: number) {
  const at = ([x, y]: MapPoint) => [origin.x + x * unit, origin.y + y * unit] as const;
  ctx.beginPath();
  roundedCorners(points, radius).forEach(({ a, c, b }, i) => {
    (i === 0 ? ctx.moveTo : ctx.lineTo).call(ctx, ...at(a));
    ctx.quadraticCurveTo(...at(c), ...at(b));
  });
  ctx.closePath();
}

/** The stroke of one line of the board, at the screen width its rule keeps (vector-effect: non-scaling-stroke). */
function strokePolyline(ctx: CanvasRenderingContext2D, points: readonly MapPoint[], origin: { x: number; y: number }, unit: number, width: number, colour: string, dash: readonly [number, number] | null, k: number) {
  const at = points.map(([x, y]) => ({ x: origin.x + x * unit, y: origin.y + y * unit }));
  const style: StrokeStyle = dash ? { dash: [dash[0] * k, dash[1] * k] } : {};
  paintPolyline(ctx, at, width, colour, style);
}

/**
 * Paints the board on the face canvas: the sheet, the background art, the regions and their dotted outlines,
 * the routes, the blanks and the names — clipped to the inner box, as the 2D viewport's overflow: hidden is.
 */
export function paintMapBoard(ctx: CanvasRenderingContext2D, k: number, board: MapBoardPaint) {
  const { box, radius, unit } = board;
  const origin = board.origin ?? { x: box.x, y: box.y };
  ctx.save();
  drawRoundedRect(ctx, box.x, box.y, box.w, box.h, radius);
  ctx.clip();

  // .gz-map: background: var(--gz-map-paper), and over it the art of .gz-map__bg (an <img>, object-fit: cover).
  ctx.fillStyle = board.paper;
  ctx.fillRect(box.x, box.y, box.w, box.h);
  if (board.background) {
    const size = board.mapSize ?? { w: box.w, h: box.h };
    const at = fitImage({ width: board.background.naturalWidth, height: board.background.naturalHeight }, { width: size.w, height: size.h }, "cover");
    ctx.drawImage(board.background, origin.x + at.x, origin.y + at.y, at.width, at.height);
  }

  // .gz-map__region: a fill of --rc and an ink outline dotted 2 and 7, 2px on the screen whatever the zoom.
  for (const region of board.regions) {
    tracePolygon(ctx, region.points, origin, unit, region.radius);
    ctx.fillStyle = region.fill;
    ctx.fill();
    ctx.strokeStyle = region.stroke;
    ctx.lineWidth = MAP_BOARD.regionStrokeWidth * k;
    ctx.setLineDash([MAP_BOARD.regionDash[0] * k, MAP_BOARD.regionDash[1] * k]);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // .gz-map__path: --pc at --pw, round at both ends; the dashed route 1px wider and marching — the march is a
  // stroke's dash offset, which no pose of the kit carries, so here the dashes stand where the rule starts them.
  for (const path of board.paths) {
    const width = (path.width + (path.dashed ? MAP_BOARD.pathDashWidth : 0)) * k;
    strokePolyline(ctx, path.points, origin, unit, width, path.colour, path.dashed ? MAP_BOARD.pathDash : null, k);
  }

  // .gz-map__fog: the region left blank, its fill and stroke of one colour, blurred, all in map units.
  for (const polygon of board.fog) {
    ctx.save();
    ctx.filter = \`blur(\${MAP_BOARD.fogBlur * unit}px)\`;
    tracePolygon(ctx, polygon.points, origin, unit, polygon.radius);
    ctx.fillStyle = board.fogColour;
    ctx.fill();
    ctx.strokeStyle = board.fogColour;
    ctx.lineWidth = MAP_BOARD.fogStrokeWidth * unit;
    ctx.stroke();
    ctx.restore();
  }

  // .gz-map__region-name: the wide capitals with their halo, each centred on its place, in front of everything
  // the board holds.
  for (const entry of board.names) {
    const style = board.name;
    const centre = { x: origin.x + entry.at[0] * unit, y: origin.y + entry.at[1] * unit };
    const block = measureTextBlock(entry.text, { size: style.size, weight: style.weight, lineHeight: style.lineHeight }, style.family);
    ctx.save();
    setLetterSpacing(ctx, style.spacing * style.size * k);
    paintTextBlock(ctx, block, { size: style.size, weight: style.weight, lineHeight: style.lineHeight }, style.family, style.colour, { x: centre.x - (block.width * k) / 2, y: centre.y - (block.height * k) / 2 }, "center", k, { stroke: style.stroke, shadows: [] });
    ctx.restore();
  }

  ctx.restore();
}

/** The letter-spacing of a run of letters, where the canvas of the browser carries one. */
function setLetterSpacing(ctx: CanvasRenderingContext2D, px: number) {
  const spaced = ctx as CanvasRenderingContext2D & { letterSpacing?: string };
  if ("letterSpacing" in ctx) spaced.letterSpacing = \`\${px}px\`;
}

/* ------------------------------------------------- what stands on the board */

/** The pin of a marker, whole: its ring or halo first, then the disc, then the alert. */
export type MapPinPaint = {
  /** The marker's box (the 30 × 30 of .gz-map__marker) in canvas px; the margin round it is the painter's own. */
  box: { x: number; y: number; w: number; h: number };
  /** The disc's fill, resolved (mapPinFill). */
  colour: string;
  selected: boolean;
  focus: boolean;
  alert: boolean;
  ink: string;
  halo: string;
  route: string;
  scale: number;
};

/** A disc of \`fill\` inside a border of \`line\`, \`r\` its outer radius: a CSS box with border-radius 50%. */
function paintBorderedDisc(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, border: number, fill: string, line: string) {
  traceDisc(ctx, x, y, r);
  ctx.fillStyle = line;
  ctx.fill();
  traceDisc(ctx, x, y, r - border);
  ctx.fillStyle = fill;
  ctx.fill();
}

/** .gz-map__alert, at the top right corner of a mark's box. */
function paintAlert(ctx: CanvasRenderingContext2D, box: { x: number; y: number; w: number }, halo: string, route: string, k: number) {
  const { alert, alertBorder, alertAt: at } = MAP_MARK.marker;
  paintBorderedDisc(ctx, box.x + box.w - at[0] * k - (alert * k) / 2, box.y + at[1] * k + (alert * k) / 2, (alert * k) / 2, alertBorder * k, route, halo);
}

/** Everything of one pin but its icon and its label: the rings, the disc, the alert. */
export function paintPin(ctx: CanvasRenderingContext2D, pin: MapPinPaint) {
  const mark = MAP_MARK.marker;
  const k = pin.scale;
  const r = (mark.side * k) / 2;
  const cx = pin.box.x + pin.box.w / 2;
  const cy = pin.box.y + pin.box.h / 2;
  if (pin.focus) {
    paintBorderedDisc(ctx, cx, cy, r + (mark.focusOffset + mark.focusRing) * k, mark.focusRing * k, pin.halo, pin.ink);
  }
  // box-shadow: 0 0 0 3px var(--gz-map-route) on the chosen pin, 0 0 0 1.5px var(--gz-map-halo) on any other.
  traceDisc(ctx, cx, cy, r + (pin.selected ? mark.selectRing : mark.halo) * k);
  ctx.fillStyle = pin.selected ? pin.route : pin.halo;
  ctx.fill();
  paintBorderedDisc(ctx, cx, cy, r, mark.border * k, pin.colour, pin.ink);
  if (pin.alert) paintAlert(ctx, pin.box, pin.halo, pin.route, k);
}

/** The pill of a cluster: its ring, its border, the ink, the count set in it, and its alert. */
export type MapClusterPaint = {
  /** The pill's box in canvas px — at least 32 × 32, as wide as its text's room plus the rule's 8px padding. */
  box: { x: number; y: number; w: number; h: number };
  ink: string;
  halo: string;
  route: string;
  alert: boolean;
  scale: number;
  /** The count the 2D component sets in the pill: 15px, in --gz-map-halo. */
  count: string;
  countSize: number;
  countWeight: number;
  countFamily: string;
};

export function paintCluster(ctx: CanvasRenderingContext2D, cluster: MapClusterPaint) {
  const mark = MAP_MARK.cluster;
  const k = cluster.scale;
  const { box } = cluster;
  const pill = (grow: number, fill: string) => {
    drawRoundedRect(ctx, box.x - grow, box.y - grow, box.w + 2 * grow, box.h + 2 * grow, box.h / 2 + grow);
    ctx.fillStyle = fill;
    ctx.fill();
  };
  pill(mark.ring * k, cluster.ink);
  pill(0, cluster.halo);
  pill(-mark.border * k, cluster.ink);
  const block = measureTextBlock(cluster.count, { size: cluster.countSize, weight: cluster.countWeight, lineHeight: 1 }, cluster.countFamily);
  paintTextBlock(ctx, block, { size: cluster.countSize, weight: cluster.countWeight, lineHeight: 1 }, cluster.countFamily, cluster.halo, { x: box.x + (box.w - block.width * k) / 2, y: box.y + (box.h - block.height * k) / 2 }, "left", k, {});
  if (cluster.alert) paintAlert(ctx, box, cluster.halo, cluster.route, k);
}

/**
 * The board's measure of a pin label: the block, and the canvas box that keeps its halo or its hover face in.
 * \`style.lineHeight\` is the ratio a text style writes it in (mapLabelLineHeight): the label's line is that of its size.
 */
export function pinLabelBox(
  text: string,
  style: { size: number; weight: number; lineHeight: number; family: string },
  pill: boolean,
  decor: { width: number } | null,
  pillPadX: number,
): { width: number; height: number; block: TextBlock } {
  const block = measureTextBlock(text, style, style.family);
  const reach = decor ? textDecorReach({ stroke: { width: decor.width, color: "" } }) : 0;
  const room = pill ? pillPadX : reach + 1;
  return { width: block.width + 2 * room, height: style.lineHeight * style.size + 2 * room, block };
}

/** A pin's label beside it, as .gz-map__label draws it: the halo under the letters, or the ink it is set on when it rises on hover. \`lineHeight\` is a ratio of \`size\` (mapLabelLineHeight). */
export type MapLabelPaint = {
  box: TextBlock;
  colour: string;
  stroke: { width: number; color: string } | null;
  size: number;
  weight: number;
  lineHeight: number;
  family: string;
  /** The ink a hidden label is set on when it rises on hover; null while the label stands plain. */
  pill: { background: string; padX: number } | null;
  scale: number;
};

export function paintLabel(ctx: CanvasRenderingContext2D, label: MapLabelPaint) {
  const k = label.scale;
  const style = { size: label.size, weight: label.weight, lineHeight: label.lineHeight };
  const reach = label.stroke ? textDecorReach({ stroke: { width: label.stroke.width, color: "" } }) : 0;
  const pill = label.pill;
  const room = pill ? pill.padX : reach + 1;
  if (pill) {
    ctx.fillStyle = pill.background;
    ctx.fillRect(0, room * k, (label.box.width + 2 * room) * k, label.lineHeight * label.size * k);
  }
  paintTextBlock(ctx, label.box, style, label.family, label.colour, { x: room * k, y: room * k }, "left", k, pill ? {} : { stroke: label.stroke, shadows: [] });
}

/** The shadow the board's marks throw with no blur: the shape again, where its rule throws it. */
function castShadow(ctx: CanvasRenderingContext2D, trace: () => void, dx: number, dy: number, colour: string, k: number) {
  ctx.save();
  ctx.translate(dx * k, dy * k);
  trace();
  ctx.fillStyle = colour;
  ctx.fill();
  ctx.restore();
}

/**
 * A mark of MAP_SHAPES as its 2D <svg> draws it in a box \`w\` design px wide: the tint paths filled in \`fill\`, the
 * line paths over them stroked in \`stroke\` (round caps and joins), in the icon's 24 grid framed as the <svg>'s viewBox
 * frames it. A path with a minSize (a detail) is drawn only where the box is that many px or more, as the icon does.
 * Under it, the shadow its rule throws with no blur (filter: drop-shadow(0 2px 0 ...)): the whole mark again, 2px down.
 */
function paintMark(ctx: CanvasRenderingContext2D, mark: (typeof MAP_SHAPES)[keyof typeof MAP_SHAPES], w: number, paint: { fill: string; stroke: string; shadow: string; scale: number }) {
  const [fx, fy, fw] = mark.frame;
  const unit = (w * paint.scale) / fw;
  type Shape = { readonly path: string; readonly minSize?: number };
  const shown = (shapes: readonly Shape[]) => shapes.filter((shape) => !shape.minSize || (w * 24) / fw >= shape.minSize).map((shape) => new Path2D(shape.path));
  const lines = shown(mark.icon.line);
  const tints = shown(mark.icon.tint);
  const draw = (fill: string, stroke: string) => {
    ctx.save();
    ctx.scale(unit, unit);
    ctx.translate(-fx, -fy);
    ctx.fillStyle = fill;
    for (const tint of tints) ctx.fill(tint);
    ctx.lineWidth = mark.width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = stroke;
    for (const line of lines) ctx.stroke(line);
    ctx.restore();
  };
  ctx.save();
  ctx.translate(0, 2 * paint.scale);
  draw(paint.shadow, paint.shadow);
  ctx.restore();
  draw(paint.fill, paint.stroke);
}

/** The player's arrow, pointing up at heading 0 (the 2D component's PlayerArrow: NavigationVertical, the tint --gz-reward under an outline line). */
export type MapPlayerArrowPaint = { fill: string; stroke: string; shadow: string; scale: number; side: number };

export function paintPlayerArrow(ctx: CanvasRenderingContext2D, arrow: MapPlayerArrowPaint) {
  paintMark(ctx, MAP_SHAPES.playerArrow, arrow.side, arrow);
}

/** The disc a player icon stands in (.gz-map__player-icon): --gz-reward in a 3px outline. */
export function paintPlayerDisc(ctx: CanvasRenderingContext2D, disc: { reward: string; outline: string; shadow: string; scale: number; side: number; border: number }) {
  const centre = (disc.side * disc.scale) / 2;
  const trace = () => traceDisc(ctx, centre, centre, centre);
  castShadow(ctx, trace, 0, 2, disc.shadow, disc.scale);
  traceDisc(ctx, centre, centre, centre - (disc.border * disc.scale) / 2);
  ctx.fillStyle = disc.reward;
  ctx.fill();
  ctx.lineWidth = disc.border * disc.scale;
  ctx.strokeStyle = disc.outline;
  traceDisc(ctx, centre, centre, centre - (disc.border * disc.scale) / 2);
  ctx.stroke();
}

/** The flag of a waypoint (the 2D component's Flag: the Flag icon, the tint --gz-danger under an outline line), \`side\` the width of its 32 x 40 box. */
export type MapFlagPaint = { fill: string; stroke: string; shadow: string; scale: number; side: number };

export function paintFlag(ctx: CanvasRenderingContext2D, flag: MapFlagPaint) {
  paintMark(ctx, MAP_SHAPES.flag, flag.side, flag);
}

/** The ring of gz-map-ping (.gz-map__player-ring): a circle of --gz-reward, 3px wide, that the loop swells and fades. */
export function paintRing(ctx: CanvasRenderingContext2D, ring: { colour: string; border: number; side: number; scale: number }) {
  const centre = (ring.side * ring.scale) / 2;
  traceDisc(ctx, centre, centre, (ring.side * ring.scale - ring.border * ring.scale) / 2);
  ctx.lineWidth = ring.border * ring.scale;
  ctx.strokeStyle = ring.colour;
  ctx.stroke();
}

/** The chip of --kc a place's icon stands in (.gz-map__panel-icon): its shadow first, then the chip on its 2.5px outline. */
export function paintPanelIcon(ctx: CanvasRenderingContext2D, chip: { box: { x: number; y: number; w: number; h: number }; colour: string; outline: string; scale: number }) {
  const mark = MAP_PANEL;
  const k = chip.scale;
  const radius = Math.min(mark.iconRadius * k, chip.box.w / 2, chip.box.h / 2);
  drawRoundedRect(ctx, chip.box.x + mark.iconShadow[0] * k, chip.box.y + mark.iconShadow[1] * k, chip.box.w, chip.box.h, radius);
  ctx.fillStyle = chip.outline;
  ctx.fill();
  drawRoundedRect(ctx, chip.box.x, chip.box.y, chip.box.w, chip.box.h, radius);
  ctx.fillStyle = chip.colour;
  ctx.fill();
  ctx.lineWidth = mark.iconBorder * k;
  ctx.strokeStyle = chip.outline;
  ctx.stroke();
}

/** The close disc of the place panel (.gz-map__panel-close): its 0 2px shadow, the disc of --gz-surface-top on its 2px outline, and the keyboard ring of the rule. */
export function paintCloseDisc(ctx: CanvasRenderingContext2D, disc: { side: number; border: number; background: string; outline: string; ring: string; focused: boolean; focusRing: number; focusOffset: number; shadow: readonly [number, number]; scale: number }) {
  const k = disc.scale;
  const side = disc.side * k;
  const half = side / 2;
  drawRoundedRect(ctx, disc.shadow[0] * k, disc.shadow[1] * k, side, side, half);
  ctx.fillStyle = disc.outline;
  ctx.fill();
  if (disc.focused) {
    drawRoundedRect(ctx, -disc.focusOffset * k, -disc.focusOffset * k, side + 2 * disc.focusOffset * k, side + 2 * disc.focusOffset * k, half + disc.focusOffset * k);
    ctx.fillStyle = disc.ring;
    ctx.fill();
  }
  drawRoundedRect(ctx, 0, 0, side, side, half);
  ctx.fillStyle = disc.background;
  ctx.fill();
  ctx.lineWidth = disc.border * k;
  ctx.strokeStyle = disc.outline;
  ctx.stroke();
}
`;export{e as default};