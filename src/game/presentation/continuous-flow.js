// Playback scheduling only. The next action is still decided and settled from
// the committed result of the previous action, once per normal action slot.
export function playbackPause(event, pendingRestart) {
  if (event?.result?.outcome === 'goal') return 1;
  if (pendingRestart || event?.rules?.verdict && event.rules.verdict.kind !== 'goal') return .55;
  if (event?.v434Preparation) return .15;
  return 0;
}
