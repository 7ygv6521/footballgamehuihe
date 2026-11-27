import '../game/coach-tuning-ui.js';
import {createGame} from '../game/runtime.js';
import {loadGamePortraits} from '../game/presentation/portrait-catalog.js';
import {mountRoutinePanel} from '../game/ui/routine-panel.js';
import {mountTempoPanel} from '../game/ui/tempo-panel.js';
import {EVENT_ENGINE_VERSION,EVENT_LABELS,resolveEventVersions} from '../game/events/registry.js';
import {makeScenario} from './scenarios.js';
globalThis.__footballDoubleFigureScale=.85;
await loadGamePortraits();
let game,seedState=1;const seededMath=Object.create(Math);seededMath.random=()=>((seedState=(Math.imul(seedState,1664525)+1013904223)>>>0)/4294967296);
const records={update(){},archive(){},newMatch(){},flush(){},pendingCount(){return 0;},current(){return game?.buildMatchRecord()||null;},show(){}};
const platform={records,eventLab:true,disableRoutines:true,experimentalLooseRace:false,experimentalFormationContinuation:true,experimentalExactOccupancy:true,experimentalActionContinuation:true,experimentalSeparateContest:false,experimentalSharedContest:false};for(const key of ['document','window','innerWidth','innerHeight','addEventListener','Image','Audio','requestAnimationFrame','performance','crypto','location','fetch','setTimeout','clearTimeout','ResizeObserver'])platform[key]=globalThis[key];platform.Math=seededMath;platform.Worker=undefined;
game=createGame(platform);mountRoutinePanel(game);mountTempoPanel(game);
document.getElementById('show-settings').onclick=()=>document.getElementById('settings-dialog').showModal();document.getElementById('show-game').onclick=()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close());document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.close).close());document.getElementById('end-records').onclick=()=>records.show();document.querySelectorAll('[data-figure-scale]').forEach(button=>button.addEventListener('click',()=>{globalThis.__footballDoubleFigureScale=Number(button.dataset.figureScale);document.querySelectorAll('[data-figure-scale]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));}));
const kind=document.getElementById('event-kind'),seed=document.getElementById('event-seed'),status=document.getElementById('event-status');for(const [key,label] of Object.entries(EVENT_LABELS)){const o=document.createElement('option');o.value=key;o.textContent=label+' · '+resolveEventVersions()[key];kind.append(o);}
function play(){const value=Number(seed.value);if(!Number.isInteger(value)||value<0||value>4294967295){status.textContent='请输入 0 至 4294967295 的整数种子。';return;}seedState=value>>>0;const scenario=makeScenario(kind.value,value,game.teams);game.loadEventScenario(scenario);const restartSide=scenario.kind==='stadium_incident'?1-scenario.side:scenario.side;status.textContent=`${EVENT_LABELS[scenario.kind]} ${resolveEventVersions()[scenario.kind]} · ${restartSide===0?'我方':'对手'}开球 · 种子 ${value} · 引擎 ${EVENT_ENGINE_VERSION}。准备跑位后使用比赛引擎继续执行。`;}
document.getElementById('event-play').onclick=play;document.getElementById('event-random').onclick=()=>{seed.value=String(crypto.getRandomValues(new Uint32Array(1))[0]);play();};
document.getElementById('event-manifest').textContent=Object.entries(resolveEventVersions()).map(([k,v])=>EVENT_LABELS[k]+' '+v).join(' / ');
play();
export {game};
