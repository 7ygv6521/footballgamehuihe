// Normalized visual weight. A short touch only has time for a partial glance.
export function controlScanWeight(elapsed, available = .52) {
 const length = Math.min(.52, available);
 if (!(elapsed > 0 && elapsed < length)) return 0;
 const smooth = value => { const x = Math.max(0, Math.min(1, value)); return x*x*(3-2*x); };
 return smooth(elapsed/.18)*smooth((length-elapsed)/.20);
}
