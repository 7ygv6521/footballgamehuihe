// Review-only anchoring. Match cells and ownership are never written here.
const PITCH={width:105,height:68,columns:19,rows:11};
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
const cell=(col,row)=>({x:(col+.5)*PITCH.width/PITCH.columns,y:(row+.5)*PITCH.height/PITCH.rows});
const candidates=p=>{
 const options=[];
 for(let row=0;row<PITCH.rows;row++)for(let col=0;col<PITCH.columns;col++){
  const point=cell(col,row);options.push({key:`${col},${row}`,point,distance:(p.x-point.x)**2+(p.y-point.y)**2});
 }
 return options.sort((a,b)=>a.distance-b.distance);
};
const people=s=>s.legacy?(s.actors||[]).map((p,i)=>[`actor${i}`,p]):[['actor',s.actor],['defender',s.defender],...(s.extras||[]).map((p,i)=>[`extra${i}`,p.point])].filter(([,p])=>p);
const controlledRole=(s,action,outcome,endpoint)=>{
 if(!s.legacy)return {actor:'actor',defender:'defender',receiver:'extra0'}[s.ballOwner]||null;
 if(action==='carry'||action==='receive'||action==='press')return 'actor0';
 if(action==='pass')return endpoint==='start'?'actor0':outcome==='kept'?'actor1':outcome==='intercepted'?'actor2':null;
 if(action==='shoot')return endpoint==='start'?'actor0':outcome==='saved'?'actor1':null;
 if(action==='tackle')return endpoint==='start'?'actor0':outcome==='kept'?'actor1':outcome==='miss'?'actor0':null;
 return endpoint==='start'||outcome==='kept'?'actor0':null;
};
const looseEndpoint=(s,action,outcome,endpoint)=>s.ballOwner==='loose'||s.legacy&&(action==='tackle'&&outcome==='loose'&&endpoint==='end'||action==='pass'&&outcome==='misplaced'&&endpoint==='end');
const add=(p,d)=>p?{...p,x:p.x+d.x,y:p.y+d.y}:p;
const interpolate=(a,b,q)=>({x:a.x+(b.x-a.x)*smooth(q),y:a.y+(b.y-a.y)*smooth(q)});
const zero={x:0,y:0};

function endpointPlan(s,action,outcome,endpoint){
 const used=new Set(),deltas={};
 for(const [id,p] of people(s)){
  const selected=candidates(p).find(item=>!used.has(item.key));
  used.add(selected.key);deltas[id]={x:selected.point.x-p.x,y:selected.point.y-p.y};
 }
 let ball=zero;
 if(s.ball){
  const owner=controlledRole(s,action,outcome,endpoint);
  if(owner&&deltas[owner])ball=deltas[owner];
  else if(looseEndpoint(s,action,outcome,endpoint)){
   const selected=candidates(s.ball).find(item=>!used.has(item.key));
   ball={x:selected.point.x-s.ball.x,y:selected.point.y-s.ball.y};
  }
 }
 return {people:deltas,ball};
}

export function createGridEndpointPlan(sampler,action,outcome){
 const start=endpointPlan(sampler(0),action,outcome,'start'),end=endpointPlan(sampler(1),action,outcome,'end');
 return {start,end};
}

export function anchorGridEndpoints(sample,plan,q){
 const s={...sample},correction=id=>interpolate(plan.start.people[id]||plan.end.people[id]||zero,plan.end.people[id]||plan.start.people[id]||zero,q),ballCorrection=interpolate(plan.start.ball,plan.end.ball,q);
 if(s.legacy)s.actors=(s.actors||[]).map((a,i)=>add(a,correction(`actor${i}`)));
 else{
  if(s.actor)s.actor=add(s.actor,correction('actor'));
  if(s.defender)s.defender=add(s.defender,correction('defender'));
  if(s.extras)s.extras=s.extras.map((a,i)=>({...a,point:add(a.point,correction(`extra${i}`))}));
 }
 if(s.ball)s.ball=add(s.ball,ballCorrection);
 if(s.kickCue)s.kickCue={...s.kickCue,point:add(s.kickCue.point,ballCorrection)};
 if(s.slideTrail)s.slideTrail={...s.slideTrail,point:add(s.slideTrail.point,correction('defender'))};
 if(s.keeperMotion?.target)s.keeperMotion={...s.keeperMotion,target:add(s.keeperMotion.target,ballCorrection)};
 return s;
}

export function isGridCenter(p,tolerance=1e-7){
 if(!p)return false;
 const x=p.x*PITCH.columns/PITCH.width-.5,y=p.y*PITCH.rows/PITCH.height-.5;
 return Math.abs(x-Math.round(x))<tolerance&&Math.abs(y-Math.round(y))<tolerance;
}
