# Fundamentals

Build a page with the same roles and scales as Goozz controls. Switch the palette or material in the toolbar to compare the samples.

## Colour

Pair each fill with its text role. For ordinary copy use --gz-text on --gz-surface. Explore the [palettes](https://www.goozz.io/docs/palettes/).

primarysecondarysuccessinforewarddanger

## Typography

Use the text family for body copy and the display family for titles. Keep paragraphs at sm or larger.

xl · Greenhouselg · Greenhousemd · Greenhousesm · Greenhouse

## Spacing

Start with 2 between related controls, 4 between cards and 6 between sections. Gap numbers select spacing tokens.

14px

28px

312px

416px

520px

624px

832px

1040px

1248px

## Radius

Use md for controls, lg for cards and xl for dialogs. Reserve full for pills and circular controls.

smmdlgxlfull

## Elevation

Use the depth scale for a solid edge. Keep the shadow on the surface below it. Materials can change how depth is drawn.

presslift-smliftlift-hover

## Motion

Press and hold to compare rest and active states. Use fast for hover, base for state changes and slow for larger transitions. Tune profiles and export presets in [Motion Studio](https://www.goozz.io/docs/motion/#studio).

## 2D layout

Center a page with Container. Stack sections vertically, wrap actions in Inline and let Grid fit columns to the available width.

[Layout examples and API](https://www.goozz.io/docs/components/layout/)[All design tokens](https://www.goozz.io/docs/tokens/)

## API conventions

Props follow the same rules in 2D and in Goozz Spatial. Where a component differs, its page says so.

- **Refs.** 2D components pass `ref` to their root element (React 19). Spatial components that stand in the scene take `ref` to their root `THREE.Group`; overlays on a SpatialLayer and compound parts do not.
- **Controlled state.** `value` / `defaultValue` / `onValueChange`; `open` / `defaultOpen` / `onOpenChange(open)`; selection is `selectedId` / `defaultSelectedId` / `onSelect(entity | null)`. `onSelect` only reports a change of selection; pressing an item without selecting it is `onActivate` or a verb such as `onBuy`.
- **Exceptions that stay.** Inventory selects by slot, so `selectedIndex`. SeasonCalendar selects a day number, so `selectedDay`. CharacterInfo selects an equipment slot (`selectedEquipment`, `onEquipmentSelect`). PerkPicker is a form value (`value` / `onValueChange`). GameMenu `values` is controlled only: your app persists settings. Calendar `disabled` is a predicate `(day) => boolean` (react-day-picker). DataTable keeps `enableSelection` and `onRowClick` (TanStack naming).
- **Busy and error.** `pending` means an action is in flight; `loading` (Leaderboard) means the data is not there yet and draws skeleton rows. `error` is `boolean | string`; a string becomes the tooltip.
- **Sizes and tones.** `size` is `"sm" | "md" | "lg"` (`"default"` is accepted as `"md"` on Button, Avatar and Progress). Pixel sizes are named for what they size (`slotSize`); CharacterPortrait, MiniMap and Crosshair keep a pixel `size`, and so does SpatialCharacterPortrait. `variant` picks the skin and `"destructive"` is the danger skin; `tone` picks a colour role and `"danger"` is its danger value (ComboCounter and CharacterStatus accept both). `isActive` on PaginationLink stays for shadcn parity. `kind`, `effect` and `layout` (SpeedLines, SceneWeather, SceneTransition, RewardChip) name a motion or particle type, not a skin.
- **Strings.** Translatable text goes in `labels` (`Partial<XLabels>`); `title` and `emptyText` are content. `label` is visible text (Knob, Gauge, GrowthTimer, ComboCounter); an accessible name without visible text is `aria-label`. In Spatial, `label` is the name the screen-reader mirror reads.
- **Formatters.** `format<Thing>(value, ...)`. GameMenu `formatValue(setting, value)` keeps its argument order.
- **Events in Spatial.** Spatial uses `onPress` and `onRowPress` where 2D uses `onClick` and `onRowClick`. SpatialPurchaseDialog `error` is a string (it is painted on the canvas); the 2D one takes a ReactNode.
- **Internal helper.** `PortalTheme` carries the material and palette into Radix overlays. It is importable but not part of the stable surface.

Docs: https://www.goozz.io/docs/fundamentals/
