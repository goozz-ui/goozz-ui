# Game Kit

HUDs, quests & inventory

Give players a backpack, a map and a reason to come back. Connect quests, rewards and shops to your own game state.

[Try Game Kit](https://www.goozz.io/game-kit/#try)[Read the docs](https://www.goozz.io/docs/game-ui/)

![Tiny Farm game artwork](https://www.goozz.io/play/art/tiny-farm-hero@2x.webp)

## Explore the village HUD.

Web game

### The UI of your game, already built.

38 game components: inventory, cards, map, shop, quests, crafting and more. Plain data in, events out, so they fit any state or engine.

[Build game UI](https://www.goozz.io/docs/game-ui/)

[Inventory](https://www.goozz.io/docs/components/inventory/)[Shop](https://www.goozz.io/docs/components/shop/)[Skill tree](https://www.goozz.io/docs/components/skill-tree/)[World map](https://www.goozz.io/docs/components/game-map/)[Quest log](https://www.goozz.io/docs/components/quest-log/)[Crafting](https://www.goozz.io/docs/components/crafting/)[Play Tiny Farm](https://www.goozz.io/demos/tiny-farm/)

![A snug village yard with a tiled cottage, trees and a green field](https://www.goozz.io/art/plastic/village-scene.webp)

1,250coins

Lv 7

Village

Level 8! Pick one

- Wider paddyRice plots yield 20% more grain.

- Shady groveBanana trees grow 15% faster.

- Oiled thresherThreshing takes half the time.

## Game Studio

Reach 15 points before your health runs out. Changing starter resets the round. Drag the health panel to snap it into place or pick an anchor.

Plant and harvest, then sell your bag at market. Each six points increases your yield.

SkinHUD anchorViewportTypefaceHealth and epic colorHUD scale · 1

Sound Haptics Reduce motion Low power

**Cozy Farm**

Empty plot · Bag 0 · Market 2 each

Score 0 / 15

Choose an action

Health100 / 100

**Keyboard and controller**

Focus the play area. Use left, up and right for the three actions, or Q, Enter and E. On Xbox use LT, A and RT. Back pauses. Focus a mapping and press a new key to rebind it.

[App.tsx](data:text/plain;charset=utf-8,%22use%20client%22%3B%0Aimport%20%22%40goozz-ui%2Fui%2Fstyles.css%22%3B%0Aimport%20%22%40goozz-ui%2Fui%2Ffonts.css%22%3B%0Aimport%20*%20as%20React%20from%20%22react%22%3B%0Aimport%20%7B%0A%20%20AbilityBar%2C%20BossBar%2C%20Button%2C%20Cooldown%2C%20GameFX%2C%20GameShell%2C%20GameShellHud%2C%0A%20%20GameShellOverlay%2C%20GameShellStage%2C%20GoozzProvider%2C%20HealthBar%2C%20ResourceBar%2C%20ResultSummary%2C%0A%20%20defaultGameKeys%2C%20useGameInput%2C%20type%20GameAction%2C%20type%20GameEffect%2C%20type%20GameShellProps%2C%0A%7D%20from%20%22%40goozz-ui%2Fui%22%3B%0A%0Aexport%20const%20games%20%3D%20%7B%0A%20%20%22Cozy%20Farm%22%3A%20%5B%22Plant%22%2C%22Harvest%22%2C%22Sell%20crops%22%5D%2C%0A%20%20%22Fantasy%20RPG%22%3A%20%5B%22Strike%22%2C%22Equip%20blade%22%2C%22Complete%20quest%22%5D%2C%0A%20%20%22Dungeon%20Crawler%22%3A%20%5B%22Explore%22%2C%22Cast%20spell%22%2C%22Drink%20potion%22%5D%2C%0A%20%20%22Card%20Battler%22%3A%20%5B%22Play%20bolt%22%2C%22Play%20shield%22%2C%22End%20turn%22%5D%2C%0A%20%20%22Team%20Arena%22%3A%20%5B%22Capture%22%2C%22Defend%22%2C%22Assist%22%5D%2C%0A%20%20%22Racing%22%3A%20%5B%22Accelerate%22%2C%22Brake%22%2C%22Take%20corner%22%5D%2C%0A%20%20%22Survival%22%3A%20%5B%22Gather%22%2C%22Craft%20camp%22%2C%22Eat%22%5D%2C%0A%20%20%22Idle%20Tycoon%22%3A%20%5B%22Earn%22%2C%22Upgrade%22%2C%22Collect%22%5D%2C%0A%7D%20as%20const%3B%0Aexport%20type%20GamePreset%20%3D%20%7B%0A%20%20game%3Akeyof%20typeof%20games%3B%20skin%3ANonNullable%3CGameShellProps%5B%22skin%22%5D%3E%3B%20anchor%3Astring%3B%0A%20%20scale%3Anumber%3B%20color%3Astring%3B%20font%3Astring%3B%20sound%3Aboolean%3B%20haptics%3Aboolean%3B%20reduced%3Aboolean%3B%0A%20%20lowPower%3Aboolean%3B%20keys%3ARecord%3CGameAction%2Cstring%3E%3B%0A%7D%3B%0Aconst%20initial%3D%7Bplanted%3Afalse%2Cbolts%3A2%2Cguards%3A1%2Cwear%3A4%2Crival%3A0%2Chp%3A100%2Cscore%3A0%2Citems%3A0%2Clevel%3A1%2Cenergy%3A5%2Cnote%3A%22Choose%20an%20action%22%7D%3B%0Aexport%20type%20Round%3Dtypeof%20initial%3B%0A%0Aexport%20function%20play(game%3AGamePreset%5B%22game%22%5D%2Cr%3ARound%2Ci%3Anumber)%3ARound%20%7B%0A%20%20let%20%7Bplanted%2Cbolts%2Cguards%2Cwear%2Crival%2Chp%2Cscore%2Citems%2Clevel%2Cenergy%7D%3Dr%3B%0A%20%20let%20note%3Astring%3Dgames%5Bgame%5D%5Bi%5D%3B%0A%20%20switch(game)%7B%0A%20%20%20%20case%20%22Cozy%20Farm%22%3A%0A%20%20%20%20%20%20if(i%3D%3D%3D0)%7Bnote%3Dplanted%3F%22Harvest%20before%20planting%20again%22%3A%22Ready%20to%20harvest%22%3Bplanted%3Dtrue%7D%0A%20%20%20%20%20%20if(i%3D%3D%3D1)%7Bif(planted)%7Bitems%2B%3Dlevel%3Bplanted%3Dfalse%7Delse%20note%3D%22Plant%20a%20seed%20first%22%7D%0A%20%20%20%20%20%20if(i%3D%3D%3D2)%7B%0A%20%20%20%20%20%20%20%20if(!items)note%3D%22No%20crops%20to%20sell%22%3B%0A%20%20%20%20%20%20%20%20else%20%7Bscore%2B%3Ditems*2%3Bitems%3D0%3Blevel%3D1%2BMath.floor(score%2F6)%3Bnote%3D%22Sold%20at%20market%22%7D%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20break%3B%0A%20%20%20%20case%20%22Fantasy%20RPG%22%3A%0A%20%20%20%20%20%20if(i%3D%3D%3D0)%7Bitems%2B%3Dlevel%3Bhp-%3D8%7D%0A%20%20%20%20%20%20if(i%3D%3D%3D1)%7Bif(items%3E%3D2)%7Bitems-%3D2%3Blevel%2B%2B%7Delse%20note%3D%22Collect%20two%20gems%20first%22%7D%0A%20%20%20%20%20%20if(i%3D%3D%3D2)%7Bif(items%3E%3D3)%7Bitems-%3D3%3Bscore%2B%3D5%3Bhp%2B%3D20%7Delse%20note%3D%22Bring%20three%20gems%22%7D%0A%20%20%20%20%20%20break%3B%0A%20%20%20%20case%20%22Dungeon%20Crawler%22%3A%0A%20%20%20%20%20%20if(i%3D%3D%3D0)%7Bitems%2B%2B%3Bhp-%3D15%3Bscore%2B%2B%7D%0A%20%20%20%20%20%20if(i%3D%3D%3D1)%7Bif(energy%3E0)%7Benergy--%3Bscore%2B%3D3%7Delse%20note%3D%22Drink%20a%20potion%22%7D%0A%20%20%20%20%20%20if(i%3D%3D%3D2)%7Bif(items)%7Bitems--%3Bhp%2B%3D20%3Benergy%2B%2B%7Delse%20note%3D%22Find%20a%20potion%20first%22%7D%0A%20%20%20%20%20%20break%3B%0A%20%20%20%20case%20%22Card%20Battler%22%3A%0A%20%20%20%20%20%20if(i%3D%3D%3D2)%7Blevel%2B%2B%3Benergy%3D5%3Bhp-%3DMath.max(0%2C20-10*items)%3Bitems%3D0%3Bbolts%3D2%3Bguards%3D1%7D%0A%20%20%20%20%20%20else%20if(i%3D%3D%3D0%26%26!bolts%7C%7Ci%3D%3D%3D1%26%26!guards)note%3D%22End%20turn%20to%20draw%20new%20cards%22%3B%0A%20%20%20%20%20%20else%20if(energy%3E%3D2)%7Benergy-%3D2%3Bif(i%3D%3D%3D0)%7Bbolts--%3Bscore%2B%3D3%7Delse%7Bguards--%3Bitems%2B%2B%7D%7D%0A%20%20%20%20%20%20else%20note%3D%22End%20turn%20to%20refill%20mana%22%3B%0A%20%20%20%20%20%20break%3B%0A%20%20%20%20case%20%22Team%20Arena%22%3A%0A%20%20%20%20%20%20if(i%3D%3D%3D0)%7Bscore%2B%3D2%3Bitems%2B%2B%3Bhp-%3D16%3Brival%2B%3D2%7D%0A%20%20%20%20%20%20if(i%3D%3D%3D1)%7Bhp%2B%3D12%3Brival%3DMath.max(0%2Crival-1)%7D%0A%20%20%20%20%20%20if(i%3D%3D%3D2)%7Bif(items)%7Bitems--%3Bscore%2B%3D3%3Brival%2B%2B%7Delse%20note%3D%22Capture%20a%20flag%20first%22%7D%0A%20%20%20%20%20%20if(rival%3E%3D15)hp%3D0%3B%0A%20%20%20%20%20%20break%3B%0A%20%20%20%20case%20%22Racing%22%3A%0A%20%20%20%20%20%20if(i%3D%3D%3D0)items%3DMath.min(200%2Citems%2B40)%3B%0A%20%20%20%20%20%20if(i%3D%3D%3D1)items%3DMath.max(0%2Citems-20)%3B%0A%20%20%20%20%20%20if(i%3D%3D%3D2)%7Bif(items%3E100)%7Bhp-%3D25%3Bitems%3D40%3Bnote%3D%22Too%20fast!%20Brake%20before%20turning%22%7D%0A%20%20%20%20%20%20%20%20else%20if(items%3E0)%7Bscore%2B%3DMath.ceil(items%2F20)%3Blevel%2B%2B%3Bitems%3D0%7Delse%20note%3D%22Accelerate%20first%22%7D%0A%20%20%20%20%20%20break%3B%0A%20%20%20%20case%20%22Survival%22%3A%0A%20%20%20%20%20%20if(i%3D%3D%3D0)%7B%0A%20%20%20%20%20%20%20%20if(!wear)%7Bwear%3D4%3Bnote%3D%22Tool%20repaired%22%7D%0A%20%20%20%20%20%20%20%20else%20%7Bitems%2B%3D2%3Bhp-%3D14%3Bwear--%7D%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20if(i%3D%3D%3D1)%7Bif(items%3E%3D3)%7Bitems-%3D3%3Blevel%2B%2B%3Bscore%2B%3D5%7Delse%20note%3D%22Gather%20three%20supplies%22%7D%0A%20%20%20%20%20%20if(i%3D%3D%3D2)%7Bif(items)%7Bitems--%3Bhp%2B%3D10%7Delse%20note%3D%22Gather%20food%20first%22%7D%0A%20%20%20%20%20%20break%3B%0A%20%20%20%20case%20%22Idle%20Tycoon%22%3A%0A%20%20%20%20%20%20if(i%3D%3D%3D0)items%2B%3Dlevel%3B%0A%20%20%20%20%20%20if(i%3D%3D%3D1)%7Bif(items%3E%3D3)%7Bitems-%3D3%3Blevel%2B%2B%7Delse%20note%3D%22Earn%20three%20coins%20first%22%7D%0A%20%20%20%20%20%20if(i%3D%3D%3D2)%7Bscore%2B%3Ditems%3Bitems%3D0%7D%0A%20%20%20%20%20%20break%3B%0A%20%20%7D%0A%20%20return%20%7Bplanted%2Cbolts%2Cguards%2Cwear%2Crival%2Chp%3AMath.max(0%2CMath.min(100%2Chp))%2Cenergy%3AMath.min(5%2Cenergy)%2Cscore%2Clevel%2Citems%2Cnote%7D%3B%0A%7D%0A%0Aexport%20type%20GameStorage%20%3D%20Pick%3CStorage%2C%20%22getItem%22%20%7C%20%22setItem%22%3E%3B%0Aexport%20function%20GameStarter(%7Bpreset%2ConAnchor%2ConRoundChange%2Cstorage%7D%3A%7Bstorage%3F%3AGameStorage%3Bpreset%3AGamePreset%3BonAnchor%3F%3A(anchor%3Astring)%3D%3Evoid%3BonRoundChange%3F%3A(round%3AReadonly%3CRound%3E)%3D%3Evoid%7D)%7B%0A%20%20const%20%7Bgame%7D%3Dpreset%3B%0A%20%20const%20%5Bround%2Cset%5D%3DReact.useState(initial)%3B%0A%20%20const%20listener%3DReact.useRef(onRoundChange)%3B%0A%20%20React.useEffect(()%3D%3E%7Blistener.current%3DonRoundChange%7D%2C%5BonRoundChange%5D)%3B%0A%20%20React.useEffect(()%3D%3E%7Blistener.current%3F.(round)%7D%2C%5Bround%5D)%3B%0A%20%20const%20%5Bteam%2Cchoose%5D%3DReact.useState(%22Blue%22)%3B%0A%20%20const%20%5Bpaused%2Cpause%5D%3DReact.useState(false)%3B%0A%20%20const%20%5Bcinema%2Chide%5D%3DReact.useState(false)%3B%0A%20%20const%20%5Bcooldown%2Cwait%5D%3DReact.useState(0)%3B%0A%20%20const%20%5Bfx%2Cshow%5D%3DReact.useState%3C%7Bid%3Anumber%3Beffect%3AGameEffect%3Blabel%3Astring%7D%3E()%3B%0A%20%20const%20root%3DReact.useRef%3CHTMLDivElement%3E(null)%3B%0A%20%20const%20%5Bmessage%2C%20announce%5D%20%3D%20React.useState(%22%22)%3B%0A%20%20const%20slot%20%3D%20%22goozz%3Av1%3A%22%20%2B%20game%3B%0A%20%20function%20save()%20%7B%0A%20%20%20%20try%20%7B%0A%20%20%20%20%20%20(storage%20%3F%3F%20window.localStorage).setItem(slot%2C%20JSON.stringify(%7B%20round%2C%20team%2C%20cooldown%20%7D))%3B%0A%20%20%20%20%20%20announce(%22Game%20saved%22)%3B%0A%20%20%20%20%7D%20catch%20%7B%20announce(%22Storage%20unavailable%22)%3B%20%7D%0A%20%20%7D%0A%20%20function%20load()%20%7B%0A%20%20%20%20try%20%7B%0A%20%20%20%20%20%20const%20raw%20%3D%20(storage%20%3F%3F%20window.localStorage).getItem(slot)%3B%0A%20%20%20%20%20%20if%20(!raw)%20return%20announce(%22No%20saved%20game%22)%3B%0A%20%20%20%20%20%20const%20value%20%3D%20JSON.parse(raw)%3B%0A%20%20%20%20%20%20const%20valid%20%3D%20Object.entries(initial).every((%5Bkey%2C%20sample%5D)%20%3D%3E%20%7B%0A%20%20%20%20%20%20%20%20const%20field%20%3D%20value%3F.round%3F.%5Bkey%5D%3B%0A%20%20%20%20%20%20%20%20return%20typeof%20sample%20%3D%3D%3D%20%22number%22%20%3F%20Number.isSafeInteger(field)%20%26%26%20field%20%3E%3D%200%20%3A%20typeof%20field%20%3D%3D%3D%20typeof%20sample%3B%0A%20%20%20%20%20%20%7D)%3B%0A%20%20%20%20%20%20if%20(!valid%20%7C%7C%20value.round.hp%20%3E%20100%20%7C%7C%20!%5B%22Red%22%2C%22Blue%22%5D.includes(value.team)%20%7C%7C%0A%20%20%20%20%20%20%20%20%20%20!Number.isInteger(value.cooldown)%20%7C%7C%20value.cooldown%20%3C%200%20%7C%7C%20value.cooldown%20%3E%203000)%20%7B%0A%20%20%20%20%20%20%20%20return%20announce(%22Invalid%20saved%20game%22)%3B%0A%20%20%20%20%20%20%7D%0A%20%20%20%20%20%20set(value.round)%3B%20choose(value.team)%3B%20wait(value.cooldown)%3B%20show(undefined)%3B%0A%20%20%20%20%20%20announce(%22Game%20loaded%22)%3B%0A%20%20%20%20%7D%20catch%20%7B%20announce(%22Could%20not%20read%20saved%20game%22)%3B%20%7D%0A%20%20%7D%0A%20%20React.useEffect(()%3D%3Eannounce(%22%22)%2C%5Bpaused%2Cgame%5D)%3B%0A%20%20const%20finished%3Dround.hp%3D%3D%3D0%7C%7Cround.score%3E%3D15%3B%0A%20%20const%20running%3D!paused%26%26!finished%3B%0A%20%20React.useEffect(()%3D%3E%7B%0A%20%20%20%20if(!running%20%7C%7C%20game!%3D%3D%22Idle%20Tycoon%22)return%3B%0A%20%20%20%20const%20id%3DsetInterval(()%3D%3Eset(r%3D%3E(%7B...r%2Citems%3Ar.items%2Br.level%7D))%2C1000)%3B%0A%20%20%20%20return%20()%3D%3EclearInterval(id)%3B%0A%20%20%7D%2C%5Bgame%2Crunning%5D)%3B%0A%20%20React.useEffect(()%3D%3E%7B%0A%20%20%20%20if(!running%7C%7C!cooldown)return%3B%0A%20%20%20%20const%20id%3DsetTimeout(()%3D%3Ewait(c%3D%3EMath.max(0%2Cc-250))%2C250)%3B%0A%20%20%20%20return%20()%3D%3EclearTimeout(id)%3B%0A%20%20%7D%2C%5Brunning%2Ccooldown%5D)%3B%0A%20%20function%20effect(effect%3AGameEffect%2Clabel%3Astring)%7Bshow(old%3D%3E(%7Beffect%2Clabel%2Cid%3A(old%3F.id%3F%3F0)%2B1%7D))%7D%0A%20%20function%20act(index%3Anumber)%7B%0A%20%20%20%20if(!running%7C%7Ccooldown)return%3B%0A%20%20%20%20const%20next%3Dplay(game%2Cround%2Cindex)%3B%0A%20%20%20%20set(next)%3Bwait(500)%3B%0A%20%20%20%20effect(next.hp%3Cround.hp%3F%22health-loss%22%3Anext.score%3Eround.score%3F%22coin%22%3Anext.level%3Eround.level%3F%22level%22%3A%22combo%22%2Cnext.note)%3B%0A%20%20%7D%0A%20%20useGameInput(root%2Ctrue%2Ca%3D%3E%7B%0A%20%20%20%20if(a%3D%3D%3D%22back%22)%7B%0A%20%20%20%20%20%20if(!paused%26%26!finished)pause(true)%3B%0A%20%20%20%20%20%20else%20if(paused)pause(false)%3B%0A%20%20%20%20%20%20return%3B%0A%20%20%20%20%7D%0A%20%20%20%20if(!running)return%3B%0A%20%20%20%20act(a%3D%3D%3D%22left%22%7C%7Ca%3D%3D%3D%22primary%22%3F0%3Aa%3D%3D%3D%22right%22%7C%7Ca%3D%3D%3D%22secondary%22%3F2%3A1)%3B%0A%20%20%7D%2Cpreset.keys%3F%3FdefaultGameKeys)%3B%0A%20%20const%20stats%3D%7B%0A%20%20%20%20%22Cozy%20Farm%22%3A(round.planted%3F%22Ready%22%3A%22Empty%20plot%22)%2B%22%20%C2%B7%20Bag%20%22%2Bround.items%2B%22%20%C2%B7%20Market%202%20each%22%2C%0A%20%20%20%20%22Fantasy%20RPG%22%3A%22Gems%20%22%2Bround.items%2B%22%20%C2%B7%20Blade%20%2B%22%2B(round.level-1)%2C%0A%20%20%20%20%22Dungeon%20Crawler%22%3A%22Potions%20%22%2Bround.items%2C%0A%20%20%20%20%22Card%20Battler%22%3A%22Turn%20%22%2Bround.level%2B%22%20%C2%B7%20Shields%20%22%2Bround.items%2C%0A%20%20%20%20%22Team%20Arena%22%3Ateam%2B%22%20%22%2Bround.score%2B%22%20%C2%B7%20%22%2B(team%3D%3D%3D%22Blue%22%3F%22Red%22%3A%22Blue%22)%2B%22%20%22%2Bround.rival%2B%22%20%C2%B7%20Flags%20%22%2Bround.items%2C%0A%20%20%20%20Racing%3Around.items%2B%22%20km%2Fh%20%C2%B7%20Lap%20%22%2Bround.level%2B%22%20%C2%B7%20Rank%20%22%2BMath.max(1%2C8-Math.floor(round.score%2F2))%2C%0A%20%20%20%20Survival%3A%22Supplies%20%22%2Bround.items%2B%22%20%C2%B7%20Tool%20%22%2Bround.wear%2B%22%2F4%22%2C%0A%20%20%20%20%22Idle%20Tycoon%22%3Around.items%2B%22%20coins%20%C2%B7%20%22%2Bround.level%2B%22%2Fs%22%2C%0A%20%20%7D%3B%0A%20%20return%20%3CGoozzProvider%20motionProfile%3D%22game%22%20sound%3D%7Bpreset.sound%7D%20motion%3D%7Bpreset.reduced%3F%22reduced%22%3A%22system%22%7D%3E%0A%20%20%20%20%3Cdiv%20ref%3D%7Broot%7D%20tabIndex%3D%7B0%7D%20className%3D%22gz-game-demo%22%20aria-label%3D%7Bgame%2B%22%20game%22%7D%20role%3D%22group%22%0A%20%20%20%20%20%20style%3D%7B%7B%22--gz-game-health%22%3Apreset.color%2C%22--gz-rarity-epic%22%3Apreset.color%2CfontFamily%3Apreset.font%7D%20as%20React.CSSProperties%7D%3E%0A%20%20%20%20%20%20%3Cdiv%20className%3D%22gz-game-actions%22%3E%0A%20%20%20%20%20%20%20%20%3CButton%20size%3D%22sm%22%20disabled%3D%7Bfinished%7D%20onClick%3D%7B()%3D%3Epause(true)%7D%3EPause%3C%2FButton%3E%0A%20%20%20%20%20%20%20%20%3CButton%20size%3D%22sm%22%20aria-pressed%3D%7Bcinema%7D%20onClick%3D%7B()%3D%3Ehide(!cinema)%7D%3ECinematic%3C%2FButton%3E%0A%20%20%20%20%20%20%20%20%3CButton%20size%3D%22sm%22%20onClick%3D%7Basync()%3D%3E%7B%0A%20%20%20%20%20%20%20%20%20%20try%7Bif(document.fullscreenElement)await%20document.exitFullscreen()%3Belse%20await%20root.current%3F.requestFullscreen()%7D%0A%20%20%20%20%20%20%20%20%20%20catch%7Beffect(%22hit%22%2C%22Fullscreen%20unavailable%22)%7D%0A%20%20%20%20%20%20%20%20%7D%7D%3EFullscreen%3C%2FButton%3E%0A%20%20%20%20%20%20%3C%2Fdiv%3E%0A%20%20%20%20%20%20%3CGameShell%20layout%3D%22fill%22%20skin%3D%7Bpreset.skin%7D%20hudScale%3D%7Bpreset.scale%7D%20cinematic%3D%7Bcinema%7D%3E%0A%20%20%20%20%20%20%20%20%3CGameShellStage%20className%3D%22gz-game-scene%22%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cstrong%3E%7Bgame%7D%3C%2Fstrong%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cdiv%3E%7Bstats%5Bgame%5D%7D%3C%2Fdiv%3E%0A%20%20%20%20%20%20%20%20%20%20%7Bgame%3D%3D%3D%22Card%20Battler%22%26%26%3Cdiv%20aria-label%3D%22Hand%22%20role%3D%22group%22%20className%3D%22gz-game-actions%22%3E%0A%20%20%20%20%20%20%20%20%20%20%20%20%7BArray.from(%7Blength%3Around.bolts%2Bround.guards%7D%2C(_%2Ci)%3D%3E%3Cspan%20className%3D%22gz-game-panel%22%20key%3D%7Bi%7D%3E%7Bi%3Cround.bolts%3F%22Bolt%22%3A%22Guard%22%7D%20%C2%B7%202%3C%2Fspan%3E)%7D%0A%20%20%20%20%20%20%20%20%20%20%3C%2Fdiv%3E%7D%0A%20%20%20%20%20%20%20%20%20%20%3Cdiv%3EScore%20%7Bround.score%7D%20%2F%2015%3C%2Fdiv%3E%0A%20%20%20%20%20%20%20%20%20%20%7Bgame%3D%3D%3D%22Survival%22%26%26%3CResourceBar%20label%3D%22Hunger%20reserve%22%20resource%3D%22stamina%22%20value%3D%7Bround.hp%7D%20max%3D%7B100%7D%2F%3E%7D%0A%20%20%20%20%20%20%20%20%20%20%7Bgame%3D%3D%3D%22Dungeon%20Crawler%22%26%26%3CBossBar%20label%3D%22Guardian%22%20value%3D%7BMath.max(0%2C15-round.score)%7D%20max%3D%7B15%7D%20phases%3D%7B3%7D%2F%3E%7D%0A%20%20%20%20%20%20%20%20%20%20%7B%5B%22Dungeon%20Crawler%22%2C%22Card%20Battler%22%5D.includes(game)%26%26%3CResourceBar%20value%3D%7Bround.energy%7D%20max%3D%7B5%7D%2F%3E%7D%0A%20%20%20%20%20%20%20%20%20%20%7Bcooldown%3E0%26%26%3CCooldown%20remaining%3D%7Bcooldown%7D%20total%3D%7B500%7D%2F%3E%7D%0A%20%20%20%20%20%20%20%20%20%20%3Cdiv%20role%3D%22status%22%3E%7Bfx%3F%3CGameFX%20key%3D%7Bfx.id%7D%20effect%3D%7Bfx.effect%7D%20combo%3D%7Bround.level%7D%20haptics%3D%7Bpreset.haptics%7D%20lowPower%3D%7Bpreset.lowPower%7D%3E%7Bfx.label%7D%3C%2FGameFX%3E%3Around.note%7D%3C%2Fdiv%3E%0A%20%20%20%20%20%20%20%20%3C%2FGameShellStage%3E%0A%20%20%20%20%20%20%20%20%3CGameShellHud%20position%3D%7Bpreset.anchor%20as%20React.ComponentProps%3Ctypeof%20GameShellHud%3E%5B%22position%22%5D%7D%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cdiv%20className%3D%22gz-game-panel%22%20style%3D%7B%7BtouchAction%3AonAnchor%3F%22none%22%3A%22auto%22%2Ccursor%3AonAnchor%3F%22grab%22%3A%22auto%22%7D%7D%0A%20%20%20%20%20%20%20%20%20%20%20%20onPointerDown%3D%7Be%3D%3E%7Bif(onAnchor)e.currentTarget.setPointerCapture(e.pointerId)%7D%7D%0A%20%20%20%20%20%20%20%20%20%20%20%20onPointerUp%3D%7Be%3D%3E%7B%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20const%20box%3De.currentTarget.closest(%22.gz-gameshell%22)!.getBoundingClientRect()%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20const%20index%3D(v%3Anumber)%3D%3EMath.min(2%2CMath.max(0%2CMath.floor(3*v)))%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20const%20y%3D%5B%22top%22%2C%22center%22%2C%22bottom%22%5D%5Bindex((e.clientY-box.top)%2Fbox.height)%5D%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20const%20x%3D%5B%22left%22%2C%22center%22%2C%22right%22%5D%5Bindex((e.clientX-box.left)%2Fbox.width)%5D%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%20%20onAnchor%3F.(x%3D%3D%3Dy%3F%22center%22%3Ay%2B%22-%22%2Bx)%3B%0A%20%20%20%20%20%20%20%20%20%20%20%20%7D%7D%3E%0A%20%20%20%20%20%20%20%20%20%20%20%20%3CHealthBar%20value%3D%7Bround.hp%7D%20max%3D%7B100%7D%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%3C%2Fdiv%3E%0A%20%20%20%20%20%20%20%20%3C%2FGameShellHud%3E%0A%20%20%20%20%20%20%20%20%3CGameShellOverlay%20open%3D%7Bpaused%7C%7Cfinished%7D%20title%3D%7Bfinished%3F%22Result%22%3A%22Paused%22%7D%20onOpenChange%3D%7Bopen%3D%3E%7Bif(!open%26%26finished)%7Bset(initial)%3Bwait(0)%3Bshow(undefined)%7Dpause(open)%7D%7D%3E%0A%20%20%20%20%20%20%20%20%20%20%7Bfinished%3F%3CResultSummary%20title%3D%7Bround.hp%3F%22Victory%22%3A%22Game%20over%22%7D%20stats%3D%7B%7BScore%3Around.score%7D%7D%20onContinue%3D%7B()%3D%3E%7Bset(initial)%3Bwait(0)%3Bshow(undefined)%7D%7D%2F%3E%3A%0A%20%20%20%20%20%20%20%20%20%20%3C%3E%3Cdiv%20className%3D%22gz-game-actions%22%3E%0A%20%20%20%20%20%20%20%20%20%20%20%20%3CButton%20onClick%3D%7B()%3D%3Epause(false)%7D%3EResume%3C%2FButton%3E%0A%20%20%20%20%20%20%20%20%20%20%20%20%3CButton%20variant%3D%22outline%22%20onClick%3D%7Bsave%7D%3ESave%3C%2FButton%3E%0A%20%20%20%20%20%20%20%20%20%20%20%20%3CButton%20variant%3D%22outline%22%20onClick%3D%7Bload%7D%3ELoad%3C%2FButton%3E%0A%20%20%20%20%20%20%20%20%20%20%3C%2Fdiv%3E%3Coutput%3E%7Bmessage%7D%3C%2Foutput%3E%3C%2F%3E%7D%0A%20%20%20%20%20%20%20%20%3C%2FGameShellOverlay%3E%0A%20%20%20%20%20%20%3C%2FGameShell%3E%0A%20%20%20%20%20%20%7Bgame%3D%3D%3D%22Team%20Arena%22%26%26!cinema%26%26%3Cdiv%20role%3D%22group%22%20aria-label%3D%22Choose%20team%22%20className%3D%22gz-game-actions%22%3E%0A%20%20%20%20%20%20%20%20%7B%5B%22Blue%22%2C%22Red%22%5D.map(name%3D%3E%3CButton%20key%3D%7Bname%7D%20disabled%3D%7B!running%7C%7Cround.score%3E0%7D%20aria-pressed%3D%7Bteam%3D%3D%3Dname%7D%20variant%3D%7Bteam%3D%3D%3Dname%3F%22default%22%3A%22outline%22%7D%20onClick%3D%7B()%3D%3Echoose(name)%7D%3E%7Bname%7D%3C%2FButton%3E)%7D%0A%20%20%20%20%20%20%3C%2Fdiv%3E%7D%0A%20%20%20%20%20%20%7B!cinema%26%26%3CAbilityBar%20abilities%3D%7Bgames%5Bgame%5D.map((label%2Ci)%3D%3E(%7Blabel%3Agame%3D%3D%3D%22Survival%22%26%26i%3D%3D%3D0%26%26!round.wear%3F%22Repair%20tool%22%3Alabel%2Cid%3AString(i)%2Cdisabled%3A!running%2Cremaining%3Acooldown%7D))%7D%20onUse%3D%7Bid%3D%3Eact(%2Bid)%7D%2F%3E%7D%0A%20%20%20%20%20%20%7BonAnchor%26%26%3Cdiv%20className%3D%22gz-game-actions%22%3E%0A%20%20%20%20%20%20%20%20%3CButton%20disabled%3D%7B!running%7D%20variant%3D%22outline%22%20onClick%3D%7B()%3D%3E%7Bset(r%3D%3E(%7B...r%2Chp%3AMath.max(0%2Cr.hp-10)%7D))%3Beffect(%22critical%22%2C%22%E2%88%9210%20HP%22)%7D%7D%3EDamage%3C%2FButton%3E%0A%20%20%20%20%20%20%20%20%3CButton%20disabled%3D%7B!running%7D%20variant%3D%22outline%22%20onClick%3D%7B()%3D%3Ewait(3000)%7D%3ECooldown%3C%2FButton%3E%0A%20%20%20%20%20%20%20%20%3CButton%20disabled%3D%7B!running%7D%20variant%3D%22reward%22%20onClick%3D%7B()%3D%3E%7Bset(r%3D%3E(%7B...r%2Cscore%3Ar.score%2B1%7D))%3Beffect(%22loot%22%2C%22%2B1%20reward%22)%7D%7D%3EReward%3C%2FButton%3E%0A%20%20%20%20%20%20%3C%2Fdiv%3E%7D%0A%20%20%20%20%3C%2Fdiv%3E%0A%20%20%3C%2FGoozzProvider%3E%0A%7D%0A%0Aexport%20default%20function%20App()%7B%0A%20%20return%20%3CGameStarter%20preset%3D%7B%7B%22game%22%3A%22Cozy%20Farm%22%2C%22skin%22%3A%22cozy%22%2C%22anchor%22%3A%22top-left%22%2C%22scale%22%3A1%2C%22color%22%3A%22%23449858%22%2C%22font%22%3A%22var(--gz-font-family)%22%2C%22keys%22%3A%7B%22up%22%3A%22KeyW%22%2C%22down%22%3A%22KeyS%22%2C%22left%22%3A%22KeyA%22%2C%22right%22%3A%22KeyD%22%2C%22confirm%22%3A%22Enter%22%2C%22back%22%3A%22Escape%22%2C%22primary%22%3A%22KeyQ%22%2C%22secondary%22%3A%22KeyE%22%7D%2C%22sound%22%3Afalse%2C%22haptics%22%3Afalse%2C%22reduced%22%3Afalse%2C%22lowPower%22%3Afalse%7D%7D%2F%3E%3B%0A%7D)[game.css](data:text/plain;charset=utf-8,.gz-game-demo%20%7B%20--gz-game-health%3A%20%23449858%3B%20--gz-rarity-epic%3A%20%23449858%3B%20font-family%3A%20var(--gz-font-family)%3B%20%7D%0A.gz-game-demo%20.gz-gameshell%20%7B%20--gz-hud-scale%3A%201%3B%20%7D)[game.json](data:text/plain;charset=utf-8,%7B%0A%20%20%22game%22%3A%20%22Cozy%20Farm%22%2C%0A%20%20%22skin%22%3A%20%22cozy%22%2C%0A%20%20%22anchor%22%3A%20%22top-left%22%2C%0A%20%20%22scale%22%3A%201%2C%0A%20%20%22color%22%3A%20%22%23449858%22%2C%0A%20%20%22font%22%3A%20%22var(--gz-font-family)%22%2C%0A%20%20%22keys%22%3A%20%7B%0A%20%20%20%20%22up%22%3A%20%22KeyW%22%2C%0A%20%20%20%20%22down%22%3A%20%22KeyS%22%2C%0A%20%20%20%20%22left%22%3A%20%22KeyA%22%2C%0A%20%20%20%20%22right%22%3A%20%22KeyD%22%2C%0A%20%20%20%20%22confirm%22%3A%20%22Enter%22%2C%0A%20%20%20%20%22back%22%3A%20%22Escape%22%2C%0A%20%20%20%20%22primary%22%3A%20%22KeyQ%22%2C%0A%20%20%20%20%22secondary%22%3A%20%22KeyE%22%0A%20%20%7D%2C%0A%20%20%22sound%22%3A%20false%2C%0A%20%20%22haptics%22%3A%20false%2C%0A%20%20%22reduced%22%3A%20false%2C%0A%20%20%22lowPower%22%3A%20false%0A%7D)

Install @goozz-ui/ui in a React TypeScript project and use App.tsx as your entry component. Replace the sample actions with your game state. Downloads include the preset, not round progress.

**Integrate Cozy Farm**

Pause to save or load one slot per game in this browser. Pass a storage adapter with getItem and setItem to GameStarter for custom persistence. Saves include the round, team and cooldown.

Save App.tsx in src. Run the install command and mount the default App, or use the named GameStarter with the downloaded game.json. The callback receives the initial round and each update. Keep purchases and rewards on your server.

Terminal:

```bash
npm install @goozz-ui/ui
```

Game.tsx:

```tsx
import { GameStarter, type GamePreset } from "./App"
import preset from "./game.json"

export function Game() {
  return <GameStarter preset={preset as GamePreset}
    onRoundChange={round => console.log("Cozy Farm", round.score, round.hp)} />
}
```

**Starter source**

App.tsx:

```tsx
"use client";
import "@goozz-ui/ui/styles.css";
import "@goozz-ui/ui/fonts.css";
import * as React from "react";
import {
  AbilityBar, BossBar, Button, Cooldown, GameFX, GameShell, GameShellHud,
  GameShellOverlay, GameShellStage, GoozzProvider, HealthBar, ResourceBar, ResultSummary,
  defaultGameKeys, useGameInput, type GameAction, type GameEffect, type GameShellProps,
} from "@goozz-ui/ui";

export const games = {
  "Cozy Farm": ["Plant","Harvest","Sell crops"],
  "Fantasy RPG": ["Strike","Equip blade","Complete quest"],
  "Dungeon Crawler": ["Explore","Cast spell","Drink potion"],
  "Card Battler": ["Play bolt","Play shield","End turn"],
  "Team Arena": ["Capture","Defend","Assist"],
  "Racing": ["Accelerate","Brake","Take corner"],
  "Survival": ["Gather","Craft camp","Eat"],
  "Idle Tycoon": ["Earn","Upgrade","Collect"],
} as const;
export type GamePreset = {
  game:keyof typeof games; skin:NonNullable<GameShellProps["skin"]>; anchor:string;
  scale:number; color:string; font:string; sound:boolean; haptics:boolean; reduced:boolean;
  lowPower:boolean; keys:Record<GameAction,string>;
};
const initial={planted:false,bolts:2,guards:1,wear:4,rival:0,hp:100,score:0,items:0,level:1,energy:5,note:"Choose an action"};
export type Round=typeof initial;

export function play(game:GamePreset["game"],r:Round,i:number):Round {
  let {planted,bolts,guards,wear,rival,hp,score,items,level,energy}=r;
  let note:string=games[game][i];
  switch(game){
    case "Cozy Farm":
      if(i===0){note=planted?"Harvest before planting again":"Ready to harvest";planted=true}
      if(i===1){if(planted){items+=level;planted=false}else note="Plant a seed first"}
      if(i===2){
        if(!items)note="No crops to sell";
        else {score+=items*2;items=0;level=1+Math.floor(score/6);note="Sold at market"}
      }
      break;
    case "Fantasy RPG":
      if(i===0){items+=level;hp-=8}
      if(i===1){if(items>=2){items-=2;level++}else note="Collect two gems first"}
      if(i===2){if(items>=3){items-=3;score+=5;hp+=20}else note="Bring three gems"}
      break;
    case "Dungeon Crawler":
      if(i===0){items++;hp-=15;score++}
      if(i===1){if(energy>0){energy--;score+=3}else note="Drink a potion"}
      if(i===2){if(items){items--;hp+=20;energy++}else note="Find a potion first"}
      break;
    case "Card Battler":
      if(i===2){level++;energy=5;hp-=Math.max(0,20-10*items);items=0;bolts=2;guards=1}
      else if(i===0&&!bolts||i===1&&!guards)note="End turn to draw new cards";
      else if(energy>=2){energy-=2;if(i===0){bolts--;score+=3}else{guards--;items++}}
      else note="End turn to refill mana";
      break;
    case "Team Arena":
      if(i===0){score+=2;items++;hp-=16;rival+=2}
      if(i===1){hp+=12;rival=Math.max(0,rival-1)}
      if(i===2){if(items){items--;score+=3;rival++}else note="Capture a flag first"}
      if(rival>=15)hp=0;
      break;
    case "Racing":
      if(i===0)items=Math.min(200,items+40);
      if(i===1)items=Math.max(0,items-20);
      if(i===2){if(items>100){hp-=25;items=40;note="Too fast! Brake before turning"}
        else if(items>0){score+=Math.ceil(items/20);level++;items=0}else note="Accelerate first"}
      break;
    case "Survival":
      if(i===0){
        if(!wear){wear=4;note="Tool repaired"}
        else {items+=2;hp-=14;wear--}
      }
      if(i===1){if(items>=3){items-=3;level++;score+=5}else note="Gather three supplies"}
      if(i===2){if(items){items--;hp+=10}else note="Gather food first"}
      break;
    case "Idle Tycoon":
      if(i===0)items+=level;
      if(i===1){if(items>=3){items-=3;level++}else note="Earn three coins first"}
      if(i===2){score+=items;items=0}
      break;
  }
  return {planted,bolts,guards,wear,rival,hp:Math.max(0,Math.min(100,hp)),energy:Math.min(5,energy),score,level,items,note};
}

export type GameStorage = Pick<Storage, "getItem" | "setItem">;
export function GameStarter({preset,onAnchor,onRoundChange,storage}:{storage?:GameStorage;preset:GamePreset;onAnchor?:(anchor:string)=>void;onRoundChange?:(round:Readonly<Round>)=>void}){
  const {game}=preset;
  const [round,set]=React.useState(initial);
  const listener=React.useRef(onRoundChange);
  React.useEffect(()=>{listener.current=onRoundChange},[onRoundChange]);
  React.useEffect(()=>{listener.current?.(round)},[round]);
  const [team,choose]=React.useState("Blue");
  const [paused,pause]=React.useState(false);
  const [cinema,hide]=React.useState(false);
  const [cooldown,wait]=React.useState(0);
  const [fx,show]=React.useState<{id:number;effect:GameEffect;label:string}>();
  const root=React.useRef<HTMLDivElement>(null);
  const [message, announce] = React.useState("");
  const slot = "goozz:v1:" + game;
  function save() {
    try {
      (storage ?? window.localStorage).setItem(slot, JSON.stringify({ round, team, cooldown }));
      announce("Game saved");
    } catch { announce("Storage unavailable"); }
  }
  function load() {
    try {
      const raw = (storage ?? window.localStorage).getItem(slot);
      if (!raw) return announce("No saved game");
      const value = JSON.parse(raw);
      const valid = Object.entries(initial).every(([key, sample]) => {
        const field = value?.round?.[key];
        return typeof sample === "number" ? Number.isSafeInteger(field) && field >= 0 : typeof field === typeof sample;
      });
      if (!valid || value.round.hp > 100 || !["Red","Blue"].includes(value.team) ||
          !Number.isInteger(value.cooldown) || value.cooldown < 0 || value.cooldown > 3000) {
        return announce("Invalid saved game");
      }
      set(value.round); choose(value.team); wait(value.cooldown); show(undefined);
      announce("Game loaded");
    } catch { announce("Could not read saved game"); }
  }
  React.useEffect(()=>announce(""),[paused,game]);
  const finished=round.hp===0||round.score>=15;
  const running=!paused&&!finished;
  React.useEffect(()=>{
    if(!running || game!=="Idle Tycoon")return;
    const id=setInterval(()=>set(r=>({...r,items:r.items+r.level})),1000);
    return ()=>clearInterval(id);
  },[game,running]);
  React.useEffect(()=>{
    if(!running||!cooldown)return;
    const id=setTimeout(()=>wait(c=>Math.max(0,c-250)),250);
    return ()=>clearTimeout(id);
  },[running,cooldown]);
  function effect(effect:GameEffect,label:string){show(old=>({effect,label,id:(old?.id??0)+1}))}
  function act(index:number){
    if(!running||cooldown)return;
    const next=play(game,round,index);
    set(next);wait(500);
    effect(next.hp<round.hp?"health-loss":next.score>round.score?"coin":next.level>round.level?"level":"combo",next.note);
  }
  useGameInput(root,true,a=>{
    if(a==="back"){
      if(!paused&&!finished)pause(true);
      else if(paused)pause(false);
      return;
    }
    if(!running)return;
    act(a==="left"||a==="primary"?0:a==="right"||a==="secondary"?2:1);
  },preset.keys??defaultGameKeys);
  const stats={
    "Cozy Farm":(round.planted?"Ready":"Empty plot")+" · Bag "+round.items+" · Market 2 each",
    "Fantasy RPG":"Gems "+round.items+" · Blade +"+(round.level-1),
    "Dungeon Crawler":"Potions "+round.items,
    "Card Battler":"Turn "+round.level+" · Shields "+round.items,
    "Team Arena":team+" "+round.score+" · "+(team==="Blue"?"Red":"Blue")+" "+round.rival+" · Flags "+round.items,
    Racing:round.items+" km/h · Lap "+round.level+" · Rank "+Math.max(1,8-Math.floor(round.score/2)),
    Survival:"Supplies "+round.items+" · Tool "+round.wear+"/4",
    "Idle Tycoon":round.items+" coins · "+round.level+"/s",
  };
  return <GoozzProvider motionProfile="game" sound={preset.sound} motion={preset.reduced?"reduced":"system"}>
    <div ref={root} tabIndex={0} className="gz-game-demo" aria-label={game+" game"} role="group"
      style={{"--gz-game-health":preset.color,"--gz-rarity-epic":preset.color,fontFamily:preset.font} as React.CSSProperties}>
      <div className="gz-game-actions">
        <Button size="sm" disabled={finished} onClick={()=>pause(true)}>Pause</Button>
        <Button size="sm" aria-pressed={cinema} onClick={()=>hide(!cinema)}>Cinematic</Button>
        <Button size="sm" onClick={async()=>{
          try{if(document.fullscreenElement)await document.exitFullscreen();else await root.current?.requestFullscreen()}
          catch{effect("hit","Fullscreen unavailable")}
        }}>Fullscreen</Button>
      </div>
      <GameShell layout="fill" skin={preset.skin} hudScale={preset.scale} cinematic={cinema}>
        <GameShellStage className="gz-game-scene">
          <strong>{game}</strong>
          <div>{stats[game]}</div>
          {game==="Card Battler"&&<div aria-label="Hand" role="group" className="gz-game-actions">
            {Array.from({length:round.bolts+round.guards},(_,i)=><span className="gz-game-panel" key={i}>{i<round.bolts?"Bolt":"Guard"} · 2</span>)}
          </div>}
          <div>Score {round.score} / 15</div>
          {game==="Survival"&&<ResourceBar label="Hunger reserve" resource="stamina" value={round.hp} max={100}/>}
          {game==="Dungeon Crawler"&&<BossBar label="Guardian" value={Math.max(0,15-round.score)} max={15} phases={3}/>}
          {["Dungeon Crawler","Card Battler"].includes(game)&&<ResourceBar value={round.energy} max={5}/>}
          {cooldown>0&&<Cooldown remaining={cooldown} total={500}/>}
          <div role="status">{fx?<GameFX key={fx.id} effect={fx.effect} combo={round.level} haptics={preset.haptics} lowPower={preset.lowPower}>{fx.label}</GameFX>:round.note}</div>
        </GameShellStage>
        <GameShellHud position={preset.anchor as React.ComponentProps<typeof GameShellHud>["position"]}>
          <div className="gz-game-panel" style={{touchAction:onAnchor?"none":"auto",cursor:onAnchor?"grab":"auto"}}
            onPointerDown={e=>{if(onAnchor)e.currentTarget.setPointerCapture(e.pointerId)}}
            onPointerUp={e=>{
              const box=e.currentTarget.closest(".gz-gameshell")!.getBoundingClientRect();
              const index=(v:number)=>Math.min(2,Math.max(0,Math.floor(3*v)));
              const y=["top","center","bottom"][index((e.clientY-box.top)/box.height)];
              const x=["left","center","right"][index((e.clientX-box.left)/box.width)];
              onAnchor?.(x===y?"center":y+"-"+x);
            }}>
            <HealthBar value={round.hp} max={100}/>
          </div>
        </GameShellHud>
        <GameShellOverlay open={paused||finished} title={finished?"Result":"Paused"} onOpenChange={open=>{if(!open&&finished){set(initial);wait(0);show(undefined)}pause(open)}}>
          {finished?<ResultSummary title={round.hp?"Victory":"Game over"} stats={{Score:round.score}} onContinue={()=>{set(initial);wait(0);show(undefined)}}/>:
          <><div className="gz-game-actions">
            <Button onClick={()=>pause(false)}>Resume</Button>
            <Button variant="outline" onClick={save}>Save</Button>
            <Button variant="outline" onClick={load}>Load</Button>
          </div><output>{message}</output></>}
        </GameShellOverlay>
      </GameShell>
      {game==="Team Arena"&&!cinema&&<div role="group" aria-label="Choose team" className="gz-game-actions">
        {["Blue","Red"].map(name=><Button key={name} disabled={!running||round.score>0} aria-pressed={team===name} variant={team===name?"default":"outline"} onClick={()=>choose(name)}>{name}</Button>)}
      </div>}
      {!cinema&&<AbilityBar abilities={games[game].map((label,i)=>({label:game==="Survival"&&i===0&&!round.wear?"Repair tool":label,id:String(i),disabled:!running,remaining:cooldown}))} onUse={id=>act(+id)}/>}
      {onAnchor&&<div className="gz-game-actions">
        <Button disabled={!running} variant="outline" onClick={()=>{set(r=>({...r,hp:Math.max(0,r.hp-10)}));effect("critical","−10 HP")}}>Damage</Button>
        <Button disabled={!running} variant="outline" onClick={()=>wait(3000)}>Cooldown</Button>
        <Button disabled={!running} variant="reward" onClick={()=>{set(r=>({...r,score:r.score+1}));effect("loot","+1 reward")}}>Reward</Button>
      </div>}
    </div>
  </GoozzProvider>
}

export default function App(){
  return <GameStarter preset={{"game":"Cozy Farm","skin":"cozy","anchor":"top-left","scale":1,"color":"#449858","font":"var(--gz-font-family)","keys":{"up":"KeyW","down":"KeyS","left":"KeyA","right":"KeyD","confirm":"Enter","back":"Escape","primary":"KeyQ","secondary":"KeyE"},"sound":false,"haptics":false,"reduced":false,"lowPower":false}}/>;
}
```

Registry module

Terminal:

```bash
npx shadcn@latest add https://www.goozz.io/r/game-combat.json
```

### Game Quality Lab

Mount 1,000 inventory slots and 100 damage numbers for 60 frames. Keep this tab visible. Timing excludes initial mount. Heap change is approximate and includes other page activity.

**Physical device checks**

1. Connect a controller, focus the play area and release each control between presses. Check the stick, D-pad, triggers and confirm. Back should pause and resume once. Disconnect and continue with the keyboard.
2. On a phone with vibration support enable Haptics and tap Damage. Check one short pulse, then repeat with Low power and Reduce motion separately. Both should silence the pulse. Rotate the phone and check HUD edges.
3. Open [Pump Station](https://www.goozz.io/demos/pump-station/) on a compatible headset. Enter the supported immersive mode, select a control, exit and verify that the 2D controls still respond.

Record device, browser version, input method and observed result for each run. Browser emulation cannot confirm physical feedback.

[Game Kit reference →](https://www.goozz.io/docs/game-ui/)

[Play Tiny Farm](https://www.goozz.io/demos/tiny-farm/)[Explore the showcase](https://www.goozz.io/showcase/)

Docs: https://www.goozz.io/game-kit/
