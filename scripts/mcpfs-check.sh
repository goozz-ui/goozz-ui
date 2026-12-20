#!/usr/bin/env bash
# Linux guest with FUSE 3 and mcpfs-fusefs installed. No host directories are shared.
set -euo pipefail
for bin in node mcpfs-fusefs fusermount3 mountpoint; do
  command -v "$bin" >/dev/null || { echo "Missing $bin" >&2; exit 1; }
done
root=$(mktemp -d)
cleanup() {
  if mountpoint -q "$root"; then fusermount3 -u -- "$root"; fi
  if [[ -n "${driver:-}" ]]; then
    kill "$driver" 2>/dev/null || true
    wait "$driver" || true
  fi
  rmdir "$root"
}
trap cleanup EXIT
mcpfs-fusefs mount stdio:// "$root" -- node "$PWD/packages/goozz-ui-mcp/server.js" &
driver=$!
for ((i=0; i<100; i++)); do
  if mountpoint -q "$root"; then break; fi
  kill -0 "$driver" || exit 1
  sleep 0.1
done
mountpoint -q "$root"
node --input-type=module - "$root" <<'JS'
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const read = path => readFileSync(process.argv[2] + "/" + path, "utf8");
const manifest = JSON.parse(read("resources/goozz-ui/index.json"));
const ui = JSON.parse(readFileSync("packages/goozz-ui/package.json"));
assert.equal(manifest.uiVersion, ui.version);
for (const {path} of manifest.resources) {
  assert.match(path, /^resources\/goozz-ui\/(?:components\/|guides\/)?[a-z0-9-]+\.(?:md|json)$/);
  assert.ok(read(path).trim(), path);
}
JS
"$root/tools/get_component" --name button > /dev/null
"$root/tools/get_guide" --name spatial > /dev/null
"$root/tools/search_docs" --query "game" --limit 2 > /dev/null
