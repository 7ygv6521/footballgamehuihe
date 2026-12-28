// V8.2 Realistic Signature Moves (王牌高光绝活) configuration.
// Tied strictly to player.aceSkill (NO shirt-number gating) and calibrated to restrained 'official' frequency.

export const SPECIAL_MOVES_CATALOG = Object.freeze({
  S01: Object.freeze({
    id: 'S01',
    aceSkill: 'long_shot',
    name: '远射重炮',
    badge: '远射重炮',
    kind: 'shot',
    manga: false,
    minDepth: 16.5,
    maxDepth: 39,
    minStamina: 25,
    shotOnTargetPoints: 16,
    beatKeeperPoints: 20,
    shotBlockAttackMultiplier: 1.55,
    color: '#f59e0b',
    glow: '#ea580c',
  }),
  S09: Object.freeze({
    id: 'S09',
    aceSkill: 'miracle_save',
    name: '门线神扑',
    badge: '门线神扑',
    kind: 'save',
    manga: false,
    keeperOnly: true,
    minStamina: 20,
    keeperSavePoints: 22,
    catchBonus: 0.22,
    color: '#38bdf8',
    glow: '#0284c7',
  }),
});

export const SPECIAL_TRIGGER_POLICY = Object.freeze({
  // 'official': restrained realistic highlight cadence (max 1/half per player, max 6 per match)
  mode: 'official',
  preview: Object.freeze({
    minRoundGap: 2,
    maxPerMatch: 10,
    shotProbability: 0.65,
    saveVsSpecialProbability: 0.65,
    saveVsDangerProbability: 0.42,
    dangerThreshold: 0.24,
  }),
  official: Object.freeze({
    perHalfPerPlayer: 1,
    maxPerMatch: 6,
    shotProbability: 0.56,
    saveVsSpecialProbability: 0.62,
    saveVsDangerProbability: 0.36,
    dangerThreshold: 0.28,
  }),
});
