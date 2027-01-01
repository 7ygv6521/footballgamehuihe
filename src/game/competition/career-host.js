// Zone B (Off-Pitch / 球场之外) Browser Host Adapter
// Loaded by match3d.html as a separate bundle so match3d.js (Zone A) has ZERO
// direct imports from competition/, coach/, mental-form.js, or data/.
//
// Communicates strictly through the frozen Zone C MatchInput / MatchOutput contract.

import { read, change } from './save.js';
import { currentWeek, recordResult } from './season.js';
import { warm } from './fast.js';
import { prepareCareerMatch3D, buildCareerResult3D } from './career-bridge.js';
import { OFF_PITCH_HOST_GLOBAL, validateMatchOutput } from '../../shared/match-contract.js';

function createCareerHost() {
  return {
    name: 'career-host-v1',
    loadMatch(searchParams) {
      const q = searchParams instanceof URLSearchParams ? searchParams : new URLSearchParams(searchParams || '');
      if (q.has('sandbox') || q.has('demo') || q.has('preset')) {
        return { mode: 'sandbox' };
      }
      const hasCareerParams = q.has('slot') || q.has('token') || q.has('fixture');
      if (!hasCareerParams) {
        return { mode: 'sandbox' };
      }

      const slot = Number(q.get('slot'));
      const token = q.get('token');
      const fixtureId = q.get('fixture');
      const backUrl = [1, 2, 3].includes(slot) ? './career.html?return=' + slot : './career.html';

      if (![1, 2, 3].includes(slot) || !token || !fixtureId) {
        return { mode: 'career', ok: false, redirectUrl: './career.html' };
      }

      const s = read(slot);
      const wk = s && currentWeek(s);
      const fx = wk?.games.find(x => x.id === fixtureId && !x.result && x.away !== null);
      if (!fx || s.matchToken !== token || ![fx.home, fx.away].includes(s.club) || Number(q.get('season')) !== s.season) {
        return { mode: 'career', ok: false, redirectUrl: backUrl };
      }

      // Warm background week simulation while player watches 3D match
      try { warm(s, wk, token); } catch {}

      const cfg = prepareCareerMatch3D(s, wk, fx);
      const hs = cfg.humanSide;

      return {
        mode: 'career',
        ok: true,
        matchInput: cfg,
        backUrl,
        async persistResult(matchOutput, worldRef) {
          const check = validateMatchOutput(matchOutput);
          if (!check.ok) {
            console.warn('MatchOutput contract warning:', check.errors);
          }
          const result = buildCareerResult3D(worldRef, cfg);
          const saved = await change(live => {
            if (!live || live.matchToken !== token || live.session !== s.session || live.season !== s.season || live.club !== s.club) return;
            const cw = currentWeek(live);
            if (cw?.games.find(x => x.id === fx.id)?.result !== null) return;
            const key = wk.kind + '-' + wk.round;
            const base = live.matchday?.key === key ? live.matchday : { key, ...structuredClone(live.plan) };
            live.matchday = {
              ...base,
              formation: matchOutput.finalShapes?.[hs] ?? worldRef.shapes[hs],
              order: matchOutput.finalOrders?.[hs] ?? worldRef.orders[hs],
              lane: matchOutput.finalLanes?.[hs] ?? worldRef.lanes[hs],
            };
            if (!recordResult(live, fx.id, result)) return null;
            live.warmToken = token;
            delete live.matchToken;
            return live;
          }, slot, null, true);
          return { result, saved };
        },
      };
    },
  };
}

if (typeof window !== 'undefined') {
  window[OFF_PITCH_HOST_GLOBAL] = createCareerHost();
}

export { createCareerHost };
