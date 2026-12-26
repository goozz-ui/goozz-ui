import { execFileSync, spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync, rmSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import assert from "node:assert/strict";

const major = process.argv[2] ?? "19";
assert.ok(major === "19");
const cwd = mkdtempSync(join(tmpdir(), "goozz-consumer-"));
const run = (cmd, args) => execFileSync(cmd, args, { cwd, stdio: "inherit" });
try {
  const packIn = dir => JSON.parse(execFileSync("npm", ["pack", "--ignore-scripts", "--json", "--pack-destination", cwd], { cwd: dir }))[0];
  const pack = packIn("packages/goozz-ui");
  // The workspace icons go in too: ui may need an icons version that is not on npm yet (release publishes icons first).
  const icons = packIn("packages/goozz-ui-icons");
  const pkg = JSON.parse(readFileSync("packages/goozz-ui/package.json"));
  const files = new Set(pack.files.map(f => "./" + f.path));
  for (const entry of Object.values(pkg.exports)) {
    for (const file of typeof entry === "string" ? [entry] : Object.values(entry)) {
      if (!file.includes("*")) assert.ok(files.has(file), file);
    }
  }
  const modules = [...files].filter(f => /^\.\/dist\/components\/ui\/[^/]+\.js$/.test(f))
    .map(f => f.split("/").pop().slice(0, -3));
  assert.ok(modules.length);
  writeFileSync(join(cwd, "package.json"), '{"private":true,"type":"module"}');
  run("npm", ["install", "--ignore-scripts", "--no-audit", "--no-fund", "./" + pack.filename, "./" + icons.filename,
    "react-hook-form@7", "@hookform/resolvers@5", "zod@4",
    ...["react", "react-dom", "@types/react", "@types/react-dom"].map(p => p + "@" + major),
    "three", "@types/three", "@react-three/fiber@9", "@react-three/xr@6"]);
  const cli = join(cwd, "node_modules/@goozz-ui/ui/goozz.mjs");
  run(process.execPath, [cli, "doctor", "--spatial"]);
  for (const args of [["init"], ["add", "button"], ["upgrade"]]) run(process.execPath, [cli, ...args, "--dry-run"]);
  writeFileSync(join(cwd,"Access.tsx"),readFileSync("examples/business/Access.tsx"));
  const entries = ["", "/utils", "/pencil", "/paper", "/creative", ...modules.map(m => "/" + m)];
  entries.push("/spatial", "/creative/spatial");
  writeFileSync(join(cwd, "index.ts"), 'import "@goozz-ui/ui/fonts.css";\nimport "@goozz-ui/ui/paper.css";\nimport "@goozz-ui/ui/pencil.css";\nimport "@goozz-ui/ui/goozz.css";\n'+entries.map((m,i) => 'export * as M'+i+' from "@goozz-ui/ui'+m+'";').join("\n"));
  run(resolve("node_modules/.bin/tsc"), ["--noEmit", "--strict", "--moduleResolution", "bundler", "--module", "esnext", "--target", "es2022", "--resolveJsonModule", "--jsx", "react-jsx", "index.ts", "Access.tsx"]);
  console.log("Checked", entries.length, "entry points on React", major);
  // Resolve from the archive without Vite aliases or workspace dependencies.
  const { build } = await import("vite");
  const entry = join(cwd,"button.js");
  writeFileSync(entry, 'export { Button } from "@goozz-ui/ui";');
  const outputs = await build({ root:cwd, configFile:false, logLevel:"error",
    build:{write:false, lib:{entry,formats:["es"],fileName:"button"},
      rollupOptions:{ external:/^react(?:-dom)?(?:\/|$)/ } } });
  const chunks = [outputs].flat().flatMap(result=>result.output).filter(item=>item.type==="chunk");
  const bundled = chunks.flatMap(chunk=>Object.keys(chunk.modules));
  assert.ok(bundled.some(path=>path.endsWith("/components/ui/button.js")));
  assert.ok(!bundled.some(path=>/\/(three|spatial|@react-three)\/|\/data-table\.js$/.test(path)), "Unexpected dependencies in Button");
  if (process.argv.includes("--controls")) await (await import("./control-contracts.mjs")).controls(cwd);
  if (process.argv.includes("--next")) {
    assert.equal(major, "19");
    run("npm", ["install", "--no-audit", "--no-fund", "--ignore-scripts", "next@16"]);
    mkdirSync(join(cwd,"app"));
    writeFileSync(join(cwd,"app/layout.js"), `
      import "@goozz-ui/ui/styles.css";
      export default function Layout({ children }) {
        return <html lang="en"><body>{children}</body></html>;
      }`);
    writeFileSync(join(cwd,"app/page.js"), `
      "use client";
      import { useState } from "react";
      import { Button } from "@goozz-ui/ui";
      export default function Page() {
        const [saved, save] = useState(false);
        return <Button onClick={() => save(true)}>{saved ? "Saved" : "Save order"}</Button>;
      }`);
    const next = join(cwd,"node_modules/next/dist/bin/next");
    process.env.NEXT_TELEMETRY_DISABLED = "1";
    run(process.execPath, [next, "build", "--webpack"]);
    assert.match(readFileSync(join(cwd,".next/server/app/index.html"),"utf8"), /Save order/);
    const { chromium } = await import("playwright");
    const browser = await chromium.launch();
    const server = spawn(process.execPath,[next,"start","-H","127.0.0.1","-p","4618"],{cwd,stdio:"inherit"});
    try {
      const page = await browser.newPage();
      const errors = [];
      page.on("pageerror", error => errors.push(error.message));
      page.on("console", msg => { if (msg.type() === "error") errors.push(msg.text()); });
      for (let i=0; i<50; i++) {
        if (server.exitCode !== null) throw Error("Next stopped");
        if (await fetch("http://127.0.0.1:4618/").then(r=>r.ok).catch(()=>false)) break;
        await new Promise(resolve=>setTimeout(resolve,200));
      }
      await page.goto("http://127.0.0.1:4618/", { waitUntil:"networkidle" });
      await page.getByRole("button",{name:"Save order"}).click({timeout:5000});
      await page.getByRole("button",{name:"Saved"}).waitFor({timeout:5000});
      assert.deepEqual(errors, []);
    } finally {
      server.kill();
      await browser.close();
    }
  }
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
