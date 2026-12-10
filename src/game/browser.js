import {createDeviceRecords} from './platform/device-records.js';
// Legacy spectacle controls are intentionally disabled; only today's routine switches remain.
import './coach-tuning-ui.js';
import {createGame} from './runtime.js';
import {createRecordsPanel} from './ui/records-panel.js';
import {mountRoutinePanel} from './ui/routine-panel.js';
import {mountTempoPanel} from './ui/tempo-panel.js';
import {loadGamePortraits} from './presentation/portrait-catalog.js';
await loadGamePortraits();
const game=createGame(globalThis.matchArchive ? Object.assign(Object.create(null),Object.fromEntries(['document','window','innerWidth','innerHeight','Image','Audio','Worker','ResizeObserver','performance','crypto','Math','location'].map(k=>[k,globalThis[k]])),Object.fromEntries(['addEventListener','requestAnimationFrame','fetch','setTimeout','clearTimeout'].map(k=>[k,globalThis[k].bind(globalThis)])),{createRecords:(get,progress)=>createDeviceRecords(get,progress,globalThis.matchArchive,{onShow(){document.getElementById('match-records-dialog').showModal();window.refreshMatchRecords?.();}})}) : globalThis);
document.addEventListener('visibilitychange',()=>game.setSuspended(document.hidden));
mountRoutinePanel(game);
mountTempoPanel(game);
createRecordsPanel({archive:globalThis.matchArchive,getCurrent:()=>game.projectRecords.current(),getSessionMatches:()=>game.projectRecords.sessionMatches?.()||[],flush:()=>game.projectRecords.flush()});
const matchObjective=document.getElementById('must-not-lose');
matchObjective.onchange=()=>{
 game.setObjective(matchObjective.value===''?null:Number(matchObjective.value));
};
document.getElementById('show-settings').onclick=()=>{
 matchObjective.value=game.state.mustNotLoseSide==null?'':String(game.state.mustNotLoseSide);
 matchObjective.disabled=game.state.phase!=='setup';
 document.getElementById('settings-dialog').showModal();
};
document.getElementById('show-settings').disabled=false;
document.getElementById('show-game').onclick=()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close());
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.close).close());
document.getElementById('end-records').onclick=()=>game.projectRecords.show();
export {game};
