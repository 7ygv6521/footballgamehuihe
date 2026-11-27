// Current effective rules only; historical report URLs are not runtime data.
export const RECORD_CONTRACT={
  "v4Mechanics": {
    "aerialUsesTwoSlots": true,
    "aerialMayUseSameSideSlots": true,
    "maxCoordinationBonus": 6,
    "keeperBallMode": "feet",
    "rulesAndStageAnimationsExcluded": false
  },
  "attributeScale": {
    "min": 1,
    "max": 10,
    "labels": {
      "running": "无球跑动",
      "carrying": "带球速度",
      "stamina": "体能",
      "passing": "传球",
      "control": "停球",
      "dribbling": "盘带",
      "shooting": "射门",
      "pressing": "抢断",
      "strength": "身体",
      "awareness": "意识",
      "heading": "头球",
      "goalkeeping": "守门"
    }
  },
  "movementPolicy": {
    "bothModes": "2–3或3–4格（V4.49预览）",
    "diagonalIsOneStep": true,
    "maxSteps": 3,
    "individualSpeed": true,
    "randomOncePerAction": true
  },
  "possessionPolicy": {
    "tackleTriggers": [
      "chosen-dribble-route-adjacent-or-occupied",
      "chosen-stationary-control-adjacent"
    ],
    "avoidTwoDefenderProtection": true,
    "looseOnlyInEmptyCell": true,
    "occupiedGroundCellImmediateControl": true,
    "nextActionUsesNormalSlot": true
  },
  "contactPolicy": {
    "flight": "physical reach, arrival, height and one ability verdict",
    "landing": "occupied settled ground cell controls automatically",
    "decisionUsesSameReach": true,
    "repeatMovementPenalty": true
  },
  "keeperReturnPolicy": {
    "independentResponseSlots": true,
    "activeSaveOrClaimPriority": true,
    "carrierReturnsAfterPassRelease": true,
    "individualSpeedAndAllowance": true
  },
  "teamMovementPolicy": {
    "ordinaryPlayerCap": 1,
    "ballResponseCap": 6,
    "evaluateBothTeams": true,
    "wholeActionTime": false,
    "extendsAction": false,
    "legalPathsAndPersonalAllowance": true,
    "contestCaps": {
      "dribble": 1,
      "protect": 2,
      "looseTotal": 4,
      "loosePerSide": 2
    },
    "executionUnits": "grid steps",
    "presentationOnly": true
  },
  "pitchZones": {
    "penaltyArea": {
      "widthCells": 5,
      "depthCells": 3,
      "rows": [
        3,
        7
      ],
      "leftCols": [
        1,
        3
      ],
      "rightCols": [
        13,
        15
      ],
      "boundariesIncluded": true
    },
    "goalArea": {
      "widthCells": 3,
      "depthCells": 1,
      "rows": [
        4,
        6
      ],
      "leftCols": [
        1,
        1
      ],
      "rightCols": [
        15,
        15
      ]
    },
    "penaltySpots": [
      {
        "x": 11,
        "y": 34
      },
      {
        "x": 94,
        "y": 34
      }
    ],
    "goal": {
      "width": 7.32,
      "height": 2.44
    }
  },
  "shotAccuracyPolicy": {
    "preserveOnTargetChance": true,
    "missSplit": "wide or high using original failed roll",
    "sameThreeDimensionalRouteForContactsAndRendering": true,
    "penaltyRulesAdded": true
  },
  "teamDutyPolicy": {
    "separateAttackAndDefence": true,
    "eachPlayerOwnResponsibility": true,
    "holdIsValid": true,
    "taskPersistenceActions": 2,
    "ordinaryMovementCap": null,
    "originalTackleEntrancesPreserved": true,
    "probabilitiesRetuned": false
  },
  "foundationPolicy": {
    "sharedTackleModel": true,
    "ordinaryMovementFatigue": true,
    "penaltyTimingProtected": true,
    "vectorDeflections": true,
    "possessionChoiceOptimisation": false,
    "personalPreferencesPreserved": true,
    "normalActionsPerRound": 3
  },
  "passTargetPolicy": {
    "version": "v421-current-receiver",
    "refreshAtActionStart": true,
    "reuseOriginalDecisionDraws": true,
    "feetBindCurrentReceiver": true,
    "spaceTargetPreserved": true,
    "flightNotRetargeted": true,
    "executionErrorPreserved": true
  },
  "hardPossessionPolicy": {
    "version": "v422",
    "keeperHeldActions": [
      "pass"
    ],
    "keeperHeldGridMovement": false,
    "keeperCatchAndReturnPreserved": true,
    "judgeAfterActualControl": true,
    "neutralOrdinaryDutiesBeforeLooseControl": false,
    "clearOldPossessionIntent": true,
    "latePickupStopsOldCarryovers": true,
    "noExtraMovementBudget": true,
    "noExtraActionSlot": true,
    "loosePositioningWithoutPredictedWinner": true
  },
  "deliveryPolicy": {
    "version": "v423",
    "looseControlStays": true,
    "looseSettleSeconds": 0.08,
    "normalLobBothActionSlots": true,
    "midflightHeightGate": true,
    "landingContestPreserved": true,
    "executionErrorPreserved": true,
    "abilitiesOnlyExecute": true
  },
  "buildUpPolicy": {
    "version": "v425",
    "safety": {
      "ownLineCells": 8,
      "opponentRadius": 3,
      "closerCost": 1.2,
      "fartherBonus": 0.15,
      "pressureRelief": 3,
      "outletRelief": 2,
      "pathCosts": {
        "back": 8,
        "middle": 4,
        "front": 0
      },
      "stagnationCost": 8,
      "stagnationWindow": 3
    },
    "purpose": {
      "continuityBonus": 9,
      "maxAge": 4,
      "ballShift": 28,
      "connectionAhead": 21,
      "leaveThreatCost": 180
    },
    "ownGoalReference": "goal centre Euclidean distance; own end-line within 8 cells, opponent within 3 cells",
    "continuity": "purpose retained; destination regenerated; phase changes reset",
    "abilitiesAffectIntent": false
  },
  "actionIntentPolicy": {
    "keeperPressure": {
      "pressureRadius": 1,
      "clearanceProbability": 0.95
    },
    "dribbleDefence": "front/side mandatory; rear willingness reduced before route selection; success unchanged",
    "routeAndOutletRisk": {
      "nominalBallSpeed": 22,
      "nominalRunSpeed": 6,
      "reaction": 0.25,
      "maxReach": 6,
      "transitCosts": {
        "back": 12,
        "middle": 9,
        "front": 5
      },
      "noExitCosts": {
        "back": 16,
        "middle": 12,
        "front": 4
      },
      "pressureExitCost": 3
    },
    "longBackpass": {
      "freeRetreat": 14,
      "costPerMetre": {
        "back": 0.15,
        "middle": 0.35,
        "front": 0.65
      },
      "maxReduction": 0.6,
      "pressureMinimum": 2,
      "shortOutletMax": 21,
      "riskLimit": 0.65,
      "switchWidth": 21,
      "forwardProgress": 7,
      "escapeReduction": 0.25,
      "newOutletReduction": 0.3,
      "switchReduction": 0.2,
      "lateLeadReduction": 0.2
    },
    "dynamicDefence": {
      "lineBehindBall": 14,
      "lineMax": 52.5,
      "ballShift": 0.35,
      "coverageRadius": 11,
      "homeLateralWeight": 0.12,
      "maxEmergencyReplacements": 1,
      "emergencyRadius": 35,
      "switchGuardWeight": 0.65
    },
    "abilitiesAffectIntent": false
  },
  "decisionExecutionContract": {
    "version": "v434",
    "decisionUnit": "one normal action slot",
    "slotsPerScoringRound": 3,
    "normalActions": 240,
    "intentInputs": [
      "geometry",
      "region",
      "role-tendency",
      "preferences",
      "coach",
      "chemistry"
    ],
    "abilityOnlyExecution": true,
    "gridBudgetIndependentOfAnimationTime": true,
    "boundedExecutionSolver": true,
    "executionFailureDoesNotReassign": true,
    "taskHistoryIsNextSlotReference": true
  },
  "offballRunOpportunityPolicy": {
    "ordinaryIndependentRunCostsAdditionalSharedSlot": true,
    "maximumPaidRunnersPerBallEvent": 1,
    "skillPlayerNumbersBothTeams": [7,9,10],
    "maximumExtraRunsPerSkilledPlayerPerScoringRound": 1,
    "maximumSkilledRunnersPerSidePerEvent": 1,
    "ballReceptionAndLegalDefensiveResponsesUseExistingEvent": true,
    "precomputedHighlightsMustRespectRunBudget": true
  },
  "phasePolicy": {
    "rounds": 80,
    "keeper_hold": 2,
    "direct_free": 4,
    "indirect_free": 4,
    "goal_kick": 4,
    "throw_in": 1,
    "rearAttemptMultiplier": 0.25,
    "preparationConsumesNormalRounds": false,
    "preparationUsesNormalActionSlots": false,
    "corner": "instant-legal-setup",
    "neighbourhood": "eight including diagonals; direct reaction with no extra grid movement",
    "rear": "athlete rear sector reduces willingness only"
  },
  "passReceptionPolicy": {
    "directedFlight": "opponents intercept only in their actual occupied cell; intended teammate receives at destination",
    "opponentInterception": "same actual occupied grid only, including normal arrival; adjacent cells excluded",
    "inaccurateLanding": "same-cell interception; nearby recovery only once uncontrolled",
    "uncontrolled": "both sides may contest after a real failed control, deflection or loose ball",
    "settledOccupiedCell": "automatic control preserved",
    "extraMovement": 0,
    "abilitiesAffectEligibility": false
  },
  "activeTacklePolicy": {
    "limit": 1,
    "unit": "scoring-round",
    "sharedNormalSlots": 3,
    "successAndFailureConsume": true,
    "passiveInterceptionConsumes": false,
    "looseContestConsumes": false
  },
  "tackleBallPolicy": {
    "conditionalOn": "legal successful tackle",
    "control": 0.4,
    "rebound": 0.6,
    "directions": 8,
    "steps": 1,
    "occupiedLanding": "occupant controls immediately",
    "emptyLanding": "loose; next normal action may contest"
  },
  "ballControlPolicy": {
    "requiresActualReach": true,
    "freeGridSteps": 0,
    "remoteAbsorption": false,
    "collectionUsesExistingAllowance": true
  },
  "executionTuningPolicy": {
    "unit": "percentage points applied to existing ability/situation execution; zero unchanged",
    "pass": "accuracy before actual range, interception and reception; long>=28m or deliberate long clearance",
    "intentUnaffected": true
  },
  "behaviourTuningPolicy": {
    "levels": {
      "always": 1,
      "veryLikely": 0.96,
      "likely": 0.85
    },
    "boxClearance": "all holders in own box, with adjacent active-tackle-eligible outfield opponent",
    "default": "per-rule: own-box clearance100, other rules96 or85",
    "takesEffect": "next scoring round; pre-match immediate"
  }
};
