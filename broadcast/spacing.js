// Resolve short crossings in the recorded *visual* tracks, before pose smoothing
// and foot placement. Never use these positions for simulation or possession.
export function separate(tracks, ids, cut, hz, parts, keeper, hits, traps) {
  if (ids.length < 2) return;
  const last = tracks[ids[0]].length - 1;
  if (!Number.isInteger(cut) || cut<0 || cut>last+1) cut=last+1;
  const pad = Math.ceil(.62 * hz), guard = Math.max(12, Math.ceil(.14 * hz));
  const radius = .55, target = .61, step = Math.max(1, Math.round(hz / 3));
  const dist2 = (a, b) => (a[0]-b[0])**2 + (a[1]-b[1])**2;
  const ease = x => x*x*x*(10+x*(6*x-15));
  const pins = new Map(ids.map(n => [n, []]));
  for (const k of [...hits, ...traps])
    pins.get(k.id)?.push([(k.time-.53)*hz, (k.time+.53)*hz]);
  for (const p of parts) if (p.carry)
    pins.get(p.a.actor)?.push([p.st*hz-guard, p.end*hz+guard]);

  function avoid(a, b, first, near, end, lo, hi) {
    const A = tracks[a], B = tracks[b];
    const from = Math.max(lo+guard, first-pad), to = Math.min(hi-guard, end+pad);
    if (Math.min(first-from, to-end) < .24*hz) return;
    const left = Math.max(lo, near-Math.round(.1*hz));
    const right = Math.min(hi, near+Math.round(.1*hz));
    // Yield according to travel, keeping the goalkeeper and every contact fixed.
    const mobility = (n,T) => n===keeper || n%100===1 ||
      pins.get(n).some(([s,e]) => s<=to && e>=from) ? 0 : Math.sqrt(dist2(T[left],T[right]));
    let wa = mobility(a,A), wb = mobility(b,B);
    const total = wa+wb;
    if (total < .05) return;
    wa /= total; wb /= total;
    // A constant normal avoids flipping sides the instant the two paths cross.
    const dx = A[near][0]-B[near][0], dz = A[near][1]-B[near][1];
    const vx = A[right][0]-A[left][0]-B[right][0]+B[left][0];
    const vz = A[right][1]-A[left][1]-B[right][1]+B[left][1];
    const v = Math.hypot(vx,vz);
    if (v < .04) return;
    const sign = vx*dz-vz*dx < 0 ? -1 : 1;
    const x = -sign*vz/v, z = sign*vx/v, gap = target-dx*x-dz*z;
    // At the touchline, leave more of the detour to the player on the inside.
    const room = (p,x,z) => Math.max(0,Math.min(
      x>0 ? (105-p[0])/x : x<0 ? -p[0]/x : Infinity,
      z>0 ? (68-p[1])/z : z<0 ? -p[1]/z : Infinity
    ));
    if (wa && wb) {
      wa = Math.min(room(A[near],x,z)/gap, Math.max(wa,1-room(B[near],-x,-z)/gap));
      wb = 1-wa;
    }
    const offset = j => gap * ease(Math.min(1,(j-from)/(first-from),(to-j)/(to-end)));
    // Use a single amplitude for the whole manoeuvre. Clipping individual frames
    // would produce a visible change of speed. Preserve any existing faster runs.
    let scale = 1;
    for (const [P,w] of [[A,wa],[B,-wb]]) {
      if (!w) continue;
      let prev = 0;
      for (let j=from+1; j<=to; j++) {
        const r = offset(j)*w, dv = (r-prev)*hz;
        prev = r;
        // Do not send an in-bounds runner over the touchline.
        const dx=x*r, dz=z*r, px=P[j][0], pz=P[j][1];
        if (dx<0 && px+dx<0) scale=Math.min(scale,-px/dx);
        if (dz<0 && pz+dz<0) scale=Math.min(scale,-pz/dz);
        if (dx>0 && px+dx>105) scale=Math.min(scale,(105-px)/dx);
        if (dz>0 && pz+dz>68) scale=Math.min(scale,(68-pz)/dz);
        if (!dv) continue;
        const u = (P[j][0]-P[j-1][0])*hz, v = (P[j][1]-P[j-1][1])*hz;
        const c = (u*x+v*z)*dv, free = Math.max(0, 9.55**2-u*u-v*v);
        if (dv*dv+2*c > free)
          scale = Math.min(scale,(Math.sqrt(c*c+dv*dv*free)-c)/(dv*dv));
        scale = Math.min(scale, 1.95/Math.abs(dv));
      }
    }
    if (scale < .05) return;
    // A runner cannot start another dodge before this one has blended out.
    if (wa) pins.get(a).push([from,to]);
    if (wb) pins.get(b).push([from,to]);
    for (let j=from+1; j<to; j++) {
      const d = offset(j)*scale;
      if (wa) A[j] = [A[j][0]+x*d*wa, A[j][1]+z*d*wa];
      if (wb) B[j] = [B[j][0]-x*d*wb, B[j][1]-z*d*wb];
    }
  }

  // Conservative block bounds skip distant pairs. They include one full
  // avoidance margin since earlier pairs can already have moved a runner.
  for (const [lo,hi] of [[0,cut-1],[cut,last]]) {
    if (hi-lo < guard*2) continue;
    const bounds = ids.map(n => {
      const out = [], T = tracks[n];
      for (let i=lo; i<=hi; i+=step) {
        let x=Infinity, z=Infinity, X=-Infinity, Z=-Infinity;
        for (let j=i; j<=hi && j<i+step; j++) {
          const tx=T[j][0], tz=T[j][1];
          if (tx<x) x=tx; if (tx>X) X=tx;
          if (tz<z) z=tz; if (tz>Z) Z=tz;
        }
        out.push([x-target,z-target,X+target,Z+target]);
      }
      return out;
    });
    for (let i=0; i<ids.length-1; i++) for (let k=i+1; k<ids.length; k++) {
      const A=tracks[ids[i]], B=tracks[ids[k]];
      let j=lo;
      for (let m=0; m<bounds[i].length; m++) {
        const a=bounds[i][m], b=bounds[k][m];
        if (a[0]>b[2]+radius || b[0]>a[2]+radius || a[1]>b[3]+radius || b[1]>a[3]+radius) continue;
        const until=Math.min(hi+1,lo+(m+1)*step);
        j=Math.max(j,lo+m*step);
        while (j<until) {
          if (dist2(A[j],B[j])>=radius*radius) { j++; continue; }
          const first=j;
          let near=j;
          while (++j<=hi && dist2(A[j],B[j])<radius*radius)
            if (dist2(A[j],B[j])<dist2(A[near],B[near])) near=j;
          avoid(ids[i],ids[k],first,near,j-1,lo,hi);
          j+=pad; // one lateral move per crossing, including slow exits
        }
      }
    }
  }
}
