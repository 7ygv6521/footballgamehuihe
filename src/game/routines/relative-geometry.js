import {PITCH_CW as CW,PITCH_CH as CH,PITCH_COLS as COLS,PITCH_ROWS as ROWS} from '../config/pitch.default.js';
import {reachableGridPaths} from '../grid-path.js';
import {geometryLine} from '../decision-model.js';
import {shotGridCell} from '../config/shot-grid.default.js';
import {laneInfluence} from '../coach-influence.js';
export const cell=p=>({col:Math.max(0,Math.min(COLS-1,Math.floor(p.x/CW))),row:Math.max(0,Math.min(ROWS-1,Math.floor(p.y/CH)))}),point=c=>({x:(c.col+.5)*CW,y:(c.row+.5)*CH}),key=p=>{const c=cell(p);return c.col+','+c.row;},depth=(p,s)=>s===0?p.x:116.052631578947-p.x,dir=s=>s===0?1:-1,distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),gap=(a,b)=>Math.max(Math.abs(cell(a).col-cell(b).col),Math.abs(cell(a).row-cell(b).row));
export function relationshipTargets(scene,p,{purpose='run',ball,partner,defender,reserved=new Set(),maxSteps=3,config}={}){
 const start=cell(p),side=p.side,ds=dir(side),origin=ball||scene.players.find(q=>q.id===scene.actorId)||p,enemies=scene.players.filter(q=>q.side!==side&&!q.keeper),mates=scene.players.filter(q=>q.side===side&&q.id!==p.id),blocked=new Set(scene.players.filter(q=>q.id!==p.id).map(key)),ownGoal={x:side?116.052631578947:0,y:40.1818181818182},pool=[];
 for(let dc=-maxSteps;dc<=maxSteps;dc++)for(let dr=-maxSteps;dr<=maxSteps;dr++){
  const c={col:start.col+dc,row:start.row+dr};if(c.col<0||c.col>=COLS||c.row<0||c.row>=ROWS)continue;const q=point(c);if(reserved.has(key(q))||blocked.has(key(q)))continue;
  const progress=ds*(q.x-p.x),ahead=ds*(q.x-origin.x),nearBall=distance(q,origin),pressure=enemies.filter(e=>gap(e,q)<=1).length,closeMate=mates.filter(m=>distance(m,q)<7).length,laneBlocks=geometryLine(origin,q,enemies,2.6).length,stepCost=Math.max(Math.abs(dc),Math.abs(dr));let score=-stepCost*.35-closeMate*3;
  if(purpose==='wall-bypass'){
   if(!defender||ds*(q.x-defender.x)<CW*.4||progress<CW*.4||nearBall>30)continue;
   const lateral=Math.abs(q.y-defender.y)/CH;if(lateral<.7||lateral>3.1)continue;
   score+=progress/CW*3-laneBlocks*7-pressure*3-distance(partner||origin,q)/CW*.7+shotGridCell(q,side).baseProbability*6;
  }else if(purpose==='press'){
   if(gap(q,origin)!==1||ahead>CW*.1)continue;
   score+=10-distance(q,ownGoal)/40+Math.min(3,distance(q,partner||ownGoal)/CW)*.3;
  }else if(purpose==='cover'){
   if(ahead>-CW*.7||nearBall>35)continue;
   // Cover the actual ball-to-goal channel, with space behind the pressing player.
   const t=Math.max(0,Math.min(1,(origin.x-q.x)/(origin.x-ownGoal.x||1))),channelY=origin.y+(ownGoal.y-origin.y)*t;
   score+=8-Math.abs(ahead+CW*2)/CW-Math.abs(q.y-channelY)/CH*1.2-pressure*.5;
  }else if(purpose==='mark'){
   if(!partner||gap(q,partner)>1||ds*(q.x-partner.x)>CW*.1)continue;
   score+=10-distance(q,partner)/CW-pressure*.3;
  }else if(purpose==='outlet'){
   if(nearBall<6||nearBall>25||ahead<-CW*2||ahead>CW*2)continue;
   const triangle=partner?Math.abs((q.x-origin.x)*(partner.y-origin.y)-(q.y-origin.y)*(partner.x-origin.x))/(distance(partner,origin)||1):10;
   score+=8-Math.abs(nearBall-14)/CW-laneBlocks*6-pressure*3+Math.min(triangle/CH,2)*2;
  }else{
   if(progress<CW*.4||ahead<-CW||ahead>CW*5)continue;
   const gridGain=shotGridCell(q,side).baseProbability-shotGridCell(p,side).baseProbability;
   score+=progress/CW*2.2+gridGain*12-laneBlocks*3-pressure*(depth(origin,side)>=70?.8:2);
   if(partner)score+=Math.min(2,distance(q,partner)/CH)*.6;
   if(purpose==='wing-run')score+=Math.min(3,Math.abs(q.y-origin.y)/CH)*.5;
  }
  if(config){const response=scene.coachResponses?.[p.id];if(response)score+=Math.log(laneInfluence(p,q,response,config).multiplier)*2;}
  pool.push({target:q,score,steps:stepCost,purpose,reference:{holder:scene.actorId,partner:partner?.id||null,defender:defender?.id||null}});
 }
 // Intention uses geometry only. Actual cached per-slot ability budgets are checked later.
 const routes=reachableGridPaths(start,blocked,maxSteps),ranked=[];for(const r of pool.sort((a,b)=>b.score-a.score)){
  const route=routes.get(key(r.target));if(route)ranked.push({...r,steps:route.steps});
 }
 // Keep useful nearer alternatives too. This is a nominal intention region;
 // do not assume that the player's later execution allowance will be three.
 const out=[],add=r=>{if(r&&!out.some(q=>key(q.target)===key(r.target)))out.push(r);};
 add(ranked[0]);for(let allowance=1;allowance<=maxSteps;allowance++)add(ranked.find(r=>r.steps<=allowance));
 for(const r of ranked){if(out.length>=6)break;add(r);}return out;
}
