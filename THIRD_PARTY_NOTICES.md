# Third-party notices

Goozz UI is licensed under the [MIT License](LICENSE). Some bundled assets are
licensed separately and keep their own terms:

## Goozz Sans

Goozz Sans (Goozz Sans Text and Goozz Sans Display) is the font Goozz UI uses by default, in the
Plastic and Liquid Glass materials. It is a Modified Version of Inter 4.1, made by Goozz:
Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter) and Copyright 2026 Goozz
(Solo Engineer). It is licensed under the SIL Open Font License 1.1, separately from the MIT code,
and declares the Reserved Font Name "Goozz Sans": a modified version, including a subset someone else
makes, must use another name. It ships a true italic for every weight (version 0.230). The full license text, with both copyright lines, ships next to
the fonts: `src/fonts/OFL-GoozzSans.txt`, `public/fonts/goozz-sans/OFL.txt` (also in
`goozz-sans.zip` on the docs site), and `fonts/OFL-GoozzSans.txt` in the `@goozz-ui/ui` npm package.
The kit's WOFF2 files (upright and italic) are cut down to 496 characters (Latin, Latin Extended-A and full Vietnamese);
the full font is in the docs site's downloads.

## Goozz Paper

Goozz Paper is the font Goozz UI uses in the Paper material. It is first-party (Copyright 2026 Goozz (Solo Engineer),
Reserved Font Name "Goozz Paper") and licensed under the SIL Open Font License 1.1, separately from
the MIT code. It ships a true italic for every weight (version 0.600). Its ampersand (&) is derived from Goozz Sans, so
Goozz Paper also carries "Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter)". The full license text ships next to the fonts: `src/fonts/OFL.txt`,
`scripts/fonts/OFL.txt`, and `fonts/OFL.txt` in the `@goozz-ui/ui` npm package.

## three.js ambient occlusion

`src/spatial/ssao-pass.ts` (shipped in `@goozz-ui/ui` and the shadcn registry) is derived from `SSAOPass` and `SSAOShader`
of three.js r187, which three 0.188 removed. MIT License, Copyright © 2010-2026 three.js authors
(https://github.com/mrdoob/three.js/blob/r187/LICENSE).

## Lucide (test only, not shipped)

`lucide` is a devDependency of the repository, used only by the anti-copy test of Goozz Icons
(`packages/goozz-ui-icons/test/anti-copy.test.mjs`), which reads Lucide's icons from `node_modules` at test time to
check that no Goozz icon copies one. No Lucide path data is stored in this repository or shipped in any Goozz package.
Lucide is licensed under the ISC License, Copyright (c) Lucide Icons and Contributors; the icons it derives from
Feather are under the MIT License, Copyright (c) 2013-present Cole Bemis. Both notices are in
`node_modules/lucide/LICENSE`.

## Goozz Play art

The capsule and hero images of the Goozz Play store (`public/play/art/`, listed in `src/play/art/manifest.json`) are screenshots of
this repository's own games and app and frames of its own films, composed by `scripts/launch-shots.mjs --store`; no image model is used.
They are released under the repository's MIT license, like the code they show. The illustrations visible inside the games come from
`public/art/` (see `src/docs/art/plate.tsx` for their origin).

One exception is the Aegon film's art (`public/play/art/aegon-film-poster.jpg` and the Aegon capsule, which shows its card): the poster is
the thumbnail of the owner's own YouTube video ("Aegon conquest Westeros - created with Goozz UI", Solo Engineer,
https://www.youtube.com/watch?v=aN1HLmfZhbU), unchanged. The video and its thumbnail belong to their publisher, Solo Engineer, and are
shown here as the poster of a link to it; they are not covered by the repository's MIT licence on that account.

## Understory (Goozz Play)

The forest game's files in `public/play/understory/` are built from these sources:

- Trees, plants, rocks, wood, ground and sky: scans by Poly Haven (https://polyhaven.com), CC0 1.0, cut down and
  repacked. The valley, its map and every sound are made for this game.
- Deer (`hind.glb`, `stag.glb`): based on "deer_full body" by zcxsad1
  (https://sketchfab.com/3d-models/2205809f7e61444db62640b2d02c89f3), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Changed:
  reshaped to red deer, simplified, repainted, with new antlers, skeleton and motion. The game shows this credit in its Pause sheet.
- Wolf (`wolf.glb`): based on "Wolf Low Poly Model - Free Download" by DavidFalke
  (https://sketchfab.com/3d-models/a2d1070c390b4da0a892da3c51c2c128), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Changed:
  reshaped, repainted, with new fur, skeleton and motion. The game shows this credit in its Pause sheet.
- Raven (`raven.glb`): made for this game.
- Player (`ranger.glb`): body, head, clothes (reshaped and recoloured) and the idle, walk and run motion from Microsoft Rocketbox
  (https://github.com/microsoft/Microsoft-Rocketbox), MIT License, Copyright (c) 2020 Microsoft; the full text is in
  `public/play/understory/LICENSE-Microsoft-Rocketbox.md`. Crouch, fall and swimming motion from the Universal Animation Library by
  Quaternius, CC0 1.0. Jump and landing motion: the data used in this project was obtained from mocap.cs.cmu.edu. The database was
  created with funding from NSF EIA-0196217. It is free for use in research and commercial projects worldwide; BVH conversion by
  B. Hahne. Climb and pull-up are made for this game.

## Savanna · The Fallen Acacia

The standalone Goozz Play diorama includes two lion models and driftwood made with Tripo H3.5.
[Poly Haven](https://polyhaven.com/license) provides the Forest Slope environment
and the Sandy Gravel, Bark Willow 02, Wood Table 001 and Rock Face 03 maps under CC0.
The offline HTML embeds its library and font notices. The artwork is separate from the UI package.

## Orbital Dock · Final Descent

The Kestrel hull, three additional vehicle models and the inspection tractor body were created with Tripo H3.5. The Kestrel GLB is the hull alone. The moving ground equipment and demonstration physics run in the HTML edition. [Poly Haven](https://polyhaven.com/license) supplies Industrial Sunset 02, Hangar Concrete Floor and Metal Plate 02 under CC0. The artwork is separate from the UI package.
