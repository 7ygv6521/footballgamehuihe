// Run the production timeline and camera on *all* the selected attempts.
// Three.js projection and bone transforms run natively, only texture painting is stubbed.
import * as T from 'three';
import {readFileSync,existsSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {reversed} from './reverse-record.mjs';
import {outcome} from './sequences.mjs';
const {abs,hypot,max,min}=Math;
const V=(...v)=>new T.Vector3(...v);
globalThis.document={createElement:()=>({getContext:()=>new Proxy({},{get:()=>()=>{}})})};
export async function evaluate(dir,records){
 const root=pathToFileURL(resolve(dir)+'/');
 const {compile,clamp,mix,smooth,matchAngle}=await import(new URL('timeline.js',root));
 const {player}=await import(new URL('players.js',root));
 const body=new Map(),scene=new T.Scene();
 const get=id=>{if(!body.has(id))body.set(id,player(id,scene));return body.get(id)};
 const main=readFileSync(new URL('main.js',root),'utf8');
 const mod=main.includes("from './camera.js'")?await import(new URL('camera.js',root)):null;
 const raw=mod?null:Function('V','cam','sun','track','clamp','mix','smooth',main.slice(main.indexOf('function rail('),main.indexOf('// Depth-aware'))+';return frame');
 const totals={},cases={},details=[];
 for(const r of records){
  const a=r.list.find(e=>e.index===r.shot),q={},bad=(name,v=1)=>{q[name]=(q[name]||0)+v};
  const peak=(k,v)=>{q[k]=max(q[k]||0,+v.toFixed(3))};
  const result=outcome(a);
  try{
   const clip=compile(r),{ids,hero,hits,traps,goalTime:finish,shotTime:kick,keeper,sample,chapters}=clip;
   if(clip.header){
    const other=compile(reversed(r));
    const change=max(abs(other.shotTime-kick),abs(other.goalTime-finish));
    peak('maxDirectionDelta',change);
    if(change>.001){bad('directionTime');details.push([a.index,'mirror',kick,other.shotTime,finish,other.goalTime])}
   }
   const shooting=sample(kick).p[hero];
   if(clip.goal){
    const b=sample(finish).ball;
    if(abs(b[0]-105)>.01||abs(b[2]-34)>3.49||b[1]>2.27)bad('wideGoal');
    if(a.scoreAfter[a.side]===a.score[a.side]&&chapters.some(c=>c.index===1))bad('ownCelebration')
   }
   if(clip.hero!==a.actor||clip.goal!==(result==='goal')||
      (clip.result??(clip.goal?'goal':'caught'))!==result)bad('wrong');
   if(clip.chapters.some(c=>c.index===5)!==(a.index!==r.end))bad('reset');
   if(!clip.goal&&result!=='caught'&&sample(finish+.15).p[keeper].hold>.75)bad('fakeCatch');
   if(a.actual===false&&hits.some(h=>h.time===kick))bad('phantom');
   if(a.actual===true&&!hits.some(h=>h.header))bad('wrongLimb');
   if(!ids.every(n=>sample(.01).p[n]))bad('roster');
   const cam=new T.PerspectiveCamera(24,16/9,.065,240),sun={target:{position:V()},position:V()},track=[];
   clip.offset=(105-shooting.x>10&&abs(shooting.z-clip.goalPoint[2])<1)?-5:5;
   clip.sun=V(30,41,17);
   for(let i=0;i<=Math.ceil(clip.stop*60)+3;i++){
    const b=sample(i/60).ball;track.push([b[0],b[2]])
   }
   if(mod)mod.plan(clip,track);
   const frame=mod?f=>mod.frame(f,cam,sun,track):raw(V,cam,sun,track,clamp,mix,smooth);
   let close=null;
   const pair=new Set();
   for(const ch of chapters){
    let last=null,oldVel=null;
    for(let j=0;j<=(ch.to-ch.from)*30;j++){
     const t=ch.from+j/30,f=sample(t);
     f.index=ch.index;frame(f);
     const b=V(...f.ball).project(cam);
     if(ch.index===5&&j===0&&hypot(f.ball[0]-52.5,f.ball[2]-34)>.15)bad('kickoffBall');
     if(ch.index===5&&j===0&&hypot(f.p[f.focus].x-52.5,f.p[f.focus].z-34)>1)bad('kickoffActor');
     if(!Number.isFinite(b.x+b.y+b.z+cam.fov))throw Error('invalid projection');
     if(ch.index>=2&&ch.index<=4){
      peak('maxLens',cam.fov);
      if(cam.fov>72)bad('wide');
      const c=cam.position,v=V(...f.ball).sub(c),stop=1-.11/v.length();
      for(const z of [30.34,37.66]){
       const frac=clamp(((105-c.x)*v.x+(z-c.z)*v.z)/max(.001,v.x*v.x+v.z*v.z),0,stop);
       if(c.y+frac*v.y<2.5&&hypot(c.x+frac*v.x-105,c.z+frac*v.z-z)<.064){bad('post');if(q.post===1)details.push([a.index,'post',ch.index,t-finish,f.ball])}
      }
     }
     if(ch.index!==1){
      if(abs(b.x)>1||abs(b.y)>1||abs(b.z)>1)bad('off'+ch.index);
      if(abs(b.x)>.95||abs(b.y)>.93||abs(b.z)>1)bad('edge'+ch.index);
      if(t>=kick-.1&&t<=finish&&ch.index===2){
       const gp=V(105,1.22,34).project(cam);
       if(abs(gp.x)>1||abs(gp.y)>1)bad('noGoal')
      }
     }else{
      const s=f.p[hero],head=V(s.x,1.87,s.z).project(cam);
      if(abs(head.x)>.94||abs(head.y)>.94)bad('head')
     }
     if(ch.index===0||ch.index===5){
      if(last){const delta=abs(cam.fov-last.lens);peak('maxZoom',delta);if(delta>1.2)bad('zoom')}
      f.lens=cam.fov;
      peak('maxLive',cam.fov);if(cam.fov>60)bad('liveWide');
      const p=f.p[f.focus],focal=V(p.x,1,p.z).project(cam);
      if(abs(focal.x)>.96||abs(focal.y)>.94)bad('focus');
      if(last){
       const speed=30*hypot(...f.ball.map((v,i)=>v-last.ball[i]));
       peak('maxBall',speed);if(speed>35){if(!q.ballFast)details.push([a.index,'flight',ch.index,+t.toFixed(3),+speed.toFixed(2),+kick.toFixed(3)]);bad('ballFast')}
       for(const n of ids){
        const d=30*hypot(f.p[n].x-last.p[n].x,f.p[n].z-last.p[n].z);
        if(!Number.isFinite(d))throw Error('invalid pose '+n);
        peak('maxRun',d);
        if(d>10){if(!q.runFast)details.push([a.index,'speed',ch.index,n,+t.toFixed(3),+d.toFixed(2)]);bad('runFast')}
       }
      }
      if(t<=finish){
       for(let u=0;u<ids.length;u++)for(let v=0;v<u;v++){
        const n=ids[u],m=ids[v],p=f.p[n],o=f.p[m];
        const dx=p.x-o.x,dz=p.z-o.z;
        if(dx*dx+dz*dz<.36*.36){
         pair.add(n+'-'+m);
         if(!close||close[0]>hypot(dx,dz))close=[+hypot(dx,dz).toFixed(3),n,m,+t.toFixed(3)];
         bad('overlap');
         if(dx*dx+dz*dz<.16*.16)bad('crossing')
        }
       }
      }
      last=f;
     }
     bad('frames')
    }
   }
   if(pair.size)bad('pairs',pair.size);
   if(close){
    const [d,n,m,t]=close;
    const f=sample(t),info=n=>[n,+(f.p[n].speed).toFixed(2),n===keeper?'keeper':f.p[n].hit?'hit':f.p[n].trap?'trap':f.p[n].dribble>.01?'drib':''];
    details.push([a.index,'overlap',d,t,info(n),info(m)])
   }
   for(const h of [...hits,...traps]){
    const f=sample(h.time),actor=get(h.id);actor.pose(f.p[h.id],h.time);actor.root.updateMatrixWorld(true);
    if(h.header){
     const brow=actor.head.localToWorld(V(0,.14,.096));
     const gap=brow.distanceTo(V(...f.ball));bad('headers');
     if(!(gap>.045&&gap<.205)){bad('forehead');details.push([a.index,'head',h.id,+gap.toFixed(3)])}
     continue
    }
    const leg=actor.legs.find(l=>l.side===(h.side||-1));
    const dist=leg.foot.localToWorld(V(0,-.024,.061)).distanceTo(V(...f.ball));
    if(!(dist>.17&&dist<.30)){bad('boot');details.push([a.index,'boot',h.id,+dist.toFixed(3)])}
    bad('contacts');
    const gap=hypot(...sample(h.time-.00001).ball.map((x,i)=>x-sample(h.time+.00001).ball[i]));
    if(gap>.01)bad('snap')
   }
   if(result==='parried'){
    if(!(clip.parry>kick&&clip.parry<finish))bad('noParry');
    else{
     const f=sample(clip.parry),k=get(keeper);k.pose(f.p[keeper],clip.parry);k.root.updateMatrixWorld(true);
     const gap=min(...k.arms.map(a=>a.hand.localToWorld(V(0,-.083,0)).distanceTo(V(...f.ball))));
     if(gap>.215||!Number.isFinite(gap))bad('badGlove')
    }
   }
   const frames=chapters.filter(ch=>[0,2,3,4].includes(ch.index));
   for(const ch of frames)for(const dest of frames){
    const clock=matchAngle(clip,ch.start+(kick-ch.from)/ch.rate,dest),g=clip.moment(clock);
    if(abs(g.t-kick)>.00001||g.index!==dest.index)bad('sync')
   }
   bad('rendered');
  }catch(e){bad('error');details.push([a.index,'error',String(e.stack).slice(0,155)])}
  for(const [k,v] of Object.entries(q)){
   if(k.startsWith('max')){totals[k]=max(totals[k]||0,v);continue}
   totals[k]=(totals[k]||0)+v;
   if(!['frames','rendered','contacts'].includes(k))(cases[k]??=[]).push(a.index)
  }
 }
 return {totals,cases,details}
}
