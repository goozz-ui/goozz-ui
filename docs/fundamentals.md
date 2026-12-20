# Fundamentals

Design system foundations

Build a page with the same roles and scales as Goozz controls. Switch the palette or material in the toolbar to compare every specimen live.

## Colour

Pair each fill with its matching text role. For ordinary copy use `--gz-text` on `--gz-surface`. Explore all five themes in [Palettes](https://www.goozz.io/docs/palettes/).

**primary**: Aa

`--gz-primary`Main actions & focus

**secondary**: Aa

`--gz-secondary`Supporting surfaces

**success**: Aa

`--gz-success`Confirmations & live

**info**: Aa

`--gz-info`Neutral highlights

**reward**: Aa

`--gz-reward`Milestones & boosts

**danger**: Aa

`--gz-danger`Destructive actions

## Typography

Use the text family for body copy and the display family for titles of 24px and up. Keep paragraphs at `sm` (14px) or larger.

`font-size-xl`Display · Section & card headings

Greenhouse — tactile surfaces

`font-size-lg`Text · Lead lines & dialog titles

Greenhouse — subheadings and callouts

`font-size-md`Text · Default body size

Greenhouse — comfortable body copy across forms and docs

`font-size-sm`Text · Dense controls & captions

Greenhouse — compact labels, metadata and table cells

## Spacing

Start with `2` between related controls, `4` between cards and `6` between sections. Layout gap numbers map directly to these tokens.

`space-1`4px

`space-2`8px

`space-3`12px

`space-4`16px

`space-5`20px

`space-6`24px

`space-8`32px

`space-10`40px

`space-12`48px

## Radius

Use `md` for controls, `lg` for cards and `xl` for dialogs. Reserve `full` for pills and circular controls.

**sm**: 8px

**md**: 12px

**lg**: 16px

**xl**: 22px

**full**: 999px

## Elevation

Use the depth scale for a solid tactile edge. Keep the shadow anchored to the surface below it; materials adapt how depth is rendered.

Pressed`depth-press`Active button depth

Subtle`depth-lift-sm`Chips & compact pills

Default`depth-lift`Buttons & resting cards

Hover`depth-lift-hover`Lifted interactive state

## Motion

Press and hold to feel rest vs active states. Tune timing profiles and export presets in [Motion Studio](https://www.goozz.io/docs/motion/#studio).

Compare rest, hover and press depth

`instant`**80 ms**: Press feedback

`fast`**140 ms**: Hover & focus

`base`**220 ms**: Toggles & tabs

`slow`**360 ms**: Dialogs & sheets

## 2D layout

Center a page with `Container`. Stack sections vertically with `Stack`, wrap actions in `Inline` and let `Grid` fit columns to available width.

[**Layout examples & API**: Container, Stack, Inline and Grid primitives](https://www.goozz.io/docs/components/layout/)[**All design tokens**: Every radius, space, depth, type and motion variable](https://www.goozz.io/docs/tokens/)

## API conventions

Props follow consistent rules across 2D and Goozz Spatial. Where a component differs, its docs page states the exception.

### Refs

2D components pass `ref` to their root element (React 19). Spatial components in a scene pass `ref` to their root `THREE.Group`; overlays on a SpatialLayer and compound parts do not.

### Controlled state

`value` / `defaultValue` / `onValueChange`; `open` / `defaultOpen` / `onOpenChange(open)`; selection uses `selectedId` / `defaultSelectedId` / `onSelect(entity | null)`. Pressing without selecting uses `onActivate` or a verb such as `onBuy`.

### Busy & error

`pending` means an action is in flight; `loading` (Leaderboard) draws skeleton rows. `error` is `boolean | string`; a string becomes the tooltip.

### Sizes & tones

`size` is `"sm" | "md" | "lg"` (`"default"` aliases `"md"` on Button, Avatar and Progress). `variant` picks the skin (`"destructive"`) and `tone` picks a colour role (`"danger"`). `kind`, `effect` and `layout` name motion or particle types.

### Strings & i18n

Translatable text lives in `labels` (`Partial<XLabels>`); `title` and `emptyText` are content. `label` is visible text (and screen-reader mirror text in Spatial); icon-only controls take `aria-label`.

### Formatters & Spatial events

Formatters follow `format<Thing>(value, ...)` (`GameMenu.formatValue(setting, value)` keeps its order). Spatial uses `onPress` / `onRowPress` where 2D uses `onClick` / `onRowClick`. `SpatialPurchaseDialog.error` takes a string (painted on canvas).

### Kept exceptions

`Inventory` (`selectedIndex`), `SeasonCalendar` (`selectedDay`), `CharacterInfo` (`selectedEquipment`), `PerkPicker` (`value`), `GameMenu.values` (controlled), `Calendar.disabled` (predicate), `DataTable` (`enableSelection`, `onRowClick`), `PaginationLink.isActive`, and internal `PortalTheme`.

Docs: https://www.goozz.io/docs/fundamentals/
