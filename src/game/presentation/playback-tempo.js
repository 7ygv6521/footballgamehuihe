import {tensionKind,tensionPlaybackRate} from './tension-focus.js';

export const TEMPO_PRESETS=Object.freeze([
 {id:'detail',label:'细看',rate:.8},
 {id:'standard',label:'标准',rate:1},
 {id:'fast',label:'快进',rate:1.5},
 {id:'rapid',label:'速览',rate:2}
]);

export function validPlaybackTempo(value){
 if(value==null||value==='')return 1;
 const number=Number(value);
 return Number.isFinite(number)?Math.round(Math.max(.65,Math.min(2,number))*100)/100:1;
}

// Called only after the action has already been settled. Ball, players,
// contact and keeper all advance on this same event time axis.
export function playbackTempoRate(event){
 const base=tensionPlaybackRate(event);
 const tempo=validPlaybackTempo(event?.playbackTempo??1);
 if(tempo>1)return base*tempo;
 if(event?.v434Preparation)return base;
 const focus=tensionKind(event);
 // The shot preparation is already held at 0.36 in V4.72. Stacking another
 // slowdown here would turn the anticipation into a long stationary pause.
 if(focus==='shot'&&event.elapsed<event.releaseTime)return base;
 if(focus==='shot'&&event.elapsed<event.impactTime)return Math.max(.58,base*tempo);
 if(focus==='dribble'&&base<1)return Math.max(.62,base*tempo);
 return base*tempo;
}
