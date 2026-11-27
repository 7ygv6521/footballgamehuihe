// One shared active-action budget per scoring round. Eligible defensive
// responses happen inside the active action without consuming another slot.
export const NORMAL_ACTIONS_PER_ROUND=3;
export const isLastNormalSlot=actionsCompleted=>actionsCompleted>=NORMAL_ACTIONS_PER_ROUND-1;
