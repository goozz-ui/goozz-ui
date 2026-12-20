// Guard for the 0.32.0 renames: the old public names must not come back in 2D or Spatial sources, docs or examples.
// Run: node --import ./tests/resolve-ts.mjs --test tests/api-0-32.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dirs = ["src/components/ui", "src/spatial/components", "src/docs/entries", "src/docs/examples"];
const files = [
  ...dirs.flatMap((d) => readdirSync(join(root, d)).filter((f) => /\.tsx?$/.test(f)).map((f) => `${d}/${f}`)),
  "src/docs/content.ts",
  "README.md",
  "packages/goozz-ui/README.md",
];
const OLD = [
  "initialSort", "onMarkerSelect", "onSelectDay", "onSelectSeries", "onCurrencySelect", "hideSingleQuantity", "hideHeader",
  "onSelectedChange", "maxQty", "confirmLabel", "allLabel", "freeLabel", "lockedName", "onChoose",
  "SpatialMenuItem", "SpatialSelectOption", "ScoreboardSide", "MenuBoard",
].map((name) => [name, new RegExp(`\\b${name}\\b`)]);
// Exceptions, each a name that stays on purpose (the source is read, not the words in a comment).
const ALLOW = {
  "src/components/ui/purchase-dialog.tsx": ["confirmLabel"], // local variable, not a prop
  "src/components/ui/dialogue-box.tsx": ["onChoose"], // DialogueBox keeps onChoose
  "src/spatial/components/spatial-dialogue-box.tsx": ["onChoose"], // SpatialDialogueBox keeps onChoose
  "src/docs/entries/dialogue-box.ts": ["onChoose"],
  "src/docs/entries/spatial-dialogue-box.ts": ["onChoose"],
  "src/docs/examples/dialogue-box-demo.tsx": ["onChoose"],
  "src/docs/examples/spatial-dialogue-box-demo.tsx": ["onChoose"],
  "src/spatial/components/spatial-leaderboard.tsx": ["onChoose"], // internal TabsRow prop, not exported
  "src/components/ui/gallery.tsx": ["allLabel", "lockedName"], // locals read from labels
  "src/components/ui/game-map.tsx": ["lockedName"], // MapLayer prop, not exported
  "src/spatial/components/spatial-purchase-dialog.tsx": ["confirmLabel"], // PurchaseRows prop, not exported
  // Spatial twins with no labels object keep their props (plan D18 rule 7).
  "src/spatial/components/spatial-gallery.tsx": ["allLabel", "lockedName"],
  "src/docs/entries/spatial-gallery.ts": ["allLabel", "lockedName"],
  "src/spatial/components/spatial-inventory.tsx": ["allLabel"],
  "src/docs/entries/spatial-inventory.ts": ["allLabel"],
  "src/spatial/components/spatial-game-map.tsx": ["lockedName"],
  "src/docs/entries/spatial-game-map.ts": ["lockedName"],
};

test("no old 0.32.0 public name is left in 2D, Spatial, docs or examples", () => {
  const hits = [];
  for (const file of files) {
    const text = readFileSync(join(root, file), "utf8");
    for (const [name, re] of OLD) {
      if (ALLOW[file]?.includes(name)) continue;
      if (re.test(text)) hits.push(`${file}: ${name}`);
    }
  }
  assert.deepEqual(hits, []);
});
