# Migration guide

What to change when you upgrade Goozz UI. Goozz UI is still 0.x, so a minor release can break the API. Each break is listed here, with the old and the new name. Old names are removed, with no deprecated aliases.

## Upgrade steps

1. Use React 19 and React DOM 19. React 18 is not supported since 0.32.
2. Update the packages together, so `@goozz-ui/ui` and `@goozz-ui/icons` match.
3. Run your type check (`tsc --noEmit`). Renamed and removed props show up as type errors. Fix them with the tables below, one release at a time.
4. Projects that copied components from the shadcn registry: add them again (`npx shadcn@latest add`), or apply the same renames to your copies.

Terminal:

```bash
npm install @goozz-ui/ui@latest @goozz-ui/icons@latest react@19 react-dom@19
# Spatial (3D / VR / AR) also needs
npm install three @react-three/fiber@9 @react-three/xr@6
```

## 0.32 → 0.33

Everything is on React 19 now, Alert has a warning colour, and DataTable runs on TanStack Table 9.

### What breaks and how to migrate

- `@goozz-ui/icons` 0.3.0 needs React 19 (peer `^19.0.0`, still optional). `@goozz-ui/ui` depends on `^0.3.0`.
- DataTable uses `@tanstack/react-table` 9. Type `columns` with the new `DataTableColumnDef<T>` export instead of TanStack's `ColumnDef<T>`. Row types must satisfy TanStack's `RowData`. `facetFilter` is now `FilterFn<DataTableFeatures, any>`. The `pin` prop keeps `"left"` and `"right"`. Projects that copied `data-table` from the registry get `@tanstack/react-table@^9.3.1`.

DataTable columns:

```tsx
// 0.32: TanStack Table 8
import type { ColumnDef } from "@tanstack/react-table";
const columns: ColumnDef<Plot>[] = [/* … */];

// 0.33: TanStack Table 9
import { DataTable, type DataTableColumnDef } from "@goozz-ui/ui";
const columns: DataTableColumnDef<Plot>[] = [/* … */];
<DataTable columns={columns} data={plots} pin={{ left: ["id"], right: ["actions"] }} />
```

## 0.31 → 0.32

The API is cleaned up in one step: names match across 2D and Spatial, old names are removed with no deprecated aliases, and React 18 is no longer supported. Update the calls in the table before upgrading.

### What breaks and how to migrate

| Old | New | Applies to |
|---|---|---|
| `loading` | `pending` | Button |
| `label` | `aria-label` | DataTable, Inventory, SkillTree, Gallery, Shop, CharacterPortrait |
| `searchPlaceholder`, `errorText` | `labels.searchPlaceholder`, `labels.error` | DataTable |
| `empty` | `emptyText` | DataTable, SpatialDataTable, CommandPalette, Chart, NotificationCenter |
| `initialSort` | `defaultSorting` | DataTable, SpatialDataTable |
| `HeadCell` (export) | removed from the exports | DataTable |
| `menuLabel`, `resizeLabel`, `unreadLabel` | `labels.menu`, `labels.resize`, `labels.unread` | AppShell, SplitPane, NotificationCenter |
| `backLabel`, `nextLabel`, `finishLabel` | `labels.back`, `labels.next`, `labels.finish` | Onboarding |
| `size` | `slotSize` | ItemSlot |
| `hideSingleQuantity` | `showSingleQuantity` (default `false`) | ItemSlot |
| `enabled` | `disabled` (inverted) | ItemTooltip |
| `onSelectedChange`, `maxQty` | `onSelect`, `maxQuantity` | Crafting, SpatialCrafting |
| `emptyText` | `labels.empty` | OrderBoard, SpatialOrderBoard |
| `selected`, `defaultSelected` | `selectedIndex`, `defaultSelectedIndex` | Inventory, SpatialInventory |
| `allLabel` | `labels.all` | Inventory, Gallery, Shop |
| `selected`, `defaultSelected` | `selectedId`, `defaultSelectedId` | SkillTree, SpatialSkillTree |
| `onOpenChange` | `onOpenIdChange` | Gallery, SpatialGallery |
| `progressLabel`, `lockedName` | `labels.progress`, `labels.locked` | Gallery |
| `onMarkerSelect` | `onSelect` | GameMap, SpatialGameMap |
| `lockedName` | `labels.locked` | GameMap, MiniMap |
| `onOpen` | `onActivate` | MiniMap |
| `onSelectDay` | `onSelect` | SeasonCalendar, SpatialSeasonCalendar |
| `onSelectSeries` | `onSelect` | TimeSeriesChart, SpatialTimeSeriesChart |
| `onCurrencySelect` | `onActivate` | CurrencyBar, SpatialCurrencyBar |
| `ariaLabel` | `aria-label` | GrowthTimer, SpatialGrowthTimer, SpatialKnob |
| `format` | `formatTime` | GrowthTimer, SpatialGrowthTimer |
| `format` | `formatValue` | MotionNumber |
| `onSelect` (activation) | `onActivate` | Shop, Leaderboard, BuffBar, SpatialShop, SpatialLeaderboard, SpatialBuffBar |
| `confirmLabel`, `skipLabel` | `labels.confirm`, `labels.skip` | PerkPicker, SpatialPerkPicker |
| `freeLabel` | `labels.free` | PriceTag (Spatial PriceTag keeps `freeLabel`) |
| `secondaryAction.onClick` | `secondaryAction.onPress` | SpatialRewardReveal |
| `tone="danger"` | `variant="destructive"` | GameShellMenuItem |
| `hideHeader` | `showHeader` (inverted) | Achievements |
| `size` (tuple) | `dimensions` | SpatialPanel, SpatialPaperTear, SpatialParallax, SpatialSwitch |
| `size` (number) | `side` | SpatialCheckbox, SpatialRadioGroupItem |
| `onClose` | `open`, `defaultOpen`, `onOpenChange` | SpatialPanel |
| `tone` | `variant` (`0 \` | 1 \ | 2`)` | SpatialTree |
| `SpatialMenuItem` | `SpatialDropdownMenuItem` | Spatial menus |
| `SpatialSelectOption` | `SpatialSelectItem` | Spatial select |
| `ScoreboardSide` | `SpatialScoreSide` | Spatial scoreboard |
| `MenuBoard` | `SpatialMenuBoard` (internal, not supported API) | Spatial select |
| `onChoose` | `onSelect` | MainMenu, LevelSelect, CharacterSelect, TeamSelector |
| `selected` | `selectedId` | MainMenu, LevelSelect, CharacterSelect, TeamSelector |
| `onStep` | `onIndexChange` | TutorialOverlay |
| `onChange` | `onValueChange` | SettingsPanel |
| `onChange` | `onReadyChange` | ReadyCheck |
| `onChange` | `onKeysChange` | InputMapper |
| `onChange` | `onBagsChange` | TradingPanel |

### Behaviour changes

- CardHand, CardGrid, Inventory and TimeSeriesChart show the highlight when uncontrolled. They keep their own selection.
- ReadyCheck: a consumer `onClick` now runs before the toggle. Call `preventDefault()` to stop the toggle.
- React 18 is no longer supported. The peer range is `^19.0.0`. `@goozz-ui/icons` keeps its own peer range, which still allows React 18.

Everything else in each release, including what was added, is in the [changelog](https://github.com/goozz-ui/goozz-ui/blob/main/CHANGELOG.md).

Docs: https://www.goozz.io/docs/migration/
