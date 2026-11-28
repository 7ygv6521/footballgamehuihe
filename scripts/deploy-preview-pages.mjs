import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { RELEASE } from "../src/game/release.js";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const repoUrl = process.env.GH_PAGES_REPO || "https://github.com/7ygv6521/footballgamehuihe.git";
const basePrefix = process.env.GH_PAGES_PREFIX || "/footballgamehuihe";
const previewLabel = process.env.PREVIEW_LABEL || "预览版 · 待确认";
const stageRepo = path.join(os.tmpdir(), "football-gh-pages-preview-repo");
const previewDir = path.join(stageRepo, "preview");

// 1. Clone existing gh-pages so production remains 100% untouched
fs.rmSync(stageRepo, { recursive: true, force: true });
execFileSync("git", ["clone", "--branch", "gh-pages", "--single-branch", "--depth", "1", repoUrl, stageRepo], { stdio: "inherit" });

// 2. Build preview directly from current src/ into preview/ (never mutating public/)
fs.rmSync(previewDir, { recursive: true, force: true });
fs.mkdirSync(previewDir, { recursive: true });

await build({
  entryPoints: [path.join(projectRoot, "src/game/browser.js")],
  bundle: true, format: "esm", target: "es2022",
  outfile: path.join(previewDir, "main.js"),
  minifySyntax: true, treeShaking: true, legalComments: "none",
});
await build({
  entryPoints: [path.join(projectRoot, "src/game/presentation/continuous-worker.js")],
  bundle: true, format: "esm", target: "es2022",
  outfile: path.join(previewDir, "continuous-worker.js"),
  minifySyntax: true, treeShaking: true, legalComments: "none",
});

let html = fs.readFileSync(path.join(projectRoot, "src/game/index.html"), "utf8");
html = html.replace(/<title>.*?<\/title>/, `<title>足球战术教练 · ${previewLabel}</title>`);
html = html.replace(/<span class="preview-label">.*?<\/span>/, `<span class="preview-label" style="background:#b45309;color:#fff">${previewLabel}</span><a href="${basePrefix}/${RELEASE.directory}/">对比当前正式版</a>`);
fs.writeFileSync(path.join(previewDir, "index.html"), html, "utf8");
fs.copyFileSync(path.join(projectRoot, "src/game/ui/game.css"), path.join(previewDir, "game.css"));
fs.cpSync(path.join(projectRoot, "src/game/assets"), path.join(previewDir, "assets"), { recursive: true });
fs.rmSync(path.join(previewDir, "assets/player-head.png"), { force: true });

// 3. Rewrite root-relative paths inside preview/ ONLY
const rewritePattern = /(["'`(=])\/(game-v5-|animation-atomic-v471|animation-combos|portrait-scale-lab)/g;
for (const fn of ["index.html", "main.js", "continuous-worker.js", "game.css"]) {
  const full = path.join(previewDir, fn);
  const content = fs.readFileSync(full, "utf8");
  const updated = content.replace(rewritePattern, (_, prefix, rest) => `${prefix}${basePrefix}/${rest}`);
  if (updated !== content) fs.writeFileSync(full, updated, "utf8");
}

// 4. Commit and push preview/ onto gh-pages (leaving root & game-v5-46 untouched)
function run(cmd, args) { execFileSync(cmd, args, { cwd: stageRepo, stdio: "inherit" }); }
run("git", ["config", "user.name", "7ygv6521"]);
run("git", ["config", "user.email", "249090480+7ygv6521@users.noreply.github.com"]);
run("git", ["add", "preview"]);
const status = execFileSync("git", ["status", "--porcelain"], { cwd: stageRepo, encoding: "utf8" }).trim();
if (status) {
  run("git", ["commit", "-m", `Publish preview (${previewLabel}) without touching production`]);
  run("git", ["push", "origin", "gh-pages"]);
}
console.log(`Preview published to https://7ygv6521.github.io${basePrefix}/preview/`);
