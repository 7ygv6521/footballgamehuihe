import {tensionKind,tensionPlaybackRate} from './tension-focus.js';

export const TEMPO_PRESETS=Object.freeze([
 {id:'current',label:'当前',rate:1},
 {id:'gentle',label:'轻缓',rate:.9},
 {id:'relaxed',label:'舒缓',rate:.8},
 {id:'detail',label:'细看',rate:.7}
]);

export function validPlaybackTempo(value){
 if(value==null||value==='')return 1;
 const number=Number(value);
 return Number.isFinite(number)?Math.round(Math.max(.65,Math.min(1,number))*100)/100:1;
}

// Called only after the action has already been settled. Ball, players,
// contact and keeper all advance on this same event time axis.
export function playbackTempoRate(event){
 const base=tensionPlaybackRate(event);
 if(event?.v434Preparation)return base;
 const tempo=validPlaybackTempo(event?.playbackTempo??1);
 const focus=tensionKind(event);
 // The shot preparation is already held at 0.36 in V4.72. Stacking another
 // slowdown here would turn the anticipation into a long stationary pause.
 if(focus==='shot'&&event.elapsed<event.releaseTime)return base;
 if(focus==='shot'&&event.elapsed<event.impactTime)return Math.max(.58,base*tempo);
 if(focus==='dribble'&&base<1)return Math.max(.62,base*tempo);
 return base*tempo;
}
