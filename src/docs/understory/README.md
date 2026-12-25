# Understory

A photoreal walk through a forest valley, from one dawn to the next: five levels in six chapters. The page and every control are Goozz Plastic
(`src/docs/examples/demo-understory.tsx`); the forest itself is this folder, plain three.js on WebGL 2, loaded only when someone plays.

| File | What it owns |
| --- | --- |
| `chapters.ts` | The story as data: every chapter's path, light, goals, notes and end text. Start here to change a level. |
| `places.ts` | The country beyond level 1: gorge, waterfall, dam, pond, summit, and what is placed by hand. |
| `wild.ts` | Wolves and ravens. |
| `water.ts` | Rivers and streams: beds, stones, falls, foam. |
| `game.ts` | Runs a chapter: phases, goals, walking, climbing, the herd, the light and the camera. The page reads `game.hud` and calls `use()`, `duck()`, `start()`. |
| `world.ts` | Loads the assets and places them: ground, trees with three levels of detail, plants, rocks, the lake and the brook. |
| `land.ts` | Height, masks and the long shadows of the hills. World `y` is metres minus 600. |
| `render.ts` | The picture: shadows, mirror, mist, ambient occlusion, bloom, depth of field, tone. |
| `glsl.ts` | Light and noise shared by every shader. |
| `actors.ts` | Animated bodies (ranger, hind, stag, wolf, raven). |
| `film.ts` | The opening film, played live by the same engine. |
| `sound.ts` | Every sound, synthesized with Web Audio. |

Assets are in `public/play/understory/`; their sources and licences are in `THIRD_PARTY_NOTICES.md`.

Traps:

- Clear the shadow target once before the first frame. A `sampler2DShadow` bound to a texture that was never drawn turns the whole frame black (GL 1282).
- Hash integers, not floats, in noise: at 500 m from the origin a float hash draws stripes.
- The land is a 1 m grid. A cliff edge that crosses it at an angle turns into pillars; spread the drop over 2 to 3 m.
- Paths in `chapters.ts` are also what `places.ts` cuts into the rock. Walk a level to its end after moving one.
- `actor.play()` is called every frame. It must do nothing when the clip is already playing.
