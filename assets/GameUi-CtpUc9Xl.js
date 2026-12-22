import{t as e}from"./badge-CeGuqN5r.js";import{n as t,t as n}from"./art-jNKlG1Dj.js";import{$ as r,$t as i,K as a,Y as o,c as s,en as c,et as l,q as u,v as d}from"./index-BNc6dTN-.js";import{t as f}from"./source-Bq-Tvoed.js";import{t as p}from"./CodeBlock-3osg5Z3e.js";var m=c(),h=f.filter(e=>e.category===`games`);function g(){let c=new Map(l.map(e=>[e.slug,e])),f=a.flatMap(([,e])=>e.map(e=>{let t=c.get(e);return[e,t.title,t.description,t.props?.slice(0,6).map(e=>e.name).join(`, `)||`See guide`]}));return m.jsxs(`article`,{children:[m.jsx(`h1`,{className:`doc-h1`,children:`Goozz Game Kit`}),m.jsxs(`div`,{className:`mb-3 flex flex-wrap items-center gap-2`,children:[m.jsx(e,{variant:`default`,children:`Game Kit`}),m.jsxs(e,{variant:`outline`,children:[f.length,` component guides`]}),m.jsxs(e,{variant:`outline`,children:[r.length,` full screens`]}),m.jsxs(e,{variant:`outline`,children:[h.length,` playable games`]}),m.jsx(e,{variant:`outline`,children:`3D / VR / AR Spatial`})]}),m.jsxs(`p`,{className:`doc-lead`,children:[`Ready-made screens and HUD widgets for 2D web games, simulations, and 3D / VR / AR worlds — separate from the core UI primitives. Start with `,m.jsx(s,{to:`/docs/components/game-shell`,children:`Game Shell`}),` for desktop and mobile layers, drop in inventory, character sheet, cards, world map, shop, quests, farming, crafting, dialogue and more, or mount matching 3D controls directly in WebGL, VR and AR scenes with`,` `,m.jsx(s,{to:`/docs/spatial`,children:`Goozz Spatial`}),`. Plain data in, events out, so they fit React state, a store, a server or an ECS.`]}),m.jsx(`h2`,{className:`doc-h2`,id:`games`,children:`Playable games`}),m.jsxs(`p`,{className:`doc-p`,children:[`Try all `,h.length,` full games built with Game Kit on `,m.jsx(`a`,{href:d(`/`),children:`goozz.io/play`}),` — 2D and 3D, desktop and mobile:`]}),m.jsx(`nav`,{"aria-label":`Playable games`,className:`kit-shelf`,style:{gridTemplateColumns:`repeat(auto-fill, minmax(min(100%, 230px), 1fr))`},children:h.map(e=>{let r=t(e.id);return m.jsxs(`a`,{href:d(`/`+e.id),className:`kit-card`,children:[r&&m.jsx(`div`,{className:`kit-card__media`,children:m.jsx(`img`,{src:r.src,srcSet:r.srcSet,sizes:n.tile,alt:``,loading:`lazy`})}),m.jsxs(`div`,{className:`kit-card__body`,children:[m.jsxs(`strong`,{className:`kit-card__title`,children:[m.jsx(`span`,{className:`kit-card__icon`,children:m.jsx(i,{name:e.art.icon,size:18})}),e.title,m.jsx(`span`,{className:`kit-card__arrow`,"aria-hidden":`true`,children:`→`})]}),m.jsx(`span`,{className:`kit-card__focus`,children:e.tagline})]})]},e.id)})}),m.jsx(`h2`,{className:`doc-h2`,id:`showcase`,children:`Browse the kit`}),m.jsxs(`div`,{className:`grid gap-6`,children:[a.map(([t,n])=>m.jsxs(`section`,{className:`grid gap-3`,children:[m.jsx(`h3`,{className:`m-0 text-base font-semibold text-[var(--gz-text)]`,children:t}),m.jsx(`div`,{className:`grid gap-3 sm:grid-cols-2`,children:n.map(t=>{let n=c.get(t);if(!n)return null;let r=u.includes(t);return m.jsxs(s,{to:`/docs/components/${t}`,className:`gz-card gz-card--interactive`,style:{gap:`var(--gz-space-2)`,padding:`var(--gz-space-4)`,textDecoration:`none`},children:[m.jsxs(`div`,{className:`flex items-center justify-between gap-2`,children:[m.jsx(`span`,{className:`font-semibold text-[var(--gz-text)]`,children:n.title}),r&&m.jsx(e,{variant:`default`,children:`New`})]}),m.jsx(`p`,{className:`m-0 text-xs leading-relaxed text-[var(--gz-text-muted)]`,children:n.description})]},t)})})]},t)),m.jsxs(`section`,{className:`grid gap-3`,children:[m.jsx(`h3`,{className:`m-0 text-base font-semibold text-[var(--gz-text)]`,children:`Full-screen blocks`}),m.jsx(`div`,{className:`grid gap-3 sm:grid-cols-3`,children:r.map(e=>m.jsxs(s,{to:`/blocks/${e.slug}`,className:`gz-card gz-card--interactive`,style:{gap:`var(--gz-space-2)`,padding:`var(--gz-space-4)`,textDecoration:`none`},children:[m.jsx(`span`,{className:`font-semibold text-[var(--gz-text)]`,children:e.title}),m.jsx(`p`,{className:`m-0 text-xs leading-relaxed text-[var(--gz-text-muted)]`,children:e.description})]},e.slug))})]})]}),m.jsx(`h2`,{className:`doc-h2`,id:`kit`,children:`Quick reference`}),m.jsx(`div`,{className:`doc-table-wrap`,children:m.jsxs(`table`,{className:`doc-table`,children:[m.jsx(`thead`,{children:m.jsxs(`tr`,{children:[m.jsx(`th`,{children:`Component`}),m.jsx(`th`,{children:`What it does`}),m.jsx(`th`,{children:`Wire it with`})]})}),m.jsx(`tbody`,{children:f.map(([e,t,n,r])=>m.jsxs(`tr`,{children:[m.jsx(`td`,{children:m.jsx(s,{to:`/docs/components/${e}`,children:t})}),m.jsx(`td`,{children:n}),m.jsx(`td`,{children:m.jsx(`span`,{className:`flex flex-wrap gap-1`,children:r.split(`, `).map(e=>m.jsx(`code`,{className:`doc-inline whitespace-nowrap`,children:e},e))})})]},e))})]})}),m.jsx(`h2`,{className:`doc-h2`,id:`install`,children:`Install`}),m.jsxs(`p`,{className:`doc-p`,children:[`With npm, the entire Game Kit, simulation controls and UI sound ship in one package (see the full`,` `,m.jsx(s,{to:`/docs/installation`,children:`Installation guide`}),` for 3D / VR / AR Spatial setup, styles and palettes):`]}),m.jsx(p,{title:`Terminal`,code:`npm install @goozz-ui/ui`}),m.jsx(p,{title:`main.tsx`,code:`import "@goozz-ui/ui/fonts.css"
import "@goozz-ui/ui/styles.css"
import { GameShell, Inventory, ItemCard, GameMap, MiniMap } from "@goozz-ui/ui"`}),m.jsx(`p`,{className:`doc-p mt-4`,children:`Or copy the source directly from the shadcn GitHub Registry and customise anything:`}),m.jsx(p,{title:`Terminal`,code:`npx shadcn@latest add ${[`goozz-theme`,...f.map(([e])=>c.get(e).file)].map(e=>`${o}/${e}`).join(` `)}`}),m.jsx(`h2`,{className:`doc-h2`,id:`game-tokens`,children:`Game tokens`}),m.jsx(`p`,{className:`doc-p`,children:`Scope overrides to a shell. Rarity runs from common through legendary. Resource, element, status and team colors inherit the palette. Keep labels visible when color changes. Feedback duration uses the active motion profile.`}),m.jsx(p,{title:`game.css`,code:`.battle {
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
}`}),m.jsx(`h2`,{className:`doc-h2`,id:`data`,children:`Data in, events out`}),m.jsxs(`p`,{className:`doc-p`,children:[`Every game component takes plain objects and calls you back. Keep the real state where your game keeps it and hand the components a view of it. Each item, card, entry and marker has a `,m.jsx(`code`,{className:`doc-inline`,children:`data`}),` field typed by you, so your own object comes back in every event.`]}),m.jsx(p,{title:`Backpack.tsx`,code:`import { Inventory, ItemInfo, type GameItem, type InventorySlots } from "@goozz-ui/ui"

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
{selected != null && bag[selected] && <ItemInfo item={bag[selected]!} compareTo={equippedHat} />}`}),m.jsx(`h2`,{className:`doc-h2`,id:`cards`,children:`Cards from your items`}),m.jsx(`p`,{className:`doc-p`,children:`A card is one object. Art can be a React node (SVG, sprite, canvas) or an image URL; elements and rarities are your own sets.`}),m.jsx(p,{title:`Deck.tsx`,code:`import { ItemCard, CardHand, type CardData } from "@goozz-ui/ui"

const toCard = (c: MyCard): CardData<MyCard> => ({
  id: c.id, name: c.name, art: c.imageUrl, rarity: c.rarity, element: c.element,
  stat: { label: "HP", value: c.hp }, type: c.typeLine,
  abilities: c.moves.map((m) => ({ name: m.name, cost: m.cost, value: m.damage, text: m.text })),
  footer: { number: \`\${c.no}/120\`, set: "Village Set" }, data: c,
})

<CardHand cards={hand.map(toCard)} selectedId={picked} onSelect={(card) => play(card.data!)} />
<ItemCard card={toCard(reward)} size="lg" flipOnClick />`}),m.jsx(`h2`,{className:`doc-h2`,id:`map`,children:`Map and minimap from one world`}),m.jsxs(`p`,{className:`doc-p`,children:[`Use your game's own coordinates. Both components take the same object, so the minimap and the full map never disagree. Mark a region `,m.jsx(`code`,{className:`doc-inline`,children:`discovered: false`}),` to keep it under clouds until the player gets there.`]}),m.jsx(p,{title:`WorldMap.tsx`,code:`import { GameMap, MiniMap, useRegionChange } from "@goozz-ui/ui"

const world = {
  mapWidth: 1200, mapHeight: 800, background: "/maps/village.png",
  kinds: { shop: { label: "Shops", icon: <CoinIcon />, color: "#7FC4E0" } },
  markers: places.map((p) => ({ id: p.id, x: p.x, y: p.y, label: p.name, kind: p.kind, tracked: p.quest })),
  regions, player: { x: me.x, y: me.y, heading: me.facing }, waypoint,
}

useRegionChange(world.regions, world.player, (r) => r && toast(\`Entering \${r.name}\`))

<MiniMap {...world} onActivate={() => setMapOpen(true)} />
<GameMap {...world} search scale={{ perUnit: 0.5, unit: "m" }}
  onWaypointChange={setWaypoint}
  markerActions={(m) => <Button onClick={() => travel(m.id)}>Travel</Button>} />`}),m.jsx(`h2`,{className:`doc-h2`,id:`shop`,children:`Shop and payments`}),m.jsxs(`p`,{className:`doc-p`,children:[`Goozz UI draws the store; it never charges anyone. In-game prices use your currencies (`,m.jsx(`code`,{className:`doc-inline`,children:`{ currency: "coin", amount: 120 }`}),`); real-money prices are strings your store SDK already formatted (`,m.jsx(`code`,{className:`doc-inline`,children:`{ real: "$4.99" }`}),`). Call the App Store or Google Play in-app purchase API (required for digital goods in mobile apps) or Stripe on the web from `,m.jsx(`code`,{className:`doc-inline`,children:`onConfirm`}),`, and return its Promise: the dialog shows busy, then success or the error with a retry.`]}),m.jsx(p,{title:`Store.tsx`,code:`import { CurrencyBar, Shop, PurchaseDialog, spend } from "@goozz-ui/ui"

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
/>`}),m.jsx(`h2`,{className:`doc-h2`,id:`progression`,children:`Perks, skills and buffs`}),m.jsxs(`p`,{className:`doc-p`,children:[`The game keeps the rules: which perks are offered, how many points the player has, when a buff ends. The components show them and report choices. Skill points are yours to count; `,m.jsx(`code`,{className:`doc-inline`,children:`spentPoints(ranks, nodes)`}),` and `,m.jsx(`code`,{className:`doc-inline`,children:`canLearn(...)`}),` help on the server too.`]}),m.jsx(p,{title:`LevelUp.tsx`,code:`import { PerkPicker, SkillTree, BuffBar, spentPoints } from "@goozz-ui/ui"

<PerkPicker perks={offer} rerolls={rerolls} onReroll={reroll} onConfirm={(perk) => game.takePerk(perk.id)} />

<SkillTree nodes={tree} ranks={ranks} onRanksChange={(next, change) => game.learn(change.id, change.to)}
  points={level * 2 - spentPoints(ranks, tree)} level={level} allowRefund />

<BuffBar buffs={effects.map((e) => ({ id: e.id, name: e.name, icon: e.icon, endsAt: e.endsAt }))}
  onExpire={(b) => game.removeEffect(b.id)} />`}),m.jsx(`h2`,{className:`doc-h2`,id:`theming`,children:`Rarities, elements and look`}),m.jsxs(`ul`,{className:`doc-p list-disc pl-5`,children:[m.jsxs(`li`,{children:[`Rarity colours come from the palette (`,m.jsx(`code`,{className:`doc-inline`,children:`--gz-rarity-common`}),` … `,m.jsx(`code`,{className:`doc-inline`,children:`--gz-rarity-legendary`}),`). Pass `,m.jsx(`code`,{className:`doc-inline`,children:`rarities`}),` to use your own names and colours.`]}),m.jsxs(`li`,{children:[`Card elements come from `,m.jsx(`code`,{className:`doc-inline`,children:`DEFAULT_ELEMENTS`}),`; pass `,m.jsx(`code`,{className:`doc-inline`,children:`elements`}),` with your own set.`]}),m.jsxs(`li`,{children:[`Every `,m.jsx(`code`,{className:`doc-inline`,children:`render*`}),` prop (renderCard, renderDetail, renderArt, renderMarker, renderDetails…) swaps one part and keeps the rest.`]}),m.jsxs(`li`,{children:[`All five `,m.jsx(s,{to:`/docs/palettes`,children:`palettes`}),` and the `,m.jsx(s,{to:`/docs/materials`,children:`glass material`}),` apply to the game components too.`]})]}),m.jsx(`h2`,{className:`doc-h2`,id:`input`,children:`Input and accessibility`}),m.jsxs(`ul`,{className:`doc-p list-disc pl-5`,children:[m.jsx(`li`,{children:`Mouse, touch and keyboard everywhere: drag items or press Space to pick up and arrow keys to move; arrow keys and +/− on the map; Enter on cards.`}),m.jsx(`li`,{children:`Changes are announced to screen readers, and every control has a name.`}),m.jsx(`li`,{children:`Tilt, foil, map glide and other motion turn off for people who ask for reduced motion.`})]}),m.jsx(`h2`,{className:`doc-h2`,id:`engines`,children:`2D, 3D, VR, AR & game engines`}),m.jsxs(`p`,{className:`doc-p`,children:[`For 2D web games (React, Phaser or PixiJS with a React overlay) mount Game Kit components inside`,` `,m.jsx(s,{to:`/docs/components/game-shell`,children:`GameShell`}),` over your canvas. For 3D, VR and AR worlds (Three.js, React Three Fiber and WebXR), pair your 2D HUD with in-world 3D controls from`,` `,m.jsx(s,{to:`/docs/spatial`,children:`Goozz Spatial`}),` (`,m.jsx(`code`,{className:`doc-inline`,children:`@goozz-ui/ui/spatial`}),`) — see them running together in the`,` `,m.jsx(s,{to:`/demos/pump-station`,children:`Pump Station (3D / VR / AR)`}),` playground. For Unity, the same tokens and class names map to UI Toolkit: see the `,m.jsx(s,{to:`/docs/unity`,children:`Unity guide`}),`.`]})]})}export{g as GameUi};