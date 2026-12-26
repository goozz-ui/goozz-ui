// The feedback of the core controls: hover only where a pointer hovers, an answer to every press, and no landing animation
// before a hand has moved the control. Run: node --import ./tests/resolve-ts.mjs --test tests/core-feedback.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { plastic } from "./kit-css.mjs";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("a hover look waits for a pointer that hovers: a tap would leave it on", () => {
  for (const name of ["components", "glass", "business", "pencil"]) {
    const css = read(`src/styles/${name}.css`).replace(/\/\*[^]*?\*\//g, "").replace(/@media \(hover: hover\) \{(?:[^{}]|\{[^{}]*\})*\}/g, "");
    // :is(:hover, …) shares its rule with a press or an open state, and the scrollbars only show themselves
    const loose = [...css.matchAll(/([^{};]*:hover[^{}]*)\{([^{}]*)\}/g)].filter(([, pre, body]) => !/:is\(:hover|scrollbar/.test(pre + body)).map(([, pre]) => pre.trim());
    assert.deepEqual(loose, [], `${name}.css: wrap these in @media (hover: hover)`);
  }
});

test("every core control answers a press", () => {
  for (const selector of [".gz-button:active:not(:disabled)", ".gz-checkbox:active:not(:disabled)", ".gz-switch:active:not(:disabled) .gz-switch__thumb", ".gz-radio:active:not(:disabled)", ".gz-radio-card:active", ".gz-toggle:active:not(:disabled)", ".gz-tabs__trigger:active:not(:disabled)", ".gz-accordion__trigger:active", ".gz-slider__thumb:active", ".gz-card--interactive:active", ".gz-calendar__day:active:not(:disabled)"]) {
    assert.ok(plastic.rulesOf(selector).length > 0);
  }
});

test("a control that is already on when it first shows does not play its landing", () => {
  plastic.eachRule((selectors, body) => {
    if (!/animation: gz-(jelly|squish|squish-2|stamp) /.test(body)) return;
    for (const s of selectors.filter((s) => /gz-(checkbox|switch|radio|calendar)/.test(s))) assert.match(s, /\[data-acted\]/, s);
  });
  for (const name of ["checkbox", "switch", "radio-group", "calendar"]) assert.match(read(`src/components/ui/${name}.tsx`), /data-acted=\{acted \|\| undefined\}/);
});

test("the weekday heads differ in Vietnamese, where the first two letters of the short names do not", () => {
  const week = Array.from({ length: 7 }, (_, i) => new Date(2026, 11, 21 + i));
  const names = (weekday) => week.map((d) => new Intl.DateTimeFormat("vi", { weekday }).format(d));
  assert.ok(new Set(names("short").map((n) => n.slice(0, 2))).size < 7);
  assert.equal(new Set(names("narrow")).size, 7);
});
