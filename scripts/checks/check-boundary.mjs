// Automated Boundary & Contract Guard (Zone C)
// Verifies that Zone A (On-Pitch: src/game/match3d/, src/game/audio/) has ZERO
// direct imports from Zone B (Off-Pitch: competition/, coach/, mental-form.js, data/).

import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { normalizeMatchInput, validateMatchInput, buildMatchOutput, validateMatchOutput } from '../../src/shared/match-contract.js';
import { match, tick, resumeSecondHalf } from '../../src/game/match3d/sim/rules.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const onPitchDirs = [
  path.join(root, 'src/game/match3d'),
  path.join(root, 'src/game/audio'),
];

const forbiddenPatterns = [
  /from\s+['"][^'"]*\/competition\//,
  /from\s+['"][^'"]*\/coach\//,
  /from\s+['"][^'"]*mental-form\.js['"]/,
  /from\s+['"][^'"]*\/data\/player-data\.js['"]/,
  /from\s+['"][^'"]*career-bridge\.js['"]/,
];

function walkJs(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkJs(full, acc);
    else if (/\.(js|mjs)$/.test(entry.name)) acc.push(full);
  }
  return acc;
}

const violations = [];
let scanned = 0;
for (const dir of onPitchDirs) {
  for (const file of walkJs(dir)) {
    scanned++;
    const text = fs.readFileSync(file, 'utf8');
    const rel = path.relative(root, file);
    const lines = text.split('\n');
    lines.forEach((line, idx) => {
      for (const pat of forbiddenPatterns) {
        if (pat.test(line)) {
          violations.push(`${rel}:${idx + 1}: ${line.trim()}`);
        }
      }
    });
  }
}

assert.equal(
  violations.length,
  0,
  `On-Pitch boundary violated! Found Off-Pitch imports inside Zone A:\n  - ${violations.join('\n  - ')}`
);

// Verify Zone C itself has zero imports from Zone A or Zone B
const sharedFiles = walkJs(path.join(root, 'src/shared'));
const sharedViolations = [];
for (const file of sharedFiles) {
  const text = fs.readFileSync(file, 'utf8');
  const rel = path.relative(root, file);
  for (const line of text.split('\n')) {
    if (/^\s*import\s+.*from\s+['"]\.\.\//.test(line)) {
      sharedViolations.push(`${rel}: ${line.trim()}`);
    }
  }
}
assert.equal(
  sharedViolations.length,
  0,
  `Zone C (src/shared) must not import from Zone A or Zone B:\n  - ${sharedViolations.join('\n  - ')}`
);

// Verify MatchInput -> On-Pitch Sim -> MatchOutput roundtrip
const makeSide = s => Array.from({ length: 11 }, (_, i) => ({
  uid: `t${s}_p${i}`,
  num: i + 1,
  name: `P${s}_${i + 1}`,
  role: i === 0 ? 'GK' : i <= 4 ? 'DF' : i <= 7 ? 'MF' : 'FW',
  shoot: 6.5, pass: 7.0, dribble: 6.8, pace: 7.2, control: 7.0, defend: 6.8, mental: 7.0, stamina: 7.5,
}));

const input = normalizeMatchInput({
  mode: 'sandbox',
  seed: 4242,
  clubNames: ['曼城测试', '阿森纳测试'],
  rosters: [makeSide(0), makeSide(1)],
  shapes: [0, 3],
  orders: ['possession', 'balanced'],
  teamCohesion: [1.0, 0.55],
  matchContext: [{ targetDiff: 1, stakes: 0.9 }, { targetDiff: 0, stakes: 0.6 }],
  halfSecs: 60,
});
const inCheck = validateMatchInput(input);
assert.equal(inCheck.ok, true, `MatchInput validation failed: ${inCheck.errors.join('; ')}`);

const w = match(input.seed, {
  rosters: input.rosters,
  benches: input.benches,
  shapes: input.shapes,
  orders: input.orders,
  lanes: input.lanes,
  duties: input.duties,
  authority: input.authority,
  aiSides: [true, true],
  teamCohesion: input.teamCohesion,
  matchContext: input.matchContext,
  halfSecs: input.halfSecs,
  pauseAtHalftime: true,
});
let steps = 0;
while (w.phase !== 'end' && steps < 25000) {
  tick(w);
  if (w.phase === 'interval' || w.phase === 'half') resumeSecondHalf(w);
  steps++;
}
assert.equal(w.phase, 'end', 'Contract roundtrip match did not reach end');
const output = buildMatchOutput(w, input);
const outCheck = validateMatchOutput(output);
assert.equal(outCheck.ok, true, `MatchOutput validation failed: ${outCheck.errors.join('; ')}`);

console.log(`PASS check-boundary: ${scanned} On-Pitch files 100% isolated, Zone C pure, MatchInput->Sim->MatchOutput roundtrip OK (${output.score[0]}-${output.score[1]}).`);
