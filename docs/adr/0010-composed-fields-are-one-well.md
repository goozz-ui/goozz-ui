# 10. A composed field is one well, and the Sheet is the drawer

Accepted, 2026-12-22

**Context.** Input Group, Tag Input and Date Picker put icons, tags and buttons beside text. Drawn as separate pieces they read as several fields, and every material would need its own rules for them. Apps also asked for a drawer and an empty state, which the kit half had: Sheet drew a bar nobody could drag, and `EmptyState` had no title or picture.

**Decision.**
- The group carries `.gz-input`; the control inside has no face of its own. Border, focus, invalid and disabled come from the one well, so each material skins it once. Paper reads `aria-invalid` from the control inside.
- What is there is completed, not doubled. The bottom Sheet is the drawer, EmptyState took `art` and `title`, and Date Picker is Calendar in a popover.
- Dates leave a form as `YYYY-MM-DD` in local time. They are never read through UTC.
- FileUpload checks type and size and shows progress. The app sends the file, and its server checks it again.
- Fixed words are props with English defaults (`labels`, `closeLabel`). There is no locale file.

**Consequences.** InputGroup, TagInput, DatePicker and FileUpload have Spatial twins; the others of the nine are not covered by this note. DataTable still holds about 25 English strings: they need one `labels` prop of their own.
