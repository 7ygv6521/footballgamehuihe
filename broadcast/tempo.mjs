// Read displacement, never animation labels or nominal movement flags.
export function tempo(c){
 const out={},facts=[];
 const add=(k,n=1)=>out[k]=(out[k]||0)+n;
 for(const [i,a] of c.events.entries()){
  const b=c.events[i+1],x=a.a;
  if(!b||a.hard||b.hard||a.prep||b.prep||x.stoppage||a.goal||!(a.pass||a.run)||!(b.pass||b.run||b.shot)||!x.next||x.next!==b.carrier||x.next%100===1||!['complete','kept'].includes(x.outcome)||b.a.restart||c.events[i-1]?.prep)continue;
  const t=a.end,n=x.next,cache=new Map();
  function f(d){if(!cache.has(d))cache.set(d,c.sample(t+d).p);return cache.get(d)}
  function pace(id,u,v){const p=f(u)[id],q=f(v)[id];return Math.hypot(p.x-q.x,p.z-q.z)/(v-u)}
  const ids=a.ids.filter(id=>id%100!==1&&id!==n&&id!==a.carrier&&id!==b.a.next&&b.ids.includes(id));
  const moving=(u,v)=>ids.filter(id=>pace(id,u,v)>1).length;
  const left=-a.span*.55,right=b.span*.45;
  const before=moving(left,left+.08),at=moving(-.05,.05),after=moving(right,right+.08);
  const key=a.run?(b.run?'cc':b.pass?'cp':'cs'):(b.run?'pc':b.pass?'pp':'ps');
  add('joins');add(key);add(key+'Before',before);add(key+'During',at);add(key+'After',after);
  if(at<3)add('quiet');
  if(key==='pp'&&b.kick-t<.3)add('fastPass');
  if(key==='cc'&&pace(n,left,left+.08)>3&&pace(n,right,right+.08)>3){
   add('through');
   const p=a.paths[n],q=b.paths[n],angle=(p,q)=>Math.atan2(q[0]-p[0],q[1]-p[1]);
   const turn=Math.acos(Math.cos(angle(p[18],p[24])-angle(q[0],q[6])));
   if(turn<Math.PI/3){
     add("forward");
     if((pace(n,-.1,0)<1||pace(n,0,.1)<1)&&typeof process!=='undefined'&&process.env.PASS==='diagnose')
       console.log('BRAKE',x.actor,x.round,a.index,b.index,JSON.stringify({turn,strides:[a.span,b.span],pace:[pace(n,-.24,-.1),pace(n,-.1,0),pace(n,0,.1),pace(n,.1,.24)],points:[p.slice(-5),q.slice(0,5)],results:[x.outcome,b.a.outcome],previous:a.a.start,after:b.a.target}));
   }
   if(pace(n,-.1,0)<1||pace(n,0,.1)<1){add('stutter');add(turn<Math.PI/3?'forwardBrake':turn>Math.PI/2?'pivotBrake':'cutBrake')}
   if(pace(n,-.1,0)<1&&pace(n,0,.1)<1)add('stopped');
  }
  if((a.index===26||a.index===99||a.index===243)&&a.a.round)facts.push([a.index,key,n,+t.toFixed(3),before,at,after,+pace(n,-.1,0).toFixed(2),+pace(n,0,.1).toFixed(2)]);
 }
 return {out,facts}
}