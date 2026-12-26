// The starters: registry.json and starters/<name>/ stay in step, and they import only what a new project has.
// Run: pnpm test. The create + build proof is scripts/check-starters.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { STARTERS } from "../src/docs/starters.ts";

const root = fileURLToPath(new URL("..", import.meta.url));
const items = JSON.parse(readFileSync(join(root, "registry.json"), "utf8")).items;
const names = readdirSync(join(root, "starters")).filter((n) => statSync(join(root, "starters", n)).isDirectory()).sort();
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
const ALLOWED = new Set(["@goozz-ui/ui", "@goozz-ui/ui/paper", "@goozz-ui/icons", "react", "next", "next/link", "next/navigation"]);

test("the docs list the starters there are, each with its item and picture", () => {
  assert.deepEqual(STARTERS.map((s) => s.name).sort(), names);
  for (const { name, routes } of STARTERS) {
    assert.ok(items.some((i) => i.name === name), `${name} has a registry item`);
    assert.ok(existsSync(join(root, "public/starters", `${name}.jpg`)), `${name} has public/starters/${name}.jpg`);
    for (const route of routes) assert.ok(existsSync(join(root, "starters", name, "app", route, "page.tsx")), `${name} ${route}`);
  }
});

for (const name of names) {
  const dir = join(root, "starters", name);
  const files = ["app", "components"].flatMap((d) => walk(join(dir, d))).map((f) => relative(dir, f).replaceAll("\\", "/")).sort();

  test(`${name}: the registry item carries exactly the files on disk`, () => {
    const item = items.find((i) => i.name === name);
    assert.equal(item.type, "registry:base");
    assert.equal(item.extends, "none");
    assert.deepEqual(item.dependencies, ["@goozz-ui/ui", "@goozz-ui/icons"]);
    assert.deepEqual(Object.keys(item.css), ['@import "@goozz-ui/ui/fonts.css"', '@import "@goozz-ui/ui/goozz.css"', '@source "../node_modules/@goozz-ui/ui/dist"', "@layer base"]);
    assert.deepEqual(item.files.map((f) => f.target).sort(), files);
    for (const f of item.files) assert.equal(f.path, `starters/${name}/${f.target}`);
  });

  test(`${name}: imports only what a new project has`, () => {
    for (const file of files) {
      for (const [, from] of readFileSync(join(dir, file), "utf8").matchAll(/(?:\bfrom|^import)\s+"([^"]+)"/gm)) {
        assert.ok(from.startsWith(".") || ALLOWED.has(from), `${file} imports ${from}`);
      }
    }
  });
}
