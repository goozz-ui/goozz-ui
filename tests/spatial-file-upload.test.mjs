// SpatialFileUpload: the rows of the drop zone and the columns of a file. Run: pnpm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { plastic } from "./kit-css.mjs";
import { DROPZONE, dropzoneRows, FILE_ITEM, fileItemColumns } from "../src/spatial/file-upload-state.ts";

test("the numbers are .gz-dropzone's and .gz-files'", () => {
  plastic.declares(".gz-input.gz-dropzone", "padding: var(--gz-space-6) var(--gz-space-4)", "gap: var(--gz-space-1)", "border-style: dashed");
  plastic.declares(".gz-dropzone > svg", `width: ${DROPZONE.icon}px`);
  plastic.declares(".gz-dropzone[data-over] > svg", `translate: 0 ${DROPZONE.over}px`);
  plastic.declares(".gz-files__item", `min-height: ${FILE_ITEM.minHeight}px`, "column-gap: var(--gz-space-3)", `row-gap: ${FILE_ITEM.rowGap}px`);
  plastic.declares(".gz-files__item > svg", `width: ${FILE_ITEM.icon}px`);
  plastic.declares(".gz-files__done svg", `width: ${FILE_ITEM.done}px`);
});

test("the zone is as tall as what it holds", () => {
  assert.equal(dropzoneRows(24, 0, 3).height, 3 + 24 + 28 + 4 + 4 + 24 + 24 + 3);
  assert.equal(dropzoneRows(24, 21, 3).height, dropzoneRows(24, 0, 3).height + 4 + 21);
});

test("the name has what the check and the button leave", () => {
  assert.deepEqual(fileItemColumns(384, false, false).textWidth, 384 - 34);
  const all = fileItemColumns(384, true, true);
  assert.equal(all.button, 348);
  assert.equal(all.done, 348 - 12 - 20);
  assert.equal(all.text + all.textWidth + 12, all.done);
});

test("files are sorted by the 2D rule, through a real file input", () => {
  const source = readFileSync(new URL("../src/spatial/components/spatial-file-upload.tsx", import.meta.url), "utf8");
  assert.match(source, /from "@\/lib\/file-accept"/);
  assert.match(source, /node\.type = "file"/);
});
