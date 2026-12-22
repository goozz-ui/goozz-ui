// SpatialFormField: the rows of .gz-field and how they are wired to the control. Run: pnpm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { plastic } from "./kit-css.mjs";
import { FORM_FIELD_ERROR_ANIMATION, formFieldRows } from "../src/spatial/form-field-state.ts";

const source = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

test("the rows stand --gz-space-2 apart from the top, and a row that is not there takes no gap", () => {
  plastic.declares(".gz-field", "display: grid", "align-content: start", "gap: var(--gz-space-2)");
  assert.deepEqual(formFieldRows([21, 48, 21, 0], 8), { tops: [0, 29, 85, 114], height: 106 });
  assert.deepEqual(formFieldRows([21, 48, 0, 21], 8), { tops: [0, 29, 85, 85], height: 106 });
});

test("label, mark, hint and message are what the rules make them", () => {
  plastic.declares(".gz-label", "font-size: var(--gz-font-size-sm)");
  plastic.declares(".gz-hint", "color: var(--gz-text-muted)", "font-size: var(--gz-font-size-sm)");
  plastic.declares(".gz-hint--error", "color: var(--gz-danger-ink)");
  plastic.declares(".gz-field__required", "margin-inline-start: calc(var(--gz-space-1) * -1)", "color: var(--gz-danger-ink)");
  plastic.declares(".gz-field__error", `animation: ${FORM_FIELD_ERROR_ANIMATION}`);
});

test("the control is handed the field's state, and the mirror names the hint and the message", () => {
  const field = source("../src/spatial/components/spatial-form-field.tsx");
  for (const word of ["invalid: children.props.invalid ?? invalid ?? Boolean(error)", "required: children.props.required ?? required", "disabled: disabled || children.props.disabled"]) assert.ok(field.includes(word), word);
  assert.match(field, /SpatialTriggerDescribedContext\.Provider value=\{described\}/);
  assert.match(field, /role="alert" text=\{error\}/);
  assert.match(source("../src/spatial/field.tsx"), /useContext\(SpatialTriggerDescribedContext\)/);
  const input = source("../src/spatial/input.tsx");
  assert.match(input, /"aria-describedby": item\.describedby/);
  assert.match(input, /id=\{mirrorNoteDom\(m\.id\)\}/);
});
