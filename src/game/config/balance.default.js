export const BALANCE_VERSION="v417-defaults-1";
export const BALANCE_DEFAULTS={
  "tackle": {
    "attackWeights": {
      "dribbling": 0.45,
      "control": 0.2,
      "strength": 0.2,
      "awareness": 0.15
    },
    "defenceWeights": {
      "pressing": 0.55,
      "awareness": 0.25,
      "strength": 0.2
    },
    "support": {
      "reference": 4,
      "divisor": 12,
      "base": 0.2,
      "min": 0.2,
      "max": 0.6
    },
    "temperature": 1.5,
    "minProbability": 0.05,
    "maxProbability": 0.95
  },
  "deflection": {
    "defaultSpeed": 22,
    "backShare": 0.35,
    "lateralUpper": 0.8,
    "backSpread": 0.6,
    "retention": {
      "back": 0.16,
      "lateralParry": 0.32,
      "lateralBlock": 0.24,
      "glancingParry": 0.38,
      "glancingBlock": 0.33
    },
    "angle": {
      "lateralBase": 75,
      "lateralSpread": 35,
      "glancingBase": 25,
      "glancingSpread": 40
    },
    "range": {
      "base": 0.8,
      "spread": 0.4,
      "min": 2.5,
      "max": 14
    },
    "lateralShare": 0.45,
    "glancingShare": 0.2
  },
  "ability": {
    "fitness": {
      "floor": 0.78,
      "share": 0.22
    },
    "movement": {
      "highBase": 0.03,
      "highAbility": 0.92,
      "highFatigue": 0.24,
      "highPressure": 0.12,
      "minChance": 0.02,
      "maxChance": 0.96,
      "extraStepChance": 0.55,
      "speedBase": 3.6,
      "speedRating": 0.62,
      "speedFitnessBase": 0.65,
      "speedFitnessShare": 0.35,
      "speedVariationBase": 0.9,
      "speedVariationShare": 0.2,
      "speedPressure": 0.1,
      "playbackFactor": 1.8
    },
    "quality": {
      "weights": {
        "receive": {
          "control": 0.65,
          "awareness": 0.25,
          "dribbling": 0.1
        },
        "header": {
          "heading": 0.65,
          "awareness": 0.2,
          "strength": 0.15
        },
        "shot": {
          "shooting": 0.7,
          "control": 0.15,
          "awareness": 0.15
        },
        "carry": {
          "dribbling": 0.6,
          "control": 0.25,
          "awareness": 0.15
        },
        "pass": {
          "passing": 0.7,
          "awareness": 0.2,
          "control": 0.1
        }
      },
      "pressure": 0.19,
      "passDistance": 12,
      "passDistanceCost": 0.0035,
      "shotDistance": 10,
      "shotDistanceCost": 0.006,
      "aerialCost": 0.1,
      "variation": 0.22,
      "min": 0.03,
      "max": 0.98
    }
  },
  "shooting": {
    "location": {
      "goalCoefficient": 0.72,
      "distanceDecay": 0.042,
      "visibilityPower": 0.45,
      "maxGoal": 0.95,
      "onTargetBase": 0.96,
      "distanceCost": 0.0098,
      "angleCost": 0.08,
      "minOnTarget": 0.08,
      "maxOnTarget": 0.97,
      "cornerDepth": 14,
      "cornerOffset": 22,
      "arcMinDepth": 16.5,
      "arcMaxDepth": 27,
      "arcOffset": 12,
      "cornerBias": -110,
      "weakChance": 0.015,
      "weakBias": -85,
      "arcBias": 18,
      "longDepth": 30,
      "longBias": -28,
      "mediumDepth": 27,
      "mediumBias": -12,
      "closeDepth": 16.5,
      "closeOffset": 10,
      "closeBias": 12
    },
    "role": {
      "keeper": -24,
      "wing": 22,
      "centre": 28,
      "holdingMidfield": 2,
      "midfield": 6,
      "centreBack": -10,
      "defender": -6
    },
    "preference": {
      "shoot": 34,
      "dribble": -4,
      "balanced": 0,
      "pass": -8
    },
    "lineReach": 1.35,
    "smallBoxBonus": 60,
    "calibration": {
      "reference": 5,
      "header": -0.25,
      "volley": -0.35,
      "technique": 0.22,
      "control": 0.08,
      "awareness": 0.05,
      "pressure": 0.55,
      "onTargetTechnique": 0.16,
      "onTargetControl": 0.08,
      "onTargetPressure": 0.45,
      "keeper": 0.2,
      "minGivenTarget": 1e-05,
      "maxGivenTarget": 0.98
    }
  },
  "shotAim": {
    "highMin": 0.18,
    "highMax": 0.55,
    "highBase": 0.26,
    "farDistance": 18,
    "distanceShare": 0.006,
    "pressureShare": 0.08,
    "techniqueReference": 5,
    "techniqueShare": 0.008,
    "volleyShare": 0.08,
    "onTargetHeight": 0.45,
    "highClearance": 0.3,
    "highSeverity": 1.6,
    "highDistance": 0.025,
    "wideClearance": 0.5,
    "wideSeverity": 3.5,
    "wideDistance": 0.1
  },
  "rules": {
    "foul": {
      "base": 0.035,
      "pressing": 0.009,
      "awareness": 0.006,
      "stamina": 0.0003,
      "slide": 0.045,
      "late": 0.05,
      "behind": 0.045,
      "wonBallDiscount": 0.045,
      "min": 0.015,
      "max": 0.28
    },
    "card": {
      "excessive": 0.018,
      "reckless": 0.2
    }
  },
  "fatigue": {
    "actionCosts": {
      "shoot": 1.35,
      "carry": 1.55,
      "tackle": 1.3,
      "duel": 1.45,
      "scramble": 1.2,
      "pass": 1.05
    },
    "fallbackAction": 1,
    "response": 0.5,
    "perCellDistance": 0.32,
    "fitnessBase": 1.55,
    "staminaDiscount": 0.08,
    "minStamina": 25,
    "maxStamina": 100,
    "halftimeRecovery": 16,
    "halftimeCap": 96
  },
  "offBallMovement": {
    "densityRadiusCells": 1.25,
    "reversalCost": 5,
    "targetWeight": 0.85,
    "approachShapeWeight": 0.05,
    "shapeWeight": 0.3,
    "densityCost": 2,
    "blockedLaneCost": 3.5,
    "stayBonus": 1.5,
    "stepCost": 0.45,
    "fatigueCost": 0.006,
    "minImprovement": 2.5,
    "reactionBase": 0.055,
    "awarenessDelay": 0.008,
    "postReaction": 0.04
  },
  "tackleChoice": {
    "dangerDistance": 60,
    "rewardBase": 14,
    "dangerReward": 18,
    "failureBase": 13,
    "fatigueCost": 8,
    "exposureCost": 5,
    "exposureDistance": 40,
    "defendBonus": 2,
    "minimumUtility": 2,
    "penaltyFoulCost": 24,
    "ordinaryFoulCost": 10,
    "yellowFoulCost": 12
  },
  "main": {
    "ranges": {
      "passBase": 12,
      "passAbility": 0.48,
      "shotBase": 12,
      "shotAbility": 0.42
    },
    "choice": {
      "randomBreak": 2.5,
      "laneBonus": 11,
      "otherLaneCost": 0.45
    },
    "personality": {
      "passBonus": 10,
      "shootLegacyBonus": 14,
      "dribbleBonus": 10,
      "leadingShoot": 9,
      "leadingAdvance": 7,
      "leadingSafePass": 11,
      "leadingSafeCarry": 4,
      "leadingSpreadMax": 14,
      "leadingSpreadWeight": 0.5
    },
    "shotDecision": {
      "maxDepth": 38,
      "opportunity": 58,
      "central": 10,
      "ability": 0.18,
      "blockerCost": 15
    },
    "carryDecision": {
      "open": 0.7,
      "dribbling": 0.3,
      "carrying": 0.2,
      "nearbyCost": 14
    },
    "passDecision": {
      "receiverDribbling": 0.25,
      "receiverRunning": 0.12,
      "receiverOpen": 0.45,
      "passing": 0.35,
      "progress": 1.2,
      "risk": 30,
      "distance": 0.35,
      "spaceOpen": 1,
      "spaceRunning": 0.18,
      "spaceRole": 0.45,
      "spacePassing": 0.3,
      "spaceProgress": 0.65,
      "spaceDistance": 0.3,
      "spacePenalty": 8
    },
    "protect": {
      "control": 0.35,
      "dribbling": 0.22,
      "strength": 0.12,
      "baseCost": 12,
      "adjacentCost": 3,
      "crowdingCost": 40
    },
    "process": {
      "shotRisk": 18,
      "passRisk": 16,
      "longShotDistance": 24,
      "longShotCost": 1.3,
      "protectRepeatMax": 60,
      "protectRepeatCost": 18
    },
    "passScatter": {
      "base": 0.45,
      "quality": 10,
      "distance": 0.025,
      "min": 0.65,
      "max": 11,
      "minShare": 0.12,
      "share": 0.88
    },
    "keeperCatch": {
      "base": 0.8,
      "reference": 65,
      "goalkeeping": 0.004,
      "control": 0.002,
      "fastSpeed": 22,
      "speedCost": 0.026,
      "bendCost": 0.012,
      "min": 0.2,
      "max": 0.94
    },
    "contactAnimation": {
      "feint": 60,
      "slide": 65,
      "slideAbilityGap": 6
    },
    "contest": {
      "weights": {
        "tackleAttack": {
          "dribbling": 0.45,
          "control": 0.2,
          "strength": 0.2,
          "awareness": 0.15
        },
        "tackleDefence": {
          "pressing": 0.55,
          "awareness": 0.25,
          "strength": 0.2
        },
        "header": {
          "heading": 0.65,
          "strength": 0.2,
          "awareness": 0.15
        },
        "volley": {
          "shooting": 0.55,
          "control": 0.3,
          "awareness": 0.15
        },
        "passer": {
          "passing": 0.75,
          "awareness": 0.25
        },
        "receiver": {
          "control": 0.65,
          "awareness": 0.25,
          "dribbling": 0.1
        },
        "keeperPass": {
          "goalkeeping": 0.75,
          "awareness": 0.25
        },
        "intercept": {
          "pressing": 0.55,
          "awareness": 0.35,
          "control": 0.1
        },
        "keeperSave": {
          "goalkeeping": 0.7,
          "awareness": 0.2,
          "control": 0.1
        },
        "headerShot": {
          "heading": 0.75,
          "strength": 0.1,
          "awareness": 0.15
        },
        "footShot": {
          "shooting": 0.75,
          "control": 0.1,
          "awareness": 0.15
        },
        "block": {
          "pressing": 0.55,
          "awareness": 0.3,
          "strength": 0.15
        },
        "keeperLoose": {
          "goalkeeping": 0.6,
          "control": 0.25,
          "awareness": 0.15
        },
        "keeperClaim": {
          "goalkeeping": 0.65,
          "control": 0.25,
          "awareness": 0.1
        },
        "claim": {
          "control": 0.6,
          "awareness": 0.25,
          "strength": 0.15
        },
        "loose": {
          "control": 0.45,
          "awareness": 0.3,
          "strength": 0.25
        }
      },
      "variation": 14,
      "badRollChance": 0.025,
      "badRollCost": 24,
      "keeperBonus": 3,
      "arrivalCost": 60
    }
  }
};
