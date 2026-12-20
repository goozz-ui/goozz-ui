// Install the shipping archive outside the workspace to catch missing files and dependencies.
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const cwd = mkdtempSync(join(tmpdir(),"goozz-mcp-"));
try {
  const [pack] = JSON.parse(execFileSync("npm",["pack","--ignore-scripts","--json","--pack-destination",cwd],{cwd:"packages/goozz-ui-mcp"}));
  writeFileSync(join(cwd,"package.json"),'{"private":true}');
  execFileSync("npm",["install","--ignore-scripts","--install-strategy=nested","--no-audit","--no-fund","./"+pack.filename],{cwd,stdio:"inherit"});
  const env = {...process.env, REQUIRE_MCP_STDIO:"1", GOOZZ_MCP_PACKAGE:join(cwd,"node_modules/@goozz-ui/mcp")};
  execFileSync(process.execPath,["--test","tests/mcp.test.mjs"],{env,stdio:"inherit"});
} finally {
  rmSync(cwd,{recursive:true,force:true});
}
