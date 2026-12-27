# Goozz UI changelog

## 0.45.0 · 2026-12-27

### Changed

- Paper: a control that stands on its own is now torn paper too, with folds and a stained edge, not flat colour on the page. Buttons are scraps, dyed when they carry colour: hover lifts them and a press lays them flat. Fields, tabs, toggles, codes, choice cards, message boxes, badges and keys are torn slips. On a sheet, fields and tabs stay flat, as before.
- Paper: Accordion, Trace, Site Header and Site Footer are torn sheets, photos are prints with a paper border, and knobs, avatars, steppers, sliders and progress bars have the grain and the soft edge of paper.
- The docs pages lose their drawn outlines on Paper.

### Fixed

- Paper: the chosen item of an App Shell sidebar had dark words on a dark button.
- Paper: the fixed columns of a Data Table carry the folds of the sheet and no longer show as a flat panel.

## 0.44.0 · 2026-12-27

The 3D kit gets the cozy look: hand-built scenes, illustrated water and Paper in 3D.

### Added

- Spatial Water: illustrated water for a miniature scene, with pale shallows, a deep blue further out, light on the bed and foam round the shores you name.
- Paper in 3D, VR and AR: the outermost board is a torn sheet of thin card with soft folds and a stained rim. Buttons, fields, washes and patches on it are flat ink, as in 2D.
- `stone`, a new surface for `SpatialWorld`, `SpatialSurface` and `SpatialModel`.
- Hero: the opening of a page, with a title, a short line, actions and a picture. It folds by its own width.
- Pricing: plans side by side on one sheet, with a suggested plan marked by a badge. They stack when the sheet is narrow.
- Starters: the home pages of Cozy Site, Cozy Shop and Cozy Booking now open with Hero, and Cozy Site shows its prices with Pricing.

### Changed

- The scenes of Spatial World are built by hand, not from raw solids: every edge is rounded, the roof is laid in tiles, and no two tiles, stones or trees have quite the same colour. The cottage and the castle stand in water with lotus leaves and a boat.
- `SpatialSurface` in a world draws plaster, stone, wood, paper and fabric in the space of the piece, so the grain no longer stretches or turns into stripes. It needs no UVs.
- `SpatialLighting` has a lower, warmer sun and shade the colour of the sky. Under Lantern and Black a world is a night scene that stays readable. `SpatialEnvironment` sets neutral tone mapping on the canvas while it is mounted.

## 0.43.0 · 2026-12-27

Goozz UI is now a cozy starter kit for websites, apps, shops and bookings, as well as games.

### Added

- Starters: four Next.js projects, each made with one command and dressed in Goozz from the first page. [Cozy Site, Cozy App, Cozy Shop and Cozy Booking](https://www.goozz.io/docs/starters/).
- Site Header: links and actions that fold into a side sheet when the header is narrow, with dropdowns, a skip link and an optional sticky bar. Site Footer: link columns and a last row.
- Prose: type for articles, Markdown and policies.
- Board: cards in columns. Move them with the mouse, or with a menu for the keyboard and touch.
- Timeline: dated events in order, with tones and icons.
- Cart: quantities, extras, discounts and a total, in any currency.
- Time Slots: pick a free time of the day, in the time zone you choose.
- Tool Dock: the build bar of a game, a row of picture tools with the options of the chosen one. Swatch Picker: pick one colour from a small set.
- Paper is a new material: `data-material="paper"`. The outer container is one quiet sheet of paper with round torn edges and soft folds, and everything on it is flat ink: hairlines, washes and patches in place of outlines and walls. Colour is kept for content and the one main action. It is CSS only (`@goozz-ui/ui/paper.css`, already inside `goozz.css`) and works in all seven palettes. Every core component and every Game Kit board is drawn for it. In 3D, Paper is drawn as Plastic for now. Firefox shows plain round sheets, because it cannot cut the torn edge.

### Changed

- **Breaking:** the coloured-pencil look that was called Paper is now **Pencil**. To keep it, change `data-material="paper"` to `data-material="pencil"` and `paper.css` to `pencil.css`. In 3D, `material="paper"` becomes `material="pencil"`. The registry items are `pencil` and `pencil-spatial`, in place of `paper` and `paper-spatial`.
- The import `@goozz-ui/ui/paper` still works and is the same as `@goozz-ui/ui/pencil`. `SpatialPaper` and `paperifyMaterial` still work and are the same as `SpatialPencil` and `pencilifyMaterial`.

## 0.42.2 · 2026-12-26

### Fixed

- Understory: when the frame rate dropped once, the picture stayed less sharp until the page was reloaded. The sharpness now comes back when the frames come easily again.
- Understory: a young tree between the camera and the hiker opens up, so he is never hidden behind a branch.
- Understory: the forest floor no longer smears on slopes, or shows a repeating pattern far away.

### Changed

- Understory is an open world. There are no levels to unlock and no end screens: walk anywhere in the valley from the first step, in any order. Where a story begins, the hiker may take it or walk past, and when it is done the walk goes on.
- Understory: nothing stops the hiker but wood and stone. He climbs any slope or cliff with his hands, swims where the water is deep, steps over the fallen trunk by himself, and finds his way round trees he runs into.
- Understory: the edge of the map is gone. The forest grows on in every direction, for more than two kilometres, with the same ground, plants and light.
- Understory: a view that takes the camera can be left by walking on.
- Understory: the map shows where every story begins and takes you there. The pond stays full once the dam is mended, and animals are out in the part of the valley you walk through.
- Understory: in the first part the sun climbs above the hill while you walk, so it reaches the forest floor and throws long shadows.
- Understory: light under the trees comes from the gaps between them, and the eye adapts slowly between shade and open ground.
- Understory: low plants cover the floor between the ferns, and the needles of young trees are darker.
- Understory: the mirror of the lake is drawn only where the lake can be seen, so the forest has less to draw.

## 0.42.1 · 2026-12-25

### Fixed

- Understory: after a pause or a look at the map, the hiker's legs could stay folded until the game was reloaded.
- Understory: on a slope the hiker stands with his feet closer together instead of folding one leg.
- Understory: the outline of the hiker no longer has a saw-tooth edge.

### Changed

- Understory: walking, jogging and running are three recorded gaits, mixed by speed, and a foot on the ground stays where it came down. Jumps land in step with the run.
- Understory: skin, cloth and the ground under the hiker have finer detail and contact shade, and the mist no longer veils what is close to the camera.

## 0.42.0 · 2026-12-25

What building Understory, a 3D forest game, asked of the kit.

### New

- Held controls: `useGameControls` for walking, running, jumping and aiming, from keys, mouse, gamepad and touch, with your own action names. Your game loop reads them each frame, and nothing stays pressed when the window loses focus.
- Key Hint: a key as it is printed, "Shift" for `ShiftLeft` and "Right click" for `Mouse2`.
- Game HUD: `InteractPrompt` shows the key, the gamepad button or a plain button, by what the player used last. `Cinematic` has film captions with Skip, `ChapterTitle` the name of a place, and `FrameRate` the frames per second.
- Game Shell: `onPicture` keeps a HUD readable over a photo or a 3D scene. `autoHide` and `watch` let it leave and come back. Overlays have a wide size, `xl`.
- Virtual Joystick: `floating`, `deadZone` and `runAt`, past which the player runs. Action Button: `onPress` and `onRelease`.
- 3D: a camera with `preset="follow"` and a ref as its `target` stays behind an object as it moves and turns. `reach` widens the shadows and the fog.
- VR: with `teleport`, point at any place on the floor to stand there.

### Fixed

- Buttons, inputs and selects are at least 44 px tall on touch screens without a `GoozzProvider` too.
- Game Shell overlays take the focus when they open, however they were opened, and keep Tab inside.
- Game Map: a place name near the right edge of the map moves to the left of its pin, in 3D too. A small map may be 160 px tall; the minimum was 260.
- Virtual Joystick works while another finger is on the screen.

### Changed

- VR: the three fixed landing rings are gone. The ring follows where the controller points.
- Understory: rock faces are solid, grass stays full around the player, Shift runs through bushes and shallow water, and jumps come from motion capture. Feet stand on slopes and stones, and the body leans into turns and hills.

## 0.41.0 · 2026-12-25

A new look for the maps, and better drawn fonts.

### Changed

- Goozz Paper 0.6: letters are kerned, heavy weights keep their corners open, & and @ match the letters around them, and the Vietnamese hook above is clear in ổ, ẩ and ể.
- Goozz Paper: figures now take their natural width, as in Goozz Sans. Where numbers must line up in a column, set `font-variant-numeric: tabular-nums`; the kit's own tables, scores and timers already do.
- Goozz Sans 0.23: accents stand a little clear of the letters.
- Number fields in the Paper material are set in Goozz Paper again. Skill Charge's percentage and Currency Bar's amounts keep their width as they count.
- Game Map and MiniMap have a new look: a survey sheet on old paper, with brown ink, round pins, red routes and region names in wide capitals. A region that is not discovered is left blank. The sheet keeps its colours in every palette and material.
- Game Map: an Index replaces the floating search and filter chips. It lists each kind of place, with search, how many there are, a way to step to them and a way to hide them.
- Game Map: the sheet of a place steps to the next and previous place of its kind, and says how far away it is when you pass `scale`.
- Game Map: arrow keys aim a reticle, Enter opens the place in it or sets a waypoint, and I opens the Index.
- Game Map: a red line joins the player and the waypoint. Setting a waypoint again on the flag clears it: `onWaypointChange` gets `null`.
- 3D Game Map has the same sheet, pins and red line. It keeps its own search and chips.

### Breaking

- The CSS classes and variables of the old map controls are gone: `.gz-map__top`, `.gz-map__chip`, `.gz-map__zoom`, `.gz-map__fab`, `--gz-map-water` and `--gz-map-cloud`. No prop has changed. If you style the map, use `--gz-map-paper`, `--gz-map-halo`, `--gz-map-ink`, `--gz-map-route` and `--gz-map-fog`.

## 0.40.0 · 2026-12-24

Parts for chat, three more controls, and a Game Kit that looks finished in Paper and Liquid Glass.

### New

- Message and MessageList: chat bubbles for you, others and an assistant. The list stays at the newest message, and offers a way back when you scroll up.
- Composer: a message field that grows with the text, with attachments, send and stop.
- Trace: the steps a job or an assistant is taking, each running, done or failed.
- Carousel: swipe, drag, arrow keys, buttons and dots.
- Input OTP: a code in separate cells. Paste the whole code into any of them.
- Radial Menu: up to eight actions on a ring around the button that opens them.
- Media Library: every file of an app, with search, filters, pages, a page for each file, delete, upload and choose.
- Photo Gallery: pictures in a grid with a big view. Pass `onFiles` and it takes new ones, with progress, errors and remove.

### Changed

- File Upload: a row can show a small preview of its picture, with the new `preview` prop.
- Liquid Glass: Gauge, Skill Tree, teams and the season pass are glass. They kept the plastic look before.
- Paper: teams, the season pass and the Skill Tree legend are drawn in pencil.
- Skill Tree on a phone: the zoom keys have their own row above the tree and no longer cover a skill.

### Fixed

- Paper: a bottom sheet had no drawn background.
- Paper: pencil lines no longer run across the amounts in Daily Reward, the Growth Timer, the time on an order or the names in the Skill Tree. Skill nodes keep their round, square and diamond shapes.
- Contrast: Scoreboard names and combat bars in Business, and today in Day Clock, your own Leaderboard row and the Paper card foot on Lantern now read at 4.5:1 or more.
- Tabs with long labels wrap inside their track on narrow screens.

## 0.39.0 · 2026-12-23

### New

- White and Black, palettes without a tint: White (`data-palette="white"`, pure white with black ink) and Black (`data-palette="black"`, pure black with white ink). Only states such as success, danger and rewards keep a colour. Both work in every material, in 2D and 3D, and pass WCAG AA.

### Fixed

- Business: a Badge with no `variant` had text at 2.5:1 to 3.1:1 on its tint in the light palettes. It now reads at 4.5:1 or more.

## 0.38.1 · 2026-12-22

### Fixed

- Spatial Gauge: the number and its caption stay readable at every size. In 0.38.0 the number shrank to a third of its size on the default dial.
- Spatial Gauge: text is centred on the dial and on its marks, and the number keeps one size while the needle moves.

## 0.38.0 · 2026-12-22

The Business material, gone over part by part, and four new starters to go with it.

### Changed

- Business: a filled button is the main action. Destructive buttons and badges are now a light tint with a clear edge.
- Business: the rim of every control reaches 3:1 contrast on a card and on the page, in every palette. Focus and error rims are 2px.
- Business: disabled controls, tracks, Stepper, Rating, File Upload, Number Field, Time Series Chart, Gauge and Data Table are calmer, and chart text is easier to read.
- Business Studio: CRM, Analytics, Admin and Operations each open with their own overview. Records are added and edited in a sheet, and every change can be undone.
- A selected interactive Card (`aria-checked`, `aria-pressed` or `aria-selected`) shows its own ring.

### Fixed

- Business at night: shadows no longer glow, and gauge marks, the Offline lamp and today's date are visible.
- Command Palette: the pointer and the arrow keys share one highlight.
- Popovers, menus, tooltips and hover cards keep 8px from the edge of the screen.
- Gauge, 2D and 3D: tick labels no longer touch their marks, and the 3D readout keeps clear of them.

## 0.37.1 · 2026-12-22

### Fixed

- Docs, VR and AR on the emulated headset: the "Exit VR session" bar no longer covers small components, the page no longer shows through the scene, and the view starts looking at the component.

## 0.37.0 · 2026-12-22

The form and action parts of 0.36, now in 3D, VR and AR too.

### New

- Spatial Input Group, Tag Input, Date Picker and File Upload.
- Spatial Rating, Stepper, Copy Button, Hover Card and Context Menu.
- Spatial Data Table takes `labels`: every word of the table in your language, the same ones the 2D table takes. Spatial Table takes `sortBy` for the name of its sort buttons.
- Spatial Calendar takes `labels`, as Calendar does.

### Changed

- Button: while `pending`, the spinner stands where the label was and the button keeps its width, so nothing beside it moves. Screen readers still hear the label. Spatial Button too.

### Fixed

- Liquid Glass: a pending Button stays glass. It turned to plastic until the work was done.
- Spatial text keeps its last letters on Windows and Linux, and after a change to Paper. Some words were cut off at the end.
- Paper in 3D: the last letters of a label are as dark as the rest.
- Spatial Calendar: the month stands in the middle of its board, and the band of a range takes its own colour. It was black.

## 0.36.1 · 2026-12-22

### Fixed

- Safari with Reduce Motion on: a closed Dialog, Sheet, menu or popover always goes away. Now and then it stayed over the page and blocked it.

## 0.36.0 · 2026-12-22

Nine more parts for forms and actions, and a bottom Sheet you can drag shut.

### New

- Input Group: an icon, a unit or a button inside the same well as the text. A click on the icon goes to the field.
- Date Picker: one day or a range, with days you can switch off. A form receives the date as `2026-12-22`.
- Tag Input: Enter or a comma adds a tag, a pasted list adds them all, and Backspace takes the last one back.
- File Upload: drop files or pick them, with type and size limits, progress and a plain reason for each file it refuses.
- Rating: stars to pick with a pointer or the arrow keys, and part-filled stars to show an average.
- Stepper: where you are in a few steps. It turns vertical when its own box is narrow, and can lead back to finished steps.
- Copy Button: copies a value and says so, to screen readers too.
- Spatial Form Field, Number Field, Combobox and Alert Dialog: the four form parts of 0.35, in 3D, VR and AR.
- Hover Card: a preview of what is behind a link, on hover and on keyboard focus.
- Context Menu: the actions of a thing on right click, a long press or the menu key.
- Sheet: a bottom sheet closes with a drag or a flick on its bar. The bar was only drawn before.
- EmptyState takes `art` and a `title`.
- PaginationLink takes `asChild`, for your router's link.
- Words you can translate: `labels` on Calendar, every word of DataTable through its `labels`, `closeLabel` on Dialog and Sheet, `thumbLabels` on Slider, and the text of the Pagination steps.

### Changed

- Pagination and DataTable: more room between the page buttons, in Spatial too.
- Table and DataTable: the sort buttons and the row checkboxes are easier to hit with a finger.
- Menus: a long item that wraps keeps its distance from the next one.

### Fixed

- Button: the keyboard focus comes back when `pending` ends. It was lost with the button switched off.
- Liquid Glass: the row you are on in a Select, a menu or a Combobox shows on light palettes. Spatial menus too.
- Paper: EmptyState, Inspector and the bar chart are drawn in pencil. They kept the plastic shadow.
- Calendar: a day that the app clears no longer stays selected on screen.

## 0.35.0 · 2026-12-22

Four parts a form was missing, and product pages that show them at work.

### New

- Field: a label, a hint and an error message wired to their control for the keyboard and for screen readers. Works with Input, Textarea, Select, Combobox and Number Field.
- Number Field: type, press or hold the buttons, or use the arrow keys. Takes a comma or a point, stays between `min` and `max`, and gives `null` when empty.
- Combobox: a Select you can type in. It finds "Đà Lạt" from "da lat", groups its options and says when nothing matches.
- Alert Dialog: asks before a step that cannot be undone. A click outside does not close it, and the focus starts on Cancel.

### Changed

- Docs: the home, the four product pages and the showcase are laid out again. The demos run at full width, the 3D block shows its real scene before it loads, and the showcase lists each piece with a sample of it.

### Fixed

- A Select, a menu, a popover or a tooltip inside a Dialog or a Sheet lies over it. The edge of the dialog cut off its first row.
- Docs: the Play button above a demo has light words on red again.

## 0.34.2 · 2026-12-22

A feel pass over the core controls: every one answers a press, and none moves before you touch it.

### New

- Docs: a changelog page with every release since 0.31, linked from the sidebar and the footer.

### Changed

- Switch, Radio Group, Toggle, Tabs and Accordion answer a press. They changed nothing until it was released.
- Checkbox, Switch, Radio Group and Calendar play their landing once a hand has moved them. They played it as the page or a dialog opened. The Spatial ones follow.
- Tooltip: moving on to the next trigger shows its tag at once.
- Table: tighter cells on a phone, and a shade at the side that has more columns.
- DataTable: the toolbar keeps the column button on the line of the filters where there is room.

### Fixed

- A tap no longer leaves a piece in its hover look on a touch screen, across the whole kit and every material.
- Button, Toggle, Select, choice cards and interactive cards no longer flicker with the pointer on their lower edge. Their wall takes the click too.
- Calendar names the weekdays apart in Vietnamese (T2 to CN; it read "Th" six times), and raises only the first letter of its title. Spatial Calendar too.
- Calendar without a `locale` hydrates cleanly when the server that rendered it speaks another language.
- Tabs on a phone: labels without an icon sit in the middle of their tile.
- Switch: a disabled one that is on keeps its colour inside its dashed edge.

## 0.34.1 · 2026-12-22

A visual pass over Goozz Spatial: rounded corners that stay round, words that stay in their tiles, and an AR stage that sets boards down whole.

### New

- `SpatialIcon` takes `radius`, which clips the corners of its art.

### Changed

- Alert: the icon of the default variant takes the text colour. It was the outline colour, near black on Lantern.
- Spatial Dialogue Box tints the name plate and portrait with the speaker's colour, and Next is a chevron.
- Spatial Achievements: locked badges are sunken and dimmed, unlocked ones raised.
- Spatial Skill Tree draws its links as a wall with an inner line, and names stand on a plate.
- Spatial Day Clock frames its sky.
- Spatial Game Map: the search, the filter chips and the zoom keys are thin pieces laid out as in 2D, so they stop crowding each other and hiding the places. The keys are named "Zoom in" and "Zoom out" to a screen reader.
- Component demos stand on one wall and counter, and fill the width of a phone.
- Docs: the home and kit pages drop the small labels above headings and the row of badges, and a phone shows the actions before the film. Motion Studio uses the kit's own controls, with the result beside them.

### Fixed

- Spatial Alert, Accordion, Badge and other tinted faces painted square corners over their rounded border.
- Hex colours with alpha and durations in seconds, as a minified `goozz.css` writes them, are read correctly.
- Entering AR no longer mounts the scene anew, so what was open stays open. The invisible AR hit plane no longer hides the foot of a board.
- Liquid Glass: a piece's shadow no longer shows through the piece.
- Spatial Accordion: the last row keeps its lower edge.
- Spatial Character Info, Order Board, Crafting and Inventory: long words and counts stay inside their tiles.
- DataTable rows glide to their new order, and `MotionNumber` counts, with the minified `styles.css` too. They read `.22s` as 0.22 ms, so neither was ever seen. A sort clicked mid-glide starts from where the rows are.
- Spatial Accordion: a closed row says `aria-expanded="false"`, as the 2D one does.
- Skill Tree: the reason a skill cannot be learned has a full danger border instead of a bar on one side.

## 0.34.0 · 2026-12-22

Game Combat, Flow and Economy get real game parts: boss and player plates, ability tiles, team cards, save thumbnails and a season pass track. Every new prop is optional. Goozz Spatial builds with three 0.188 again.

### New

- BossBar takes an `icon` and becomes a boss plate with phase marks and a notched bar.
- TargetFrame takes `icon`, `level`, `shield`, `side="ally"` and children, so it also serves as the player's plate.
- HealthBar takes `shield`, a striped length after the health, and turns to `--gz-game-low` at a quarter or less.
- AbilityBar abilities take `icon`, `hotkey`, `cost`, `charges`, `color` and `total`: square tiles with a cooldown sweep. A tile keeps its size while it cools down.
- DamageNumber is outlined, with `floating` to rise and fade once. CombatLog events can carry an icon.
- MainMenu, LevelSelect, CharacterSelect and TeamSelector options take `icon`, `stars` and `color`; with an icon a choice is a card.
- TeamSelector options take `players` and `seats`, drawn as team cards, with `onInvite` for the empty seats.
- GamePlayer takes an `avatar`. SaveSlot takes `thumbnail`, `detail` and `current`. SettingsPanel takes `icons`.
- BattlePass rewards take `icon` and `rarity`, and BattlePass takes `progress`. LootTable entries take `icon` and `rarity`.

### Changed

- BattlePass is a horizontal track that scrolls sideways when it does not fit; it was a list of rows.
- TargetFrame shows its value on the bar and hides the bar's label from view; screen readers still get it.
- PlayerCard shows ready as a tick with a screen reader label, and PingIndicator adds signal bars.
- FriendsList buttons read "Invite"; the friend's name stays in the accessible name.
- Bloomguard uses TargetFrame for its hero plate.

### Fixed

- Goozz Spatial failed to build with three 0.188, which removed `SSAOPass`. `SpatialEffects` now uses Goozz's own copy of that pass.
- Lists, result stats, key caps, key bindings, the chat row and the selected option of a menu were styled only on the docs site. Their styles now ship in `goozz.css`.
- BossBar and TargetFrame use the enemy colour (`--gz-game-enemy`) instead of the player's green. The damage trail is pale, so it stands out on a red bar.
- The selected option of MainMenu, LevelSelect, CharacterSelect and TeamSelector is marked with a ring; the others are plain buttons.
- Cooldown shows the time left, then "Ready", instead of raw milliseconds on a full red bar. New token: `--gz-game-ready`.
- SettingsPanel uses the kit's Slider and Switch and shows each value. TradingPanel uses the kit's Input for the quantity.
- Item Card: flavour text is no longer cut off; the picture gives up the space.
- Skill Tree: the zoom buttons have their own strip on wide screens, and the last row's names are no longer clipped.
- Daily Reward: today's tile no longer overlaps the next day.

## 0.33.0 · 2026-12-20

Everything is on React 19 now, Alert has a warning colour, and DataTable runs on TanStack Table 9.

### Breaking changes / migration

- `@goozz-ui/icons` 0.3.0 needs React 19 (peer `^19.0.0`, still optional). `@goozz-ui/ui` depends on `^0.3.0`.
- DataTable uses `@tanstack/react-table` 9. Type `columns` with the new `DataTableColumnDef<T>` export instead of TanStack's `ColumnDef<T>`. Row types must satisfy TanStack's `RowData`. `facetFilter` is now `FilterFn<DataTableFeatures, any>`. The `pin` prop keeps `"left"` and `"right"`. Projects that copied `data-table` from the registry get `@tanstack/react-table@^9.3.1`.

### New

- Alert `variant="warning"`, in 2D and Spatial, on the new `--gz-tint-warning` and `--gz-warning` tokens (Spatial roles `tintWarning` and `warning`). The warning ink passes 4.5:1 on its tint in every palette. Toast `warning` is unchanged.

## 0.32.0 · 2026-12-20

The API is cleaned up in one step: names match across 2D and Spatial, old names are removed with no deprecated aliases, and React 18 is no longer supported. Update the calls in the table before upgrading.

### Breaking changes / migration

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
| `tone` | `variant` (`0 \| 1 \| 2`) | SpatialTree |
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

### Added

- Button, Avatar, Progress, SpatialProgress: `size="md"`, the same as `default`. Button: `variant="primary"`, the same as `default`.
- Progress, Switch, Slider, SpatialSwitch, SpatialSlider, SpatialProgress: `error` accepts a string, shown as the title text.
- Checkbox, RadioGroupItem, Toggle: `pending`, `error`, `sound`, as Switch has them.
- DataTable: controlled `sorting`, `rowSelection`, `pagination` with `default*` and `on*Change`.
- AppShell: `sidebarOpen`, `defaultSidebarOpen`, `onSidebarOpenChange`. SplitPane: controlled `size`.
- Onboarding: `step`, `defaultStep`, `onStepChange`. TutorialOverlay: `onIndexChange`.
- CommandPalette: `defaultOpen`, optional `trigger`. Calendar: `defaultSelected`.
- Crafting: `search` accepts a string. TimeSeriesChart: `height` accepts a string, `defaultSelectedId`.
- CardHand, CardGrid: `defaultSelectedId`. Gallery: `defaultOpenId`. Inventory: `defaultSelectedIndex`.
- CharacterStatus, ComboCounter: `tone="danger"`, the same as the destructive badge.
- GameMenu, RewardReveal, GameShellPanel, GameShellOverlay: `open` is optional, with `defaultOpen`; `onOpenChange` is optional.
- SpatialPanel: `open`, `defaultOpen`, `onOpenChange`.
- Exported types: `ButtonProps`, `ProgressProps`, `SliderProps`, `SwitchProps`, `DataTableProps`, `SpatialDataTableProps`. Each component with `labels` exports its `<Name>Labels` type and `DEFAULT_<NAME>_LABELS`.
- Game kit (game-combat, game-flow, game-input, game-economy): components accept rest props and `className`, forward `ref`, and take `labels` where they show text.
- Placeable Spatial components accept `ref` for their root group. Compound parts and overlays do not.

### Behaviour changes

- CardHand, CardGrid, Inventory and TimeSeriesChart show the highlight when uncontrolled. They keep their own selection.
- ReadyCheck: a consumer `onClick` now runs before the toggle. Call `preventDefault()` to stop the toggle.
- React 18 is no longer supported. The peer range is `^19.0.0`. `@goozz-ui/icons` keeps its own peer range, which still allows React 18.

### Not in 0.32.0

- Alert `variant="warning"` is deferred until the Spatial palette has a warning colour.

## 0.31.0 · 2026-12-20

- Package declarations resolve without a repository alias. The 2D entry supports React 18.2 and 19. Spatial needs React 19, Fiber 9 and XR 6.
- Studio exports CSS, JSON, TypeScript and React examples. The default material controls typography and elevation until edited.
- DataTable adds optional fixed-height windowing for read-only pages. Existing tables keep pagination.
- Game Studio starters support local save slots. SpatialStage adds performance samples and a fallback during WebGL context loss.
- The mobile product menu returns focus on Escape in WebKit.
- The package includes the goozz CLI. The MCP resource index publishes version and compatibility information.

## Moving from 0.30

Keep the existing root stylesheet and use the spatial subpath only in React 19 applications. Remove aliases added solely to work around declaration imports. Keep application aliases used by copied registry source. For copied components, review local customizations before accepting registry changes. Test keyboard navigation and reduced motion after updating.

## Stable release policy

The 1.0 public surface will consist of documented package exports, component props and documented tokens. Treat unlisted helpers as internal. Until release, test experimental XR interactions on target hardware. Mark deprecations in declarations and migration notes with a replacement before removing a stable API in a major version.

## Maintainer checks

Build the package and run `node scripts/api-snapshot.mjs`. Inspect every changed declaration, include migration notes, then run with `--record` only for reviewed changes. A changed digest signals a review, including for documentation changes.

Validate a release candidate against the packed archive in fresh projects. Verify npm versions, deployed docs and MCP index independently. For rollback, restore the previous lockfile and known good docs build. Repoint affected npm distribution tags to the last verified versions and publish a patch for installed consumers. Never reuse a published version.
