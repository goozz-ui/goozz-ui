import assert from "node:assert/strict";
import test from "node:test";
import { filterMedia, mediaKind, mediaMonths, pageList, safeMediaUrl, sortMedia } from "../src/lib/media.ts";

const item = (name, more) => ({ name, type: "image/png", ...more });

test("the kind of a file comes from its MIME type", () => {
  assert.deepEqual(["image/png", "VIDEO/mp4", "audio/wav", "application/pdf", ""].map(mediaKind), ["image", "video", "audio", "document", "document"]);
});

test("uploading and failed files come first, then the newest; undated ones keep their order at the end", () => {
  const files = [item("u1"), item("old", { uploadedAt: "2026-10-01" }), item("u2"), item("new", { uploadedAt: "2026-12-01" }), item("busy", { progress: 4 }), item("failed", { error: "no" })];
  assert.deepEqual(sortMedia(files).map((f) => f.name), ["busy", "failed", "new", "old", "u1", "u2"]);
});

test("months are listed once, newest first, and bad dates are no date", () => {
  assert.deepEqual(mediaMonths([item("a", { uploadedAt: "2026-10-05T12:00:00" }), item("b", { uploadedAt: "2026-12-05T12:00:00" }), item("c", { uploadedAt: "2026-10-06T12:00:00" }), item("d", { uploadedAt: "soon" })]), ["2026-12", "2026-10"]);
});

test("search ignores case and accents, in every text of a file; both filters narrow it", () => {
  const files = [item("a.png", { title: "Cánh đồng" }), item("b.pdf", { type: "application/pdf", alt: "x", caption: "Đồng lúa", uploadedAt: "2026-12-05T12:00:00" }), item("c.png")];
  assert.deepEqual(filterMedia(files, { query: " DONG " }).map((f) => f.name), ["a.png", "b.pdf"]);
  assert.deepEqual(filterMedia(files, { query: "dong", kind: "document", month: "2026-12" }).map((f) => f.name), ["b.pdf"]);
  assert.deepEqual(filterMedia(files, { month: "2026-11" }), []);
});

test("only safe URLs are linked to or played", () => {
  const base = "https://app.example/x/";
  for (const src of ["https://a.example/p.png", "http://a.example/p.png", "blob:https://app.example/1", "data:image/png;base64,AA", "data:video/webm;base64,AA", "data:audio/wav;base64,AA", "photo.png", "/u/photo.png"]) {
    assert.ok(safeMediaUrl(src, base), src);
  }
  for (const src of ["javascript:alert(1)", " JavaScript:alert(1)", "java\tscript:alert(1)", "\u0001javascript:alert(1)", "vbscript:x", "data:text/html,<script>", "data:application/pdf,x", "file:///etc/passwd", "", "  "]) {
    assert.equal(safeMediaUrl(src, base), undefined, src);
  }
});

test("the pages shown keep the first, the last and the current one, with dots for the rest", () => {
  assert.deepEqual(pageList(1, 3), [1, 2, 3]);
  assert.deepEqual(pageList(1, 10), [1, 2, null, 10]);
  assert.deepEqual(pageList(5, 10), [1, null, 4, 5, 6, null, 10]);
  assert.deepEqual(pageList(4, 10), [1, 2, 3, 4, 5, null, 10]);
  assert.deepEqual(pageList(5, 10, 0), [1, null, 5, null, 10]);
});
