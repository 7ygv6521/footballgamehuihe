// Presentation-only cue. Eligibility uses the situation before the result;
// the verdict is never used to decide whether a moment looks important.
export function tensionKind(event) {
  if (!event || event.v434Preparation) return null;
  if (event.type === 'shoot' && event.start) {
    const distance = event.side === 0 ? 116.052631578947 - event.start.x : event.start.x;
    return distance <= 28 && Math.abs(event.start.y - 40.1818181818182) <= 23 ? 'shot' : null;
  }
  if (event.type === 'carry' && event.contact?.challenger && event.result?.contactOccurred) {
    const progress = event.side === 0 ? event.start.x : 116.052631578947 - event.start.x;
    return progress >= 58.0263157894737 ? 'dribble' : null;
  }
  return null;
}

export function tensionPlaybackRate(event) {
  const kind = tensionKind(event);
  if (kind === 'shot' && event.elapsed < event.releaseTime) return 0.36;
  // The route and contact have already been settled. Use one visible clock for
  // the ball and every participant, so slowing a pass cannot desync a save or
  // interception from the exact contact point.
  if (event.type === 'pass' && event.elapsed >= event.releaseTime && event.elapsed < event.impactTime) {
    if (event.routeKind === 'ground' || event.routeKind === 'through') return 0.82;
    if (event.routeKind === 'clearance') return 0.94;
    return 0.90;
  }
  if (event.type === 'shoot' && event.elapsed >= event.releaseTime && event.elapsed < event.impactTime)
    return kind === 'shot' ? 0.70 : 0.84;
  if (kind === 'dribble' && event.elapsed < event.impactTime &&
      event.impactTime - event.elapsed < 0.24) return 0.72;
  return 1;
}
