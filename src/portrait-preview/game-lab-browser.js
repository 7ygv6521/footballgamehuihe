// A visual-only fork of the current game: same match engine, preview heads,
// and no writes to the production match-record service.
import '../game/coach-tuning-ui.js';
import portraitSamples from './portrait-samples.json';
import {createGame} from '../game/runtime.js';
import {createRecordsPanel} from '../game/ui/records-panel.js';
import {mountRoutinePanel} from '../game/ui/routine-panel.js';
import {mountTempoPanel} from '../game/ui/tempo-panel.js';

const imageNames=['head-angle-samples.png','head-team-0.png','head-team-1.png'];
const images=Object.fromEntries(imageNames.map(name=>{
 const image=new Image();image.src=new URL(`./assets/${name}`,document.baseURI).href;
 return [name,image];
}));
globalThis.__footballPortraitSeatR=.5;
globalThis.__footballPortraitSideR=.45;
try{await Promise.all(Object.values(images).map(image=>image.decode()));}
catch(error){document.getElementById('record-status').textContent='头像试播资源加载失败，请刷新页面';throw error;}
globalThis.__footballPortraitSample=(side,num)=>{
 const sample=portraitSamples.teams[side]?.[num-1];
 return sample?{...sample,image:images[sample.source],normalized:true}:null;
};

let game;
const previewRecords={
 update(){},archive(){},newMatch(){},flush(){},pendingCount(){return 0;},
 current(){return game?.buildMatchRecord()||null;},
 show(){document.getElementById('match-records-dialog')?.showModal();}
};
game=createGame({records:previewRecords,ResizeObserver:globalThis.ResizeObserver});
mountRoutinePanel(game);
mountTempoPanel(game);
createRecordsPanel({getCurrent:()=>previewRecords.current(),flush:()=>{}});
document.getElementById('show-settings').onclick=()=>document.getElementById('settings-dialog').showModal();
document.getElementById('show-game').onclick=()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close());
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.close).close());
document.getElementById('end-records').onclick=()=>previewRecords.show();
const seatSlider=document.getElementById('portrait-seat-slider'),seatValue=document.getElementById('portrait-seat-value');
seatSlider?.addEventListener('input',()=>{
 globalThis.__footballPortraitSeatR=Number(seatSlider.value);
 if(seatValue)seatValue.textContent=`${Number(seatSlider.value).toFixed(2)}r`;
});
const sideSlider=document.getElementById('portrait-side-slider'),sideValue=document.getElementById('portrait-side-value');
sideSlider?.addEventListener('input',()=>{
 const value=Number(sideSlider.value);
 globalThis.__footballPortraitSideR=value;
 if(sideValue)sideValue.textContent=`${value>0?'+':''}${value.toFixed(2)}r`;
});
export {game};
