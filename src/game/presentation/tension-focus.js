// Presentation-only cue. Ordinary duels stay fluid at natural speed;
// full tension slowdown/closeup is reserved for special/ultimate scenes.
export function tensionKind(event) {
  if (!event || event.v434Preparation) return null;
  if (event.highlight?.manga || (event.trace?.spectacles || []).some(s => s.id?.startsWith('S'))) return 'special';
  return null;
}

export function tensionPlaybackRate(event) {
  if (!event || event.v434Preparation) return 1;
  if (tensionKind(event) === 'special') return 0.65;
  if (event.type === 'pass' && event.elapsed >= event.releaseTime && event.elapsed < event.impactTime) {
    return 0.94;
  }
  return 1;
}
