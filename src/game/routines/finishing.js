import {geometryLocation,geometryLine,geometricPath} from '../decision-model.js';
import {shotGridCell} from '../config/shot-grid.default.js';
import {PITCH_CW as CW,PITCH_CH as CH} from '../config/pitch.default.js';
import {ROUTINE_POLICY} from '../config/routines.default.js';
export function finishWindow(scene){
 const a=scene.players.find(p=>p.id===scene.actorId);if(!a||a.keeper)return {active:false,reason:'not-outfield-holder'};
 const side=a.side,dir=side===0?1:-1,loc=geometryLocation(a,side),cfg=ROUTINE_POLICY.finishing,opponents=scene.players.filter(p=>p.side!==side&&!p.keeper),base=shotGridCell(a,side).baseProbability;
 const shots=[37.1818181818182,40.1818181818182,43.1818181818182].map(y=>({target:{x:side===0?116.052631578947:0,y},blockers:geometryLine(a,{x:side===0?116.052631578947:0,y},opponents,2.6)})),open=shots.filter(s=>!s.blockers.length);
 if(loc.depth>cfg.maximumDepth||Math.abs(loc.offset)>cfg.maximumOffset||base<cfg.minimumGrid||!open.length)return {active:false,reason:'no-clear-finishing-window',depth:loc.depth,grid:base};
 const keeper=scene.players.find(p=>p.side!==side&&p.keeper),keeperClosing=keeper&&Math.hypot(keeper.x-a.x,keeper.y-a.y)<=14,chasers=opponents.some(p=>dir*(p.x-a.x)<3.5&&Math.hypot(p.x-a.x,p.y-a.y)<14);
 const improve=[];for(const dy of [-1,0,1]){const target={x:a.x+dir*CW,y:a.y+dy*CH};if(target.x<=0||target.x>=116.052631578947||target.y<=0||target.y>=80.3636363636364)continue;const gain=shotGridCell(target,side).baseProbability-base;
  if(gain>=cfg.materialAdvanceGain&&geometricPath(a,target,scene.players,{side,maxSteps:1})&&!opponents.some(p=>Math.max(Math.abs(p.x-target.x)/CW,Math.abs(p.y-target.y)/CH)<=1))improve.push({target,gain});
 }
 if(improve.length&&!loc.smallBox&&!keeperClosing&&!chasers)return {active:false,reason:'one-step-materially-improves-angle',improve,grid:base};
 const preference=a.preferences?.shoot||0,minimumProbability=Math.max(.85,Math.min(cfg.maximumProbability,cfg.minimumProbability+preference*cfg.preferenceStep));
 return {active:true,reason:loc.smallBox?'clear-close-range-window':keeperClosing?'keeper-closing-shoot-now':chasers?'finish-before-recovery':'clear-box-finishing-window',depth:loc.depth,grid:base,preference,minimumProbability,targets:open.map(s=>s.target),abilityUsed:false};
}
