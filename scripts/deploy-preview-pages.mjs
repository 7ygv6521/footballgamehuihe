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
const previewLabel = process.env.PREVIEW_LABEL || "V8.5-V6 默契大脑与双账号解耦独立预览版";
const stageRepo = path.join(os.tmpdir(), "football-gh-pages-preview-repo");
const previewDir = path.join(stageRepo, "preview");

// 1. Clone existing gh-pages so production root / and game-v8-3-match3d/ remain 100% untouched
fs.rmSync(stageRepo, { recursive: true, force: true });
execFileSync("git", ["clone", "--branch", "gh-pages", "--single-branch", "--depth", "1", repoUrl, stageRepo], { stdio: "inherit" });

// 2. Build full Career + Decoupled 3D Match preview directly from current src/ into preview/ (never mutating public/ or production)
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
await build({
  entryPoints: { career: path.join(projectRoot, "src/game/competition/career.js") },
  bundle: true, format: "esm", target: "es2022",
  outdir: previewDir,
  minifySyntax: true, legalComments: "none",
});
await build({
  entryPoints: [path.join(projectRoot, "src/game/competition/week-worker.js")],
  bundle: true, format: "iife", platform: "browser", target: "es2022",
  outfile: path.join(previewDir, "career-worker.js"),
  minifySyntax: true, legalComments: "none",
});
await build({
  entryPoints: [path.join(projectRoot, "src/game/competition/career-host.js")],
  bundle: true, format: "esm", target: "es2022",
  outfile: path.join(previewDir, "career-host.js"),
  minifySyntax: true, treeShaking: true, legalComments: "none",
});
await build({
  entryPoints: [path.join(projectRoot, "src/game/match3d/match3d.js")],
  bundle: true, format: "esm", target: "es2022",
  outfile: path.join(previewDir, "match3d.js"),
  minifySyntax: true, treeShaking: true, legalComments: "none",
});

for (const name of ["career.html", "career.css"]) {
  fs.copyFileSync(path.join(projectRoot, "src/game/competition", name), path.join(previewDir, name));
}
for (const name of ["match3d.html", "match3d.css"]) {
  fs.copyFileSync(path.join(projectRoot, "src/game/match3d", name), path.join(previewDir, name));
}
fs.copyFileSync(path.join(projectRoot, "src/game/ui/game.css"), path.join(previewDir, "game.css"));
fs.cpSync(path.join(projectRoot, "src/game/assets"), path.join(previewDir, "assets"), { recursive: true });
fs.rmSync(path.join(previewDir, "assets/player-head.png"), { force: true });

// Preview landing index: forwards straight to career.html while match3d.html?sandbox=1 offers direct 3D sandbox access
fs.writeFileSync(
  path.join(previewDir, "index.html"),
  `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>足球战术教练 · ${previewLabel}</title><script>location.replace('./career.html'+location.search+location.hash)</script><noscript><meta http-equiv="refresh" content="0;url=./career.html"></noscript></head><body><p><a href="./career.html">进入主教练办公室（完整生涯预览）</a> · <a href="./match3d.html?sandbox=1">直接进入 3D 独立沙盒</a> · <a href="${basePrefix}/${RELEASE.directory}/">对比当前正式版</a></p></body></html>`,
  "utf8"
);

// 3. Rewrite legacy root-relative asset paths inside preview/ ONLY
const rewritePattern = /(["'`(=])\/(game-v5-|animation-atomic-v471|animation-combos|portrait-scale-lab)/g;
for (const fn of ["index.html", "main.js", "continuous-worker.js", "career.js", "career-host.js", "match3d.js", "game.css"]) {
  const full = path.join(previewDir, fn);
  if (!fs.existsSync(full)) continue;
  const content = fs.readFileSync(full, "utf8");
  const updated = content.replace(rewritePattern, (_, prefix, rest) => `${prefix}${basePrefix}/${rest}`);
  if (updated !== content) fs.writeFileSync(full, updated, "utf8");
}

// 4. Commit and push preview/ onto gh-pages (leaving root & RELEASE.directory 100% untouched)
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
console.log(`Direct 3D Sandbox: https://7ygv6521.github.io${basePrefix}/preview/match3d.html?sandbox=1`);
