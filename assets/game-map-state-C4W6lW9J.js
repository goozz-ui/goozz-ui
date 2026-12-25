var e=`// The rule tables and the layout arithmetic of the kit's map board (.gz-map in components.css, drawn in 2D by
// src/components/ui/game-map.tsx): the custom properties its rule sets, the lengths and colours of the regions,
// the paths and the region names, the animation its dashed route plays, and which of the names the board shows.
// Nothing here is designed: every word is the one its rule writes, and tests/spatial-game-map.test.mjs holds
// each of them against the stylesheet. Dependency-free: pnpm test.
import type { ReactNode } from "react";
import { cssColor, cssColorString, cssTextStroke, withVars, type CssRead } from "./css";
import { mapCentroid, mapRegionAt, type MapPoint } from "./map-path";

/** A region of the map, as the 2D component's MapRegion is (its \`points\` in map units, y down). */
export type MapRegionShape = {
  id: string;
  name: string;
  points: readonly MapPoint[];
  color?: string;
  /** false leaves the region blank and names it with \`lockedName\`. Default true. */
  discovered?: boolean;
  /** Where to put the name. Default: the centre of the points. */
  labelAt?: MapPoint;
};

/** A route across the map, as the 2D component's MapPath is. */
export type MapPathShape = {
  id: string;
  points: readonly MapPoint[];
  color?: string;
  /** The dashed route the rule marches (gz-map-march). Default false. */
  dashed?: boolean;
  /** Stroke width in screen px. Default 4. */
  width?: number;
  label?: string;
};

/**
 * The custom properties \`.gz-map, .gz-minimap\` set, each as its rule writes it, and the colours and shadows the
 * board's other rules write. Kept once here, read through the theme (mapLook) — never retyped in a component.
 */
export const MAP_LOOK = {
  /** .gz-map, .gz-minimap: --gz-map-paper, the sheet the board shows where nothing else is drawn. */
  paper: "#e6d7b3",
  /** --gz-map-halo, the lighter paper round the letters and the pins. */
  halo: "#f3e8cd",
  /** --gz-map-ink, the outlines and the letters. */
  ink: "#33241a",
  /** --gz-map-route, the red of a route, an alert and the chosen pin's ring. */
  route: "#b3261e",
  /** --gz-map-fog, the blank an undiscovered region is left. */
  fog: "#d3c198",
  /** .gz-map__region: fill, of --rc, the colour a region brings or the primary it falls back to; its stroke is ink. */
  regionFill: "color-mix(in srgb, var(--rc) 7%, transparent)",
  regionStroke: "color-mix(in srgb, var(--gz-map-ink) 45%, transparent)",
  defaultRegionColour: "var(--gz-primary)",
  /** .gz-map__path: stroke, of --pc, the colour a route brings or the red it falls back to. */
  pathStroke: "var(--pc)",
  defaultPathColour: "var(--gz-map-route)",
  /** .gz-map__region-name: colour and -webkit-text-stroke. */
  name: "color-mix(in srgb, var(--gz-map-ink) 85%, transparent)",
  nameStroke: "3px color-mix(in srgb, var(--gz-map-halo) 70%, transparent)",
  /** .gz-map__label: the narrower halo of a pin's label, in ink. */
  labelStroke: "3.5px var(--gz-map-halo)",
  /** .gz-map__pin: background, of --kc. */
  pinFill: "color-mix(in srgb, var(--kc) 45%, var(--gz-map-halo))",
  /** .gz-map__waypoint > svg and .gz-map__player > svg: the drop-shadow of no blur, as a colour reads it. */
  flagShadow: "rgb(0 0 0 / 0.2)",
  playerShadow: "rgb(0 0 0 / 0.25)",
  /** PlayerArrow and Flag: fill over stroke, as the 2D component's own <svg>s write them. */
  playerFill: "var(--gz-reward)",
  playerStroke: "var(--gz-outline)",
  flagFill: "var(--gz-danger)",
  flagStroke: "var(--gz-outline)",
} as const;

/** The lengths of the board, each the one its rule writes. */
export const MAP_BOARD = {
  /** .gz-map: border: 3px solid var(--gz-outline). */
  border: 3,
  /** .gz-map: the solid drop of its box-shadow, 0 5px 0 var(--gz-outline): how deep the block stands. */
  depth: 5,
  /** .gz-map__region: stroke-width: 2px, stroke-dasharray: 2 7. */
  regionStrokeWidth: 2,
  regionDash: [2, 7] as const,
  /** A route without a width of its own is 4 screen px wide (game-map.tsx: p.width ?? 4). */
  pathWidth: 4,
  /** .gz-map__path[data-dashed]: stroke-dasharray: 2 12, stroke-width: calc(var(--pw) + 1px). */
  pathDash: [2, 12] as const,
  pathDashWidth: 1,
  /** .gz-map__fog: stroke-width: 10px, filter: blur(5px), both in map units as the world scales them. */
  fogStrokeWidth: 10,
  fogBlur: 5,
  /** .gz-map__region-name: font-size: 18px, letter-spacing: 0.2em, in capitals. */
  nameSize: 18,
  nameSpacing: 0.2,
  /** The name layout of useLayout: a name's box is the width of its spaced capitals + 12, 26 tall. */
  nameBoxPadX: 12,
  nameBoxHeight: 26,
} as const;

/** The lengths of what stands on the board, each the one its rule writes. */
export const MAP_MARK = {
  /** .gz-map__marker: a 30 × 30 box centred on its place; .gz-map__pin: a disc that fills it, on a 2.5px outline. */
  marker: {
    side: 30,
    border: 2.5,
    iconInset: 2,
    /** box-shadow: 0 0 0 1.5px var(--gz-map-halo). */
    halo: 1.5,
    /** :hover scales the pin 1.15, [data-selected] 1.35, on --gz-motion-base ease-bounce. */
    hoverScale: 1.15,
    selectScale: 1.35,
    /** [data-selected] .gz-map__pin: 0 0 0 3px var(--gz-map-route) round it. */
    selectRing: 3,
    /** :focus-visible: outline 2px solid var(--gz-map-ink), offset 2px. */
    focusRing: 2,
    focusOffset: 2,
    /** .gz-map__alert: a 12px disc of --gz-map-route on a 2px outline of --gz-map-halo, right -5px top -5px from inside the 2.5px border. */
    alert: 12,
    alertBorder: 2,
    alertAt: [-2.5, -2.5] as const,
    /** How much canvas the rings and the alert run past the marker box by, each way. */
    canvasMargin: 7,
  },
  /** .gz-map__label: 13.5px on a 20px line, 3px of padding each way, 5px down, so centred on the pin; selected it is 15px, 6px further out. */
  label: {
    size: 13.5,
    lineHeight: 20,
    padX: 3,
    top: 5,
    selectedSize: 15,
    selectedGap: 6,
    /** The label box of useLayout: the measured width + 6, 20 tall. */
    boxPadX: 6,
    boxHeight: 20,
    /** A hidden label that rises on hover is set on ink: 0 8px of padding. */
    hoverPadX: 8,
  },
  /** .gz-map__cluster: a pill of ink 32 tall and at least 32 wide (0 8px of padding), 15px tabular numerals. */
  cluster: {
    side: 32,
    padX: 8,
    border: 2.5,
    /** box-shadow: 0 0 0 1.5px var(--gz-map-ink). */
    ring: 1.5,
    text: 15,
    /** The room useLayout promises a cluster: a 44 × 44 box about it. */
    taken: 22,
    /** The game-map default: pins nearer than this many screen px gather into one (game-map.tsx: cluster = 34). */
    distance: 34,
  },
  /** .gz-map__waypoint: a 32 × 40 flag, anchored 25% in from its left and 96% down from its top. */
  waypoint: { width: 32, height: 40, anchorX: -0.25, anchorY: -0.96 },
  /** .gz-map__player: a 34px arrow or icon, with the ring of gz-map-ping 10px out, 3px wide. */
  player: { side: 34, iconBorder: 3, iconFill: 0.76, ring: 10, ringBorder: 3 },
} as const;

/** The animations the marks of the board play. The march of a dashed route is MAP_ANIMATION's, and no pose carries it. */
export const MARK_ANIMATION = {
  /** .gz-map__player-ring: animation: gz-map-ping 2s ease-out infinite. */
  ping: "gz-map-ping 2s ease-out infinite",
} as const;

/** The animations the board's rules play. The march is a stroke's dash offset, which no pose of the kit carries. */
export const MAP_ANIMATION = {
  /** .gz-map__path[data-dashed]: animation: gz-map-march 1.2s linear infinite. */
  march: "gz-map-march 1.2s linear infinite",
} as const;

/**
 * The theme's reading, for the rules of the board: the custom properties the rule sets on its own element
 * (--gz-map-paper, --gz-map-halo, --gz-map-ink, --gz-map-route, --gz-map-fog) answered with the words MAP_LOOK keeps.
 */
export function mapRead(read: CssRead): CssRead {
  return withVars(read, {
    "--gz-map-paper": MAP_LOOK.paper,
    "--gz-map-halo": MAP_LOOK.halo,
    "--gz-map-ink": MAP_LOOK.ink,
    "--gz-map-route": MAP_LOOK.route,
    "--gz-map-fog": MAP_LOOK.fog,
  });
}

/** What a colour of the board is: a canvas fill, or the error that names the rule's words. */
function readColour(text: string, read: CssRead): string {
  const colour = cssColor(text, read);
  if (!colour) throw new Error(\`Goozz Spatial: "\${text}" cannot be read as a colour of the map board\`);
  return cssColorString(colour);
}

/** The board's own look, resolved once through the theme: what the painter paints with, and nothing else. */
export type MapLook = {
  paper: string;
  halo: string;
  ink: string;
  route: string;
  fog: string;
  name: string;
  /** The -webkit-text-stroke of a region name, read whole (cssTextStroke). */
  nameStroke: { width: number; color: string };
  /** A pin label's halo (-webkit-text-stroke 3.5px). */
  labelStroke: { width: number; color: string };
  /** The shadows and the colours of the player's arrow and the waypoint's flag. */
  flagShadow: string;
  playerShadow: string;
  playerFill: string;
  playerStroke: string;
  flagFill: string;
  flagStroke: string;
};

/** Reads the board's look from the theme: every word through MAP_LOOK, nothing retyped. */
export function mapLook(read: CssRead): MapLook {
  const own = mapRead(read);
  const stroke = cssTextStroke(MAP_LOOK.nameStroke, own);
  if (!stroke || !stroke.color) throw new Error(\`Goozz Spatial: "\${MAP_LOOK.nameStroke}" cannot be read as the stroke of a region name\`);
  const labelStroke = cssTextStroke(MAP_LOOK.labelStroke, own);
  if (!labelStroke || !labelStroke.color) throw new Error(\`Goozz Spatial: "\${MAP_LOOK.labelStroke}" cannot be read as the stroke of a pin label\`);
  return {
    paper: readColour(MAP_LOOK.paper, own),
    halo: readColour(MAP_LOOK.halo, own),
    ink: readColour(MAP_LOOK.ink, own),
    route: readColour(MAP_LOOK.route, own),
    fog: readColour(MAP_LOOK.fog, own),
    name: readColour(MAP_LOOK.name, own),
    nameStroke: { width: stroke.width, color: stroke.color },
    labelStroke: { width: labelStroke.width, color: labelStroke.color },
    flagShadow: readColour(MAP_LOOK.flagShadow, own),
    playerShadow: readColour(MAP_LOOK.playerShadow, own),
    playerFill: readColour(MAP_LOOK.playerFill, own),
    playerStroke: readColour(MAP_LOOK.playerStroke, own),
    flagFill: readColour(MAP_LOOK.flagFill, own),
    flagStroke: readColour(MAP_LOOK.flagStroke, own),
  };
}

/** The fill and the stroke of one region, of --rc: its own colour, or the primary the rule falls back to. */
export function mapRegionLook(read: CssRead, colour: string | undefined): { fill: string; stroke: string } {
  const own = withVars(mapRead(read), { "--rc": colour ?? MAP_LOOK.defaultRegionColour });
  return { fill: readColour(MAP_LOOK.regionFill, own), stroke: readColour(MAP_LOOK.regionStroke, own) };
}

/** The stroke of one route, of --pc: its own colour, or the red the rule falls back to. */
export function mapPathLook(read: CssRead, colour: string | undefined): string {
  return readColour(MAP_LOOK.pathStroke, withVars(mapRead(read), { "--pc": colour ?? MAP_LOOK.defaultPathColour }));
}

/** A box, in map units. */
type Box = { x0: number; y0: number; x1: number; y1: number };

const hits = (a: Box, b: Box) => a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0;

/** One region name the board shows, at its place in map units. */
export type MapRegionName = { id: string; at: MapPoint; text: string; fog: boolean };

/**
 * Which of the region names the board shows, as useLayout lays them out: an undiscovered region's locked name
 * always shows; the others show while the box they would take — their spaced capitals + 12, 26 tall, at the
 * board's \`unit\` design px to a map unit — touches nothing shown before them. \`taken\` is what the board has
 * already promised room to (the pins and the bubbles of the places, as \`mapMarkerLayout\` lays them out), and
 * every box here is in the board's own design px, as the 2D useLayout keeps them: the place turned by \`unit\`.
 */
export function mapRegionNames(
  regions: readonly MapRegionShape[],
  unit: number,
  measure: (text: string) => number,
  lockedName: string,
  taken: readonly Box[] = [],
): MapRegionName[] {
  const boxes = [...taken];
  const shown: MapRegionName[] = [];
  for (const region of regions) {
    const at = region.labelAt ?? mapCentroid(region.points);
    const fog = region.discovered === false;
    const text = (fog ? lockedName : region.name).toUpperCase();
    const width = measure(text) + text.length * MAP_BOARD.nameSize * MAP_BOARD.nameSpacing + MAP_BOARD.nameBoxPadX;
    const height = MAP_BOARD.nameBoxHeight;
    const box: Box = { x0: at[0] * unit - width / 2, y0: at[1] * unit - height / 2, x1: at[0] * unit + width / 2, y1: at[1] * unit + height / 2 };
    if (fog || !boxes.some((other) => hits(box, other))) {
      shown.push({ id: region.id, at, text, fog });
      boxes.push(box);
    }
  }
  return shown;
}

/* ------------------------------------------------------- what stands on the board */

/** The colour of a marker or a cluster, of --kc: its own, its kind's, or the primary the rule falls back to. */
export function mapMarkerColour(marker: { color?: string; kind?: string }, kinds?: Record<string, { color?: string }>): string {
  return marker.color ?? (marker.kind ? kinds?.[marker.kind]?.color : undefined) ?? MAP_LOOK.defaultRegionColour;
}

/** The icon a pin's disc or the sheet's chip draws: the marker's own, or its kind's (m.icon ?? kind?.icon, as the 2D component draws it); undefined where neither has one, or an image URL string the board cannot rasterise. */
export function mapMarkerIcon(marker: { icon?: ReactNode; kind?: string }, kinds?: Record<string, { icon?: ReactNode }>): ReactNode | undefined {
  return marker.icon ?? (marker.kind ? kinds?.[marker.kind]?.icon : undefined);
}

/** The disc of a pin, of --kc: 45% of it on the light paper. */
export function mapPinFill(read: CssRead, colour: string): string {
  return readColour(MAP_LOOK.pinFill, withVars(mapRead(read), { "--kc": colour }));
}

/**
 * Where the marks draw over one another, as the rule's z-index orders them (.gz-map__marker 1, .gz-map__player 2,
 * .gz-map__waypoint 3, a marker hovered 4, a marker chosen 5): the chosen pin and its label over the player and
 * every other pin, as they stand in 2D. At one step for all, the neighbour a pin's label ran under won by depth.
 */
export const MAP_LAYERS = { marker: 1, player: 2, waypoint: 3, hovered: 4, selected: 5 } as const;

/**
 * The line of a pin label as a text style writes it, a ratio of its own size: the rule sets 20px whatever the
 * size (.gz-map__label: line-height 20px; chosen, the label is 15px and keeps that line), and the kit's text
 * painter reads a ratio. Handed the 20 itself, it drew every label 270px down, past its own canvas: no label showed.
 */
export function mapLabelLineHeight(size: number): number {
  return MAP_MARK.label.lineHeight / size;
}

/** A colour the app brings (--kc, --rc or --pc: a CSS colour, or the var the rule names) as a canvas takes it. */
export function mapMarkColour(read: CssRead, text: string): string {
  return readColour(text, read);
}

/** A marker of the map, as the 2D component's MapMarker is (its display fields; the panel's are the 2D one's). */
export type MapMarkerLike = {
  id: string;
  x: number;
  y: number;
  label: string;
  kind?: string;
  color?: string;
  /** Overrides the kind's icon: the one <svg> the node renders (SpatialIcon rasterises it); an image URL is the 2D component's own, and no WebGL face draws one. */
  icon?: ReactNode;
  /** Picture at the top of the place sheet; an image URL of it is what the sheet draws (SpatialImage, cover). */
  image?: ReactNode;
  /** Second line in the place sheet, e.g. "Open 5–9 am"; a string of it is what the sheet reads. */
  subtitle?: ReactNode;
  /** The text under the place's own lines; a string of it is what the sheet reads. */
  description?: ReactNode;
  /** Higher wins when labels compete for space. Default 0. */
  priority?: number;
  /** A small disc on the pin, e.g. a quest that is ready. */
  alert?: boolean;
  /** On the map the player follows, a marker worth an arrow at the edge. It sorts beside an alert one. */
  tracked?: boolean;
  hidden?: boolean;
};

/** The pins one bubble gathers, at the average of their places (the 2D component's Cluster). */
export type MapMarkerCluster = { id: string; x: number; y: number; members: MapMarkerLike[] };

/** A box in map units, as the taken boxes of useLayout are. */
export type MapBox = Box;

/**
 * The markers the board shows, as the 2D component's useVisible picks them: not hidden, not of a hidden kind,
 * and not in an undiscovered region (mapRegionAt reads where each one stands).
 */
export function visibleMarkers<T extends MapMarkerLike>(
  markers: readonly T[] | undefined,
  regions: readonly MapRegionShape[] | undefined,
  hiddenKinds?: ReadonlySet<string>,
): T[] {
  const fogged = (regions ?? []).filter((region) => region.discovered === false);
  return (markers ?? []).filter(
    (marker) => !marker.hidden && !(marker.kind && hiddenKinds?.has(marker.kind)) && !(fogged.length && mapRegionAt(fogged, marker.x, marker.y)),
  );
}

export type MapMarkerLayout = {
  singles: MapMarkerLike[];
  clusters: MapMarkerCluster[];
  /** The side of the pin each shown label stands on; an absent marker's label is hidden until it is hovered. */
  labels: Map<string, "right" | "left">;
  /** Everything the layout promised room to, for the region names that come after the pins (mapRegionNames). */
  taken: MapBox[];
};

/**
 * Where the pins, the clusters and their labels stand, as the 2D component's useLayout lays them out, at
 * \`unit\` design px to a map unit: the chosen pin first, then by priority, by alert and by order; pins nearer
 * than \`cluster\` screen px gather into one bubble at the average of their places (the chosen pin never joins);
 * a label takes the side of its pin that touches nothing shown before it, and the chosen one always shows, on
 * the right; a name that would pass the right edge of the map (\`mapWidth\`) stands on the left. \`taken\` is what the board has already promised room to, in map units.
 */
export function mapMarkerLayout(
  markers: readonly MapMarkerLike[],
  unit: number,
  measure: (text: string) => number,
  selectedId: string | null,
  cluster: number,
  taken: readonly MapBox[] = [],
  mapWidth = Infinity,
): MapMarkerLayout {
  const order = markers
    .map((marker, i) => ({ marker, i }))
    .sort(
      (a, b) =>
        Number(b.marker.id === selectedId) - Number(a.marker.id === selectedId) ||
        (b.marker.priority ?? 0) - (a.marker.priority ?? 0) ||
        Number(!!b.marker.alert || !!b.marker.tracked) - Number(!!a.marker.alert || !!a.marker.tracked) ||
        a.i - b.i,
    )
    .map(({ marker }) => marker);

  const half = MAP_MARK.marker.side / 2;
  const singles: MapMarkerLike[] = [];
  const clusters: MapMarkerCluster[] = [];
  if (cluster > 0) {
    const groups: { x: number; y: number; members: MapMarkerLike[] }[] = [];
    for (const marker of order) {
      if (marker.id === selectedId) {
        groups.push({ x: marker.x, y: marker.y, members: [marker] });
        continue;
      }
      const g = groups.find((g) => g.members[0].id !== selectedId && Math.hypot((g.x - marker.x) * unit, (g.y - marker.y) * unit) < cluster);
      if (g) g.members.push(marker);
      else groups.push({ x: marker.x, y: marker.y, members: [marker] });
    }
    for (const g of groups) {
      if (g.members.length === 1) singles.push(g.members[0]);
      else {
        const x = g.members.reduce((s, m) => s + m.x, 0) / g.members.length;
        const y = g.members.reduce((s, m) => s + m.y, 0) / g.members.length;
        clusters.push({ id: \`cluster-\${g.members.map((m) => m.id).join("-")}\`, x, y, members: g.members });
      }
    }
  } else singles.push(...order);

  const boxes = [...taken];
  const ownOf = new Map<string, Box>();
  for (const marker of singles) {
    const own: Box = { x0: marker.x * unit - half, y0: marker.y * unit - half, x1: marker.x * unit + half, y1: marker.y * unit + half };
    ownOf.set(marker.id, own);
    boxes.push(own);
  }
  const room = MAP_MARK.cluster.taken;
  for (const c of clusters) boxes.push({ x0: c.x * unit - room, y0: c.y * unit - room, x1: c.x * unit + room, y1: c.y * unit + room });

  const labels = new Map<string, "right" | "left">();
  for (const marker of singles) {
    const width = measure(marker.label) + MAP_MARK.label.boxPadX;
    const height = MAP_MARK.label.boxHeight;
    const sy = marker.y * unit - height / 2;
    const own = ownOf.get(marker.id);
    const right: Box = { x0: marker.x * unit + half, y0: sy, x1: marker.x * unit + half + width, y1: sy + height };
    const left: Box = { x0: marker.x * unit - half - width, y0: sy, x1: marker.x * unit - half, y1: sy + height };
    const free = (b: Box) => !boxes.some((t) => t !== own && hits(b, t));
    const cut = right.x1 > mapWidth * unit && left.x0 >= 0;
    if (!cut && (marker.id === selectedId || free(right))) {
      labels.set(marker.id, "right");
      boxes.push(right);
    } else if (marker.id === selectedId || free(left)) {
      labels.set(marker.id, "left");
      boxes.push(left);
    }
  }
  return { singles, clusters, labels, taken: boxes };
}

/* ------------------------------------------------------- the sheet the map opens */

/** The lengths of the place panel (.gz-map__panel), each the one its rule writes. */
export const MAP_PANEL = {
  /** .gz-map__panel: 16px of padding round its rows, a 10px gap between them, min(320px, 46%) wide on a wide map. */
  padding: 16,
  gap: 10,
  width: 320,
  /** Half the board and 230px at most. The 2D sheet grows to min(58%, 300px); here that covers the places the board's own search lists. */
  maxShare: 0.5,
  maxHeight: 230,
  /** .gz-map__panel-image: 140px tall, over a 2.5px outline, on --gz-surface-sunken. */
  imageHeight: 140,
  imageBorder: 2.5,
  /** .gz-map__panel-head: a 46px chip of --kc (6px of padding, a 14px corner, a 2.5px outline, a 0 2.5px shadow), 12px from the title, 36px kept for the close button. */
  iconSide: 46,
  iconPad: 6,
  iconRadius: 14,
  iconBorder: 2.5,
  iconShadow: [0, 2.5] as const,
  headGap: 12,
  headRoom: 36,
  /** .gz-map__panel-title: 20px on a 1.2 line, the small of it 13.5px in --gz-text-muted. */
  titleSize: 20,
  titleLineHeight: 1.2,
  subtitleSize: 13.5,
  /** .gz-map__panel-sub: 14px. */
  subSize: 14,
  /** .gz-map__panel-desc: 14.5px on a 1.45 line, under a 2px dashed edge 10px above it. */
  descSize: 14.5,
  descLineHeight: 1.45,
  descEdge: 2,
  descGapTop: 10,
  /** .gz-map__panel-close: a 32px disc on a 2px outline, × 20px, 10px in from the right of the panel and 14px down. */
  closeSide: 32,
  closeBorder: 2,
  closeGlyph: 20,
  closeTop: 14,
  closeRight: 10,
  closeShadow: [0, 2] as const,
} as const;

/**
 * How tall the sheet a narrow map opens may grow, in design px. \`mapHeight\` is the board's own, border included.
 */
export function mapSheetHeight(mapHeight: number): number {
  return Math.min(mapHeight * MAP_PANEL.maxShare, MAP_PANEL.maxHeight);
}

/** The colours of the place panel, as its rule writes them (the face itself is the layer kind's). */
export const PANEL_LOOK = {
  /** .gz-map__panel: background: var(--gz-surface-top). */
  panelBackground: "var(--gz-surface-top)",
  /** .gz-map__panel-desc: border-top: 2px dashed color-mix(in srgb, var(--gz-outline) 25%, transparent). */
  descDivider: "color-mix(in srgb, var(--gz-outline) 25%, transparent)",
} as const;

/** The dashed edge above a place's description, read whole. */
export function mapPanelDivider(read: CssRead): string {
  return readColour(PANEL_LOOK.descDivider, read);
}

/* ---------- The view: a window onto the map (the 2D component's view arithmetic, copied) ---------- */

/** A view of the map: the centre in map units and the zoom, in design px of the board per map unit (1 = one map unit per px). */
export type MapView = { x: number; y: number; zoom: number };

/** The 2D component's zoom step: zoom in and out by this, and the + and - keys. */
export const MAP_ZOOM_STEP = 1.5;

/** The 2D component's focus zoom default: 1.8 × the fill zoom. */
export const MAP_FOCUS_SHARE = 1.8;

/** Copy of \`clamp\` in src/components/ui/game-map.tsx. */
export function mapClamp(v: number, a: number, b: number): number {
  return Math.min(b, Math.max(a, v));
}

/** The fill zoom: the zoom at which the map just covers a box of \`boxW\` by \`boxH\` (1 for an empty box). */
export function mapFillZoom(boxW: number, boxH: number, mapW: number, mapH: number): number {
  return boxW && boxH ? Math.max(boxW / mapW, boxH / mapH) : 1;
}

/** The zoom range of a view: from the fill zoom (or \`minZoom\`) to \`maxZoom\` (4 by default), never inverted. */
export function mapZoomRange(fill: number, minZoom?: number, maxZoom = 4): { minZ: number; maxZ: number } {
  const minZ = minZoom ?? fill;
  return { minZ, maxZ: Math.max(maxZoom, minZ) };
}

/** The focus zoom: \`focusZoom\`, or 1.8 × the fill zoom, clamped into the zoom range. */
export function mapFocusZoom(focusZoom: number | undefined, fill: number, minZ: number, maxZ: number): number {
  return mapClamp(focusZoom ?? fill * MAP_FOCUS_SHARE, minZ, maxZ);
}

/**
 * Copy of \`clampView\` in src/components/ui/game-map.tsx with no panel padding: the zoom is clamped into its range,
 * and the centre so that the box does not leave the map (a map smaller than the box is centred on its middle).
 */
export function mapClampView(v: MapView, box: { w: number; h: number }, map: { w: number; h: number }, minZ: number, maxZ: number): MapView {
  const z = mapClamp(v.zoom, minZ, maxZ);
  const axis = (c: number, size: number, map1: number) => {
    const lo = size / 2 / z;
    const hi = map1 - size / 2 / z;
    return lo > hi ? (lo + hi) / 2 : mapClamp(c, lo, hi);
  };
  return { x: axis(v.x, box.w, map.w), y: axis(v.y, box.h, map.h), zoom: z };
}

/**
 * Copy of \`zoomAt\` in src/components/ui/game-map.tsx: the zoom changes about the screen point (px, py), so the map
 * point under it stays under it; the result is clamped as the view is.
 */
export function mapZoomAt(v: MapView, zoom: number, px: number, py: number, box: { w: number; h: number }, map: { w: number; h: number }, minZ: number, maxZ: number): MapView {
  const z2 = mapClamp(zoom, minZ, maxZ);
  const wx = v.x + (px - box.w / 2) / v.zoom;
  const wy = v.y + (py - box.h / 2) / v.zoom;
  return mapClampView({ x: wx - (px - box.w / 2) / z2, y: wy - (py - box.h / 2) / z2, zoom: z2 }, box, map, minZ, maxZ);
}

/**
 * Copy of \`findMe\` in src/components/ui/game-map.tsx: with a player, centre on it at the larger of the view's zoom and
 * the focus zoom; without one, show the whole map at the fill zoom.
 */
export function mapFindMe(player: { x: number; y: number } | null | undefined, view: MapView, focZ: number, fill: number, map: { w: number; h: number }): MapView {
  return player ? { x: player.x, y: player.y, zoom: Math.max(view.zoom, focZ) } : { x: map.w / 2, y: map.h / 2, zoom: fill };
}

/** Where the map's origin (its point (0, 0)) stands in the box, in design px, for a view: the centre of the box is the view's centre. */
export function mapOrigin(v: MapView, box: { w: number; h: number }): { x: number; y: number } {
  return { x: box.w / 2 - v.x * v.zoom, y: box.h / 2 - v.y * v.zoom };
}

/**
 * The zoom factor a wheel asks for, as game-map.tsx takes it: e^(-deltaY × 0.0018) for a wheel in px. A wheel in lines
 * (deltaMode 1) is 16 px a line, so one notch zooms about as far in either case.
 */
export function mapWheelFactor(deltaY: number, deltaMode = 0): number {
  return Math.exp(-(deltaMode === 1 ? deltaY * 16 : deltaY) * 0.0018);
}

/**
 * A drag of (dx, dy) design px on the board, from the view it started at: the map moves with the pointer, so the
 * centre moves the other way by the drag over the zoom. Clamped as the view is.
 */
export function mapPanView(start: MapView, dx: number, dy: number, box: { w: number; h: number }, map: { w: number; h: number }, minZ: number, maxZ: number): MapView {
  return mapClampView({ x: start.x - dx / start.zoom, y: start.y - dy / start.zoom, zoom: start.zoom }, box, map, minZ, maxZ);
}

/**
 * The view that brings a chosen pin above the place sheet: when the pin's anchor stands in the band the sheet covers
 * (below \`box.h - sheetH - margin\`), the centre moves so the anchor stands in the middle of the free band. A pin
 * already clear of the sheet keeps the view it has.
 */
export function mapRevealView(v: MapView, at: { x: number; y: number }, box: { w: number; h: number }, sheetH: number, map: { w: number; h: number }, minZ: number, maxZ: number, margin = 12): MapView {
  const free = box.h - sheetH;
  const anchorY = box.h / 2 + (at.y - v.y) * v.zoom;
  if (anchorY <= free - margin) return v;
  const wantY = free / 2;
  return mapClampView({ x: v.x, y: at.y - (wantY - box.h / 2) / v.zoom, zoom: v.zoom }, box, map, minZ, maxZ);
}
`;export{e as default};