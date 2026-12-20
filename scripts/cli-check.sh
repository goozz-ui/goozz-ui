#!/usr/bin/env bash
set -euo pipefail
cli="$PWD/packages/goozz-ui/goozz.mjs"
root=$(mktemp -d)
trap 'rm -rf "$root"' EXIT
export npm_config_ignore_scripts=true npm_config_audit=false npm_config_fund=false
for manager in npm pnpm yarn; do
  mkdir "$root/$manager"
  (
    cd "$root/$manager"
    printf '%s\n' '{"private":true,"name":"goozz-fixture","version":"0.0.1","dependencies":{"react":"18.3.1","react-dom":"18.3.1"}}' > package.json
    case "$manager" in
      npm) npm install ;;
      pnpm) pnpm install --ignore-scripts ;;
      yarn) yarn install --ignore-scripts --non-interactive ;;
    esac
    node "$cli" init
    node "$cli" doctor
    node "$cli" upgrade
    node "$cli" doctor
    node -e 'if (!require("./package.json").dependencies["@goozz-ui/ui"]) process.exit(1)'
  )
done
