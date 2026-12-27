# Goozz Game Kit

Ready-made screens and HUD widgets for 2D web games, simulations, and 3D / VR / AR worlds: 41 components and 3 full screens, separate from the core UI primitives.

Start with [Game Shell](https://www.goozz.io/docs/components/game-shell/) for desktop and mobile layers, drop in inventory, character sheet, cards, world map, shop, quests, farming, crafting, dialogue and more, or mount matching 3D controls directly in WebGL, VR and AR scenes with [Goozz Spatial](https://www.goozz.io/docs/spatial/). Plain data in, events out, so they fit React state, a store, a server or an ECS.

## Playable games

Try all 9 full games built with Game Kit on [goozz.io/play](https://www.goozz.io/play/) — 2D and 3D, desktop and mobile:

[**Understory**: A wild valley, open to walk](https://www.goozz.io/play/understory/)[**Mochi Moon**: Six musical 3D fidget toys](https://www.goozz.io/play/mochi-moon/)[**Goozz Grand Prix**: Kart racing in Honeyhill](https://www.goozz.io/play/honeyhill/)[**Bloomguard**: Three-lane 5v5 MOBA](https://www.goozz.io/play/bloomguard/)[**The Last Vesper**: Gothic paper duels](https://www.goozz.io/play/last-vesper/)[**Duck Siege**: Endless tower defense](https://www.goozz.io/play/duck-siege/)[**Tiny Farm**: Idle farming game](https://www.goozz.io/play/tiny-farm/)[**Memory Match**: Flip and match](https://www.goozz.io/play/memory-match/)[**Bop the Mole**: Tap before they hide](https://www.goozz.io/play/bop-the-mole/)

## Browse the kit

### Game systems

Game controls

Keyboard, mouse, gamepad and touch controls: held ones for walking and running, single presses for menus, and keys the player can change.

Game HUD New

What stands over the picture of a game: the prompt to interact, film captions with Skip, the name of a place, and the frame rate.

Combat HUD

Health, shield, resources, boss phases, abilities, cooldowns, targets, ammo, respawn, combat history and one-shot GameFX.

Game flow and multiplayer

Local lobby, team and ready controls, chat, friends, menus, character and level selection, tutorials, saves and results.

Trading and season rewards

Split or drag stacks between two bags, compare upgrades, view item durability and loot weights, and claim seasonal rewards.

Radial Menu New

Actions on a ring around the button that opens them, for a tile, a unit or a tool.

### Items

Inventory

A bag of item slots with drag and drop (mouse, pen and touch), keyboard moving, stack merging, locked slots, category tabs, search, sort and item tooltips. Controlled or uncontrolled.

Item Info

The details of an item: rarity, type, description, stats with +/- against the equipped one, value and action buttons. As a card, a compact tooltip or a panel.

Item Card

Ready-made collectible cards for games: an original frame with a rarity edge, an element tint, big art, abilities, flavour text and a set footer. Cards tilt toward the pointer with a foil shine, flip to a custom back, and scale every part from one width. CardHand fans them like a hand; CardGrid lays out a binder.

Gallery

A collection book for anything: items, characters, fish, recipes. Locked entries are silhouettes, a progress bar counts what is found, and opening an entry shows a big view with previous and next.

### Characters and progression

Character Info

A character sheet: portrait with level, name and title, XP, bars for health, energy or mood, status chips, attributes with gear bonuses and equipment slots. A compact variant fits a HUD or party list.

Perk Picker

A "Level up! Pick one" screen: a few perk cards pop in, the player chooses one and confirms. Rarity colours the card edge, upgrades show "Lv 2 → 3" or "New", and the game can offer rerolls and a skip. Cards are a row on wide containers and a vertical list on narrow ones. Controlled or uncontrolled, with radiogroup keyboard support.

Skill Tree

A talent tree: skills on a grid, lines for prerequisites, points to spend. Nodes show their state at a glance (locked with a padlock, available with a soft glow, learned in the branch colour, maxed with a gold ring), multi-rank nodes show "2/3", and picking a node opens its details in a side panel (a bottom sheet on phones). Your game owns the ranks and the point balance; the tree tells you what changed. Big trees scale to the box and can be dragged and zoomed.

Buff Bar

Active effects on the HUD. Each buff or debuff is a round icon with a countdown ring, a short time label ("4:32", "2h"), a stacks badge and a tooltip with the name, description, source and time left. Debuffs use the danger colour, and under 10 seconds an icon gently blinks. Timers use absolute end times.

### Quests and goals

Quest Log

A quest journal. A list with Active and Completed tabs (with counts) next to a details panel: objectives with progress, rewards (currencies and items), time left and who gave the quest. Buttons to claim finished quests, track them for the HUD and abandon active ones (with a confirm). On a phone the details replace the list with a back button. `QuestTracker` is the compact HUD companion that lists the tracked quests and their objectives. The game owns every quest and its status.

Achievements

A grid of achievement badges. Unlocked badges are bright with a rarity ring; locked ones are dimmed with a progress bar; hidden ones show "???" until unlocked. The header counts unlocked badges and points and has an All / Unlocked / Locked filter. Selecting a badge shows its details. `achievementToast` celebrates an unlock with a toast and a popping badge.

Daily Reward

A login calendar of N days (7 by default in the examples). Each tile is claimed, today (claimable, gently bouncing), missed or upcoming, and the last day is a bigger tile. A streak chip and a live countdown to the next reward. Use it as an inline board or inside a Dialog. The game owns the clock and the rules; the component reports the claim.

### World

Game Map

A world map and a HUD minimap that share one set of data, drawn like the map of an open-world game: a survey sheet with inked pins, red routes and region names in wide capitals. An Index lists every kind of place to step through or hide, a place sheet opens at the side (from the bottom on phones), and a reticle aims with keys or a gamepad. Regions stay blank until discovered. The sheet keeps its colours in every palette; the panels follow your material. Everything is in your game's own units, so markers come straight from game state.

Tool Dock New

The build bar of a game. The player picks one tool from a row of pictures, and the options of that tool, such as wall colours, sit beside it. On a phone the options move under the tools.

### Farm and time

Plot Grid

A field of tiles for farming and building games: locked, empty, tilled, planted, growing, ready and withered plots. Growing plots show the current stage icon and a small progress ring, watered soil turns dark and wet, ripe crops bounce and harvesting pops. The game passes the active tool; a click calls `onTileAction`, dragging across plots paints, and items dragged from an Inventory land on a plot with `onDropItem`. Arrow keys move between plots.

Growth Timer

A countdown for anything that takes time: crops, crafting, cooking, building. It shows progress between `startedAt` and `endsAt` as a ring, a bar or a chip, updates live, says "Ready!" with a small pop when done and can offer a paid speed-up. Times are absolute epoch ms, like BuffBar.

Day Clock

In-game time HUD. The game passes the time of day in minutes, the day, season and weather; the dial draws a sky that shifts colour from dawn to night, with the sun and moon crossing an arc, stars, clouds, rain, snow and lightning, over hills tinted by season. A chip variant fits a busy HUD. SeasonCalendar is the matching month grid for festivals and birthdays. Nothing here advances time: your game owns it.

### Story and screens

Game Shell

Desktop and mobile shell for games and simulations: a full-bleed stage, floating HUD slots that let clicks pass through, side panels that turn into touch bottom sheets on phones, and stacked overlays with LIFO Escape dismissal and focus restoration. On a phone it gives the screen to the game: a compact one-row HUD, one "⋯" pause menu for everything secondary, and a thumb-zone action bar.

Dialogue Box

An NPC conversation box. The game owns the script and passes one `line` at a time; the box types it out, shows a name plate and portrait, then waits. The first click, Enter or Space finishes the line, the next one calls `onAdvance`. Choices appear after the text and are picked by click, tap or the number keys 1 to 9.

Reward Reveal

A celebration modal for chests, level-ups and quest rewards. A hero animation sits on top (a chest that pops open, a level badge, or sparkles), then the rewards pop in one by one with a rarity glow. Claim is the primary button, with an optional second one such as "Claim ×2".

Game Menu

The pause menu: big buttons for Resume, Settings, Save and Quit over a dimmed, blurred game, and a settings screen built from plain data (sliders, switches, selects and segmented choices). Sections become tabs on wide screens and a single list on phones. Destructive items can ask first.

### Moments

Game Moments

Short, loud pieces of a game or a video: a cut-in banner, a combo counter, a skill charge, a victory banner with confetti. Each is a pure function of a clock: inside a GoozzFrame the same time always draws the same picture, and outside one they run live.

Cut-in

A diagonal manga-style banner for a game moment: a tilted band with a wall under it, a portrait in a ring at one end, a row of badges and a big title. It slides in from one side, holds, and slides out. Use it for a combo, a skill name or a level-up call-out.

Skill charge

A full-panel special-move moment: an iris opens over a palette-coloured radial gradient with speed lines, a framed portrait, the move's name and a power bar that fills to 100%. The panel shakes more as the bar nears full. Use it for a special move, a super attack or a charged skill.

Victory banner

A victory banner: big letters that rise, pop and bob in one after another, alternating cream and gold faces, with a confetti burst behind them and a slot under them for a result card. Confetti is also exported on its own: a burst of outlined paper bits that flies up and falls off the box. Use them for a level up, a round clear or a win screen.

Combo counter

A badge that pops each time a combo count rises: it swells, then settles at normal size. It shows COMBO ×3 in the primary colour from 3 up, and nothing at 0. Use it for a hit streak, a chain or a multiplier.

Scoreboard

A compact HUD score card: two names and two scores. Each score bumps, swelling by about 30% and returning, when it changes. Use it for a round score, a race lap or a points tally.

Character Portrait

A toy-style SVG face for a character: a big round head, cheeks and simple eyes, with four moods and five toppers (ears, sprout, beanie, cap). Optionally sit it in a round plastic badge. Use it for cut-ins, charge panels and result cards.

Speed Lines

Action lines for a game moment: radial lines that fan out from the centre, or horizontal streaks that run across. They fill the nearest positioned parent and are drawn from a clock, so a GoozzFrame can render any moment exactly.

Screen Flash

A full-frame impact flash for a game moment, such as a hit, a critical or a reward. It peaks at one or more times and fades either side. It fills the nearest positioned parent and draws nothing between its peaks.

### Economy

Currency Bar

The HUD wallet: one chip per currency with its icon and amount. When an amount changes it counts up or down and a small "+120" or "−60" floats off the chip. Chips can show a cap with a fill bar (energy), a "+" button, a clickable state, and a shake with a red face for "not enough coins". Screen readers hear one polite message per change, not every frame. The game owns the wallet; this only draws it.

Shop

An in-game store grid: category tabs, a featured deal row with countdowns, discounts, low stock, sold-out and owned states, a wallet check that greys out what the player cannot afford, and currency packs for real money. It only draws the shop. Your game keeps the wallet and the stock, and charges the player from the `onBuy` event.

Purchase Dialog

The confirm step of any purchase. It shows the item, a quantity stepper for bundles, the total, and "Balance 1,250 → 1,130" for each in-game currency. If the wallet falls short, Buy is disabled and the dialog says "Need 70 more Coins" with an optional Get more button. onConfirm can return a Promise: the button spins, then a success view pops up (or the error appears with a retry). Free items say Claim; real-money prices are shown as given.

Crafting

A recipe book with a workbench. The list has category tabs and search and marks what can be made now; the selected recipe shows its ingredients as slots with have / need (missing in red), the output, the time, a quantity stepper capped at the most the player can make, and a Craft button. An optional queue lists running jobs with progress bars and a Collect button. Stacks into one column on phones.

Order Board

A board of delivery orders pinned like paper notes. Each note shows who asked, the items they need with have / need (missing in red), the reward in currencies and items, and the time left (it turns urgent and blinks under a threshold). Deliver is enabled only when everything is in stock. Delivered orders get a stamp. An optional header counts down to the next batch of orders.

### Social

Leaderboard

A ranking with a podium for the top three, rows for the rest, rank changes, and the current player highlighted. When the player's row is out of view (or not in the list at all) it is pinned to the bottom. Period tabs, skeleton rows while loading and a load more button are built in.

### Full-screen blocks

Village Shop

An in-game store from Goozz UI parts: a wallet with animated amounts, shelves with tabs, deals, stock and gem packs, and a purchase dialog with quantity, balances and "get more" when the player is short.

Character Screen

A full game character screen from Goozz UI parts: character sheet with equipment, a drag-and-drop backpack, item details with equip and sell, and a collection tab.

Village HUD

A game HUD over a little village scene built only from Goozz UI parts: resource chips, a minimap that opens the village map, a floating harvest button and a pick-one-of-three level-up sheet. Tap Harvest, then pick a card.

## Quick reference

| Component | What it does | Wire it with |
|---|---|---|
| [Game controls](https://www.goozz.io/docs/components/game-input/) | Keyboard, mouse, gamepad and touch controls: held ones for walking and running, single presses for menus, and keys the player can change. | `useGameControls(bindings`, `options)`, `bindings`, `options.enabled`, `options.root`, `options.onAction`, `useInputDevice()` |
| [Game HUD](https://www.goozz.io/docs/components/game-hud/) | What stands over the picture of a game: the prompt to interact, film captions with Skip, the name of a place, and the frame rate. | `InteractPrompt · code`, `InteractPrompt · device`, `Cinematic · caption`, `Cinematic · size`, `Cinematic · bars`, `Cinematic · onSkip` |
| [Combat HUD](https://www.goozz.io/docs/components/game-combat/) | Health, shield, resources, boss phases, abilities, cooldowns, targets, ammo, respawn, combat history and one-shot GameFX. | `BossBar: icon`, `TargetFrame: icon / level / shield / side / children`, `HealthBar: shield`, `AbilityBar: abilities`, `DamageNumber: floating`, `CombatLog: events` |
| [Game flow and multiplayer](https://www.goozz.io/docs/components/game-flow/) | Local lobby, team and ready controls, chat, friends, menus, character and level selection, tutorials, saves and results. | `className / rest props / ref`, `labels`, `MainMenu / LevelSelect / CharacterSelect / TeamSelector: options / onSelect / selectedId`, `TeamSelector: options.players / options.seats / onInvite`, `GamePlayer: avatar`, `SaveSlot: thumbnail / detail / current` |
| [Trading and season rewards](https://www.goozz.io/docs/components/game-economy/) | Split or drag stacks between two bags, compare upgrades, view item durability and loot weights, and claim seasonal rewards. | `progress`, `entries`, `season`, `rewards`, `onClaim`, `durability` |
| [Radial Menu](https://www.goozz.io/docs/components/radial-menu/) | Actions on a ring around the button that opens them, for a tile, a unit or a tool. | `RadialMenuContent · radius`, `RadialMenuItem · label`, `RadialMenuItem · icon`, `onSelect / disabled` |
| [Inventory](https://www.goozz.io/docs/components/inventory/) | A bag of item slots with drag and drop (mouse, pen and touch), keyboard moving, stack merging, locked slots, category tabs, search, sort and item tooltips. Controlled or uncontrolled. | `items / defaultItems`, `onItemsChange`, `slots`, `lockedFrom`, `columns / slotSize`, `selectedIndex / defaultSelectedIndex / onSelect` |
| [Item Info](https://www.goozz.io/docs/components/item-info/) | The details of an item: rarity, type, description, stats with +/- against the equipped one, value and action buttons. As a card, a compact tooltip or a panel. | `item`, `compareTo`, `actions`, `variant`, `formatValue`, `renderStats / children` |
| [Item Card](https://www.goozz.io/docs/components/item-card/) | Ready-made collectible cards for games: an original frame with a rarity edge, an element tint, big art, abilities, flavour text and a set footer. Cards tilt toward the pointer with a foil shine, flip to a custom back, and scale every part from one width. CardHand fans them like a hand; CardGrid lays out a binder. | `card`, `size`, `onSelect / selected / disabled`, `flipped / defaultFlipped / onFlippedChange`, `flipped / defaultFlipped / onFlippedChange / flipOnClick`, `back` |
| [Gallery](https://www.goozz.io/docs/components/gallery/) | A collection book for anything: items, characters, fish, recipes. Locked entries are silhouettes, a progress bar counts what is found, and opening an entry shows a big view with previous and next. | `entries`, `groups / search`, `showProgress`, `cardSize`, `cardHeight / artScale`, `openLocked` |
| [Character Info](https://www.goozz.io/docs/components/character-info/) | A character sheet: portrait with level, name and title, XP, bars for health, energy or mood, status chips, attributes with gear bonuses and equipment slots. A compact variant fits a HUD or party list. | `character`, `variant`, `onEquipmentSelect / selectedEquipment`, `bars[].tone`, `status[].tone`, `attributes[].bonus` |
| [Perk Picker](https://www.goozz.io/docs/components/perk-picker/) | A "Level up! Pick one" screen: a few perk cards pop in, the player chooses one and confirms. Rarity colours the card edge, upgrades show "Lv 2 → 3" or "New", and the game can offer rerolls and a skip. Cards are a row on wide containers and a vertical list on narrow ones. Controlled or uncontrolled, with radiogroup keyboard support. | `perks`, `value / defaultValue / onValueChange`, `onConfirm`, `title / subtitle`, `rerolls / onReroll`, `onSkip` |
| [Skill Tree](https://www.goozz.io/docs/components/skill-tree/) | A talent tree: skills on a grid, lines for prerequisites, points to spend. Nodes show their state at a glance (locked with a padlock, available with a soft glow, learned in the branch colour, maxed with a gold ring), multi-rank nodes show "2/3", and picking a node opens its details in a side panel (a bottom sheet on phones). Your game owns the ranks and the point balance; the tree tells you what changed. Big trees scale to the box and can be dragged and zoomed. | `nodes`, `requires / requiresAny`, `maxRank / cost`, `kind`, `rankText`, `branches / legend` |
| [Buff Bar](https://www.goozz.io/docs/components/buff-bar/) | Active effects on the HUD. Each buff or debuff is a round icon with a countdown ring, a short time label ("4:32", "2h"), a stacks badge and a tooltip with the name, description, source and time left. Debuffs use the danger colour, and under 10 seconds an icon gently blinks. Timers use absolute end times. | `buffs`, `onExpire`, `onActivate`, `max`, `size`, `orientation` |
| [Quest Log](https://www.goozz.io/docs/components/quest-log/) | A quest journal. A list with Active and Completed tabs (with counts) next to a details panel: objectives with progress, rewards (currencies and items), time left and who gave the quest. Buttons to claim finished quests, track them for the HUD and abandon active ones (with a confirm). On a phone the details replace the list with a back button. `QuestTracker` is the compact HUD companion that lists the tracked quests and their objectives. The game owns every quest and its status. | `quests`, `rewards (in a quest)`, `currencies`, `selectedId / defaultSelectedId / onSelect`, `filter / defaultFilter / onFilterChange`, `onClaim` |
| [Achievements](https://www.goozz.io/docs/components/achievements/) | A grid of achievement badges. Unlocked badges are bright with a rarity ring; locked ones are dimmed with a progress bar; hidden ones show "???" until unlocked. The header counts unlocked badges and points and has an All / Unlocked / Locked filter. Selecting a badge shows its details. `achievementToast` celebrates an unlock with a toast and a popping badge. | `achievements`, `onSelect`, `selectedId / defaultSelectedId`, `filter / defaultFilter / onFilterChange`, `rarities`, `showHeader` |
| [Daily Reward](https://www.goozz.io/docs/components/daily-reward/) | A login calendar of N days (7 by default in the examples). Each tile is claimed, today (claimable, gently bouncing), missed or upcoming, and the last day is a bigger tile. A streak chip and a live countdown to the next reward. Use it as an inline board or inside a Dialog. The game owns the clock and the rules; the component reports the claim. | `days`, `claimedDays`, `currentDay`, `streak`, `canClaim`, `nextClaimAt` |
| [Game Map](https://www.goozz.io/docs/components/game-map/) | A world map and a HUD minimap that share one set of data, drawn like the map of an open-world game: a survey sheet with inked pins, red routes and region names in wide capitals. An Index lists every kind of place to step through or hide, a place sheet opens at the side (from the bottom on phones), and a reticle aims with keys or a gamepad. Regions stay blank until discovered. The sheet keeps its colours in every palette; the panels follow your material. Everything is in your game's own units, so markers come straight from game state. | `mapWidth / mapHeight`, `background`, `markers`, `regions`, `paths / player / waypoint / kinds`, `GameMap: height` |
| [Tool Dock](https://www.goozz.io/docs/components/tool-dock/) | The build bar of a game. The player picks one tool from a row of pictures, and the options of that tool, such as wall colours, sit beside it. On a phone the options move under the tools. | `tools`, `value / defaultValue`, `onValueChange`, `label`, `children` |
| [Plot Grid](https://www.goozz.io/docs/components/plot-grid/) | A field of tiles for farming and building games: locked, empty, tilled, planted, growing, ready and withered plots. Growing plots show the current stage icon and a small progress ring, watered soil turns dark and wet, ripe crops bounce and harvesting pops. The game passes the active tool; a click calls `onTileAction`, dragging across plots paints, and items dragged from an Inventory land on a plot with `onDropItem`. Arrow keys move between plots. | `tiles`, `columns`, `tileSize`, `tool`, `onTileAction`, `onTilesAction` |
| [Growth Timer](https://www.goozz.io/docs/components/growth-timer/) | A countdown for anything that takes time: crops, crafting, cooking, building. It shows progress between `startedAt` and `endsAt` as a ring, a bar or a chip, updates live, says "Ready!" with a small pop when done and can offer a paid speed-up. Times are absolute epoch ms, like BuffBar. | `startedAt`, `endsAt`, `variant`, `size`, `paused`, `label` |
| [Day Clock](https://www.goozz.io/docs/components/day-clock/) | In-game time HUD. The game passes the time of day in minutes, the day, season and weather; the dial draws a sky that shifts colour from dawn to night, with the sun and moon crossing an arc, stars, clouds, rain, snow and lightning, over hills tinted by season. A chip variant fits a busy HUD. SeasonCalendar is the matching month grid for festivals and birthdays. Nothing here advances time: your game owns it. | `minutes`, `day`, `weekday`, `season`, `weather`, `year` |
| [Game Shell](https://www.goozz.io/docs/components/game-shell/) | Desktop and mobile shell for games and simulations: a full-bleed stage, floating HUD slots that let clicks pass through, side panels that turn into touch bottom sheets on phones, and stacked overlays with LIFO Escape dismissal and focus restoration. On a phone it gives the screen to the game: a compact one-row HUD, one "⋯" pause menu for everything secondary, and a thumb-zone action bar. | `layout`, `topLeftInset`, `GameShellViewport width`, `mobileBreakpoint`, `onStageFocus`, `onLayersChange` |
| [Dialogue Box](https://www.goozz.io/docs/components/dialogue-box/) | An NPC conversation box. The game owns the script and passes one `line` at a time; the box types it out, shows a name plate and portrait, then waits. The first click, Enter or Space finishes the line, the next one calls `onAdvance`. Choices appear after the text and are picked by click, tap or the number keys 1 to 9. | `line`, `speed`, `onAdvance`, `onChoose`, `onSkip`, `position` |
| [Reward Reveal](https://www.goozz.io/docs/components/reward-reveal/) | A celebration modal for chests, level-ups and quest rewards. A hero animation sits on top (a chest that pops open, a level badge, or sparkles), then the rewards pop in one by one with a rarity glow. Claim is the primary button, with an optional second one such as "Claim ×2". | `open / defaultOpen / onOpenChange`, `variant`, `title / subtitle`, `level`, `hero`, `rewards` |
| [Game Menu](https://www.goozz.io/docs/components/game-menu/) | The pause menu: big buttons for Resume, Settings, Save and Quit over a dimmed, blurred game, and a settings screen built from plain data (sliders, switches, selects and segmented choices). Sections become tabs on wide screens and a single list on phones. Destructive items can ask first. | `open / defaultOpen / onOpenChange`, `title / description`, `items`, `onAction`, `settings`, `values / onValueChange` |
| [Game Moments](https://www.goozz.io/docs/components/game-moments/) | Short, loud pieces of a game or a video: a cut-in banner, a combo counter, a skill charge, a victory banner with confetti. Each is a pure function of a clock: inside a GoozzFrame the same time always draws the same picture, and outside one they run live. | `at`, `scale`, `changedAt`, `useMoment({ at?`, `rest? })`, `useChangedAt`, `momentStyle` |
| [Cut-in](https://www.goozz.io/docs/components/cut-in/) | A diagonal manga-style banner for a game moment: a tilted band with a wall under it, a portrait in a ring at one end, a row of badges and a big title. It slides in from one side, holds, and slides out. Use it for a combo, a skill name or a level-up call-out. | `title`, `badges`, `portrait`, `tone`, `side`, `y` |
| [Skill charge](https://www.goozz.io/docs/components/skill-charge/) | A full-panel special-move moment: an iris opens over a palette-coloured radial gradient with speed lines, a framed portrait, the move's name and a power bar that fills to 100%. The panel shakes more as the bar nears full. Use it for a special move, a super attack or a charged skill. | `name`, `portrait`, `at`, `from`, `to`, `until` |
| [Victory banner](https://www.goozz.io/docs/components/victory-banner/) | A victory banner: big letters that rise, pop and bob in one after another, alternating cream and gold faces, with a confetti burst behind them and a slot under them for a result card. Confetti is also exported on its own: a burst of outlined paper bits that flies up and falls off the box. Use them for a level up, a round clear or a win screen. | `VictoryBanner: text`, `VictoryBanner: at`, `VictoryBanner: stagger`, `VictoryBanner: confetti`, `VictoryBanner: children`, `VictoryBanner: scale` |
| [Combo counter](https://www.goozz.io/docs/components/combo-counter/) | A badge that pops each time a combo count rises: it swells, then settles at normal size. It shows COMBO ×3 in the primary colour from 3 up, and nothing at 0. Use it for a hit streak, a chain or a multiplier. | `count`, `changedAt`, `label`, `tone`, `showZero`, `live` |
| [Scoreboard](https://www.goozz.io/docs/components/scoreboard/) | A compact HUD score card: two names and two scores. Each score bumps, swelling by about 30% and returning, when it changes. Use it for a round score, a race lap or a points tally. | `home`, `away`, `separator`, `live`, `className / style` |
| [Character Portrait](https://www.goozz.io/docs/components/character-portrait/) | A toy-style SVG face for a character: a big round head, cheeks and simple eyes, with four moods and five toppers (ears, sprout, beanie, cap). Optionally sit it in a round plastic badge. Use it for cut-ins, charge panels and result cards. | `mood`, `topper`, `skin`, `hair`, `topperColor`, `framed` |
| [Speed Lines](https://www.goozz.io/docs/components/speed-lines/) | Action lines for a game moment: radial lines that fan out from the centre, or horizontal streaks that run across. They fill the nearest positioned parent and are drawn from a clock, so a GoozzFrame can render any moment exactly. | `kind`, `count`, `speed`, `color`, `at`, `className / style` |
| [Screen Flash](https://www.goozz.io/docs/components/screen-flash/) | A full-frame impact flash for a game moment, such as a hit, a critical or a reward. It peaks at one or more times and fades either side. It fills the nearest positioned parent and draws nothing between its peaks. | `at`, `width`, `peak`, `tone`, `className / style` |
| [Currency Bar](https://www.goozz.io/docs/components/currency-bar/) | The HUD wallet: one chip per currency with its icon and amount. When an amount changes it counts up or down and a small "+120" or "−60" floats off the chip. Chips can show a cap with a fill bar (energy), a "+" button, a clickable state, and a shake with a red face for "not enough coins". Screen readers hear one polite message per change, not every frame. The game owns the wallet; this only draws it. | `wallet`, `currencies`, `show`, `onAdd / addable`, `caps`, `highlight / onHighlightEnd` |
| [Shop](https://www.goozz.io/docs/components/shop/) | An in-game store grid: category tabs, a featured deal row with countdowns, discounts, low stock, sold-out and owned states, a wallet check that greys out what the player cannot afford, and currency packs for real money. It only draws the shop. Your game keeps the wallet and the stock, and charges the player from the `onBuy` event. | `items`, `wallet`, `currencies`, `categories`, `category / defaultCategory / onCategoryChange`, `onBuy` |
| [Purchase Dialog](https://www.goozz.io/docs/components/purchase-dialog/) | The confirm step of any purchase. It shows the item, a quantity stepper for bundles, the total, and "Balance 1,250 → 1,130" for each in-game currency. If the wallet falls short, Buy is disabled and the dialog says "Need 70 more Coins" with an optional Get more button. onConfirm can return a Promise: the button spins, then a success view pops up (or the error appears with a retry). Free items say Claim; real-money prices are shown as given. | `open / defaultOpen / onOpenChange`, `item`, `wallet / currencies`, `maxQuantity / quantity / defaultQuantity / onQuantityChange`, `onConfirm`, `status / error` |
| [Crafting](https://www.goozz.io/docs/components/crafting/) | A recipe book with a workbench. The list has category tabs and search and marks what can be made now; the selected recipe shows its ingredients as slots with have / need (missing in red), the output, the time, a quantity stepper capped at the most the player can make, and a Craft button. An optional queue lists running jobs with progress bars and a Collect button. Stacks into one column on phones. | `recipes`, `have`, `categories`, `search`, `selectedId / defaultSelectedId / onSelect`, `onCraft` |
| [Order Board](https://www.goozz.io/docs/components/order-board/) | A board of delivery orders pinned like paper notes. Each note shows who asked, the items they need with have / need (missing in red), the reward in currencies and items, and the time left (it turns urgent and blinks under a threshold). Deliver is enabled only when everything is in stock. Delivered orders get a stamp. An optional header counts down to the next batch of orders. | `orders`, `have`, `currencies`, `onDeliver`, `onDiscard`, `refreshAt / onRefresh` |
| [Leaderboard](https://www.goozz.io/docs/components/leaderboard/) | A ranking with a podium for the top three, rows for the rest, rank changes, and the current player highlighted. When the player's row is out of view (or not in the list at all) it is pinned to the bottom. Period tabs, skeleton rows while loading and a load more button are built in. | `entries`, `currentPlayerId`, `currentPlayer`, `periods / period / defaultPeriod / onPeriodChange`, `formatScore`, `loading / skeletonRows` |

## Install

With npm, the entire Game Kit, simulation controls and UI sound ship in one package (see the full [Installation guide](https://www.goozz.io/docs/installation/) for 3D / VR / AR Spatial setup, styles and palettes):

Terminal:

```bash
npm install @goozz-ui/ui
```

main.tsx:

```tsx
import "@goozz-ui/ui/fonts.css"
import "@goozz-ui/ui/styles.css"
import { GameShell, Inventory, ItemCard, GameMap, MiniMap } from "@goozz-ui/ui"
```

Or copy the source directly from the shadcn GitHub Registry and customise anything:

Terminal:

```bash
npx shadcn@latest add goozz-ui/goozz-ui/goozz-theme goozz-ui/goozz-ui/game-input goozz-ui/goozz-ui/game-hud goozz-ui/goozz-ui/game-combat goozz-ui/goozz-ui/game-flow goozz-ui/goozz-ui/game-economy goozz-ui/goozz-ui/radial-menu goozz-ui/goozz-ui/inventory goozz-ui/goozz-ui/item-info goozz-ui/goozz-ui/item-card goozz-ui/goozz-ui/gallery goozz-ui/goozz-ui/character-info goozz-ui/goozz-ui/perk-picker goozz-ui/goozz-ui/skill-tree goozz-ui/goozz-ui/buff-bar goozz-ui/goozz-ui/quest-log goozz-ui/goozz-ui/achievements goozz-ui/goozz-ui/daily-reward goozz-ui/goozz-ui/game-map goozz-ui/goozz-ui/tool-dock goozz-ui/goozz-ui/plot-grid goozz-ui/goozz-ui/growth-timer goozz-ui/goozz-ui/day-clock goozz-ui/goozz-ui/game-shell goozz-ui/goozz-ui/dialogue-box goozz-ui/goozz-ui/reward-reveal goozz-ui/goozz-ui/game-menu goozz-ui/goozz-ui/moment-core goozz-ui/goozz-ui/cut-in goozz-ui/goozz-ui/skill-charge goozz-ui/goozz-ui/victory-banner goozz-ui/goozz-ui/combo-counter goozz-ui/goozz-ui/scoreboard goozz-ui/goozz-ui/character-portrait goozz-ui/goozz-ui/speed-lines goozz-ui/goozz-ui/screen-flash goozz-ui/goozz-ui/currency-bar goozz-ui/goozz-ui/shop goozz-ui/goozz-ui/purchase-dialog goozz-ui/goozz-ui/crafting goozz-ui/goozz-ui/order-board goozz-ui/goozz-ui/leaderboard
```

## Game tokens

Scope overrides to a shell. Rarity runs from common through legendary. Resource, element, status and team colors inherit the palette. Keep labels visible when color changes. Feedback duration uses the active motion profile.

game.css:

```css
.battle {
  --gz-rarity-epic: #9359cf;
  --gz-game-health: var(--gz-success);
  --gz-game-mana: var(--gz-info);
  --gz-game-stamina: var(--gz-reward);
  --gz-game-shield: var(--gz-secondary);
  --gz-game-damage: var(--gz-danger-ink);
  --gz-game-cooldown: var(--gz-primary);
  --gz-game-fire: var(--gz-danger);
  --gz-game-water: var(--gz-info);
  --gz-game-buff: var(--gz-success);
  --gz-game-debuff: var(--gz-danger);
  --gz-game-ally: var(--gz-info);
  --gz-game-enemy: var(--gz-danger);
  --gz-hud-gap: 6px;
  --gz-hud-scale: .9;
  --gz-game-feedback: 180ms;
  --gz-game-flight-x: 32px;
  --gz-game-flight-y: -48px;
}
```

## Data in, events out

Every game component takes plain objects and calls you back. Keep the real state where your game keeps it and hand the components a view of it. Each item, card, entry and marker has a `data` field typed by you, so your own object comes back in every event.

Backpack.tsx:

```tsx
import { Inventory, ItemInfo, type GameItem, type InventorySlots } from "@goozz-ui/ui"

// Your game state: a store, a server snapshot or ECS components.
const bag: InventorySlots = useGame((s) => s.bag)
const [selected, setSelected] = useState<number | null>(null)

<Inventory
  items={bag}
  slots={24}
  lockedFrom={18}                         // bag upgrades unlock the rest
  onItemsChange={(next, change) => {
    // change: { type: "move" | "merge" | "sort", from, to }
    game.send({ type: "bag/update", next, change })
  }}
  selectedIndex={selected}
  onSelect={(_, index) => setSelected(index)}
  onActivate={(item) => game.send({ type: "use", id: item.id })}   // double-click or Enter
/>
{selected != null && bag[selected] && <ItemInfo item={bag[selected]!} compareTo={equippedHat} />}
```

## Cards from your items

A card is one object. Art can be a React node (SVG, sprite, canvas) or an image URL; elements and rarities are your own sets.

Deck.tsx:

```tsx
import { ItemCard, CardHand, type CardData } from "@goozz-ui/ui"

const toCard = (c: MyCard): CardData<MyCard> => ({
  id: c.id, name: c.name, art: c.imageUrl, rarity: c.rarity, element: c.element,
  stat: { label: "HP", value: c.hp }, type: c.typeLine,
  abilities: c.moves.map((m) => ({ name: m.name, cost: m.cost, value: m.damage, text: m.text })),
  footer: { number: `${c.no}/120`, set: "Village Set" }, data: c,
})

<CardHand cards={hand.map(toCard)} selectedId={picked} onSelect={(card) => play(card.data!)} />
<ItemCard card={toCard(reward)} size="lg" flipOnClick />
```

## Map and minimap from one world

Use your game's own coordinates. Both components take the same object, so the minimap and the full map never disagree. Mark a region `discovered: false` to leave it blank until the player gets there.

WorldMap.tsx:

```tsx
import { GameMap, MiniMap, useRegionChange } from "@goozz-ui/ui"

const world = {
  mapWidth: 1200, mapHeight: 800, background: "/maps/village.png",
  kinds: { shop: { label: "Shops", icon: <CoinIcon />, color: "#7FC4E0" } },
  markers: places.map((p) => ({ id: p.id, x: p.x, y: p.y, label: p.name, kind: p.kind, tracked: p.quest })),
  regions, player: { x: me.x, y: me.y, heading: me.facing }, waypoint,
}

useRegionChange(world.regions, world.player, (r) => r && toast(`Entering ${r.name}`))

<MiniMap {...world} onActivate={() => setMapOpen(true)} />
<GameMap {...world} search scale={{ perUnit: 0.5, unit: "m" }}
  onWaypointChange={setWaypoint}
  markerActions={(m) => <Button onClick={() => travel(m.id)}>Travel</Button>} />
```

## Shop and payments

Goozz UI draws the store; it never charges anyone. In-game prices use your currencies (`{ currency: "coin", amount: 120 }`); real-money prices are strings your store SDK already formatted (`{ real: "$4.99" }`). Call the App Store or Google Play in-app purchase API (required for digital goods in mobile apps) or Stripe on the web from `onConfirm`, and return its Promise: the dialog shows busy, then success or the error with a retry.

Store.tsx:

```tsx
import { CurrencyBar, Shop, PurchaseDialog, spend } from "@goozz-ui/ui"

<Shop items={stock} wallet={wallet} categories={tabs} onBuy={setPicked} onActivate={setPicked}
  headerEnd={<CurrencyBar wallet={wallet} onAdd={() => setTab("gems")} highlight={short} />} />

<PurchaseDialog
  open={!!picked} onOpenChange={(o) => !o && setPicked(null)}
  item={picked} wallet={wallet} maxQuantity={10}
  realMoneyNote="Charged by the App Store"
  onGetMore={(currency) => { setPicked(null); setTab("gems"); setShort(currency) }}
  onConfirm={(item, qty) => item.data.iap
    ? store.purchase(item.data.sku)                    // your IAP / Stripe call, returns a Promise
    : game.buy(item.id, qty)}                          // or spend(wallet, price) for in-game coins
/>
```

## Perks, skills and buffs

The game keeps the rules: which perks are offered, how many points the player has, when a buff ends. The components show them and report choices. Skill points are yours to count; `spentPoints(ranks, nodes)` and `canLearn(...)` help on the server too.

LevelUp.tsx:

```tsx
import { PerkPicker, SkillTree, BuffBar, spentPoints } from "@goozz-ui/ui"

<PerkPicker perks={offer} rerolls={rerolls} onReroll={reroll} onConfirm={(perk) => game.takePerk(perk.id)} />

<SkillTree nodes={tree} ranks={ranks} onRanksChange={(next, change) => game.learn(change.id, change.to)}
  points={level * 2 - spentPoints(ranks, tree)} level={level} allowRefund />

<BuffBar buffs={effects.map((e) => ({ id: e.id, name: e.name, icon: e.icon, endsAt: e.endsAt }))}
  onExpire={(b) => game.removeEffect(b.id)} />
```

## Rarities, elements and look

- Rarity colours come from the palette (`--gz-rarity-common` … `--gz-rarity-legendary`). Pass `rarities` to use your own names and colours.
- Card elements come from `DEFAULT_ELEMENTS`; pass `elements` with your own set.
- Every `render*` prop (renderCard, renderDetail, renderArt, renderMarker, renderDetails…) swaps one part and keeps the rest.
- All seven [palettes](https://www.goozz.io/docs/palettes/) and the [glass material](https://www.goozz.io/docs/materials/) apply to the game components too.

## Input and accessibility

- Mouse, touch and keyboard everywhere: drag items or press Space to pick up and arrow keys to move; arrow keys and +/− on the map; Enter on cards.
- Changes are announced to screen readers, and every control has a name.
- Tilt, foil, map glide and other motion turn off for people who ask for reduced motion.

## 2D, 3D, VR, AR & game engines

For 2D web games (React, Phaser or PixiJS with a React overlay) mount Game Kit components inside [GameShell](https://www.goozz.io/docs/components/game-shell/) over your canvas. For 3D, VR and AR worlds (Three.js, React Three Fiber and WebXR), pair your 2D HUD with in-world 3D controls from [Goozz Spatial](https://www.goozz.io/docs/spatial/) (`@goozz-ui/ui/spatial`) — see them running together in the [Pump Station (3D / VR / AR)](https://www.goozz.io/demos/pump-station/) playground. For Unity, the same tokens and class names map to UI Toolkit: see the [Unity guide](https://www.goozz.io/docs/unity/).

Docs: https://www.goozz.io/docs/game-ui/
