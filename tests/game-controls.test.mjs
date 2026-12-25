// Held controls (src/lib/game-controls.ts), key names (src/lib/keys.ts) and the maths of the follow camera and the VR floor.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { connectGameControls, createGameControls, defaultGameBindings, stickVector } from "../src/lib/game-controls.ts";
import { keyLabel } from "../src/lib/keys.ts";
import { followView, landingPoint } from "../src/spatial/world-state.ts";

const near = (a, b) => assert.ok(a.every((v, i) => Math.abs(v - b[i]) < 1e-9), `${a} is not ${b}`);

const xy = ({ x, y }) => [x, y];

test("an action is held while any of its keys is, and is told once when it starts and once when it ends", () => {
  const c = createGameControls(defaultGameBindings), told = [];
  const off = c.on((action, pressed) => told.push(`${action} ${pressed}`));
  c.down("KeyW"); c.down("ArrowUp"); c.up("KeyW");
  assert.equal(c.held("up"), true, "the arrow still holds it");
  c.up("ArrowUp");
  c.press("run"); c.down("ShiftLeft"); c.release("run");
  assert.equal(c.held("run"), true, "the finger is lifted, the key is still down");
  c.clear();
  assert.equal(c.held("run"), false);
  assert.deepEqual(told, ["up true", "up false", "run true", "run false"]);
  off(); c.down("KeyW");
  assert.equal(told.length, 4, "an unsubscribed listener hears nothing");
});

test("walking: keys make a unit vector, a stick is analog, and the thumb wins over the pad and the keys", () => {
  const c = createGameControls(defaultGameBindings);
  c.down("KeyW"); c.down("KeyD");
  near(xy(c.move()), [Math.SQRT1_2, -Math.SQRT1_2]);
  c.pad({ buttons: [{ pressed: true }], axes: [0.59, 0, 0, -1] });
  near(xy(c.move()), [0.5, 0]);
  near(xy(c.look()), [0, -1]);
  assert.equal(c.held("jump"), true, "Pad0");
  c.stick(0, 0.3);
  assert.deepEqual(c.move(), { x: 0, y: 0.3 });
  c.stick(0, 0); c.pad(null);
  assert.equal(c.held("jump"), false, "an unplugged pad holds nothing");
  near(xy(c.move()), [Math.SQRT1_2, -Math.SQRT1_2]);
});

test("a stick is still in its dead zone, full at the rim, and runs past runAt", () => {
  assert.deepEqual(stickVector(0.1, 0, { deadZone: 0.2 }), { x: 0, y: 0, run: false });
  near(xy(stickVector(0.6, 0, { deadZone: 0.2 })), [0.5, 0]);
  const far = stickVector(0, 3, { runAt: 1.5 });
  near(xy(far), [0, 1]);
  assert.equal(far.run, true);
  assert.equal(stickVector(0, 1.2, { runAt: 1.5 }).run, false);
  assert.deepEqual(stickVector(0, 0), { x: 0, y: 0, run: false });
});

test("the keyboard: no key stays stuck, and typing, buttons and browser shortcuts are left alone", () => {
  const target = () => { const on = new Map(); return { on, addEventListener: (n, f) => on.set(n, f), removeEventListener: (n) => on.delete(n) }; };
  const page = target(), doc = Object.assign(target(), { hidden: false }), saved = {};
  class El { constructor(tag) { this.tag = tag; } closest(selector) { return selector.split(",").some((s) => s.split("[")[0] === this.tag) ? this : null; } }
  const put = { window: page, document: doc, navigator: {}, Element: El, cancelAnimationFrame: () => {} };
  for (const k in put) { saved[k] = Object.getOwnPropertyDescriptor(globalThis, k); Object.defineProperty(globalThis, k, { value: put[k], configurable: true, writable: true }); }
  try {
    const c = createGameControls(defaultGameBindings), off = connectGameControls(c, page);
    const key = (type, code, more = {}) => { let stopped = false; page.on.get(type)({ code, key: code, target: new El("div"), preventDefault: () => { stopped = true; }, ...more }); return stopped; };
    assert.equal(key("keydown", "ShiftLeft", { shiftKey: true }), true, "a bound key does not scroll the page");
    key("keydown", "ShiftRight", { shiftKey: true });
    key("keyup", "ShiftLeft", { shiftKey: false });
    assert.equal(c.held("run"), false, "both Shifts are let go though only one said so");
    key("keydown", "KeyW"); key("keyup", "MetaLeft", { key: "Meta" });
    assert.equal(c.held("up"), false, "macOS sends no keyup for a key held with Cmd");
    key("keydown", "KeyD", { metaKey: true });
    assert.equal(c.held("right"), false, "Cmd+D is the browser's");
    key("keydown", "KeyD", { target: new El("input") });
    assert.equal(c.held("right"), false, "typing in a field");
    key("keydown", "Space", { target: new El("button") });
    assert.equal(c.held("jump"), false, "Space on a button presses the button");
    assert.equal(key("keydown", "KeyP"), false, "an unbound key goes through");
    key("keydown", "KeyW"); page.on.get("blur")();
    assert.equal(c.held("up"), false, "the window lost focus");
    off();
    assert.equal(page.on.size + doc.on.size, 0, "nothing is left listening");
  } finally {
    for (const k in saved) saved[k] ? Object.defineProperty(globalThis, k, saved[k]) : delete globalThis[k];
  }
});

test("keys have the names printed on them", () => {
  for (const [code, name] of [["KeyW", "W"], ["Digit1", "1"], ["ShiftLeft", "Shift"], ["Space", "Space"], ["Escape", "Esc"], ["ArrowUp", "↑"], ["Mouse2", "Right click"], ["Pad0", "A"]]) assert.equal(keyLabel(code), name);
});

test("a finger needs 44 px with or without a GoozzProvider", () => {
  const css = readFileSync(new URL("../src/styles/components.css", import.meta.url), "utf8");
  assert.match(css, /@media \(pointer: coarse\)[^}]*:root :is\(\.gz-button, ?\.gz-input, ?\.gz-select\)/);
});

test("a following camera stands behind what it follows; a VR landing puts the viewer's feet on the point", () => {
  near(followView([1, 0, 2], 0, 4, 1.8), [1, 1.8, -2]);
  near(followView([0, 1, 0], Math.PI / 2, 4, 1), [-4, 2, 0]);
  near(landingPoint([2, 0, 1], 6), [2, 0, 1]);
  near(landingPoint([2, 0, 1], 6, [0.5, -0.25]), [1.5, 0, 1.25]);
  near(landingPoint([30, 0, 40], 5), [3, 0, 4]);
});
