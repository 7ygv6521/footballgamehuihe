// Shared, presentation-only clip sampler for the approved single-action page
// and the combo page. It returns the complete frame, including ball path,
// opponents, touch cues, slide data and goalkeeper motion.
import {sampleActionPose} from './atomic-actions.js';
import {sampleRainbowScene} from './rainbow-scene.js';
import {NEW_SCENES,isNewAction,sampleNewScene} from './basic-scenes.js';
import {COMPLETION_SCENES,isCompletionAction,sampleCompletionScene} from './completion-scenes.js';
import {HIGHLIGHT_SCENES,isHighlightAction,sampleHighlightScene} from './highlight-scenes.js';
import {sampleLegacyBasic,legacyDuration} from './legacy-basic.js';
import {sampleFootballPose} from '../game/football-actions.js';
import {applyDirectionVariant} from './direction-variants.js';
import {createGridEndpointPlan,anchorGridEndpoints} from './grid-endpoints.js';

const durations=new Map([...NEW_SCENES,...COMPLETION_SCENES,...HIGHLIGHT_SCENES].map(d=>[d.action,d.duration]));
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const ease=x=>{x=clamp(x);return x*x*(3-2*x);};
const mix=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:(a.z||0)+((b.z||0)-(a.z||0))*t});

export function atomicDuration(action,outcome='kept'){
 if(action==='rainbow')return 2.15;
 if(action==='feint'&&outcome==='lost')return 1.62;
 return durations.get(action)||legacyDuration(action);
}

function baseFrame(action,seconds,duration,outcome){
 if(action==='rainbow')return sampleRainbowScene(seconds,duration,outcome);
 if(isHighlightAction(action))return sampleHighlightScene(action,seconds,duration,outcome);
 if(isCompletionAction(action))return sampleCompletionScene(action,seconds,duration,outcome);
 if(isNewAction(action))return sampleNewScene(action,seconds,duration,outcome);
 if(action!=='feint'||outcome==='kept')return sampleLegacyBasic(action,seconds,outcome);
 // Original failure branch from the accepted single-action review.
 const q=clamp(seconds/duration),go=ease((q-.54)/.37);
 const actor=mix({x:56,y:34},{x:58,y:34},go),defender={x:62,y:34};
 const defenderPose=sampleFootballPose('double_press',clamp((q-.36)/.5));
 const actorPose=sampleActionPose('feint',seconds,{duration,outcome});
 const ball=q>.67?mix({x:58.5,y:34},{x:61,y:35},ease((q-.67)/.26)):{x:actor.x+.75,y:actor.y+.1,z:0};
 return {actor,defender,ball,ballOwner:q>.85?'defender':'actor',actorPose,defenderPose,target:{x:1,y:-.28}};
}

const plans=new Map();
export function sampleAtomicClip(action,outcome='kept',q=0,direction='E'){
 const duration=atomicDuration(action,outcome);
 if(!Number.isFinite(duration))throw new Error(`Unknown atomic action: ${action}`);
 const key=`${action}/${outcome}/${direction}`;
 const base=p=>applyDirectionVariant(baseFrame(action,p*duration,duration,outcome),action,outcome,direction);
 if(!plans.has(key))plans.set(key,createGridEndpointPlan(base,action,outcome));
 return anchorGridEndpoints(base(clamp(q)),plans.get(key),clamp(q));
}
