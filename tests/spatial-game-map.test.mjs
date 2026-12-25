// The kit's map board (game-map-state.ts, game-map-paint.ts, map-path.ts) held against the rule that draws it
// (.gz-map and everything under it, in components.css and glass.css) and the 2D component that fills it
// (src/components/ui/game-map.tsx): the board's numbers, the colours of the regions, the routes and the blanks, the
// names and their halo, and what the painter paints with all of it.
// Run: pnpm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { cssColor, cssColorString, cssTextStroke } from "../src/spatial/css.ts";
import { glass, kitPlays, plastic, theme } from "./kit-css.mjs";
import { spatialPoseAt } from "../src/spatial/material.ts";
import { paintCloseDisc, paintCluster, paintFlag, paintLabel, paintMapBoard, paintPanelIcon, paintPin, paintPlayerArrow, paintRing } from "../src/spatial/game-map-paint.ts";
import { pinLabelBox } from "../src/spatial/game-map-paint.ts";
import { mapCentroid, mapRegionAt, MAP_SHAPES } from "../src/spatial/map-path.ts";
import { ICON_DATA } from "../packages/goozz-ui-icons/src/data/index.ts";
import { MAP_ANIMATION, MAP_BOARD, MAP_LAYERS, MAP_LOOK, MAP_MARK, MAP_PANEL, MARK_ANIMATION, PANEL_LOOK, mapLabelLineHeight, mapSheetHeight, mapLook, mapPathLook, mapPinFill, mapRead, mapRegionLook, mapRegionNames, mapMarkerIcon, mapMarkerLayout, mapPanelDivider, visibleMarkers } from "../src/spatial/game-map-state.ts";
import { SPATIAL_DEFAULT_PALETTE as palette, SPATIAL_TOKEN_DEFAULTS as tokens } from "../src/spatial/tokens.ts";
import { LAYER_RULE } from "../src/spatial/layer-rule.ts";
import { mirrorMarks } from "../src/spatial/mirror-state.ts";

// The canvas reads a path's `d` itself; under node there is no Path2D, so one is stood in that keeps the string.
globalThis.Path2D ??= class {
  constructor(d) { this.d = d; }
};

const source = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const map = source("../src/components/ui/game-map.tsx");

/** A canvas context that records every call made on it and every property put on it. */
function recorder() {
  const calls = [];
  const ctx = new Proxy(
    {},
    {
      get: (_, key) => (...args) => {
        calls.push([key, ...args]);
        return key === "createLinearGradient" || key === "createRadialGradient" ? { addColorStop: (at, color) => calls.push(["stop", at, color]) } : undefined;
      },
      has: () => true,
      set: (_, key, value) => {
        calls.push([`= ${String(key)}`, value]);
        return true;
      },
    },
  );
  return { ctx, calls };
}

/** The board the painter is exercised with: one region, one solid route, one dashed one, one blank, two names. */
const board = (over = {}) => ({
  box: { x: 6, y: 6, w: 600, h: 400 },
  radius: 26,
  paper: "#e6d7b3",
  background: null,
  unit: 2,
  regions: [{ points: [[0, 0], [200, 0], [200, 100]], fill: "rgba(233, 162, 59, 0.07)", stroke: "rgba(51, 36, 26, 0.45)" }],
  paths: [
    { points: [[0, 200], [100, 200]], colour: "#b3261e", width: 4, dashed: false },
    { points: [[0, 300], [100, 300]], colour: "#2f5d73", width: 4, dashed: true },
  ],
  fog: [{ points: [[300, 0], [500, 0], [500, 100], [300, 100]] }],
  fogColour: "#d3c198",
  names: [
    { id: "village", at: [100, 50], text: "VILLAGE", fog: false },
    { id: "grove", at: [400, 50], text: "???", fog: true },
  ],
  name: {
    size: 18,
    weight: tokens.font.weightRegular,
    lineHeight: tokens.font.lineHeight,
    family: tokens.font.family,
    colour: "rgba(51, 36, 26, 0.85)",
    stroke: { width: 3, color: "rgba(243, 232, 205, 0.7)" },
    spacing: 0.2,
  },
  ...over,
});

test("the board is the sheet its rule draws, in its own colours whatever the palette and the material", () => {
  plastic.declares(
    ".gz-map",
    "border: 3px solid var(--gz-map-ink)",
    "border-radius: var(--gz-radius-lg)",
    "background: var(--gz-map-paper)",
    "box-shadow: 0 5px 0 var(--gz-map-ink), 0 12px 18px -8px var(--gz-contact)",
    "font-family: var(--gz-font-family)",
    "min-height: 160px",
  );
  for (const name of ["paper", "halo", "ink", "route", "fog"]) {
    assert.equal(plastic.declaration(".gz-map", `--gz-map-${name}`), MAP_LOOK[name], `--gz-map-${name} is kept as its rule writes it`);
    assert.equal(mapLook(theme)[name], MAP_LOOK[name], "and is a colour of its own: no palette and no material turns it");
  }
  assert.deepEqual([MAP_BOARD.border, MAP_BOARD.depth], [3, 5], "3px of ink, standing 5px off it");
  glass.declares(".gz-map", "box-shadow: 0 18px 36px -16px rgb(0 0 0 / 0.4)");
});

test("the regions, the routes and the blanks are drawn as their rules draw them", () => {
  plastic.declares(
    ".gz-map__region",
    "fill: color-mix(in srgb, var(--rc) 7%, transparent)",
    "stroke: color-mix(in srgb, var(--gz-map-ink) 45%, transparent)",
    "stroke-width: 2px",
    "stroke-dasharray: 2 7",
    "vector-effect: non-scaling-stroke",
  );
  plastic.declares(".gz-map__path", "stroke: var(--pc)", "stroke-width: var(--pw)", "stroke-linecap: round", "stroke-linejoin: round", "vector-effect: non-scaling-stroke");
  plastic.declares(".gz-map__path[data-dashed]", "stroke-dasharray: 2 12", "stroke-width: calc(var(--pw) + 1px)", "animation: gz-map-march 1.2s linear infinite");
  plastic.declares(".gz-map__fog", "fill: var(--gz-map-fog)", "stroke: var(--gz-map-fog)", "stroke-width: 10px", "filter: blur(5px)");
  assert.equal(plastic.declaration(".gz-map__region", "fill"), MAP_LOOK.regionFill);
  assert.equal(plastic.declaration(".gz-map__region", "stroke"), MAP_LOOK.regionStroke);
  assert.equal(plastic.declaration(".gz-map__path", "stroke"), MAP_LOOK.pathStroke);
  assert.deepEqual(
    [MAP_BOARD.regionStrokeWidth, [...MAP_BOARD.regionDash], MAP_BOARD.pathWidth, [...MAP_BOARD.pathDash], MAP_BOARD.pathDashWidth, MAP_BOARD.fogStrokeWidth, MAP_BOARD.fogBlur],
    [2, [2, 7], 4, [2, 12], 1, 10, 5],
  );
  // A route without a width of its own is 4 screen px wide, as the 2D component fills --pw.
  assert.ok(map.includes("width?: number;") && map.includes("p.width ?? 4"), "the 2D component defaults a route to 4px");
});

test("a region name is the wide capitals its rule sets, an undiscovered one the same", () => {
  plastic.declares(
    ".gz-map__region-name",
    "font-size: 18px",
    "letter-spacing: 0.2em",
    "text-transform: uppercase",
  );
  assert.deepEqual([MAP_BOARD.nameSize, MAP_BOARD.nameSpacing], [18, 0.2]);
  assert.ok(map.includes("const REGION_PX = 18, REGION_SPACING = 0.2;") || (map.includes("REGION_PX = 18") && map.includes("REGION_SPACING = 0.2")), "the 2D layout measures the same letters");
  assert.equal(plastic.declaration(".gz-map__region-name", "color"), MAP_LOOK.name);
  assert.equal(plastic.declaration(".gz-map__region-name", "-webkit-text-stroke"), MAP_LOOK.nameStroke);
  const own = mapRead(theme);
  const look = mapLook(theme);
  assert.deepEqual(look.nameStroke, cssTextStroke(MAP_LOOK.nameStroke, own));
  assert.equal(look.nameStroke.width, 3);
  assert.equal(look.nameStroke.color, "rgba(243, 232, 205, 0.7)", "3px of the halo at 70%");
});

test("the reads of the path data are the reads the 2D component makes", () => {
  // The centroid, as the 2D component's own is: the average of the points.
  assert.ok(map.includes("return [pts.reduce((s, p) => s + p[0], 0) / n, pts.reduce((s, p) => s + p[1], 0) / n];"), "the 2D centroid is the average of the points");
  assert.deepEqual(mapCentroid([[10, 20], [30, 40]]), [20, 30]);
  assert.deepEqual(mapCentroid([]), [0, 0], "the average of nothing stands at the origin, as dividing by zero points does there");
});

test("the board's look resolves through the theme, or names what it cannot read", () => {
  const look = mapLook(theme);
  assert.equal(look.paper, "#e6d7b3", "the sheet is the rule's own");
  assert.equal(look.name, "rgba(51, 36, 26, 0.85)", "the names are its ink at 85%");
  // What the reading cannot answer for is named, never guessed.
  assert.throws(() => mapLook(() => undefined), /cannot be read/);

  // --rc and --pc: a region or a route of its own colour, or the fallback the rule names.
  const region = mapRegionLook(theme, "#e9a23b");
  const withRegion = (read, colour) => (name) => (name === "--rc" ? colour : mapRead(read)(name));
  assert.equal(region.fill, cssColorString(cssColor(MAP_LOOK.regionFill, withRegion(theme, "#e9a23b"))));
  assert.equal(region.stroke, cssColorString(cssColor(MAP_LOOK.regionStroke, withRegion(theme, "#e9a23b"))));
  const fallback = mapRegionLook(theme, undefined);
  assert.equal(fallback.fill, cssColorString(cssColor(MAP_LOOK.regionFill, withRegion(theme, "var(--gz-primary)"))), "a region without a colour is the primary at its share");
  const pathOf = (colour) => mapPathLook(theme, colour);
  const withPath = (read, colour) => (name) => (name === "--pc" ? colour : mapRead(read)(name));
  assert.equal(pathOf("#6fb0d6"), cssColorString(cssColor("var(--pc)", withPath(theme, "#6fb0d6"))));
  assert.equal(pathOf(undefined), MAP_LOOK.route, "a route without a colour is the red of the sheet");
});

test("a name shows while the box it would take is free, and an undiscovered one always shows", () => {
  // The layout of useLayout: a name's box is the spaced width of its capitals + 12, 26 tall, centred on its place.
  assert.ok(map.includes("const w = textWidth(text, REGION_PX, family) + text.length * REGION_PX * REGION_SPACING + 12, h = 26;"), "the 2D layout takes a box of the capitals' spaced width + 12, 26 tall");
  const measure = (text) => text.length * 10;
  const regions = [
    { id: "a", name: "Village", points: [[0, 0]], labelAt: [100, 100] },
    { id: "b", name: "Market", points: [[90, 95]] },
    { id: "c", name: "Paddies", points: [[400, 400]], labelAt: [400, 400] },
    { id: "d", name: "Grove", points: [[100, 100]], discovered: false },
  ];
  // Unit 1: "VILLAGE" takes 107 × 26 about (100, 100); "Market"'s centroid (90, 95) sits inside it, so it hides;
  // "Paddies" is free; the locked name of "Grove" shows whatever it touches.
  const shown = mapRegionNames(regions, 1, measure, "???");
  assert.deepEqual(
    shown.map((name) => name.id),
    ["a", "c", "d"],
  );
  assert.deepEqual(shown.find((name) => name.id === "d"), { id: "d", at: [100, 100], text: "???", fog: true }, "the blank is named with lockedName and marked as one");
  assert.deepEqual(shown.find((name) => name.id === "a").at, [100, 100], "labelAt stands where the region puts it");
  // At two design px to a unit the boxes cover half the map: "Market" still hides inside "Village", "Paddies"
  // at (400, 400) is still free, and a lifted region — moved to room of its own — is named with its own name again.
  const wide = mapRegionNames(regions.map((r) => (r.id === "d" ? { ...r, discovered: true, labelAt: [400, 200] } : r)), 2, measure, "???");
  assert.deepEqual(
    wide.map((name) => name.id),
    ["a", "c", "d"],
  );
  assert.deepEqual(wide.find((name) => name.id === "d").text, "GROVE", "a discovered region is named with its own name");
  // The room already promised to the pins keeps a name out, as the 2D taken boxes do.
  const busy = mapRegionNames(regions.slice(2), 1, measure, "???", [{ x0: 390, y0: 390, x1: 410, y1: 410 }]);
  assert.deepEqual(
    busy.map((name) => name.id),
    ["d"],
  );
  // At two design px to a unit the boxes are in board px, as the pins' boxes are (mapMarkerLayout): "Village"
  // at (100, 100) takes 164 x 26 about (200, 200), and a pin's box over that place keeps its name out.
  const busyBoard = mapRegionNames([{ id: "a", name: "Village", points: [[0, 0]], labelAt: [100, 100] }], 2, measure, "???", [{ x0: 190, y0: 190, x1: 210, y1: 210 }]);
  assert.deepEqual(busyBoard, [], "a name gives way to a pin whose box, in board px, touches the one it would take");
  const clearBoard = mapRegionNames([{ id: "a", name: "Village", points: [[0, 0]], labelAt: [100, 100] }], 2, measure, "???", [{ x0: 90, y0: 90, x1: 110, y1: 110 }]);
  assert.deepEqual(clearBoard.map((name) => name.id), ["a"], "and a box the place would only touch in map units keeps nothing out");
  // The touch test is the 2D component's own: a box that ends where the next begins is no hit.
  const edge = mapRegionNames([{ id: "far", name: "Far", points: [[0, 0]], labelAt: [100, 100] }], 1, measure, "???", [{ x0: 59, y0: 113, x1: 141, y1: 139 }]);
  assert.deepEqual(edge.map((name) => name.id), ["far"], "edges touching are no hit");
});

test("the painter paints the rule: the sheet, the regions, the routes", () => {
  const { ctx, calls } = recorder();
  paintMapBoard(ctx, 2, board());
  // Clipped to the inner box first (the 2D viewport's overflow: hidden), then the paper over all of it.
  assert.deepEqual(calls[0], ["save"]);
  assert.ok(calls.slice(0, 10).some(([call]) => call === "clip"), "the board is clipped to its inner box");
  assert.deepEqual(calls.find(([call]) => call === "fillRect"), ["fillRect", 6, 6, 600, 400], "the paper fills the inner box");
  assert.deepEqual(calls.find(([call]) => call === "= fillStyle"), ["= fillStyle", "#e6d7b3"]);
  const set = (key, value) => calls.some(([call, v]) => call === `= ${key}` && v === value);
  const dashed = (dash) => calls.some(([call, value]) => call === "setLineDash" && String(value) === String(dash));

  // .gz-map__region: the fill, then the 2px stroke dotted 2 and 7, at 2 canvas px to a design px.
  assert.ok(set("fillStyle", "rgba(233, 162, 59, 0.07)"), "the region takes its fill");
  assert.ok(set("strokeStyle", "rgba(51, 36, 26, 0.45)"), "and its ink");
  assert.deepEqual(calls.find(([call]) => call === "= lineWidth"), ["= lineWidth", 4], "2px at 2 canvas px to one");
  assert.ok(dashed([4, 14]), "the outline is dotted 2 and 7");
  assert.ok(dashed([]), "and the dash is taken back off");

  // .gz-map__path: the dashed one 1px wider.
  assert.ok(set("strokeStyle", "#b3261e") && set("lineWidth", 8), "a solid route takes --pc, 4px wide");
  assert.ok(set("strokeStyle", "#2f5d73") && set("lineWidth", 10), "the dashed route is 5px (4 + 1)");
  assert.ok(dashed([4, 24]), "dashed 2 and 12");
});

test("an undiscovered region is left blank: one colour, its edge blurred in map units", () => {
  const { ctx, calls } = recorder();
  paintMapBoard(ctx, 2, board());
  const at = calls.findIndex(([call, value]) => call === "= filter" && value === "blur(10px)");
  assert.ok(at > 0, "5 map units of blur at 2 canvas px to one");
  const blank = calls.slice(at, calls.findIndex(([call], i) => i > at && call === "restore"));
  assert.ok(blank.some(([call, value]) => call === "= fillStyle" && value === "#d3c198") && blank.some(([call, value]) => call === "= strokeStyle" && value === "#d3c198"), "its fill and its stroke are --gz-map-fog");
  assert.ok(blank.some(([call, value]) => call === "= lineWidth" && value === 20), "the stroke is 10 map units wide");
  assert.ok(blank.some(([call]) => call === "fill") && blank.some(([call]) => call === "stroke"));
});

test("the names are the haloed capitals their rule sets", () => {
  const { ctx, calls } = recorder();
  paintMapBoard(ctx, 2, board());
  const set = (key, value) => calls.some(([call, v]) => call === `= ${key}` && v === value);
  assert.ok(set("strokeStyle", "rgba(243, 232, 205, 0.7)") && set("lineWidth", 6), "the stroke is 3px of the halo at 2 canvas px to one");
  assert.ok(set("fillStyle", "rgba(51, 36, 26, 0.85)"), "the letters take the rule's ink");
  assert.ok(set("letterSpacing", "7.2px"), "0.2em of 18px at 2 canvas px to one");
  assert.deepEqual(calls.filter(([call]) => call === "fillText").map(([, text]) => text), ["VILLAGE", "???"]);
});

test("a name stands at its place on the map wherever the view has panned", () => {
  const at = (origin) => {
    const { ctx, calls } = recorder();
    paintMapBoard(ctx, 2, board({ origin }));
    const [, , x, y] = calls.find(([call]) => call === "fillText");
    return [x, y];
  };
  const [x, y] = at({ x: 6, y: 6 });
  assert.deepEqual(at({ x: 106, y: -44 }), [x + 100, y - 50]);
});

test("the march of a dashed route is named: a stroke's dash offset, which no pose of the kit carries", () => {
  // The rule's own animation, read the way a component would read it.
  const march = kitPlays(MAP_ANIMATION.march);
  assert.deepEqual(march.unsupported, ["stroke-dashoffset: -28"], "what the pose cannot carry is named, never dropped in silence");
  assert.equal(march.durationMs, 1200);
  // The dashed route draws its dashes where the rule starts them; nothing in the board asks for an animation.
  const spatial = source("../src/spatial/components/spatial-game-map.tsx");
  assert.ok(!/\buseKitAnimation\(|\bkitAnimation\(/.test(spatial), "the board reads no shorthand but the state module's");
});

test("the board is a page of the Game kit, assembled from the rule tables and the painter", () => {
  const spatial = source("../src/spatial/components/spatial-game-map.tsx");
  // The block is the surface's, the shapes the painter's: the component assembles and decides no look of its own.
  assert.ok(spatial.includes("<SpatialSurface"), "the board is a SpatialSurface of the foundation");
  assert.ok(spatial.includes("paintMapBoard(ctx, k, {"), "the shapes are painted by the board painter");
  assert.ok(spatial.includes("mapRegionNames(regions ?? [], unit, measure, lockedName, layout.taken)"), "the names are laid out by the state module, after the pins have taken their room");
  assert.ok(spatial.includes("useSpatialImage(background ?? \"\")"), "the background art is the image the foundation loads");
  // The page says where the board stands among the pages of the docs, as the 2D one does in the World section.
  const entry = source("../src/docs/entries/spatial-game-map.ts");
  assert.ok(entry.includes('section: "Game kit"'), "the map board is a Game kit page");
  assert.ok(entry.includes("gz-map-march"), "the page names the march the poses cannot carry");
});

/* ------------------------------------------------- what stands on the board */

test("a pin and its alert are drawn as their rules draw them", () => {
  plastic.declares(".gz-map__marker", "width: 30px", "height: 30px", "transform: scale(calc(var(--ps, 1) / var(--z))) rotate(var(--cr, 0deg)) translate(-50%, -50%)");
  plastic.declares(
    ".gz-map__pin",
    "inset: 0",
    "border: 2.5px solid var(--gz-map-ink)",
    "border-radius: 50%",
    "background: color-mix(in srgb, var(--kc) 45%, var(--gz-map-halo))",
    "box-shadow: 0 0 0 1.5px var(--gz-map-halo)",
    "transition: scale var(--gz-motion-base) var(--gz-motion-ease-bounce)",
  );
  plastic.declares(".gz-map__pin-icon", "inset: 2px");
  plastic.declares(".gz-map__alert", "right: -5px", "top: -5px", "width: 12px", "height: 12px", "border: 2px solid var(--gz-map-halo)", "border-radius: 50%", "background: var(--gz-map-route)");
  plastic.declares(".gz-map__marker:hover .gz-map__pin", "scale: 1.15");
  plastic.declares(".gz-map__marker:focus-visible .gz-map__pin", "scale: 1.15", "outline: 2px solid var(--gz-map-ink)", "outline-offset: 2px");
  plastic.declares(".gz-map__marker[data-selected] .gz-map__pin", "scale: 1.35", "box-shadow: 0 0 0 3px var(--gz-map-route)");
  const mark = MAP_MARK.marker;
  assert.deepEqual([mark.side, mark.border, mark.iconInset, mark.halo, mark.hoverScale, mark.selectScale, mark.selectRing, mark.focusRing, mark.focusOffset], [30, 2.5, 2, 1.5, 1.15, 1.35, 3, 2, 2]);
  assert.deepEqual([[...mark.alertAt], mark.alert, mark.alertBorder], [[-2.5, -2.5], 12, 2]);
  assert.ok(map.includes("PIN = 30"), "the 2D layout keeps the same room for a pin");
  assert.equal(plastic.declaration(".gz-map__pin", "background"), MAP_LOOK.pinFill);
  const own = mapRead(theme);
  assert.equal(mapPinFill(theme, "#e9a23b"), cssColorString(cssColor(MAP_LOOK.pinFill, (name) => (name === "--kc" ? "#e9a23b" : own(name)))));
  // The scale moves on the rule's own transition: base, on ease-bounce.
  assert.deepEqual([tokens.motion.base, tokens.motion.easeBounce], [220, [0.34, 1.56, 0.64, 1]]);
});

test("a label stands beside its pin as its rule writes it, and is set on ink when it rises on hover", () => {
  plastic.declares(".gz-map__label", "top: 5px", "padding: 0 3px", "font-size: 13.5px", "line-height: 20px", "color: var(--gz-map-ink)", "-webkit-text-stroke: 3.5px var(--gz-map-halo)");
  plastic.declares(".gz-map__label[data-side=\"right\"]", "left: 100%");
  plastic.declares(".gz-map__label[data-side=\"left\"]", "right: 100%");
  for (const on of [":hover", ":focus-visible"]) {
    plastic.declares(`.gz-map__marker${on} .gz-map__label[data-hidden]`, "padding: 0 8px", "background: var(--gz-map-ink)", "color: var(--gz-map-halo)", "-webkit-text-stroke: 0");
  }
  plastic.declares(".gz-map__marker[data-selected] .gz-map__label", "margin: 0 6px", "font-size: 15px");
  const label = MAP_MARK.label;
  assert.deepEqual([label.size, label.lineHeight, label.padX, label.top, label.selectedSize, label.selectedGap, label.boxPadX, label.boxHeight, label.hoverPadX], [13.5, 20, 3, 5, 15, 6, 6, 20, 8]);
  assert.equal((MAP_MARK.marker.side - label.lineHeight) / 2, label.top, "centred on its pin");
  assert.deepEqual(mapLook(theme).labelStroke, { width: 3.5, color: MAP_LOOK.halo });
});

test("a pin label's letters are painted inside its own box, at both its sizes, plain and in its pill", () => {
  // The rule sets the label's line in px (line-height: 20px), and the kit's text painter reads a ratio of the size.
  // Handed the 20, it drew every label 270px down, past its own canvas: read from the canvas calls in the scene,
  // "Lantern festival" at y 657 on a canvas 192 tall, and no label showed on the board.
  const stroke = mapLook(theme).labelStroke;
  for (const size of [MAP_MARK.label.size, MAP_MARK.label.selectedSize]) {
    const style = { size, weight: tokens.font.weightRegular, lineHeight: mapLabelLineHeight(size), family: tokens.font.family };
    assert.equal(style.lineHeight * size, MAP_MARK.label.lineHeight, "the line is the rule's 20px whatever the size");
    for (const pill of [false, true]) {
      const room = pill ? MAP_MARK.label.hoverPadX : stroke.width / 2 + 1;
      const info = pinLabelBox("Lantern festival", style, pill, pill ? null : stroke, MAP_MARK.label.hoverPadX);
      assert.equal(info.height, MAP_MARK.label.lineHeight + 2 * room, "the box is the line and what is drawn round it");
      const painted = recorder();
      const k = 4;
      paintLabel(painted.ctx, {
        box: info.block,
        colour: "#71442d",
        stroke: pill ? null : stroke,
        size,
        weight: style.weight,
        lineHeight: style.lineHeight,
        family: style.family,
        pill: pill ? { background: MAP_LOOK.ink, padX: MAP_MARK.label.hoverPadX } : null,
        scale: k,
      });
      const letters = painted.calls.filter(([call]) => call === "fillText" || call === "strokeText");
      assert.ok(letters.length > 0, `${size}px, ${pill ? "pill" : "plain"}: letters are drawn`);
      for (const [, text, x, y] of letters) {
        assert.ok(y - (MAP_MARK.label.lineHeight * k) / 2 >= 0 && y + (MAP_MARK.label.lineHeight * k) / 2 <= info.height * k + 1e-6, `${size}px, ${pill ? "pill" : "plain"}: "${text}" at y ${y} is inside a canvas ${info.height * k} tall`);
        assert.ok(x >= 0 && x + info.block.width * k <= info.width * k + 1e-6, `${size}px, ${pill ? "pill" : "plain"}: "${text}" ends inside a canvas ${info.width * k} wide`);
      }
    }
  }
});

test("the marks draw over one another as the rule's z-index orders them: a chosen pin and its label over the player and every other pin", () => {
  // .gz-map__marker, .gz-map__cluster, .gz-map__waypoint: one rule, at 1, for the three.
  plastic.declares(".gz-map__cluster", "z-index: 1");
  plastic.declares(".gz-map__marker:hover", "z-index: 4");
  plastic.declares(".gz-map__marker[data-selected]", "z-index: 5");
  plastic.declares(".gz-map__player", "z-index: 2");
  plastic.declares(".gz-map__waypoint", "z-index: 3");
  assert.deepEqual(MAP_LAYERS, { marker: 1, player: 2, waypoint: 3, hovered: 4, selected: 5 });
  const spatial = source("../src/spatial/components/spatial-game-map.tsx");
  // Each a step above the board's face. At one step for every mark, a neighbour the label ran under won by depth,
  // and the player's disc covered the chosen pin.
  assert.ok(
    spatial.includes('const drawOrder = order + 1 + (selected ? MAP_LAYERS.selected : state.phase === "hovered" ? MAP_LAYERS.hovered : MAP_LAYERS.marker);'),
    "a pin's step is its rule's z-index",
  );
  assert.ok(spatial.includes("paint={paint} z={SPATIAL_PLANE_GAP} renderOrder={drawOrder} />"), "the pin is painted at it");
  assert.ok(spatial.includes('<SpatialIcon icon={icon} size={size} at={{ x: 0, y: 0 }} lift={2} renderOrder={drawOrder} />'), "and so is its icon");
  assert.ok(spatial.includes("look={look} drawOrder={drawOrder + LABEL_ORDER} covers={covers} />") && spatial.includes("const LABEL_ORDER = 0.5;"), "its label half a step higher: over the pin it is lifted with, as a DOM draws it");
  assert.ok(spatial.includes("const playerOrder = order + 1 + MAP_LAYERS.player;") && (spatial.match(/renderOrder=\{playerOrder\}/g) ?? []).length === 3, "the player's disc, its icon and its ring at the player's");
  assert.ok(spatial.includes("renderOrder={order + 1 + MAP_LAYERS.waypoint}"), "the flag of a waypoint at its own");
  // A bubble stands where its pins gathered. Its paint unplaced in the group, it drew at the centre of the board,
  // wherever its pins were (read in the scene: at (0, 0) of the board, its box 0.2 m away).
  assert.ok(
    spatial.includes(
      "<group position={frame.place({ x: cluster.x * unit - width / 2, y: cluster.y * unit - mark.side / 2, width, height: mark.side })}>\n        <SpatialPaint size={{ width: width + 2 * margin, height: mark.side + 2 * margin }} paint={paint}",
    ),
    "the bubble's paint is placed at the box of the 2D button",
  );
});

test("a pin's icon stands at the pin's centre, in the pin group's own frame", () => {
  const spatial = source("../src/spatial/components/spatial-game-map.tsx");
  // .gz-map__pin-icon: inset 2px, inside the 2.5px border.
  assert.ok(spatial.includes("size={mark.side - 2 * (mark.border + mark.iconInset)}"), "the icon keeps the rule's inset of the 30px pin");
  // The icon mounts in the group the board already placed at the pin's centre, so its frame is design px about
  // that origin, as the player's icon takes the turned player group's own frame. Offsetting about
  // frame.place(centre) as well paid the group's place twice and threw the icon to the face's top-left corner.
  assert.ok(!spatial.includes("offsetFrame("), "no icon's frame is offset about a place its group already stands at");
  assert.ok(spatial.includes("const about = localFrame(frame, { x: 0, y: 0 });"), "the pin's icon takes the pin group's own frame, as the player's icon does");
});

test("a pin and the sheet's chip draw the kind's icon where the marker has none", () => {
  // The 2D component draws m.icon ?? kind?.icon on the pin, in the search results and on the panel head.
  assert.ok(map.includes("icon={m.icon ?? kind?.icon}"), "the 2D pin takes the kind's icon where the marker has none");
  assert.ok(map.includes('icon={selected.icon ?? kindOf(selected)?.icon}'), "the 2D panel head does the same");
  // The kinds are the colour and the icon of each: a pin of a kind that brings an icon draws it where its
  // marker brings none, and the marker's own wins where it brings one.
  const own = { own: true };
  const lantern = { lantern: true };
  const kinds = { quest: { icon: lantern } };
  assert.equal(mapMarkerIcon({ icon: own, kind: "quest" }, kinds), own, "the marker's own icon wins");
  assert.equal(mapMarkerIcon({ kind: "quest" }, kinds), lantern, "the kind's icon stands in where the marker brings none");
  assert.equal(mapMarkerIcon({ kind: "nope" }, kinds), undefined, "no kind of that name draws nothing, as the 2D component's undefined does");
  assert.equal(mapMarkerIcon({}, undefined), undefined);
  // The board draws it: the pin and the sheet take the resolved icon, and only a node (an image URL is a
  // string, which no WebGL face rasterises and the notes carry as missing).
  const spatial = source("../src/spatial/components/spatial-game-map.tsx");
  assert.ok(spatial.includes("icon={mapMarkerIcon(marker, kinds)}"), "the pin takes the resolved icon");
  assert.ok(spatial.includes("icon={mapMarkerIcon(selected, kinds)}"), "the sheet's chip takes the resolved icon");
  assert.ok(spatial.includes("{icon != null && typeof icon !== \"string\" && <PinIcon"), "a pin draws the icon only where it is a node");
});

test("a cluster is the pill of ink its rule draws, with the count set in it", () => {
  plastic.declares(
    ".gz-map__cluster",
    "min-width: 32px",
    "height: 32px",
    "padding: 0 8px",
    "border: 2.5px solid var(--gz-map-halo)",
    "border-radius: 99px",
    "background: var(--gz-map-ink)",
    "color: var(--gz-map-halo)",
    "box-shadow: 0 0 0 1.5px var(--gz-map-ink)",
    "font-size: 15px",
    "font-variant-numeric: tabular-nums",
  );
  const mark = MAP_MARK.cluster;
  assert.deepEqual([mark.side, mark.padX, mark.border, mark.ring, mark.text, mark.taken, mark.distance], [32, 8, 2.5, 1.5, 15, 22, 34]);
});

test("the player and the waypoint are the shapes the 2D component draws itself, as their rules write them", () => {
  plastic.declares(
    ".gz-map__player",
    "width: 34px",
    "height: 34px",
    "transform-origin: 0 0",
    "transform: scale(calc(var(--ps, 1) / var(--z))) rotate(var(--heading)) translate(-50%, -50%)",
  );
  plastic.declares(".gz-map__player > svg", "filter: drop-shadow(0 2px 0 rgb(0 0 0 / 0.25))");
  plastic.declares(".gz-map__player-icon", "filter: drop-shadow(0 2px 0 rgb(0 0 0 / 0.25))");
  plastic.declares(".gz-map__player-icon", "border: 3px solid var(--gz-outline)", "border-radius: 50%", "background: var(--gz-reward)");
  plastic.declares(".gz-map__player-icon > *", "width: 76%", "height: 76%");
  plastic.declares(".gz-map__player-ring", "inset: -10px", "border: 3px solid var(--gz-reward)", "border-radius: 50%", "opacity: 0", "animation: gz-map-ping 2s ease-out infinite");
  plastic.declares(".gz-map__waypoint", "width: 32px", "height: 40px", "transform: scale(calc(var(--ps, 1) / var(--z))) rotate(var(--cr, 0deg)) translate(-25%, -96%)");
  plastic.declares(".gz-map__waypoint > svg", "filter: drop-shadow(0 2px 0 rgb(0 0 0 / 0.2))");
  assert.deepEqual([MAP_MARK.player.side, MAP_MARK.player.iconBorder, MAP_MARK.player.iconFill, MAP_MARK.player.ring, MAP_MARK.player.ringBorder], [34, 3, 0.76, 10, 3]);
  assert.deepEqual([MAP_MARK.waypoint.width, MAP_MARK.waypoint.height, MAP_MARK.waypoint.anchorX, MAP_MARK.waypoint.anchorY], [32, 40, -0.25, -0.96]);
  // The arrow and the flag: Goozz Icons in the line hand, as the 2D component draws them, line and tint from the
  // icons' own data, framed as its <svg> frames them.
  assert.ok(map.includes('<NavigationVertical size={34} strokeWidth={2.4} color="var(--gz-outline)" colors={{ secondary: "var(--gz-reward)" }} />'), "PlayerArrow is NavigationVertical, an outline line over --gz-reward");
  assert.ok(map.includes('const FLAG_FRAME = "0.5 -0.6 18 22.5";') && map.includes('viewBox={FLAG_FRAME}') && map.includes('colors={{ accent: "var(--gz-danger)" }}'), "Flag is the Flag icon in its frame, an outline line over --gz-danger");
  for (const [mark, icon] of [[MAP_SHAPES.playerArrow, "navigation-vertical"], [MAP_SHAPES.flag, "flag"]]) {
    assert.equal(mark.icon.icon, icon);
    assert.deepEqual(mark.icon.line.map((l) => l.path), ICON_DATA[icon].line.map((l) => l.d), `${icon}: the line, from the icons' data`);
    assert.deepEqual(mark.icon.tint.map((t) => [t.role, t.path]), ICON_DATA[icon].tint.map((t) => [t.role, t.d]), `${icon}: the tint, from the icons' data`);
  }
  assert.deepEqual([[...MAP_SHAPES.playerArrow.frame], MAP_SHAPES.playerArrow.width], [[0, 0, 24, 24], 2.4]);
  assert.deepEqual([[...MAP_SHAPES.flag.frame], MAP_SHAPES.flag.width], [[0.5, -0.6, 18, 22.5], 2]);
  // The flag's frame keeps the old marker's anchor: the foot of the pole (5, 21) near 25% across and 96% down.
  const [fx, fy, fw, fh] = MAP_SHAPES.flag.frame;
  assert.ok(Math.abs((5 - fx) / fw - 0.25) < 0.01 && Math.abs((21 - fy) / fh - 0.96) < 0.01, "the pole's foot is the anchor of .gz-map__waypoint");
  assert.equal(fw / fh, 32 / 40, "the frame has the 32 x 40 box's shape");
  // The colours of both, as the rules name them.
  const look = mapLook(theme);
  assert.deepEqual([look.playerFill, look.playerStroke, look.flagFill, look.flagStroke], [cssColorString(cssColor("var(--gz-reward)", theme)), cssColorString(cssColor("var(--gz-outline)", theme)), cssColorString(cssColor("var(--gz-danger)", theme)), palette.outline.toLowerCase()]);
  assert.deepEqual([look.playerShadow, look.flagShadow], ["rgba(0, 0, 0, 0.25)", "rgba(0, 0, 0, 0.2)"]);
});

test("the region that contains a point is the 2D component's own read", () => {
  assert.ok(map.includes("if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;"), "the ray of regionAt, as the 2D component casts it");
  const regions = [
    { points: [[0, 0], [100, 0], [100, 100], [0, 100]] },
    { points: [[50, 50], [150, 50], [150, 150], [50, 150]] },
  ];
  assert.equal(mapRegionAt(regions, 20, 20), regions[0]);
  assert.equal(mapRegionAt(regions, 120, 120), regions[1]);
  assert.equal(mapRegionAt(regions, 80, 80), regions[1], "the last one wins where they overlap");
  assert.equal(mapRegionAt(regions, 200, 200), undefined, "nothing contains a point outside them all");
  assert.equal(mapRegionAt(undefined, 1, 1), undefined);
});

test("a pin in a blank region shows nothing, and one hidden or of a hidden kind does not either", () => {
  assert.ok(map.includes("!(fogged.length && regionAt(fogged, m.x, m.y))"), "the 2D component hides what stands in one");
  const regions = [
    { id: "open", name: "Open", points: [[0, 0], [100, 0], [100, 100], [0, 100]] },
    { id: "fogged", name: "Fogged", points: [[100, 0], [200, 0], [200, 100], [100, 100]], discovered: false },
  ];
  const markers = [
    { id: "a", x: 50, y: 50, label: "A" },
    { id: "b", x: 150, y: 50, label: "B" },
    { id: "c", x: 120, y: 20, label: "C", hidden: true },
    { id: "d", x: 50, y: 20, label: "D", kind: "shop" },
  ];
  const shown = visibleMarkers(markers, regions, new Set(["shop"]));
  assert.deepEqual(
    shown.map((marker) => marker.id),
    ["a"],
    "B stands in the blank, C is hidden, D is of a hidden kind",
  );
  // With the region discovered, B stands out again.
  const open = visibleMarkers(markers, regions.map((r) => (r.id === "fogged" ? { ...r, discovered: true } : r)));
  assert.deepEqual(
    open.map((marker) => marker.id),
    ["a", "b", "d"],
    "with it discovered, B stands out again; D is back but for its kind",
  );
});

test("the pins gather, their labels take a free side, and the chosen one always shows on the right", () => {
  // The layout of useLayout: pins nearer than 34 screen px gather; a label takes the side that touches nothing.
  assert.ok(map.includes("Math.hypot((g.x - m.x) * zoom, (g.y - m.y) * zoom) < cluster"), "the 2D component gathers by screen distance");
  assert.ok(map.includes("const w = textWidth(m.label, LABEL_PX, family) + 6, h = 20;"), "a label's box is its measured width + 6, 20 tall");
  const measure = (text) => text.length * 10;
  const markers = [
    { id: "chosen", x: 100, y: 100, label: "Chosen", priority: 2 },
    { id: "far", x: 150, y: 300, label: "Far" },
    { id: "harbour", x: 310, y: 300, label: "Harbour quay" },
    { id: "east", x: 270, y: 300, label: "East" },
  ];
  const layout = mapMarkerLayout(markers, 1, measure, "chosen", 34);
  assert.deepEqual(
    layout.singles.map((marker) => marker.id),
    ["chosen", "far", "harbour", "east"],
    "none of them stands within 34px of another",
  );
  assert.deepEqual(layout.clusters, [], "nothing gathers");
  // The chosen label is on the right whatever the room; Harbour quay's long label is free on the right; East's
  // right box runs into Harbour's pin, so East takes the left, where nothing stands.
  assert.deepEqual([...layout.labels.entries()].sort(), [["chosen", "right"], ["east", "left"], ["far", "right"], ["harbour", "right"]]);
  // What the marks have taken is room the region names come after.
  assert.ok(layout.taken.length >= 7, `pins and labels have taken ${layout.taken.length} boxes`);
  // Near pins gather into one bubble at the average of their places, the chosen pin never joining.
  const crowded = [
    { id: "chosen", x: 100, y: 100, label: "Chosen" },
    { id: "near", x: 110, y: 105, label: "Near" },
    { id: "also", x: 116, y: 110, label: "Also near" },
  ];
  const gathered = mapMarkerLayout(crowded, 1, measure, "chosen", 34);
  assert.deepEqual(
    gathered.singles.map((marker) => marker.id),
    ["chosen"],
    "the chosen pin never gathers",
  );
  assert.deepEqual(gathered.clusters.map((c) => c.members.map((m) => m.id)), [["near", "also"]]);
  assert.deepEqual([gathered.clusters[0].x, gathered.clusters[0].y], [113, 107.5], "a bubble stands at the average of its pins");
  // A name that would pass the right edge of the map stands on the left of its pin, the chosen one too.
  const edge = [
    { id: "chosen", x: 380, y: 100, label: "Lake camp" },
    { id: "goal", x: 380, y: 200, label: "Waterfall" },
  ];
  assert.deepEqual([...mapMarkerLayout(edge, 1, measure, "chosen", 34, [], 400).labels.values()], ["left", "left"]);
  assert.ok(map.includes("const cut = right[2] > mapWidth * zoom && left[0] >= 0;"), "the 2D component keeps the same edge");
  assert.match(gathered.clusters[0].id, /^cluster-near-also$/, "a bubble is named by its pins, as the 2D one is");
  // Without gathering every pin stands alone, and an alert one sorts ahead of a plain neighbour.
  const loose = mapMarkerLayout(
    [
      { id: "plain", x: 300, y: 100, label: "Plain" },
      { id: "urgent", x: 200, y: 100, label: "Urgent", alert: true },
    ],
    1,
    measure,
    null,
    0,
  );
  assert.deepEqual(
    loose.singles.map((marker) => marker.id),
    ["urgent", "plain"],
    "an alert pin sorts ahead of a plain one",
  );
});

test("the painter paints a pin as the rule draws it: rings, border, stamp and alert", () => {
  const discs = (over) => {
    const { ctx, calls } = recorder();
    paintPin(ctx, { box: { x: 14, y: 14, w: 60, h: 60 }, colour: "#efc98a", selected: false, focus: false, alert: false, ink: MAP_LOOK.ink, halo: MAP_LOOK.halo, route: MAP_LOOK.route, scale: 2, ...over });
    const out = [];
    let arc;
    let fill;
    for (const [call, ...args] of calls) {
      if (call === "arc") arc = args.slice(0, 3);
      if (call === "= fillStyle") fill = args[0];
      if (call === "fill") out.push([...arc, fill]);
    }
    return out;
  };
  const stamp = [[44, 44, 30, MAP_LOOK.ink], [44, 44, 25, "#efc98a"]];
  assert.deepEqual(discs({}), [[44, 44, 33, MAP_LOOK.halo], ...stamp], "1.5px of halo, 2.5px of ink, the stamp");
  assert.deepEqual(discs({ selected: true }), [[44, 44, 36, MAP_LOOK.route], ...stamp], "chosen, 3px of red round it");
  assert.deepEqual(discs({ focus: true }).slice(0, 2), [[44, 44, 38, MAP_LOOK.ink], [44, 44, 34, MAP_LOOK.halo]], "with the keyboard on it, 2px of ink 2px out");
  // The alert: a 12px disc of red on a 2px halo, at right -5px top -5px from inside the pin's border.
  assert.deepEqual(discs({ alert: true }).slice(-2), [[67, 21, 12, MAP_LOOK.halo], [67, 21, 8, MAP_LOOK.route]]);
});

test("the painter paints a bubble, the flag, the arrow and the ring as their rules draw them", () => {
  // A bubble: its ring of ink, the halo's border, the ink, the count, and its alert.
  const cluster = recorder();
  paintCluster(cluster.ctx, {
    box: { x: 11, y: 11, w: 64, h: 64 },
    ink: MAP_LOOK.ink,
    halo: MAP_LOOK.halo,
    route: MAP_LOOK.route,
    alert: true,
    scale: 2,
    count: "3",
    countSize: 15,
    countWeight: tokens.font.weightRegular,
    countFamily: tokens.font.family,
  });
  const inks = cluster.calls.filter(([call]) => call === "= fillStyle").map(([, value]) => value);
  assert.deepEqual(inks.slice(0, 4), [MAP_LOOK.ink, MAP_LOOK.halo, MAP_LOOK.ink, MAP_LOOK.halo], "ring, border, pill, count");
  const pills = [...new Set(cluster.calls.filter(([call]) => call === "arcTo").map(([, , , , , r]) => r))];
  assert.deepEqual(pills, [35, 32, 27], "a 1.5px ring round the 32px pill, its border 2.5px");
  assert.ok(cluster.calls.some(([call, text]) => call === "fillText" && text === "3"), "the count");
  assert.ok(cluster.calls.some(([call, x, y, r]) => call === "arc" && x === 68 && y === 18 && r === 12), "the alert stands at the corner");

  // The flag: its tint filled in --gz-danger, its line over it in the outline (2 units of its grid, round), in the
  // icon's grid framed as the <svg> frames it, and the whole of it again 2px down in the shadow's own colour.
  const flag = recorder();
  paintFlag(flag.ctx, { fill: palette.danger, stroke: palette.outline, shadow: "rgba(0, 0, 0, 0.2)", scale: 2, side: 32 });
  assert.ok(flag.calls.some(([call, x, y]) => call === "translate" && x === 0 && y === 4), "the shadow is the flag 2px down");
  assert.ok(flag.calls.some(([call, value]) => call === "= strokeStyle" && value === "rgba(0, 0, 0, 0.2)"), "the shadow is in its own colour");
  assert.ok(flag.calls.some(([call, x, y]) => call === "scale" && x === 64 / 18 && y === 64 / 18), "18 units of the grid across the 32px box, at 2 canvas px to one");
  assert.ok(flag.calls.some(([call, x, y]) => call === "translate" && x === -0.5 && y === 0.6), "framed from 0.5, -0.6");
  assert.ok(flag.calls.some(([call, value]) => call === "= fillStyle" && value === palette.danger), "the tint takes --gz-danger");
  assert.ok(flag.calls.some(([call, path]) => call === "fill" && path.d === MAP_SHAPES.flag.icon.tint[0].path), "the pennant's tint is filled");
  assert.deepEqual(flag.calls.filter(([call, path]) => call === "stroke" && path.d).map(([, path]) => path.d).slice(-2), MAP_SHAPES.flag.icon.line.map((l) => l.path), "then its line, pennant and pole");
  assert.ok(flag.calls.some(([call, value]) => call === "= lineWidth" && value === 2), "the line is 2 units of its grid");
  assert.ok(!flag.calls.some(([call, path]) => call === "fill" && path && MAP_SHAPES.flag.icon.line.some((l) => l.path === path.d)), "the line is never filled");

  // The arrow: NavigationVertical, --gz-reward under its outline line (2.4 units of its grid), with the shadow of its rule before it.
  const arrow = recorder();
  paintPlayerArrow(arrow.ctx, { fill: palette.reward, stroke: palette.outline, shadow: "rgba(0, 0, 0, 0.25)", scale: 2, side: 34 });
  assert.ok(arrow.calls.some(([call, x, y]) => call === "translate" && x === 0 && y === 4), "the shadow is the arrow 2px down");
  assert.ok(arrow.calls.some(([call, x, y]) => call === "scale" && x === 68 / 24 && y === 68 / 24), "the 24 grid across its 34px box");
  assert.ok(arrow.calls.some(([call, value]) => call === "= fillStyle" && value === palette.reward), "it takes --gz-reward");
  assert.ok(arrow.calls.some(([call, value]) => call === "= lineWidth" && value === 2.4), "its line is 2.4 units of its grid");
  assert.ok(arrow.calls.some(([call, path]) => call === "stroke" && path.d === MAP_SHAPES.playerArrow.icon.line[0].path), "the arrow's line, from the icon");

  // The ring of gz-map-ping: a circle of --gz-reward, 3px wide, on the 54px the inset -10px gives it.
  const ring = recorder();
  paintRing(ring.ctx, { colour: palette.reward, border: 3, side: 54, scale: 2 });
  assert.ok(ring.calls.some(([call, x, y, r]) => call === "arc" && x === 54 && y === 54 && r === 51), "the ring runs about the 54px box, 3px in from its edge");
  assert.ok(ring.calls.some(([call, value]) => call === "= lineWidth" && value === 6), "3px wide");
});

test("the ring plays gz-map-ping, the one animation of the marks a pose carries", () => {
  // .gz-map__player-ring: opacity 0.9 and scale 0.4 at the start of a round, gone and grown at its end.
  const ping = kitPlays(MARK_ANIMATION.ping);
  assert.deepEqual([ping.durationMs, ping.ease], [2000, [0, 0, 0.58, 1]], "2s ease-out");
  assert.deepEqual([spatialPoseAt(ping, 0).opacity, spatialPoseAt(ping, 0).scaleX], [0.9, 0.4]);
  assert.deepEqual([spatialPoseAt(ping, 2000).opacity, spatialPoseAt(ping, 2000).scaleX, spatialPoseAt(ping, 2000).scaleY], [0, 1.4, 1.4]);
  // The board plays it through a SpatialLoop, and reads no shorthand of its own but the state module's.
  const spatial = source("../src/spatial/components/spatial-game-map.tsx");
  assert.ok(spatial.includes("<SpatialLoop animation={MARK_ANIMATION.ping}"), "the ring loops through a SpatialLoop of the rule's own shorthand");
  assert.ok(!/useKitAnimation\(|kitAnimation\(/.test(spatial), "no shorthand is read but the state module's, once");
});

test("the pins and the bubbles speak on the mirror, and the player and the flag are pictures there", () => {
  // A pin is the 2D component's own button with aria-pressed; a bubble is its button; a picture is role="img".
  const mirror = source("../src/spatial/input.tsx");
  assert.ok(mirror.includes("{...mirrorMarks(m)}") && mirrorMarks({ kind: "toggle", checked: true })["aria-pressed"] === "true", "the mirror presses a toggle as the 2D pin is pressed");
  assert.ok(mirror.includes('kind: "image"'), "the mirror carries pictures of a kind of its own");
  assert.ok(mirror.includes('role="img"'), "drawn role=\"img\", as the 2D component writes the player and the flag");
  const spatial = source("../src/spatial/components/spatial-game-map.tsx");
  assert.ok(spatial.includes('role: "toggle"'), "a pin registers as a toggle of its own");
  assert.ok(spatial.includes("label: `${marker.label}${kindLabel ? `, ${kindLabel}` : \"\"}`"), "a pin is named as the 2D component's aria-label is");
  assert.ok(spatial.includes("Zoom in`"), "a bubble keeps the 2D component's own name");
  assert.ok(spatial.includes('kind: "image", label: label ?? "You"'), "the player is a picture named as the 2D component names it");
  assert.ok(spatial.includes('kind: "image", label: "Waypoint"'), "the flag is a picture named Waypoint");
});

/* ------------------------------------------------- the sheet the map opens */

test("the place panel is the rule's sheet, and the rule plays it gz-map-sheet-in", () => {
  plastic.declares(
    ".gz-map__panel",
    "gap: 10px",
    "padding: 16px",
    "border: 0 solid var(--gz-map-ink)",
    "background: var(--gz-surface-top)",
    "box-shadow: 0 0 24px rgb(51 36 26 / 0.45)",
    "transition: translate 260ms var(--gz-motion-ease-out)",
  );
  plastic.declares(
    '.gz-map[data-layout="narrow"] .gz-map__panel',
    "max-height: min(58%, 300px)",
    "padding-top: 6px",
    "border-top-width: 2.5px",
    "border-radius: 18px 18px 0 0",
    "animation: gz-map-sheet-in 280ms var(--gz-motion-ease-out)",
  );
  plastic.declares(
    '.gz-map[data-layout="wide"] .gz-map__panel',
    "width: min(320px, 46%)",
    "border-right-width: 2.5px",
    "animation: gz-map-panel-in 260ms var(--gz-motion-ease-out)",
  );
  assert.equal(plastic.keyframe("gz-map-sheet-in"), "@keyframes gz-map-sheet-in { from { translate: 0 100%; } }");
  assert.equal(plastic.keyframe("gz-map-panel-in"), "@keyframes gz-map-panel-in { from { translate: -24px 0; opacity: 0; } }");
  assert.deepEqual([MAP_PANEL.padding, MAP_PANEL.gap, MAP_PANEL.width], [16, 10, 320], "16px of padding, a 10px gap, min(320px, 46%) wide");
  // The 3D board lists its found places on itself, so its sheet stops at half the board and 230px, below them.
  assert.deepEqual([mapSheetHeight(300), mapSheetHeight(600)], [150, 230]);
  // The sheet slides in from below its own height, on the kit's ease-out; the wide panel from 24px to the left.
  const box = { width: MAP_PANEL.width, height: 200 };
  const sheet = kitPlays("gz-map-sheet-in 280ms var(--gz-motion-ease-out)");
  assert.deepEqual(sheet.keys.map((key) => [key.at, key.x, key.yShare]), [[0, 0, -1], [1, undefined, undefined]]);
  assert.deepEqual([sheet.durationMs, sheet.ease], [280, [0.2, 0.8, 0.2, 1]]);
  assert.deepEqual(spatialPoseAt(sheet, 0, box).y, -200, "the sheet stands one height of itself below, and slides up");
  const wide = kitPlays("gz-map-panel-in 260ms var(--gz-motion-ease-out)");
  assert.deepEqual(wide.keys.map((key) => [key.at, key.x, key.opacity]), [[0, -24, 0], [1, undefined, undefined]]);
  assert.equal(wide.durationMs, 260);
});

test("the sheet's own lines are the rule's: chip, title, small, second line, description and close", () => {
  plastic.declares(".gz-map__panel-image", "height: 140px", "margin: -16px -16px 0", "border-bottom: 2.5px solid var(--gz-outline)", "background: var(--gz-surface-sunken)");
  plastic.declares(".gz-map__panel-head", "gap: 12px", "padding-right: 36px");
  plastic.declares(
    ".gz-map__panel-icon",
    "width: 46px",
    "height: 46px",
    "padding: 6px",
    "border: 2.5px solid var(--gz-outline)",
    "border-radius: 14px",
    "background: var(--kc)",
    "box-shadow: 0 2.5px 0 var(--gz-outline)",
  );
  plastic.declares(".gz-map__panel-title h3", "font-size: 20px");
  plastic.declares(".gz-map__panel-title small", "color: var(--gz-text-muted)", "font-size: 13.5px");
  plastic.declares(".gz-map__panel-sub", "color: var(--gz-text-muted)", "font-size: 14px");
  plastic.declares(".gz-map__panel-desc", "padding-top: 10px", "border-top: 2px dashed color-mix(in srgb, var(--gz-outline) 25%, transparent)", "font-size: 14.5px", "line-height: 1.45");
  plastic.declares(
    ".gz-map__panel-close",
    "right: 10px",
    "top: 14px",
    "width: 32px",
    "height: 32px",
    "border: 2px solid var(--gz-outline)",
    "border-radius: 50%",
    "background: var(--gz-surface-top)",
    "font-size: 20px",
    "box-shadow: 0 2px 0 var(--gz-outline)",
  );
  plastic.declares(".gz-map__panel-close:focus-visible", "outline: 1px solid var(--gz-text)", "outline-offset: 2px");
  glass.declares(".gz-map__panel-close", "border-color: transparent", "box-shadow: var(--gz-glass-rim), var(--gz-glass-float)");
  assert.deepEqual(
    [MAP_PANEL.imageHeight, MAP_PANEL.imageBorder, MAP_PANEL.iconSide, MAP_PANEL.iconPad, MAP_PANEL.iconRadius, MAP_PANEL.iconBorder, [...MAP_PANEL.iconShadow], MAP_PANEL.headGap, MAP_PANEL.headRoom, MAP_PANEL.titleSize, MAP_PANEL.titleLineHeight, MAP_PANEL.subtitleSize, MAP_PANEL.subSize, MAP_PANEL.descSize, MAP_PANEL.descLineHeight, MAP_PANEL.descEdge, MAP_PANEL.descGapTop, MAP_PANEL.closeSide, MAP_PANEL.closeBorder, MAP_PANEL.closeGlyph, MAP_PANEL.closeTop, MAP_PANEL.closeRight, [...MAP_PANEL.closeShadow]],
    [140, 2.5, 46, 6, 14, 2.5, [0, 2.5], 12, 36, 20, 1.2, 13.5, 14, 14.5, 1.45, 2, 10, 32, 2, 20, 14, 10, [0, 2]],
  );
  // The dashed edge and the panel's own surface, as the rule writes them.
  assert.equal(plastic.declaration(".gz-map__panel", "background"), PANEL_LOOK.panelBackground);
  assert.equal(plastic.declaration(".gz-map__panel-desc", "border-top"), `2px dashed ${PANEL_LOOK.descDivider}`);
  assert.equal(mapPanelDivider(theme), cssColorString(cssColor("color-mix(in srgb, var(--gz-outline) 25%, transparent)", theme)));
  // The panel's blocks are the ones that exist (game-map.tsx: `selected.subtitle != null && ...`, `selected.description != null && ...`): a place with a
  // description and no second line has its description in the row after the head, and a row that is not there is not read.
  const sheet = source("../src/spatial/components/spatial-game-map.tsx");
  // The place's action row (markerActions) comes after the heading, so the description's row moves down by one when it is there.
  assert.ok(sheet.includes("const descBox = rows[firstAfterHead + (actions.length ? 1 : 0) + (line ? 1 : 0)];"), "the description's row follows the second line only when there is one");
  assert.ok(map.includes("selected.subtitle != null &&") && map.includes("selected.description != null &&"), "the 2D panel draws each block only when the marker has it");
});

test("the sheet opens as a layer of the kind the rule matches, and closes as the 2D panel closes", () => {
  const mirror = source("../src/spatial/input.tsx");
  const layer = source("../src/spatial/layer.tsx");
  // The place panel of the 2D component is role="dialog" named by the place.
  assert.ok(map.includes('role="dialog"'), "the 2D panel is a dialog");
  assert.ok(map.includes("aria-label={selected.label}"), "named by the chosen place");
  // The layer kind carries the sheet: its role is the dialog of the rule, and a press outside closes it, as a
  // press on the 2D map clears the chosen pin. The 2D panel takes no veil, so the sheet is not modal.
  assert.equal(LAYER_RULE.sheet.role, "dialog");
  assert.equal(LAYER_RULE.sheet.scrolls, true, "the sheet's rule scrolls what does not fit");
  assert.ok(layer.includes("role, label: label ?? kind, modal: isModal"), "the layer registers as its rule's role");
  const spatial = source("../src/spatial/components/spatial-game-map.tsx");
  assert.ok(spatial.includes('kind="sheet"'), "the map opens a sheet");
  assert.ok(spatial.includes('side="bottom"'), "at the foot of the board, where the 2D sheet rises from");
  assert.ok(spatial.includes("modal={false}"), "no veil, as the 2D panel takes none");
  assert.ok(spatial.includes("label={marker.label}"), "named by the chosen place");
  assert.ok(spatial.includes("onOpenChange={(next) => {"), "the layer closing itself is the map deselecting");
  assert.ok(spatial.includes("anchor={boardAnchor}"), "anchored to the board, at the board's own scale");
  assert.ok(spatial.includes("</SpatialSurface>\n      {selected && (\n        <PlaceSheet"), "declared inside the board's own group, the group it is anchored to");
  assert.ok(spatial.includes("mapHeight={faceHeight}") && spatial.includes("maxHeight={mapSheetHeight(mapHeight)}"), "it grows to its share of the map, and no further, as the rule's max-height says");
  // The board of the sheet is the layer's child, where the room a layer gives and the frame of its board are read.
  // Read in the component that holds the layer they were always null, and the sheet never mounted.
  const sheet = spatial.slice(spatial.indexOf("function PlaceSheet("), spatial.indexOf("function PlaceSheetBoard("));
  assert.ok(sheet.indexOf("<SpatialLayer") < sheet.indexOf("<PlaceSheetBoard") && sheet.indexOf("<PlaceSheetBoard") < sheet.indexOf("</SpatialLayer>"), "the board is what the layer holds");
  assert.ok(!sheet.includes("useSpatialLayerSpace()") && !sheet.includes("useSpatialFrame()"), "the layer itself asks for no room");
  const sheetBoard = spatial.slice(spatial.indexOf("function PlaceSheetBoard("));
  assert.ok(sheetBoard.includes("const space = useSpatialLayerSpace();") && sheetBoard.includes("const frame = useSpatialFrame();"), "the board reads both where they are");
  // What the sheet holds draws by the layer's own order, as the paint and the text of any layer do. Numbers of
  // their own stood under the face of the sheet (drawn at the layer's order): the picture, the edge under it, the
  // face of the close disc; and a disc above its own ×.
  assert.ok(spatial.includes("const DISC_ORDER = 1.5;") && spatial.includes("renderOrder={order + DISC_ORDER}"), "the close disc over its cast and under its ×");
  assert.ok(spatial.includes("renderOrder={order + 4}>"), "the edge under the picture over the picture");
  // The disc is placed in the frame of the content, which starts inside the sheet's padding: by the room's width
  // it stood 20px too far right, under the scrollbar.
  assert.ok(spatial.includes("x: innerW - panel.closeRight - panel.closeSide, y: panel.closeTop - pad.top"), "the close disc 10px in from the edge the padding keeps");
  // The close disc speaks to the mirror as the 2D button does.
  assert.ok(spatial.includes("label: `Close ${marker.label}`"), "the close button is named Close and the place");
  // The lines of the place: title in the kit's 20px type, the rest painted at the rule's own sizes.
  assert.ok(spatial.includes('<SpatialText variant="title"'), "the title is the kit's 20px type");
  assert.ok(spatial.includes("paintTextBlock(ctx, small,"), "the small of the head is painted at its rule's 13.5px");
  assert.ok(spatial.includes("paintTextBlock(ctx, line,"), "the place's second line at its rule's 14px");
  assert.ok(spatial.includes("paintTextBlock(ctx, description,"), "the description at its rule's 14.5px");
  assert.ok(spatial.includes('<SpatialGlyph glyph="close"'), "the × of the close disc is the kit's own glyph");
  assert.ok(spatial.includes("paintPanelIcon(ctx,"), "the chip of --kc is the painter's");
  assert.ok(spatial.includes('<SpatialImage src={marker.image as string}'), "a picture given as a URL draws through the foundation's image");
});

test("the demo shows the 2D demo's map: the same places where it has them, its art, and the quest's place chosen", () => {
  const demo = source("../src/docs/examples/spatial-game-map-demo.tsx");
  // A place of the demo's own stood on the 2D demo's festival pin, at the same point of the map.
  assert.ok(
    demo.includes('MARKERS.map((marker) => (marker.id === "home" ? { ...marker, image: homePicture } : marker))'),
    "the places are the 2D demo's; the one it gives a picture has it in the form a face draws",
  );
  assert.ok(demo.includes("markers={places}"), "and no other");
  assert.ok(demo.includes('React.useState<string | null>("festival")'), "the quest's place is chosen at first");
  assert.ok(demo.includes("background={MAP_ART}"), "the sheet of the 2D demo, an image a face draws");
});

test("the painter paints the chip of --kc and the close disc as their rules draw them", () => {
  const chip = recorder();
  paintPanelIcon(chip.ctx, { box: { x: 6, y: 8, w: 92, h: 92 }, colour: "#7fc4e0", outline: palette.outline, scale: 2 });
  // The shadow is the chip again, 2.5px down (5 canvas px) and no further right: the same path drawn twice.
  const tops = chip.calls.filter(([call, x, y]) => call === "moveTo").map(([, x, y]) => [x, y]);
  assert.deepEqual(tops, [[34, 13], [34, 8]], "shadow first at +2.5px, then the chip itself");
  assert.ok(chip.calls.some(([call, value]) => call === "= fillStyle" && value === palette.outline), "the shadow takes the outline");
  assert.ok(chip.calls.some(([call, value]) => call === "= fillStyle" && value === "#7fc4e0"), "the chip takes --kc");
  assert.ok(chip.calls.some(([call, value]) => call === "= lineWidth" && value === 5), "its outline is 2.5px wide");
  const rounded = chip.calls.filter(([call, , , , , r]) => call === "arcTo").map(([, , , , , r]) => r);
  assert.ok(rounded.includes(28), "the chip's corner is the rule's 14px, 28 canvas px");

  const close = recorder();
  paintCloseDisc(close.ctx, { side: 32, border: 2, background: palette.surfaceTop, outline: palette.outline, ring: palette.ring, focused: true, focusRing: 3, focusOffset: 2, shadow: [0, 2], scale: 2 });
  assert.ok(close.calls.some(([call, value]) => call === "= fillStyle" && value === palette.outline), "the shadow takes the outline");
  const discs = close.calls.filter(([call, x, y]) => call === "moveTo").map(([, x, y]) => [x, y]);
  assert.deepEqual(discs, [[32, 4], [32, -4], [32, 0]], "the shadow 2px down, the ring 2px out, then the disc itself");
  assert.ok(close.calls.some(([call, value]) => call === "= fillStyle" && value === palette.ring), "with the keyboard on it, the rule's ring of --gz-ring");
  assert.ok(close.calls.some(([call, value]) => call === "= fillStyle" && value === palette.surfaceTop), "the disc takes --gz-surface-top");
  assert.ok(close.calls.some(([call, value]) => call === "= lineWidth" && value === 4), "its outline is 2px wide");
  const closeRadius = close.calls.filter(([call]) => call === "arcTo").map(([, , , , , r]) => r);
  assert.ok(closeRadius.includes(32), "a disc: as round as its 32px side");
  assert.ok(closeRadius.includes(36), "the ring's corner grows by its 2px offset");
});
