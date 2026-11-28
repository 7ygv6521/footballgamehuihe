// Legacy spectacle controls are intentionally disabled; only today's routine switches remain.
import './coach-tuning-ui.js';
import {createGame} from './runtime.js';
import {createRecordsPanel} from './ui/records-panel.js';
import {mountRoutinePanel} from './ui/routine-panel.js';
import {mountTempoPanel} from './ui/tempo-panel.js';
import {loadGamePortraits} from './presentation/portrait-catalog.js';
await loadGamePortraits();
const game=createGame();
mountRoutinePanel(game);
mountTempoPanel(game);
createRecordsPanel({getCurrent:()=>game.projectRecords.current(),getSessionMatches:()=>game.projectRecords.sessionMatches?.()||[],flush:()=>game.projectRecords.flush()});
document.getElementById('show-settings').onclick=()=>document.getElementById('settings-dialog').showModal();
document.getElementById('show-game').onclick=()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close());
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.close).close());
document.getElementById('end-records').onclick=()=>game.projectRecords.show();
export {game};
