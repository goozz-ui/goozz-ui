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

mkdir -p "$root/registry/src/styles"
cp components.json "$root/registry/"
(
  cd "$root/registry"
  printf '@import "tailwindcss";\n' >src/styles/index.css
  printf '%s\n' '{"name":"registry-fixture","private":true,"dependencies":{"react":"19","react-dom":"19","tailwindcss":"4"}}' >package.json
  printf '%s\n' '{"compilerOptions":{"baseUrl":".","paths":{"@/*":["./src/*"]}}}' >tsconfig.json
  npm_config_yes=true node "$cli" add input
  test -s src/styles/goozz.css
  test -s src/lib/utils.ts
  grep -q gz-input src/components/ui/input.tsx
)
