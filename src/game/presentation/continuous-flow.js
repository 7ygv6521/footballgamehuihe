// Playback scheduling only. The next action is still decided and settled from
// the committed result of the previous action, once per normal action slot.
export function playbackPause(event, pendingRestart) {
  if (event?.result?.outcome === 'goal') return 1;
  if (event?.v434Preparation) {
    if (!pendingRestart) return .10;
    const kind = pendingRestart.kind;
    if (kind === 'penalty' || kind === 'corner') return .34;
    if (kind === 'direct_free') {
      const goalX = pendingRestart.side === 0 ? 116.052631578947 : 0;
      if (Math.abs(goalX - (pendingRestart.point?.x ?? 58)) <= 32) return .32;
    }
    return .12;
  }
  if (pendingRestart || event?.rules?.verdict && event.rules.verdict.kind !== 'goal') return .58;
  return 0;
}
