// Understory (Goozz Play): its files, its credits, its story, and that nobody pays for it before pressing Play.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url), read = (p) => readFileSync(new URL(p, root), "utf8"), dir = new URL("public/play/understory/", root);

test("the bodies, the land and the licence are real files, and the whole game stays under 55 MB", () => {
  for (const f of ["ranger.glb", "hind.glb", "stag.glb", "wolf.glb", "raven.glb", "height.png", "land.json", "props.glb", "plants.glb", "map.webp", "LICENSE-Microsoft-Rocketbox.md"]) assert.ok(existsSync(new URL(f, dir)), f);
  assert.ok(readdirSync(dir).reduce((s, f) => s + statSync(new URL(f, dir)).size, 0) < 55e6);
});

test("the CC BY deer and wolf are credited where the player can see it, and in the notices", () => {
  for (const f of ["src/docs/examples/demo-understory.tsx", "THIRD_PARTY_NOTICES.md"]) for (const who of [/deer_full body[\s\S]*zcxsad1[\s\S]*creativecommons\.org\/licenses\/by\/4\.0/, /Wolf Low Poly Model - Free Download[\s\S]*DavidFalke[\s\S]*creativecommons\.org\/licenses\/by\/4\.0/]) assert.match(read(f), who, f);
});

test("three.js and the engine load only once the game is mounted", () => {
  const page = read("src/docs/examples/demo-understory.tsx");
  assert.match(page, /import\("\.\.\/understory\/game"\)/);
  assert.doesNotMatch(page, /^import (?!type)[^\n]*(understory\/(game|world|render|places)|from "three")/m);
  assert.doesNotMatch(read("src/docs/understory/chapters.ts"), /^import /m);
});

test("jumping is told on both kinds of screen, and the frame rate shows", () => {
  const page = read("src/docs/examples/demo-understory.tsx"), game = read("src/docs/understory/game.ts");
  assert.match(page, /BINDINGS\.jump\[0\], "Jump/); assert.match(page, /\["Jump", /); assert.match(page, /game\.jump\(\)/); assert.match(page, /<FrameRate fps=\{hud\.fps\}/);
  assert.match(game, /this\.set\(\{ fps:/);
});

test("every goal has what the engine needs to finish it, and every note can be found", async () => {
  const { CHAPTERS, NOTES } = await import("../src/docs/understory/chapters.ts"); assert.equal(CHAPTERS.length, 6); const found = [["print", "water", "deer"], ...CHAPTERS.slice(1).map((c) => c.goals.flatMap((g) => g.note ?? []))];
  CHAPTERS.forEach((c, i) => {
    if (i) assert.ok(c.light, `${c.id} has its own light`);
    c.goals.forEach((g, k) => {
      const name = `${c.id} ${k}`; if (g.kind === "own") return assert.equal(i, 0, name);
      if (g.kind === "vista") assert.ok(k < c.goals.length - 1, `${name}: a story ends with the hiker still walking`);
      if (g.kind === "use" || g.kind === "vista") assert.ok(g.prompt, `${name} prompt`);
      if (g.kind === "vista") assert.ok(g.view, `${name} view`);
      if (g.kind === "still") assert.ok(g.secs, `${name} secs`);
      if (g.kind === "watch") assert.ok(g.see, `${name} see`);
      if (g.kind === "dark") assert.ok(c.lamp, `${name} lamp`);
      assert.ok(Math.min(...c.path.map((p) => Math.hypot(p[0] - g.at[0], p[1] - g.at[1]))) < 20, `${name} lies near the path`);
      if (g.note) assert.ok(NOTES[g.note] && found[i].includes(g.note), `${name} note ${g.note}`);
    });
    assert.ok(Math.max(...c.start.slice(0, 2).map((v) => Math.abs(v - 320))) < 312, `${c.id} starts inside the map`);
  });
  assert.deepEqual(found.flat().sort(), Object.keys(NOTES).sort());
});

test("the sound rings close without a seam, so wind and water never tick or start over", async () => {
  const { hiss, bubbles } = await import("../src/docs/understory/sound.ts"); let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (const a of [hiss(1, rnd), bubbles(1, 300, 400, 3000, rnd)]) { const n = a.length, jump = (i) => Math.abs(a[(i + 1) % n] - a[i]); let max = 0; for (let i = 0; i < n - 1; i++) max = Math.max(max, jump(i)); assert.ok(max > 0 && jump(n - 1) <= max); assert.ok(a.every(Number.isFinite)); }
});

test("the recorded jumps are in the hiker, as long as the game's clock needs them", () => {
  const b = readFileSync(new URL("ranger.glb", dir)), j = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString()), long = (n) => { const a = j.animations.find((x) => x.name === n); assert.ok(a, `no clip ${n}`); return Math.max(...a.samplers.map((s) => j.accessors[s.input].max[0])); };
  const hops = [...read("src/docs/understory/game.ts").matchAll(/clip: "(\w+)", go: ([\d.]+), off: ([\d.]+), down: ([\d.]+), end: ([\d.]+)/g)]; assert.equal(hops.length, 3);
  for (const [, clip, go, off, down, end] of hops) { assert.ok(+go <= +off && +off < +down && +down < +end, clip); assert.ok(long(clip) >= +end - 0.01, `${clip} ends at ${long(clip)}`); }
});

test("rock faces are solid, and thin grass keeps its fuller picture near the player", () => {
  const w = read("src/docs/understory/world.ts"); assert.match(w, /\^\(rock_moss\|rock_face\|boulder/); assert.match(w, /keep: t === "sedge" \|\| t === "grass"/);
});

test("sharpness lost in a slow moment comes back, and a machine at its limit is not teased for ever", async () => {
  const { pace, sharp } = await import("../src/docs/understory/sharp.ts"), s = sharp(), run = (n, fps) => { for (let i = 0; i < n; i++) pace(s, fps, 4 / 3); };
  run(2, 30); assert.equal(s.scale, 0.85); run(60, 60); assert.ok(Math.abs(s.scale - 4 / 3) < 1e-9); run(1, 48); assert.ok(s.scale >= 1 && s.scale < 1.2);
  // frames come easily only while the picture is coarse: how often does it change its mind in an hour?
  const m = sharp(); let turns = 0, was = 1; for (let i = 0; i < 2400; i++) { pace(m, m.scale > 0.9 ? 35 : 60, 1); if (m.scale !== was) turns++; was = m.scale; } assert.ok(turns < 40, `${turns} changes`); assert.ok(m.scale >= 0.55);
});

// the quick CI job installs no packages
test("the hiker's steps cover the ground he covers, at every speed, and standing still is a number", { skip: !existsSync(new URL("node_modules/three", root)) }, async () => {
  const { gait, GAITS } = await import("../src/docs/understory/hiker.ts"), b = readFileSync(new URL("ranger.glb", dir)), j = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString());
  for (const { clip, T } of GAITS) { const a = j.animations.find((x) => x.name === clip); assert.ok(a, `no clip ${clip}`); assert.ok(Math.abs(Math.max(...a.samplers.map((s) => j.accessors[s.input].max[0])) - T) < 0.02, `${clip} is not ${T} s`); }
  let was = 0; for (let v = 0; v <= 5.6; v += 0.1) { const { share, rate } = gait(v); assert.ok(Number.isFinite(rate) && share.every((x) => x >= 0 && x <= 1) && share[0] + share[1] + share[2] < 1.0001, `at ${v}`); assert.ok(rate >= was - 0.02, `slower steps at ${v}`); was = rate; }
  for (const { v, T } of GAITS) assert.ok(Math.abs(gait(v).rate * T - 1) < 0.001);
  assert.deepEqual(gait(0), { share: [0, 0, 0], rate: 0 });
});

test("a paused frame has no length, and nothing on the hiker divides by it", () => {
  for (const f of ["game.ts", "hiker.ts"]) assert.ok(!/\/ dt\b/.test(read(`src/docs/understory/${f}`).replace(/dt > 0 \? [^:;]*\/ dt :/g, "")), `${f} divides by dt without asking whether it is 0`);
});

test("the shade under straps, cap and arms is in the hiker", () => {
  const b = readFileSync(new URL("ranger.glb", dir)), j = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString()); assert.ok(j.meshes.flatMap((m) => m.primitives).every((p) => "_SHADE" in p.attributes));
});
