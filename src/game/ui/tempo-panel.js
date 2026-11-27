import {TEMPO_PRESETS,validPlaybackTempo} from '../presentation/playback-tempo.js';

export function mountTempoPanel(game){
 const panel=document.getElementById('playback-tempo');
 if(!panel)return;
 const buttons=[...panel.querySelectorAll('[data-tempo]')];
 const slider=panel.querySelector('#playback-tempo-slider');
 const value=panel.querySelector('#playback-tempo-value');
 const status=panel.querySelector('#playback-tempo-status');
 const refresh=()=>{
  const rate=validPlaybackTempo(game.state.playbackTempo);
  slider.value=String(rate);
  value.textContent=rate.toFixed(2)+'×';
  buttons.forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.tempo)===rate)));
  const preset=TEMPO_PRESETS.find(item=>item.rate===rate);
  status.textContent=(preset?.label||'自定义')+'节奏 · 下一动作起生效；不改变比赛结果';
 };
 for(const button of buttons)button.addEventListener('click',()=>{
  game.setPlaybackTempo(button.dataset.tempo);refresh();
 });
 slider.addEventListener('input',()=>{game.setPlaybackTempo(slider.value);refresh();});
 refresh();
}
