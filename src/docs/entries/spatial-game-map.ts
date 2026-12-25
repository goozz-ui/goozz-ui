import type { ComponentDoc } from "../content";

export const doc: ComponentDoc = {
  slug: "spatial-game-map",
  title: "Spatial Game Map",
  file: "spatial-game-map",
  section: "Game kit",
  order: 10,
  short: "3D game map: the board, what stands on it, and the sheet a chosen place opens — a survey sheet, regions, routes, pins, bubbles, the player, a waypoint.",
  card: {
    what: "The kit's map in depth: regions, routes, pins and bubbles, the player, a waypoint, and the sheet a chosen place opens.",
    props: "mapWidth, mapHeight, regions, paths, markers, kinds, player, waypoint, selectedId",
  },
  dependencies: ["three", "@react-three/fiber"],
  description:
    "3D game map, the `.gz-map` of the kit as a block you orbit: a survey sheet inside its 3px ink outline, with the regions in dotted ink, what is not discovered left blank and the names in wide capitals; and on it the pins of the places, the bubbles close pins gather into, the player with its `gz-map-ping` ring, the flag of a waypoint and the red line to it. Press a pin with the pointer, a touch or a controller ray. Drag the sheet to pan the map and wheel over it to zoom, as the 2D map does; the search, a chip per kind, the zoom controls and the place sheet are on the board. The Index, the reticle and the stepping of the 2D map are not carried.",
  examples: [
    {
      id: "spatial-game-map-demo",
      description: "The village board of the 2D demo: the pins and kinds of the 2D map, one pin chosen — its sheet open at the foot of the board with the art, the chip of --kc, the title and the description — the player turned to its heading with the ring playing, and two regions left blank. Press a pin to open its sheet; press the disc to close it; Explore fills in a region; Waypoint raises the flag.",
    },
  ],
  usage: `import { Canvas } from "@react-three/fiber"
import { SpatialProvider, SpatialA11yMirror, SpatialGameMap } from "@goozz-ui/ui/spatial"

<SpatialProvider>
  <Canvas shadows camera={{ position: [0.15, 0.9, 1.7], fov: 38 }}>
    <SpatialGameMap
      mapWidth={1200}
      mapHeight={800}
      regions={[
        { id: "village", name: "Village", points: [[360, 190], [800, 190], [820, 520], [360, 440]], color: "#E9A23B" },
        { id: "grove", name: "Bamboo grove", points: [[20, 140], [230, 140], [230, 280], [20, 280]], discovered: false },
      ]}
      paths={[{ id: "route", dashed: true, points: [[470, 290], [500, 320], [560, 340]] }]}
      markers={[{ id: "market", x: 746, y: 466, label: "Market", kind: "shop", alert: true }]}
      kinds={{ shop: { label: "Shops", color: "#7FC4E0" } }}
      player={{ x: 520, y: 300, heading: 120 }}
      waypoint={[560, 360]}
      rotation={[-0.4, 0, 0]}
    />
  </Canvas>
  <SpatialA11yMirror />
</SpatialProvider>`,
  props: [
    { name: "mapWidth / mapHeight", type: "number", default: "required", description: "Map size in the game's own units (x 0..mapWidth, y 0..mapHeight), as MapData carries them. The face holds the whole map at whatever design px its width shares out: one map unit is the zoom the 2D world's --z stands for." },
    { name: "background", type: "string", default: "", description: "The art of .gz-map__bg, as an image URL, fitted to the board the way the 2D <img> is (object-fit: cover). The 2D component's React-node art is a DOM node, which no WebGL face can draw." },
    { name: "regions", type: "MapRegion[]", default: "", description: "The regions of the map, the 2D component's own type: points in map units, a colour of their own (--rc) or the primary, and discovered: false for one left blank, named with lockedName. A pin standing in a blank one shows nothing." },
    { name: "paths", type: "MapPath[]", default: "", description: "The routes across the board (MapPath of the 2D component): points, a colour of their own (--pc) or the red of the sheet, 4px wide or their own width, and dashed for one the rule marches (gz-map-march)." },
    { name: "markers", type: "MapMarker[]", default: "", description: "The pins of the places (MapMarker of the 2D component). One hidden, or standing in a blank region, shows nothing. Press one and it scales 1.35 in a 3px red ring; press it again and onSelect hears null, as the 2D component does." },
    { name: "kinds", type: "Record<string, MapKind>", default: "", description: "The kinds of the pins: the colour (--kc) and the icon of each." },
    { name: "player", type: "MapPlayer | null", default: "", description: "The player, as MapData carries it: the arrow of the 2D component, or the icon it brings in its disc of --gz-reward, turned to its heading about the place it stands at, with the ring of gz-map-ping swelling out around it." },
    { name: "waypoint", type: "MapPoint | null", default: "", description: "The flag the player placed, with a red line to it from the player, anchored a quarter in from its left and almost all the way down, as the 2D component anchors it." },
    { name: "selectedId / defaultSelectedId / onSelect", type: "string | null / fn", default: "uncontrolled", description: "The chosen pin. Pressing the chosen pin deselects it and calls onSelect(null), as the 2D component does." },
    { name: "onClusterActivate", type: "(members) => void", default: "", description: "Called when a bubble is pressed, after the board has zoomed into the places it gathers (as the 2D component does)." },
    { name: "view / defaultView / onViewChange", type: "{ x, y, zoom } / Partial / fn", default: "uncontrolled, the whole map", description: "The view: the centre in map units and the zoom (design px of the board per map unit). Controlled by `view`; `onViewChange` hears each change (zoom, find me, follow, a chosen place or a search result)." },
    { name: "minZoom / maxZoom", type: "number", default: "the fill zoom / 4", description: "The zoom range. The fill zoom is where the whole map just fits the board." },
    { name: "focusZoom", type: "number", default: "1.8 × the fill zoom", description: "The zoom find me, and a chosen search result, fly to when the view is further out." },
    { name: "followPlayer", type: "boolean", default: "false", description: "Keep the player centred on the board when it moves." },
    { name: "controls", type: "boolean", default: "true", description: "The zoom in (+), zoom out (−) and find-me buttons, at the board's top-right corner. A key, + or - (0 or Home for find me), works while one of them holds the focus; a key typed into the search field is text." },
    { name: "search", type: "boolean | string", default: "none", description: "A search for the places: a field on the board, six results at most (the places whose name holds the text), and a clear button. A result is selected and the view flies to it." },
    { name: "legend / hiddenKinds / defaultHiddenKinds / onHiddenKindsChange", type: "boolean / string[] / fn", default: "legend on when kinds are given", description: "A chip per kind, as a group of pressed toggles: a pressed kind shows on the board, a kind pressed off leaves its pins off it, and hiding the chosen place's kind un-chooses it." },
    { name: "markerActions", type: "(marker) => ReactNode", default: "", description: "Buttons in the place sheet, under its heading: each is given its own slot in a row (a SpatialButton takes a box), so pass the buttons as the children of the function's return. Travel is the 2D example." },
    { name: "cluster", type: "number", default: "34", description: "Pins nearer than this many screen px gather into one bubble (the chosen pin never joins). 0 turns gathering off." },
    { name: "lockedName", type: "string", default: '"???"', description: "What an undiscovered region is called until it is discovered." },
    { name: "label", type: "string", default: '"Map"', description: "The board's name, as the 2D component's label prop is." },
    { name: "material", type: '"plastic" | "glass"', default: "inherits data-material", description: "The block the sheet stands on: tactile plastic, or a slab of Liquid Glass. The sheet keeps its colours in both." },
    { name: "width", type: "number", default: "1.44", description: "Physical width in metres; the height follows the map's own aspect. The default is the 384px the kit's own demos give a piece." },
    { name: "position / rotation / scale", type: "[number, number, number] / number", default: "[0, 0, 0] / 1", description: "3D transform in scene units (meters)." },
    { name: "ref", type: "React.Ref<THREE.Group>", default: "", description: "The component's root group. A SpatialLayer anchors to it." },
  ],
  notes: [
    "The board is the rule composed once: the paper of `--gz-map-paper` inside the 3px ink outline and the `--gz-radius-lg` corner of `.gz-map`, standing 5px off its outline band (the solid drop of the rule's box-shadow). The regions are 7% of `--rc` inside a 2px ink outline dotted 2 and 7, at the screen width `vector-effect: non-scaling-stroke` keeps; the routes are `--pc` at `--pw`; an undiscovered region is filled with `--gz-map-fog`, its edge blurred 5 map units as `.gz-map__fog` blurs it. The worn edge the 2D sheet has is not carried.",
    "A pin is a SpatialPaint of its own: a round stamp of `--kc` mixed into the light paper, in a 2.5px ink border and a 1.5px halo, with the 12px red disc of `alert` at its top right and the chosen and focus rings of the rule painted in. Hovered it scales 1.15, chosen 1.35, on the rule's `--gz-motion-base` ease-bounce (a `useSpatialTween`).",
    "The pins gather into bubbles and their labels take the side of the pin that touches nothing, the layout `useLayout` makes, read pure in `mapMarkerLayout`; the region names come after the pins' room, as they do in the 2D component. A bubble is a pill of ink with the count in it; a label is 13.5px with its 3.5px halo (15px when chosen), and a hidden one rises on hover set on ink.",
    "The player and the waypoint are the Goozz Icons the 2D component draws (`navigation-vertical` and `flag`, an outline line over a strong tint), painted from the icons' own line and tint data (MAP_SHAPES in `map-path.ts`, generated into the glyph table), with their drop-shadows of no blur painted as the offset copies they are. The player turns about the place it stands at, as `rotate(var(--heading))` does about its 0 0 origin; its ring is a `SpatialLoop` of `gz-map-ping 2s ease-out infinite`.",
    "On the mirror a pin is the 2D component's own button with `aria-pressed` (kind \"toggle\"), named as the 2D aria-label is; a bubble is its button; and the player and the flag are `role=\"img\"` pictures — a new kind of mirror item (\"image\"), added as the playbook says and held by the map's test.",
    "Every word is read from the rule through the theme, once, in `game-map-state.ts` (MAP_LOOK, MAP_BOARD, MAP_MARK, MARK_ANIMATION), and the shapes are painted by `game-map-paint.ts` on the face canvas and on each mark's own. `map-path.ts` keeps the path data of the board: the centroid a name hangs from, the region that contains a point, and the arrow and the flag.",
    "The march of a dashed route (`gz-map-march 1.2s linear infinite`) is a stroke's dash offset, which no pose of the kit carries: the dashes draw where the rule starts them and are named `unsupported` by the kit's own reader, not dropped in silence.",
    "Under Liquid Glass the board is a glass slab under the same sheet; the soft cast of the rule's box-shadow is the block's own depth.",
    "The view is a window onto the map: the zoom is the design px of the board per map unit, and the default is the whole map at the fill zoom, so a map not told a view looks as before. A drag on the sheet pans it and the wheel zooms about the pointer (`mapPanView`, `mapWheelFactor`, `mapZoomAt`); the marks, labels and names are clipped to the sheet, and a label that would stand under the search, the chips or the zoom buttons is not drawn. Pins, bubbles, the names and the player are placed by the view (the map's origin is carried by a group, and the marks off the board are not drawn); the zoom changes what the marks are placed at, while the marks keep the screen sizes their rule writes (a pin stays 30 × 30). The view arithmetic (fill zoom, clamp, zoom about a point, find me) is the 2D component's, copied into `game-map-state.ts` and held to it by `tests/spatial-game-map-view.test.mjs`.",
    "The sheet is a `SpatialLayer` of the kind the rule matches: the 2D map opens its place panel as a sheet (`gz-map-sheet-in` on the narrow layout), so it is the layer's — its face and its rim are the sheet kind's (`LAYER_LOOK.sheet`: a frame of `--gz-border-frame` and the shade of `.gz-sheet`, where the 2D panel is `--gz-surface-top` in a 2.5px ink edge), its room is the sheet kind's padding (24px above, 20px at the sides, where the panel pads 16px), and its slide in from the foot of the board is the layer's own (`--gz-motion-slow` on ease-bounce, out on `--gz-motion-base` ease-in — the 280ms of `gz-map-sheet-in` and the 260ms of `gz-map-panel-in` are the 2D ones; the wide layout's side panel is the one of the two not carried, for a board has one shape). A press outside closes it, as a press on the 2D map clears the chosen pin, and it takes no veil, as the 2D panel does.",
    "The sheet's own lines are the rule's: the art of the place, given as an image URL, on its sunken strip over the 2.5px outline; the chip of `--kc` (46px, radius 14, `0 2.5px` shadow) with the place's icon turned upright in it; the title in the kit's 20px type (`SpatialText`, variant title); the small of its kind and region, its second line and its description painted at the rule's own 13.5px, 14px and 14.5px, wrapped to the sheet's room, the description under its 2px dashed edge. The close disc is the rule's — a 32px disc of `--gz-surface-top` on a 2px outline, over its `0 2px` shadow (`SpatialCast`), with the kit's own × glyph — a `role=\"button\"` on the mirror named `Close` and the place, with the keyboard ring of the rule; the drag handle of the 2D sheet is not carried (nothing drags a sheet in the scene).",
    "Not carried yet: `renderDetails`, a gap by reason: the sheet's height is measured from the text it lays out, and a node the app gives is a DOM node that no WebGL face can draw (the reason `background` takes an image URL), so a custom body has no height to be given; the pinch; the scale bar; the Index, the reticle and the stepping between places of a kind; and the wide layout's side panel (the sheet is always the narrow one, so it opens over the bottom half of the board: a pin pressed under it is brought above it, but a route that lies under the sheet stays hidden until it closes).",
  ],
};
