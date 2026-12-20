# Goozz 0.31.0 → 1.0

## Product website

- [x] Introduce Core UI, Game Kit, 3D Kit and Goozz For Business on the home page.
- [x] Give each kit a landing page, interactive example and documentation link.
- [x] Keep Showcase, Play with Goozz, the Play store and developer docs reachable at their existing URLs.
- [x] Use Goozz icons throughout the product pages, show the demo film on load and retain the Product Hunt badge with an offline fallback.
- [x] Keep mobile navigation on one row with a version badge, compact Play button and accessible product menu.
- [x] Keep Business out of the header material picker. Preserve the public Business API.
- [x] Pair Goozz Sans with Business on /business. Include sample reporting, account management and setup code.
- [ ] Review all four product journeys with users on touch and desktop.

## P0

- [x] Publish responsive layout examples, token documentation and container tests in the repo.
- [x] Support asChild, scoped feedback preferences and Studio theme exports.
- [ ] Audit keyboard, focus, disabled and reduced-motion behavior across all components.
- [ ] Extend theme editing beyond the current color, radius and spacing controls.

## P1

- [x] Studio supports editable starters, independent inputs, reordering and React export.
- [x] Compare Studio preview images on matching Linux and macOS Chromium versions.
- [ ] Verify gamepad navigation and haptics on physical devices.
- [ ] Test AR placement and VR input on physical devices.
- [ ] Expand visual regression coverage to product pages and additional browsers.
- [x] Evaluate Business workflows for bulk editing, validation and empty states.

## Release

- [ ] Review benchmark changes and CI for the final 0.31.0 commit.
- [ ] Merge, publish packages and verify deployed docs when approved.
- [ ] Review public API stability and migration notes before tagging 1.0.

## Goozz For Business

- [x] P0. Reveal new records, reject duplicate identifiers, validate fields and confirm reset.
- [x] P0. Use Goozz Sans, tabular figures and responsive summary rows with larger mobile controls.
- [x] P1. Show quarterly revenue with monthly breakdowns and sample sources.
- [x] P1. Combine filters, reversible bulk updates, empty state, loading and retry.
- [x] P1. Provide CRM, Analytics, Admin and Operations starters in Business Studio.
- [x] P1. Export React and settings. Keep user-entered records out of downloads.

## Motion System

- [x] P0. Share semantic timing tokens and core, game, spatial and business profiles across the kit.
- [x] P0. Handle OS and provider reduction, portals, Paper and spatial timing.
- [x] P1. Provide presence, stagger, number and layout motion with React hooks.
- [x] P1. Add a live playground, JSON and CSS export, frame sampling and regression checks.
- [ ] Validate immersive motion and frame pacing on physical XR devices.

## Game Kit upgrade · 0.31.x

Keep the library controlled by application data and callbacks. Networking, physics, billing and persistence belong to the host game.

Track implementation separately from verification. A checked component means its UI is available. Hardware checks stay open until tested on physical devices.

### P0 · Foundation

- [x] Derive the Game Kit count from GAME_SECTIONS and add four system reference pages with examples.
- [ ] Reconcile Game Kit counts, component links, examples and API reference from the same source.
- [x] Implement nine anchors, HUD dragging, safe-area insets, scaling, cinematic mode, fullscreen and pause.
- [ ] Game Shell 2.0 with nine anchors, movable HUD, safe areas, responsive scale, portrait and landscape, full screen, cinematic and pause modes. Verify stacked overlays, focus return and menus.
- [x] Add unified input handlers and directional focus. Verify simultaneous input and rebinding across devices next.
- [ ] Unified input with directional focus, keyboard shortcuts and remapping, mouse drag, touch hold and swipe, gamepad sticks, D-pad, triggers, confirm and back.
- [x] VirtualJoystick, ActionButton, DPad, KeyHint, ControllerHint and InputMapper. Include Xbox, PlayStation and generic prompts.
- [x] Add semantic game colors, HUD scale and spacing as CSS variables.
- [ ] Tokens for rarity, health, mana, stamina, shield, damage, elements, buffs, factions, cooldown, HUD density, motion and feedback.
- [x] Seven skins independent of palette and material. Cozy, Fantasy, Arcade, Sci-Fi, Dark, Pixel and Minimal.

### P1 · Components

- [x] Combat · HealthBar with delayed damage, ResourceBar, ShieldBar, phased BossBar, AbilityBar, Cooldown, TargetFrame, DamageNumber, CombatLog, Crosshair, AmmoCounter and RespawnTimer.
- [x] Multiplayer · PlayerLobby, PartyPanel, PlayerCard, Matchmaking, ReadyCheck, TeamSelector, GameChat, KillFeed, PingIndicator, MatchResult and FriendsList.
- [x] Flow · SplashScreen, LoadingScreen, MainMenu, LevelSelect, CharacterSelect, SaveSlot, TutorialOverlay, GameOver, LevelComplete, ResultSummary and SettingsPanel.
- [x] Add stack transfers, trading, upgrades, loot and battle pass widgets.
- [ ] Inventory and economy · split stacks, equipment comparison, cross-inventory drag, durability, upgrades, trading, loot tables, battle pass and season rewards.
- [x] Add GameFX presets with motion, sound and haptic options.
- [ ] Game FX · damage pop, critical hit, hit flash, shake, health loss, XP flight, coin collection, loot burst, level up, combo escalation, rarity glow, synchronized audio and haptics. Respect reduced motion and low-power budgets.

### P1 · Game Studio and playable starters

- [x] Game Studio with movable HUD, anchors, skins, type, rarity, colors, desktop/phone/landscape preview, damage, cooldown, reward, audio, motion, React/CSS/JSON downloads and registry copy.
- [x] Ship eight selectable demos with local rounds and downloadable React, CSS and JSON presets in Game Studio.
- [ ] Cozy Farm · planting, inventory and shop.
- [x] Fantasy RPG · equipment, quests and combat.
- [x] Dungeon Crawler · health, loot and skills.
- [ ] Card Battler · hand, mana and turns.
- [ ] Team Arena · teams, abilities and scoreboard.
- [x] Racing · speed, lap and position.
- [ ] Survival · hunger, crafting and durability.
- [x] Idle Tycoon · currency, upgrades and progression.
- [ ] Publish source, installation and integration examples for all starters.

### Game Quality Lab

- [x] Capture the HUD at 320, 390, 844 landscape and 1280 px and assert no horizontal overflow.
- [ ] HUD visual regression at phone and desktop sizes, landscape and safe-area checks.
- [ ] Keyboard, touch, gamepad, accessibility and reduced-motion regression tests.
- [x] Stress 1,000 inventory items and 100 simultaneous damage numbers. Report frame time, FPS and memory.
- [x] Exercise reward state and compile all eight exported App.tsx files against package declarations.
- [ ] Verify registry and package exports, generated starter builds and 3D Kit interoperability.
- [ ] Verify physical gamepad, mobile haptics and headset behavior separately from emulation.
