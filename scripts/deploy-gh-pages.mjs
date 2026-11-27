import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { RELEASE } from "../src/game/release.js";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const publicDir = path.join(projectRoot, "public");
const repoUrl = process.env.GH_PAGES_REPO || "https://github.com/7ygv6521/footballgamehuihe.git";
const basePrefix = process.env.GH_PAGES_PREFIX || "/footballgamehuihe";
const stageDir = path.join(os.tmpdir(), "football-gh-pages-stage");

// Only retain latest version (RELEASE.directory) and immediate previous version (RELEASE.previousDirectory).
// Keep game-v5-28-preferences/assets only because src/game/runtime.js still references shared stadium/audio/portrait assets there.
const keepGameDirs = new Set([RELEASE.directory, RELEASE.previousDirectory, "game-v5-28-preferences"].filter(Boolean));

fs.rmSync(stageDir, { recursive: true, force: true });
fs.mkdirSync(stageDir, { recursive: true });
for (const entry of fs.readdirSync(publicDir, { withFileTypes: true })) {
  if (entry.isDirectory() && entry.name.startsWith("game-v") && !keepGameDirs.has(entry.name)) {
    continue;
  }
  fs.cpSync(path.join(publicDir, entry.name), path.join(stageDir, entry.name), { recursive: true });
}
fs.writeFileSync(path.join(stageDir, ".nojekyll"), "");

const rewritePattern = /(["'`(=])\/(game-v5-|animation-atomic-v471|animation-combos|portrait-scale-lab)/g;
let rewriteCount = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (/\.(html|js|css)$/.test(entry.name)) {
      const content = fs.readFileSync(full, "utf8");
      const updated = content.replace(rewritePattern, (_, prefix, rest) => {
        rewriteCount++;
        return `${prefix}${basePrefix}/${rest}`;
      });
      if (updated !== content) {
        fs.writeFileSync(full, updated, "utf8");
      }
    }
  }
}

walk(stageDir);
console.log(`Staged ${stageDir} (${rewriteCount} subpath rewrites for ${basePrefix}).`);

function run(cmd, args) {
  execFileSync(cmd, args, { cwd: stageDir, stdio: "inherit" });
}

run("git", ["init", "-b", "gh-pages"]);
run("git", ["config", "user.name", "7ygv6521"]);
run("git", ["config", "user.email", "249090480+7ygv6521@users.noreply.github.com"]);
run("git", ["remote", "add", "origin", repoUrl]);
run("git", ["add", "-A"]);
run("git", ["commit", "-m", `Deploy public/ to GitHub Pages (${new Date().toISOString()})`]);
run("git", ["push", "-u", "origin", "gh-pages", "--force"]);
console.log(`Deployed to https://7ygv6521.github.io${basePrefix}/`);
