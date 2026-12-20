// Run after build:package. Flag declaration changes for review, including inferred props.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
const dir = "packages/goozz-ui/dist/types";
const files = readdirSync(dir, { recursive: true }).filter(f => f.endsWith(".d.ts")).sort();
if (!files.includes("index.d.ts")) throw Error("Build the UI package first");
const hash = source => createHash("sha256").update(source.replaceAll("\r\n", "\n")).digest("hex");
const current = Object.fromEntries(files.map(file => [file.replaceAll("\\","/"), hash(readFileSync(join(dir,file),"utf8"))]));
current.exports = hash(JSON.stringify(JSON.parse(readFileSync("packages/goozz-ui/package.json")).exports));
const path = "api-snapshot.json";
if (process.argv.includes("--record")) {
  writeFileSync(path, JSON.stringify(current,null,2)+"\n");
} else {
  const expected = JSON.parse(readFileSync(path));
  const changes = Object.keys({...current,...expected}).filter(key => current[key] !== expected[key]);
  if (changes.length) throw Error("Review declaration changes before recording a new snapshot\n"+changes.join("\n"));
  console.log(files.length, "declarations match");
}
