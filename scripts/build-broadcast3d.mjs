import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const out = path.resolve('public/broadcast3d');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

await build({
  entryPoints: ['src/game/broadcast3d/main.js'],
  bundle: true,
  format: 'esm',
  target: 'es2022',
  outfile: path.join(out, 'broadcast3d.js'),
  minifySyntax: true,
  treeShaking: true,
  legalComments: 'none',
});

fs.copyFileSync('src/game/broadcast3d/broadcast3d.html', path.join(out, 'index.html'));
fs.copyFileSync('src/game/broadcast3d/broadcast3d.css', path.join(out, 'broadcast3d.css'));
fs.cpSync('src/game/assets/audio', path.join(out, 'assets/audio'), { recursive: true });
for (const portrait of ['portrait-team-0.webp', 'portrait-team-1.webp']) {
  const src = path.join('src/game/assets', portrait);
  if (fs.existsSync(src)) fs.copyFileSync(src, path.join(out, 'assets', portrait));
}

const stats = fs.statSync(path.join(out, 'broadcast3d.js'));
console.log(`Built standalone broadcast3d -> public/broadcast3d/ (bundle ${(stats.size / 1024).toFixed(1)} KB)`);
