import '../game/coach-tuning-ui.js';
import {createGame} from '../game/runtime.js';
import {loadGamePortraits} from '../game/presentation/portrait-catalog.js';
import {mountRoutinePanel} from '../game/ui/routine-panel.js';
import {mountTempoPanel} from '../game/ui/tempo-panel.js';

globalThis.__footballSpaceLabScale=.8;
await loadGamePortraits();
let game;
const previewRecords={update(){},archive(){},newMatch(){},flush(){},pendingCount(){return 0;},current(){return game?.buildMatchRecord()||null;},show(){}};
game=createGame({records:previewRecords,ResizeObserver:globalThis.ResizeObserver});
mountRoutinePanel(game);mountTempoPanel(game);
document.getElementById('show-settings').onclick=()=>document.getElementById('settings-dialog').showModal();
document.getElementById('show-game').onclick=()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close());
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.close).close());
document.getElementById('end-records').onclick=()=>previewRecords.show();
document.querySelectorAll('[data-space-scale]').forEach(button=>button.addEventListener('click',()=>{
 globalThis.__footballSpaceLabScale=Number(button.dataset.spaceScale);
 document.querySelectorAll('[data-space-scale]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
}));
export {game};
