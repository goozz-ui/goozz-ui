// SpatialAlertDialog: a press outside leaves it, and its footer. Run: pnpm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ALERT_DIALOG, alertDialogFooter } from "../src/spatial/alert-dialog-state.ts";

const source = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

test("side by side at the right; on a narrow board the action stands over Cancel, both full width", () => {
  assert.deepEqual(alertDialogFooter(390, 100, 90, 140, 48), { action: { x: 250, y: 100, width: 140, height: 48 }, cancel: { x: 148, y: 100, width: 90, height: 48 } });
  assert.deepEqual(alertDialogFooter(300, 100, 90, 140, 48), { action: { x: 0, y: 100, width: 300, height: 48 }, cancel: { x: 0, y: 160, width: 300, height: 48 } });
  const flat = source("../src/components/ui/alert-dialog.tsx");
  assert.ok(flat.includes("flex flex-col-reverse gap-3 sm:flex-row sm:justify-end"), "gap-3 is the footer gap");
  assert.ok(flat.includes('cn("grid gap-2"'), "gap-2 is the header gap");
  assert.equal(ALERT_DIALOG.footerGap, 12);
  assert.equal(ALERT_DIALOG.headGap, 8);
});

test("a press outside does not close it, Escape does, and the focus starts on Cancel", () => {
  const dialog = source("../src/spatial/components/spatial-alert-dialog.tsx");
  assert.match(dialog, /closeOnOutside=\{false\}/);
  assert.doesNotMatch(dialog, /dismissible=\{false\}/, "Escape still closes");
  assert.match(dialog, /focus\?\.\(cancelId\)/);
  assert.match(dialog, /role="alertdialog"/);
  const layer = source("../src/spatial/layer.tsx");
  assert.match(layer, /if \(canDismiss && closeOnOutside\) close\(\);/);
  assert.match(layer, /!canDismiss \|\| !closeOnOutside \|\| !subscribePress/);
});
