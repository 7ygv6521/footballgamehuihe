import {ROUTINE_CHOICES} from '../routines/preferences.js';

export function mountRoutinePanel(game){
 const dialog=document.getElementById('routines-dialog'),list=document.getElementById('routine-choice-list'),status=document.getElementById('routine-choice-status');
 list.innerHTML=`<div class="routine-teams">${[0,1].map(side=>`<section class="routine-team"><h3>${side?'对手':'我方'}</h3>${ROUTINE_CHOICES.map(choice=>`<label><input type="checkbox" data-side="${side}" value="${choice.id}"><span><strong>${choice.name}</strong><small>${choice.hint}</small></span></label>`).join('')}</section>`).join('')}</div>`;
 function refresh(){for(const input of list.querySelectorAll('input'))input.checked=!!game.state.routinePreferences?.[Number(input.dataset.side)]?.includes(input.value);}
 document.getElementById('show-routines').onclick=()=>{refresh();dialog.showModal();};
 list.addEventListener('change',event=>{
  const input=event.target;if(!(input instanceof HTMLInputElement))return;
  try{game.setRoutinePreference(Number(input.dataset.side),input.value,input.checked);status.textContent=`${input.dataset.side==='0'?'我方':'对手'} · ${ROUTINE_CHOICES.find(choice=>choice.id===input.value).name}：${input.checked?'已提高尝试倾向':'已恢复普通倾向'}；从下一次尚未预演的行动生效。`;}
  catch(error){refresh();status.textContent=error.message;}
 });
}
