#!/usr/bin/env node
import { existsSync, readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { resolve } from "node:path";

const [command, ...args] = process.argv.slice(2);
const dry = args.includes("--dry-run");
const spatial = args.includes("--spatial");
const names = args.filter(arg => !["--dry-run", "--spatial"].includes(arg));
const help = "goozz init [--spatial] | add <slug> ... | doctor [--spatial] | upgrade [--dry-run]";
function fail(message) {
  console.error(message);
  process.exit(1);
}
if (!command || command === "--help") {
  console.log(help);
  process.exit(0);
}
if (!existsSync("package.json")) fail("Run inside a React project with a package.json.");
if (command !== "add" && names.length) fail(help);
if (spatial && !["init", "doctor"].includes(command)) fail(help);
const manager = existsSync("pnpm-lock.yaml") ? "pnpm" : existsSync("yarn.lock") ? "yarn" : "npm";
function run(bin, argv) {
  if (dry) return console.log([bin, ...argv].join(" "));
  const result = spawnSync(bin, argv, { stdio: "inherit" });
  if (result.error) fail(result.error.message);
  if (result.status !== 0) process.exit(result.status ?? 1);
}
const local = createRequire(resolve("package.json"));
function version(name) {
  try { return JSON.parse(readFileSync(local.resolve(name + "/package.json"), "utf8")).version; }
  catch { return undefined; }
}
const react = version("react");
if (command === "doctor" || command === "init") {
  const dom = version("react-dom");
  if (!react || react !== dom || !/^(18\.(?:[2-9]|\d{2,})|19\.\d+)\./.test(react)) fail("Install matching React and React DOM 18.2+ or 19.x.");
  if (spatial && !react.startsWith("19.")) fail("Spatial requires React 19 and Fiber 9.");
}
switch (command) {
  case "doctor": {
    const ui = version("@goozz-ui/ui");
    if (!ui) fail("Missing @goozz-ui/ui. Run goozz init.");
    for (const name of ["@goozz-ui/ui", "@goozz-ui/ui/styles.css", ...(spatial ? ["three", "@react-three/fiber", "@react-three/xr"] : [])]) {
      try { local.resolve(name === "@goozz-ui/ui" ? name + "/package.json" : name); }
      catch { fail("Missing " + name); }
    }
    console.log("Goozz UI " + ui + " · React " + react + " · " + manager);
    break;
  }
  case "init":
  case "upgrade":
    run(manager, [manager === "npm" ? "install" : "add", "@goozz-ui/ui@latest",
      ...(spatial ? ["three", "@react-three/fiber@9", "@react-three/xr@6"] : [])]);
    console.log('Import "@goozz-ui/ui/styles.css" once in your root layout.');
    break;
  case "add":
    if (!names.length || names.some(name => !/^[a-z][a-z0-9-]*$/.test(name))) fail(help);
    run("npx", ["shadcn@latest", "add", ...[...new Set(["goozz-theme", ...names])].map(name => "goozz-ui/goozz-ui/" + name)]);
    break;
  default: fail(help);
}
