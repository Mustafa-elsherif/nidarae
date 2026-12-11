import { execFileSync } from "node:child_process";
import { globSync } from "node:fs";
for (const path of globSync(["*.js", "ml/*.js", "web/*.js", "tests/*.js"]))
  execFileSync(process.execPath, ["--check", path], { stdio: "inherit" });
