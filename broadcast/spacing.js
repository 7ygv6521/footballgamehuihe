// Resolve short crossings in the recorded *visual* tracks, before pose smoothing
// and foot placement. Never use these positions for simulation or possession.
export function separate(tracks, ids, cut, hz, parts, keeper, hits, traps, save = true) {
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

  // Short, overlapping encounters can start before the edit's first frame.
  // A lateral shoulder step may already be under way when that camera cuts in.
  function shoulder(a,b,j,lo,hi,first,end,flexible) {
    const A=tracks[a],B=tracks[b],f=Math.max(lo,j-5),t=Math.min(hi,j+5);
    const dx=A[j][0]-B[j][0],dz=A[j][1]-B[j][1];
    const vx=A[t][0]-A[f][0]-B[t][0]+B[f][0],vz=A[t][1]-A[f][1]-B[t][1]+B[f][1];
    const v=Math.hypot(vx,vz),d=Math.hypot(dx,dz);
    const dir=v>.015?[ -vz/v, vx/v ]: d>.001?[dx/d,dz/d]:[0,1];
    if(dir[0]*dx+dir[1]*dz<0){dir[0]*=-1;dir[1]*=-1}
    const want=.535-Math.abs(dx*dir[0]+dz*dir[1]);
    const reach=Math.floor((flexible?1.13:.78)*hz),signs=[];
    const front=Math.max(first,j-9),back=Math.max(j,end);
    for(const [id,T,sign] of [[a,A,1],[b,B,-1]]) {
      // A scheduled contact cannot move. Outside the contact window the
      // runner may yield, including a small lateral step by a standing player.
      const lastShot=parts.find(p=>p.shoot);
      if(save&&id===keeper&&j/hz>=lastShot.hit-.26&&j/hz<=lastShot.end+.4)continue;
      let l=front-reach,r=back+reach;
      if(save&&id===keeper&&j/hz<lastShot.hit-.26)r=Math.min(r,Math.floor((lastShot.hit-.26)*hz));
      for(const c of [...hits,...traps])if(c.id===id){
        if(c.time*hz<=j)l=Math.max(l,Math.ceil((c.time+.075)*hz));
        else r=Math.min(r,Math.floor((c.time-.075)*hz))
      }
      for(const p of parts)if(p.carry&&p.a.actor===id){
        if(p.st*hz<=j)l=Math.max(l,Math.ceil(p.end*hz)+4);
        else r=Math.min(r,Math.floor(p.st*hz)-4)
      }
      if(l>=j||r<=j)continue;
      const begin=Math.max(front,l+1),finish=Math.min(back,r-1);
      // In a sprint, a single frame at full speed should not preclude
      // yielding earlier. Integrate each segment's available lateral speed.
      if(flexible){
        const start=Math.max(lo,l),end=Math.min(hi,r);
        const distance=[0];
        let capacity=want;
        for(let k=start;k<=end;k++){
          const [x,z]=T[k];
          for(const [coord,shift,extent] of [[x,dir[0]*sign,105],[z,dir[1]*sign,68]]){
            if(Math.abs(shift)>.00001)capacity=Math.min(capacity,(shift>0?extent-coord:coord)/Math.abs(shift))
          }
          if(k===start)continue;
          const vx=(x-T[k-1][0])*hz,vz=(z-T[k-1][1])*hz;
          const projection=(vx*dir[0]+vz*dir[1])*sign*(k<=j?1:-1);
          const spare=Math.max(0,9.65**2-vx*vx-vz*vz);
          const limit=Math.sqrt(projection*projection+spare)-projection;
          distance.push(distance.at(-1)+Math.min(limit,2.16)/hz)
        }
        // Ease in distance-space. The ramp's peak derivative is 1.875.
        const up=distance[begin-start],down=distance.at(-1)-distance[finish-start];
        if(l>=lo)capacity=Math.min(capacity,up/1.88);
        if(r<=hi)capacity=Math.min(capacity,down/1.88);
        if(capacity>.01){
          const envelope=k=>{
            const at=distance[k-start];
            if(k<begin&&l>=lo)return sign*ease(at/up);
            if(k>finish&&r<=hi)return sign*ease((distance.at(-1)-at)/down);
            return sign
          };
          signs.push({T,start,end,envelope,capacity})
        }
        continue
      }
      const envelope=k=>sign*ease(k<begin?(k-l)/(begin-l):k>finish?(r-k)/(r-finish):1);
      const start=Math.max(lo,l),end=Math.min(hi,r);
      let capacity=want,prev=envelope(start);
      for(let k=start;k<=end;k++){
        const w=envelope(k),dv=(w-prev)*hz;
        prev=w;
        const px=T[k][0],pz=T[k][1];
        if(px<.6||px>104.4||pz<.6||pz>67.4)capacity=Math.min(capacity,Math.max(0,Math.min(px,105-px,pz,68-pz)));
        if(k===start||Math.abs(dv)<.00001)continue;
        const ux=(px-T[k-1][0])*hz,uz=(pz-T[k-1][1])*hz;
        const c=(ux*dir[0]+uz*dir[1])*dv,spare=Math.max(0,9.65**2-ux*ux-uz*uz);
        capacity=Math.min(capacity,2.3/Math.abs(dv),(Math.sqrt(c*c+dv*dv*spare)-c)/(dv*dv))
      }
      if(capacity>.01)signs.push({T,start,end,envelope,capacity})
    }
    const sum=signs.reduce((s,q)=>s+q.capacity,0);
    for(const {T,start,end,envelope,capacity} of signs){
      const portion=capacity*Math.min(1,want/sum);
      for(let k=start;k<=end;k++){
        const w=portion*envelope(k);
        T[k]=[T[k][0]+dir[0]*w,T[k][1]+dir[1]*w]
      }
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
    for(let pass=0;pass<4;pass++)for (let i=0; i<ids.length-1; i++) for (let k=i+1; k<ids.length; k++) {
      const A=tracks[ids[i]], B=tracks[ids[k]];
      let j=lo;
      for (let m=0; m<bounds[i].length; m++) {
        const a=bounds[i][m], b=bounds[k][m];
        if (a[0]>b[2]+radius || b[0]>a[2]+radius || a[1]>b[3]+radius || b[1]>a[3]+radius) continue;
        const until=Math.min(hi+1,lo+(m+1)*step);
        j=Math.max(j,lo+m*step);
        while (j<until) {
          const threshold=pass===3?.409:pass?.433:radius;
          if (dist2(A[j],B[j])>=threshold*threshold) { j++; continue; }
          const first=j;
          let near=j;
          while (++j<=hi && dist2(A[j],B[j])<threshold*threshold)
            if (dist2(A[j],B[j])<dist2(A[near],B[near])) near=j;
          if(pass)shoulder(ids[i],ids[k],near,lo,hi,first,j-1,pass===3);
          else avoid(ids[i],ids[k],first,near,j-1,lo,hi);
          j+=pass?Math.floor(.13*hz):pad; // keep short, successive encounters in view
        }
      }
    }
  }
}
