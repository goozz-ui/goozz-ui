# 9. A field wires its control

Accepted, 2026-12-22

**Context.** Forms in the docs and in apps joined a label, a hint and an error to their control by hand, and often missed one. Select was the only way to pick from a list, with no typing. Dialog stood in for a confirmation, and a click outside closed it.

**Decision.**
- `Field` owns the ids. `FieldControl` is a Radix Slot that hands `id`, `aria-describedby`, `aria-invalid`, `aria-required` and `disabled` to the one control inside, so any control that passes props on works. It holds no value and no rules: validation stays in the app.
- `Combobox` and `NumberField` are our own, on Radix Popover and a plain input. No new dependency.
- Search in every list goes through `lib/fold`, so accents never hide a match.
- `AlertDialog` is Radix's, on the Dialog's look. A confirmation uses it, not Dialog.

**Consequences.** The Spatial twins came in 0.36. The Field twin is `SpatialFormField`, because `SpatialField` was already the text well. `tests/form-kit.test.mjs` holds the number steps and the folding.
