// SpatialRating: how much of each star is lit, which stars land, and .gz-rating's numbers. Run: pnpm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { plastic } from "./kit-css.mjs";
import { RATING, RATING_SCORE, ratingLanded, ratingName, ratingPart } from "../src/spatial/rating-state.ts";

test("an average lights whole stars and a part of the next one", () => {
  assert.deepEqual([1, 2, 3, 4, 5].map((n) => Number(ratingPart(4.3, n).toFixed(2))), [1, 1, 1, 1, 0.3]);
  assert.equal(ratingName("Soup", RATING_SCORE(4.3, 5)), "Soup: 4.3 of 5");
});

test("only the stars newly lit land; going down is immediate", () => {
  const landed = (value, from) => [1, 2, 3, 4, 5].filter((n) => ratingLanded(n, value, from));
  assert.deepEqual(landed(4, 2), [3, 4]);
  assert.deepEqual(landed(2, 4), []);
});

test("the numbers are .gz-rating's", () => {
  plastic.declares(".gz-rating", `--star: ${RATING.star}px`);
  plastic.declares(".gz-rating__star path", `stroke-width: ${RATING.stroke}px`, "fill: var(--gz-surface-sunken)");
  plastic.declares(".gz-rating__lit path", "fill: var(--gz-reward)");
  plastic.declares("button.gz-rating__star", `width: calc(var(--star) + ${RATING.pick - RATING.star}px)`, "height: var(--gz-size-touch)");
  plastic.declares("button.gz-rating__star:active:not(:disabled)", `scale: ${RATING.pressed}`);
  plastic.declares("button.gz-rating__star:disabled", `opacity: ${RATING.disabled}`);
  plastic.says(RATING.tint);
  assert.match(readFileSync(new URL("../src/components/ui/rating.tsx", import.meta.url), "utf8"), /`\$\{value\} of \$\{max\}`/);
});
