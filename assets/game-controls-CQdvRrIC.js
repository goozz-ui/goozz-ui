var e=`// Controls that are held: walk while W is down, run while Shift is down, aim with a stick. Plain state with no React and
// no DOM (connectGameControls wires both), so a game loop reads it each frame: controls.move(), controls.held("run").

/** Actions and what triggers them: \`KeyboardEvent.code\`, "Mouse0" to "Mouse2", or "Pad0" to "Pad15" (standard gamepad). */
export type GameBindings<A extends string = string> = Record<A, readonly string[]>;
export type StickPosition = { x: number; y: number };
export type InputDevice = "keyboard" | "touch" | "pad";

/** A walking character. \`up\`, \`down\`, \`left\` and \`right\` are what \`move()\` reads; add or drop any other action. */
export const defaultGameBindings = {
  up: ["KeyW", "ArrowUp", "Pad12"], down: ["KeyS", "ArrowDown", "Pad13"], left: ["KeyA", "ArrowLeft", "Pad14"], right: ["KeyD", "ArrowRight", "Pad15"],
  run: ["ShiftLeft", "ShiftRight", "Pad10"], jump: ["Space", "Pad0"], crouch: ["KeyC", "Pad1"], use: ["KeyE", "Pad2"],
} as const satisfies GameBindings;

/** A stick in units of its radius: still inside \`deadZone\`, full at the rim, \`run\` once pushed past \`runAt\`. */
export function stickVector(x: number, y: number, { deadZone = 0, runAt = Infinity }: { deadZone?: number; runAt?: number } = {}): StickPosition & { run: boolean } {
  const length = Math.hypot(x, y);
  if (!(length > deadZone)) return { x: 0, y: 0, run: false };
  const k = Math.min(1, (length - deadZone) / (1 - deadZone)) / length;
  return { x: x * k, y: y * k, run: length >= runAt };
}

const STILL: StickPosition = { x: 0, y: 0 };
const PAD_DEAD_ZONE = 0.18;

export type GameControls<A extends string = string> = {
  /** Whether the action is held now, by any key, button or finger. */
  held: (action: A) => boolean;
  /** Where to walk: x right, y down, length 0 to 1. From the touch stick, else the pad's left stick, else the direction keys. */
  move: () => StickPosition;
  /** The pad's right stick, for the camera. */
  look: () => StickPosition;
  /** Hold and let go of an action from an on-screen button. */
  press: (action: A) => void;
  release: (action: A) => void;
  /** The on-screen stick; (0, 0) when the thumb is lifted. */
  stick: (x: number, y: number) => void;
  /** Told once when an action starts and once when it ends, however many keys hold it. Returns the unsubscribe. */
  on: (listener: (action: A, pressed: boolean) => void) => () => void;
  /** Let go of everything: a menu opened, the window lost focus. */
  clear: () => void;
  /** Replace the bindings; keys held under the old ones are let go. */
  bind: (bindings: GameBindings<A>) => void;
  /** Whether a code is bound to any action. */
  bound: (code: string) => boolean;
  /** Raw input, for connectGameControls or your own source. */
  down: (code: string) => void;
  up: (code: string) => void;
  pad: (pad: { buttons: readonly { pressed: boolean }[]; axes: readonly number[] } | null) => void;
};

export function createGameControls<A extends string>(bindings: GameBindings<A>): GameControls<A> {
  let map = bindings, pads: string[] = [], thumb = STILL, left = STILL, right = STILL, was = new Set<A>();
  const codes = new Set<string>(), touched = new Set<A>(), listeners = new Set<(action: A, pressed: boolean) => void>();
  const held = (action: A) => touched.has(action) || !!map[action]?.some((c) => codes.has(c) || pads.includes(c));
  const change = () => {
    const now = new Set((Object.keys(map) as A[]).filter(held)), before = was;
    was = now;
    for (const a of before) if (!now.has(a)) listeners.forEach((f) => f(a, false));
    for (const a of now) if (!before.has(a)) listeners.forEach((f) => f(a, true));
  };
  const axis = (low: string, high: string) => Number(held(high as A)) - Number(held(low as A));
  return {
    held,
    move: () => (thumb.x || thumb.y ? thumb : left.x || left.y ? left : stickVector(axis("left", "right"), axis("up", "down"))),
    look: () => right,
    press: (a) => { touched.add(a); change(); },
    release: (a) => { touched.delete(a); change(); },
    stick: (x, y) => { thumb = { x, y }; },
    on: (f) => { listeners.add(f); return () => { listeners.delete(f); }; },
    clear: () => { codes.clear(); touched.clear(); pads = []; thumb = left = right = STILL; change(); },
    bind: (next) => { if (next === map) return; codes.clear(); map = next; change(); },
    bound: (code) => (Object.values(map) as (readonly string[])[]).some((list) => list.includes(code)),
    down: (code) => { codes.add(code); change(); },
    up: (code) => { codes.delete(code); change(); },
    pad: (p) => {
      pads = p ? p.buttons.flatMap((b, i) => (b.pressed ? ["Pad" + i] : [])) : [];
      const [lx = 0, ly = 0, rx = 0, ry = 0] = p?.axes ?? [];
      left = stickVector(lx, ly, { deadZone: PAD_DEAD_ZONE }); right = stickVector(rx, ry, { deadZone: PAD_DEAD_ZONE });
      change();
    },
  };
}

// ---- which device the player holds

let device: InputDevice | null = null;
const watchers = new Set<() => void>();
const seen = (next: InputDevice) => { if (next !== device) { device = next; watchers.forEach((f) => f()); } };
const onPointer = (e: PointerEvent) => seen(e.pointerType === "mouse" ? "keyboard" : "touch"), onKey = () => seen("keyboard");

/** The device used last; before any input, "touch" on a phone or tablet and "keyboard" elsewhere. */
export function inputDevice(): InputDevice {
  if (typeof window === "undefined") return "keyboard";
  return (device ??= window.matchMedia?.("(pointer: coarse)").matches ? "touch" : "keyboard");
}
export function watchInputDevice(listener: () => void): () => void {
  if (!watchers.size) { window.addEventListener("pointerdown", onPointer, true); window.addEventListener("keydown", onKey, true); }
  watchers.add(listener);
  return () => {
    watchers.delete(listener);
    if (!watchers.size) { window.removeEventListener("pointerdown", onPointer, true); window.removeEventListener("keydown", onKey, true); }
  };
}

// ---- the DOM

const closest = (e: Event, selector: string) => (e.target instanceof Element ? e.target.closest(selector) : null);

/** Feed controls from the keyboard, the mouse and a gamepad. \`root\` limits where a press may start (default: the whole window). Returns the disconnect. */
export function connectGameControls<A extends string>(controls: GameControls<A>, root: Window | HTMLElement = window): () => void {
  const c = controls;
  const down = (event: Event) => {
    const e = event as KeyboardEvent;
    if (e.defaultPrevented || !c.bound(e.code) || closest(e, "input,textarea,select,[contenteditable=true],[role=dialog]")) return;
    // a browser shortcut, unless that modifier is itself a control
    if ((e.metaKey && !e.code.startsWith("Meta")) || (e.ctrlKey && !c.bound("ControlLeft")) || (e.altKey && !c.bound("AltLeft"))) return;
    if ((e.code === "Space" || e.code === "Enter") && closest(e, "button,a[href]")) return;
    e.preventDefault();
    // Keys still down after a menu let everything go: a letter comes back as it repeats, and brings Shift, which never repeats.
    if (e.shiftKey) c.down("ShiftLeft");
    c.down(e.code);
  };
  const up = (e: KeyboardEvent) => {
    c.up(e.code);
    // Letting go of one Shift while both are down can send no second keyup, and macOS sends none for keys held with Cmd.
    if (!e.shiftKey) { c.up("ShiftLeft"); c.up("ShiftRight"); }
    if (e.key === "Meta") c.clear();
  };
  const mouseDown = (event: Event) => { const e = event as PointerEvent; if (e.pointerType === "mouse" && c.bound("Mouse" + e.button) && !closest(e, "button,a[href],input,[role=dialog]")) c.down("Mouse" + e.button); };
  const mouseUp = (e: PointerEvent) => { if (e.pointerType === "mouse") for (const n of [0, 1, 2]) c.up("Mouse" + n); };
  const menu = (e: Event) => { if (c.bound("Mouse2")) e.preventDefault(); };
  const hidden = () => { if (document.hidden) c.clear(); };
  let frame = 0;
  const poll = () => {
    const pad = navigator.getGamepads?.().find((p) => p?.connected) ?? null;
    if (!pad) { frame = 0; c.pad(null); return; }
    if (document.hasFocus()) { if (pad.buttons.some((b) => b.pressed) || pad.axes.some((a) => Math.abs(a) > 0.5)) seen("pad"); c.pad(pad); }
    frame = requestAnimationFrame(poll);
  };
  const plugged = () => { if (!frame) poll(); };
  root.addEventListener("keydown", down); root.addEventListener("pointerdown", mouseDown); root.addEventListener("contextmenu", menu);
  window.addEventListener("keyup", up); window.addEventListener("pointerup", mouseUp); window.addEventListener("blur", c.clear);
  window.addEventListener("gamepadconnected", plugged); document.addEventListener("visibilitychange", hidden);
  plugged();
  return () => {
    root.removeEventListener("keydown", down); root.removeEventListener("pointerdown", mouseDown); root.removeEventListener("contextmenu", menu);
    window.removeEventListener("keyup", up); window.removeEventListener("pointerup", mouseUp); window.removeEventListener("blur", c.clear);
    window.removeEventListener("gamepadconnected", plugged); document.removeEventListener("visibilitychange", hidden);
    cancelAnimationFrame(frame);
    c.clear();
  };
}
`;export{e as default};