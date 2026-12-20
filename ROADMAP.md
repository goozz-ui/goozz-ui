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
- [x] Extend theme editing beyond the current color, radius and spacing controls.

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
- [x] Reconcile Game Kit counts, component links, examples and API reference from the same source.
- [x] Implement nine anchors, HUD dragging, safe-area insets, scaling, cinematic mode, fullscreen and pause.
- [x] Game Shell 2.0 with nine anchors, movable HUD, safe areas, responsive scale, portrait and landscape, full screen, cinematic and pause modes. Verify stacked overlays, focus return and menus.
- [x] Handle controller presses independently, prioritize Back and swap conflicting key bindings.
- [x] Unified input with directional focus, keyboard shortcuts and remapping, mouse drag, touch hold and swipe, gamepad sticks, D-pad, triggers, confirm and back.
- [x] VirtualJoystick, ActionButton, DPad, KeyHint, ControllerHint and InputMapper. Include Xbox, PlayStation and generic prompts.
- [x] Add semantic game colors, HUD scale and spacing as CSS variables.
- [x] Tokens for rarity, health, mana, stamina, shield, damage, elements, buffs, factions, cooldown, HUD density, motion and feedback.
- [x] Seven skins independent of palette and material. Cozy, Fantasy, Arcade, Sci-Fi, Dark, Pixel and Minimal.

### P1 · Components

- [x] Combat · HealthBar with delayed damage, ResourceBar, ShieldBar, phased BossBar, AbilityBar, Cooldown, TargetFrame, DamageNumber, CombatLog, Crosshair, AmmoCounter and RespawnTimer.
- [x] Multiplayer · PlayerLobby, PartyPanel, PlayerCard, Matchmaking, ReadyCheck, TeamSelector, GameChat, KillFeed, PingIndicator, MatchResult and FriendsList.
- [x] Flow · SplashScreen, LoadingScreen, MainMenu, LevelSelect, CharacterSelect, SaveSlot, TutorialOverlay, GameOver, LevelComplete, ResultSummary and SettingsPanel.
- [x] Add stack transfers, trading, upgrades, loot and battle pass widgets.
- [x] Inventory and economy · split stacks, equipment comparison, cross-inventory drag, durability, upgrades, trading, loot tables, battle pass and season rewards.
- [x] Add GameFX presets with motion, sound and haptic options.
- [x] Game FX · damage pop, critical hit, hit flash, shake, health loss, XP flight, coin collection, loot burst, level up, combo escalation, rarity glow, synchronized audio and haptics. Respect reduced motion and low-power budgets.

### P1 · Game Studio and playable starters

- [x] Game Studio with movable HUD, anchors, skins, type, rarity, colors, desktop/phone/landscape preview, damage, cooldown, reward, audio, motion, React/CSS/JSON downloads and registry copy.
- [x] Ship eight selectable demos with local rounds and downloadable React, CSS and JSON presets in Game Studio.
- [x] Cozy Farm · planting, inventory and shop.
- [x] Fantasy RPG · equipment, quests and combat.
- [x] Dungeon Crawler · health, loot and skills.
- [x] Card Battler · hand, mana and turns.
- [x] Team Arena · teams, abilities and scoreboard.
- [x] Racing · speed, lap and position.
- [x] Survival · hunger, crafting and durability.
- [x] Idle Tycoon · currency, upgrades and progression.
- [x] Include source, install instructions and onRoundChange integration examples for all eight starters in Game Studio.

### Game Quality Lab

- [x] Capture the HUD at 320, 390, 844 landscape and 1280 px and assert no horizontal overflow.
- [x] HUD visual regression at phone and desktop sizes, landscape and safe-area checks. Align all wrapped action rows to the left in compact previews and keep desktop actions centered.
- [x] Keyboard, touch, gamepad, accessibility and reduced-motion regression tests.
- [x] Stress 1,000 inventory items and 100 simultaneous damage numbers. Report frame time, FPS and memory.
- [x] Exercise gameplay and compile all eight exported App.tsx files against package declarations.
- [x] Verify registry and package exports, generated starter builds and 3D Kit interoperability.
- [ ] Verify physical gamepad, mobile haptics and headset behavior separately from emulation.

Run `pnpm quality` after building the library and docs. Game checks use Playwright, simulated input and a 2D/Spatial build fixture. Verify all nine anchors at four viewport sizes. Compare screenshots when a matching platform and browser baseline exists.

For the outstanding hardware run, follow **Physical device checks** in Game Studio. Record the device model, browser, input method and result here. Keep simulated vibration calls separate from a confirmed physical pulse.

## 3D Kit upgrade · 0.31.x

### Shipped in the upgrade branch
- [x] SpatialGrid, Stack, Inline, Flex, Container, SafeArea and CurvedPanel with spatialLength, physical spacing and angle tests. Reuse SpatialDock, SpatialAnchor and SpatialScroller.
- [x] Add spatialDefaults and frame percentiles. Exercise 10, 50, 100 and 500 instanced boxes with shared geometry and adaptive or fixed DPR.
- [x] Protect captured presses against a second pointer. Respect reduced motion on the AR reticle.
- [x] Add SpatialStage AR yaw and scale, VR posture and 30-degree snap turn inputs. Expose head, wrist and world HUD mounts.
- [x] Toolbar, radial menu, command search, wrist menu, text and numeric keyboard, party and combat panels.
- [x] Dashboard, timeline, progress orb, resizable windows, remote cursor, image gallery, video surface with panorama option, snap zone.
- [x] Load Spatial Studio on demand at /3d-kit. Export desktop TSX, scene settings and tokens for eight scene sketches. Inspect metrics at runtime.
- [x] Add component guides, registry entries and Playwright checks for studio sizing and generated TypeScript. Run node scripts/spatial-studio-check.mjs after package and site builds.

- [x] Add button, badge and progress objects to Spatial Studio. Edit labels, position and scale per object. Include widgets in TSX and JSON.
- [x] Add a separate interactive button load sweep. SPATIAL_STRESS=1 enables the larger runs. Mirror round-trip includes browser automation overhead.

### P0
- [x] Profile 10/50/100/500 raised buttons, instanced boxes and flat actions separately. Track frame percentiles, draws, triangles, resource counts and mirror round trips. See [Spatial Quality Lab](benchmarks/spatial.md) for proposed budgets and sample limitations.
- [x] Add a shared texture and geometry path for dense actions, adaptive and low power DPR, demand export for static scenes and renderer resource assertions. Retain existing SpatialLOD and frustum culling.
- [x] Generate spatialDefaults from canonical theme tokens. Apply them to target height, arc, scene lighting, roughness and resolution.
- [x] Verify nested curved scrolling, keyboard traversal and automatic reveal of clipped actions.
- [x] Add opt-in dwell and XR feedback, independent pointer ownership and gamepad navigation through the keyboard mirror. Use the XR runtime for hand rays, touch and grip.
- [x] Add optional session anchors, lighting estimates and GPU depth requests to AR placement. Keep desktop fallback and reposition controls.
- [x] Implement world, head and wrist mounts, posture, teleportation, snap turn, recenter and reduced-motion behavior.
- [ ] Validate controller and hand input, mobile fallback, physical tracking, optics, depth occlusion, light estimates, haptics, frame pacing, GPU memory and end-to-end latency on real devices.

### P1
- [x] Add panel drag, active window depth, dock, minimize and restore. Test command filtering and expose paginated results. Verify physical wrist placement in the hardware run.
- [x] Add transform controls, planar grab, snapping, teleport targets, keyboard, numpad and opt-in voice transcription with fallback.
- [x] Add loading ring, progress orb, timeline and dashboard alongside SpatialToaster, SpatialTooltip, SpatialTimeSeriesChart and SpatialDataTable.
- [x] Add model viewer, video, image gallery, panorama, party presence and remote cursor with a name label. Reuse SpatialAvatar.
- [x] Compose SpatialCombatHUD with abilities, damage numbers and party panels.
- [x] Typecheck separate XR and desktop exports and expand the palette with party, combat, timeline and dashboard objects.
- [x] Ship eight interactive starter scenes with local state. The media export expects a user-provided video at the documented path.
- [x] Add mobile and desktop previews, XR emulator coverage, keyboard and gamepad assertions, package and registry builds, documentation and marketing.
- [ ] Confirm microphone permissions and speech results on supported devices. Record hardware and browser versions with all physical results.

## Stable release checklist (0.31 → 1.0)

### P0 distribution and compatibility
- [x] Resolve declaration aliases and JSON paths. Validate all exports and isolated npm tarballs.
- [x] Run strict React 18 and 19 consumers, Vite tree shaking, Next App Router SSR and hydration.
- [x] Snapshot 364 declaration files and package exports. Add deprecation and migration guidance to CHANGELOG.md.
- [ ] Freeze props, variants, refs, composition, controlled behavior and events after per-component review.
- [x] Verify MCP metadata, registry, tokens, install recipes and every resource over stdio in CI.
- [x] Verify the offline MCPFS index, projected paths, seven read-only tools and every resource over stdio.
- [ ] Run scripts/mcpfs-check.sh with mcpfs-fusefs, Linux FUSE 3 and /dev/fuse. Verify real mount and unmount.
- [x] Run scripts/component-audit.mjs on 161 component demos at 390px with reduced motion. Repair Game log semantics and item names.
- [x] Exercise mobile navigation, Escape focus, product links and overflow at four widths on WebKit, Chromium and Firefox.
- [ ] Test keyboard, focus restoration, disabled, invalid, loading, readonly, reduced motion and screen reader behavior.
- [x] Audit all 161 demo pages in 320px RTL with forced colors, including horizontal overflow.
- [ ] Check zoom, long translations, touch targets and accessible Game and XR fallbacks.
- [ ] Compare materials across Chromium, Firefox and WebKit at 320px through desktop. Include product pages.
- [ ] Publish changelog, compatibility matrix, migration, rollback plan and validate an RC independently.

### P1 product and tooling
- [x] Ship typed React Hook Form and Zod sign-in and onboarding examples for a host authentication adapter.
- [ ] Finish per-component anatomy and state docs, RTL and localization checks.
- [x] Theme typography, elevation, density and motion controls with CSS, JSON and TS export.
- [x] Window fixed-height read-only tables. Add column widths, grouped totals, saved filters and inline editing to existing pinning and bulk actions.
- [x] Verify keyboard column resizing and reset, grouped totals and saved filters across tab reloads.
- [ ] Validate resize controls with assistive technology and exercise expandable grouped rows.
- [x] Business command palette, dashboard, auth, onboarding, enterprise forms and density templates.
- [x] Provide game input adapters, starter saves and load errors, audio preferences and HUD profiling.
- [ ] Verify real haptics and controller mappings on physical devices.
- [x] Add SpatialStage frame samples and a context-loss fallback to adaptive scenes and batched boards.
- [ ] Verify disposal and context restoration under repeated GPU resets.
- [ ] Physical XR hand tracking, controllers, placement, occlusion and tracking recovery.
- [x] Add a downloadable shared transition to Motion Studio with interruption and reduced-motion handling.
- [ ] Establish per-profile timing budgets across devices.
- [x] Benchmark bundle, rendering, latency, frame time, memory, SSR, accessibility and version history in docs.
- [x] Benchmark 1k, 10k and 100k grids and enforce a 22-row DOM budget.
- [ ] Establish comparable HUD, particle and GPU regression thresholds.
- [x] Verify the packed MCP server in isolation, including exact resource text, UTF-8 size, MIME and tool paths.
- [x] Verify three simulated context losses, recovery and unmount with the packed SpatialStage.
- [x] Check Button, Textarea and Input refs and interaction on React 18 and 19 across three browser engines.
- [x] Fill the 21 missing property tables and verify all 161 component pages expose props in MCP. Resolve individual names inside grouped prop rows.
- [x] Test invalid state updates, keyboard dialog dismissal, focus restoration and long multilingual dialog content on React 18 and 19 across Chromium, Firefox and WebKit.
- [x] Ship CLI init, add, doctor and upgrade. Check doctor and dry-run commands from packed installs.
- [x] Exercise init, upgrade and doctor against npm latest (0.30.0) in isolated npm, pnpm and Yarn projects.
- [x] Verify goozz add input writes the theme, utility and component in an isolated consuming project.
