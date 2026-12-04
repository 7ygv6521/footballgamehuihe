// Special / Ultimate Moves (必杀技) configuration.
// Preview Round 1: 2 core moves (1 power shot + 1 goalkeeper save) at boosted trigger frequency
// so single-move triggers and head-on 2-player clashes (VS 拼点) can be observed immediately.

export const SPECIAL_MOVES_CATALOG = Object.freeze({
  S01: Object.freeze({
    id: 'S01',
    name: '爆炎重炮',
    badge: '必杀射门',
    kind: 'shot',
    manga: true,
    eligibleNums: Object.freeze([7, 8, 9, 10, 11, 12, 13, 14]),
    maxDepth: 36,
    minStamina: 25,
    shotOnTargetPoints: 22,
    beatKeeperPoints: 26,
    shotBlockAttackMultiplier: 1.75,
    color: '#ffb638',
    glow: '#ff4b1f',
  }),
  S09: Object.freeze({
    id: 'S09',
    name: '神之手',
    badge: '门将必杀',
    kind: 'save',
    manga: true,
    keeperOnly: true,
    minStamina: 25,
    keeperSavePoints: 28,
    catchBonus: 0.25,
    color: '#5cf2ff',
    glow: '#00a8ff',
  }),
});

export const SPECIAL_TRIGGER_POLICY = Object.freeze({
  // 'preview-high': high trigger frequency for immediate visual/feel verification
  // 'official': once per half per player, max 6 per match
  mode: 'preview-high',
  preview: Object.freeze({
    minRoundGap: 1,
    maxPerMatch: 28,
    shotProbability: 0.80,
    saveVsSpecialProbability: 0.65,
    saveVsDangerProbability: 0.48,
    dangerThreshold: 0.20,
  }),
  official: Object.freeze({
    perHalfPerPlayer: 1,
    maxPerMatch: 6,
    shotProbability: 0.36,
    saveVsSpecialProbability: 0.46,
    saveVsDangerProbability: 0.22,
    dangerThreshold: 0.28,
  }),
});
