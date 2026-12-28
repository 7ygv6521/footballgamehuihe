import {mountCoach} from './coach/desk.js';
import {createDeviceRecords} from './platform/device-records.js';
// Legacy spectacle controls are intentionally disabled; only today's routine switches remain.
import './coach-tuning-ui.js';
import {createGame} from './runtime.js';
import {createRecordsPanel} from './ui/records-panel.js';
import {mountRoutinePanel} from './ui/routine-panel.js';
import {mountTempoPanel} from './ui/tempo-panel.js';
import {loadGamePortraits} from './presentation/portrait-catalog.js';
import {mountCareerMatch} from './competition/match-browser.js';
import {currentShoutWindow,getShoutWindowLabel} from './coach/tactical-feedback.js';
import {getFormMeta} from './mental-form.js';
import {loadAudioManifest,unlockAudioEngine,playCue} from './audio/sfx-engine.js';
await loadGamePortraits();
const archive=globalThis.matchArchive;
function showDeviceHistory(){
 document.getElementById('match-records-dialog').showModal();
 window.refreshMatchRecords?.();
}
const recordFactory=archive?(get,progress)=>createDeviceRecords(get,progress,archive,{onShow:showDeviceHistory}):undefined;
const game=createGame(globalThis,{recordFactory});
document.addEventListener('visibilitychange',()=>game.setSuspended(document.hidden));
mountRoutinePanel(game);
mountTempoPanel(game);
createRecordsPanel({archive,getCurrent:()=>game.projectRecords.current(),getSessionMatches:()=>game.projectRecords.sessionMatches?.()||[],flush:()=>game.projectRecords.flush()});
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
mountCareerMatch(game);
mountCoach(game);

 // Direct touchline shout bar + live adjustment status + post-match honest coaching review
(function mountTouchlineUI(){
 loadAudioManifest('./assets/audio/');
 document.addEventListener('pointerdown',()=>unlockAudioEngine(),{once:true,capture:true});
 const sfxBtn=document.getElementById('toggle-sfx');
 const bgmBtn=document.getElementById('toggle-bgm');
 function syncAudioButtons(){
  const p=game.getAudioPrefs?.()||{sfx:true,bgm:false};
  if(sfxBtn){sfxBtn.setAttribute('aria-pressed',String(p.sfx));sfxBtn.textContent=p.sfx?'🔊 音效':'🔇 静音';}
  if(bgmBtn){bgmBtn.setAttribute('aria-pressed',String(p.bgm));bgmBtn.textContent=p.bgm?'🎵 音乐:开':'🎵 音乐:关';}
 }
 sfxBtn?.addEventListener('click',()=>{unlockAudioEngine();const p=game.toggleSfx?.();syncAudioButtons();if(p?.sfx)playCue('event');});
 bgmBtn?.addEventListener('click',()=>{unlockAudioEngine();game.toggleBgm?.();syncAudioButtons();});
 syncAudioButtons();
 const shoutBar=document.getElementById('touchline-shout-bar');
 const shoutLabel=document.getElementById('shout-window-label');
 const shoutSel=document.getElementById('shout-player-select');
 const shoutFb=document.getElementById('shout-feedback');
 const formBtn=document.getElementById('show-formation');
 const livePill=document.getElementById('tactical-live-status');
 const reviewCard=document.getElementById('end-review-card');
 let lastRosterSig='';
 let lastReviewDone=false;
 let lastFbTimer=null;
 const shoutBtns=shoutBar?[...shoutBar.querySelectorAll('button[data-shout]')]:[];
 for(const btn of shoutBtns){
  btn.addEventListener('click',()=>{
   unlockAudioEngine();
   const mode=btn.dataset.shout;
   const targetNum=mode==='player'?Number(shoutSel?.value||0):null;
   const res=game.coachShout?.(mode,targetNum);
   if(res)playCue(res.ok&&!/抵触|反而↓/.test(res.summary||'')?'shout_good':'shout_bad');
   if(shoutFb&&res?.summary){
    shoutFb.textContent=res.summary;
    shoutFb.dataset.ok=res.ok?'1':'0';
    clearTimeout(lastFbTimer);
    lastFbTimer=setTimeout(()=>{if(shoutFb.textContent===res.summary)shoutFb.textContent='';},6500);
   }
   refresh();
  });
 }
 function refresh(){
  syncAudioButtons();
  const s=game.state,phase=s.phase;
  if(formBtn){
   formBtn.textContent=phase==='setup'?'赛前排阵与战术':phase==='halftime'?'中场调整面板':phase==='end'?'查看阵容':'⏸ 临场调整';
  }
  const win=currentShoutWindow(s);
  const used=win?Boolean(s.coachLedger?.shoutsUsed?.[win]):true;
  if(shoutBar){
   const showBar=win==='setup'||win==='h1'||win==='h2';
   shoutBar.hidden=!showBar;
   if(showBar){
    if(shoutLabel)shoutLabel.textContent=getShoutWindowLabel(win)+(used?'·已用':'');
    shoutBtns.forEach(b=>b.disabled=used);
    if(shoutSel){
     shoutSel.disabled=used;
     const sig=game.teams[0].map(p=>`${p.num}:${p.formTier||0}:${p.sentOff?1:0}`).join('|');
     if(sig!==lastRosterSig){
      const prev=shoutSel.value||(s.selectedPlayer?.side===0?String(s.selectedPlayer.num):'');
      lastRosterSig=sig;
      shoutSel.replaceChildren();
      for(const p of game.teams[0]){
       if(p.sentOff)continue;
       shoutSel.add(new Option(`${p.num}号${p.displayName||''} ${getFormMeta(p.formTier||0).arrow}`,String(p.num)));
      }
      if([...shoutSel.options].some(o=>o.value===prev))shoutSel.value=prev;
     }
    }
   }
  }
  if(livePill){
   const parts=[];
   if(s.pendingHumanPlan?.summary)parts.push(`⏳ 待死球生效：${s.pendingHumanPlan.summary}`);
   const aiEv=s.aiTacticalPlan?.recent?.at(-1);
   if(aiEv&&phase!=='setup')parts.push(`对手：${aiEv.text||aiEv}`);
   if(parts.length){livePill.hidden=false;livePill.textContent=parts.join(' ｜ ');}
   else livePill.hidden=true;
  }
  if(reviewCard){
   if(phase==='end'&&!lastReviewDone){
    lastReviewDone=true;
    const rev=game.getCoachingReview?.();
    if(rev?.notes?.length){
     reviewCard.hidden=false;
     reviewCard.replaceChildren();
     const h=document.createElement('strong');
     h.textContent='本场执教复盘';
     reviewCard.append(h);
     for(const line of rev.notes){
      const p=document.createElement('p');
      p.textContent=line;
      reviewCard.append(p);
     }
    }
   }else if(phase!=='end'&&lastReviewDone){
    lastReviewDone=false;
    reviewCard.hidden=true;
    reviewCard.replaceChildren();
   }
  }
 }
 refresh();
 setInterval(refresh,350);
})();

export {game};
