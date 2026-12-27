# Introduction

Goozz UI brings tactile controls to web apps, games, simulations and immersive scenes: 206 React components built on Radix UI and Tailwind CSS v4.

[Install it](https://www.goozz.io/docs/installation/) from npm or the zero-config shadcn GitHub Registry.

## What you get

### Blocks you can press

Every control has depth. Hover lifts it, and pressing sinks it into its wall with a little squash and optional procedural Web Audio sound.

### Games & simulations

A full 2D [Game Kit](https://www.goozz.io/docs/game-ui/) (GameShell, inventory, cards, world map, shop, quests, crafting, farming) plus Knob, Gauge, StatusIndicator and TimeSeriesChart.

![Tiny Farm mid-game: ripe rice ready to harvest, young corn growing and the coin count, under the words Grow a tiny farm.](https://www.goozz.io/play/art/tiny-farm.webp)

### 3D, VR & AR

Mount physical 3D buttons, gauges, labels and panels on objects in WebGL, VR and AR scenes with [Goozz Spatial](https://www.goozz.io/docs/spatial/). 2D apps load no Three.js.

![The Pump Station app: the 3D pump with valves and gauges, the 2D schematic and the Inspector with a pressure chart.](https://www.goozz.io/play/art/pump-station.webp)

### Seven palettes & five materials

Every component works in each [palette](https://www.goozz.io/docs/palettes/), from pure White to pure Black, and in [Plastic, Liquid Glass, Paper, Pencil and Business](https://www.goozz.io/docs/materials/). All text pairs pass WCAG AA, and motion respects reduced motion.

### Goozz Icons

160 line icons in `@goozz-ui/icons`, with lucide-react names and props and a soft tint in your palette's colours. Goozz Icons draw a soft tint under the line by default; pass `tint={false}` (or set `--gz-icon-tint: 0`) for a plain line icon like Lucide. [Browse the gallery](https://www.goozz.io/docs/icons/).

## How it is built

- **Tokens** in one JSON file become CSS variables: base sizes, depth, motion, and colour roles per palette.
- **Type** is [Goozz Sans](https://www.goozz.io/docs/fonts/goozz-sans/) by default (Plastic, Glass) and [Goozz Paper](https://www.goozz.io/docs/fonts/goozz-paper/) in the Paper material; [`data-font`](https://www.goozz.io/docs/materials/#typeface) picks one over the material.
- **Skins** are plain classes (`gz-button`, `gz-card`) in one stylesheet, `goozz.css`. Tailwind is optional.
- **Components** follow shadcn/ui and Radix UI conventions, paired with optional procedural Web Audio cues via [GoozzSoundProvider](https://www.goozz.io/docs/sound/).
- **Icons** are [Goozz Icons](https://www.goozz.io/docs/icons/) (`@goozz-ui/icons`): the kit's components draw with them, and your app can too. They take lucide-react's names and props, so a shadcn/ui project swaps one import line.
- **Goozz Spatial** lives at `@goozz-ui/ui/spatial` on React Three Fiber and WebXR, sharing the exact same design tokens, version and callbacks across Desktop 3D, VR and AR.
- The class names map one-to-one to [Unity UI Toolkit (USS)](https://www.goozz.io/docs/unity/), for games that share the look across web and native engines.

Goozz UI is MIT-licensed and can be used in commercial projects. The package includes Atelier, a standalone example of how to explain a physical interaction in context. It runs locally without an AI account.

Docs: https://www.goozz.io/docs/
