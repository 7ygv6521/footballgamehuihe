import {blendPositionPreferences,positionInstructionFor} from './position-instructions.js';
import {preferenceText} from '../data/preferences.js';
import {COACHING_NUMBERS} from '../config/coaching.default.js';

// Preset slots are fixed; only the people assigned to them can change.
export function formationBand(preset,slot){
 if(slot===0)return 'keeper';
 const backs=Number(preset.name.split('-')[0]),front=Number(preset.name.split('-').at(-1));
 return slot<=backs?'back':slot>=11-front?'front':'middle';
}
export function formationCellAllowed(preset,slot,col,row,cells){
 if(!Number.isInteger(col)||!Number.isInteger(row)||col<0||col>14||row<0||row>8)return false;
 if(cells.some((cell,i)=>i!==slot&&cell[0]===col&&cell[1]===row))return false;
 const band=formationBand(preset,slot);
 return band==='keeper'?col<=1:band==='back'?col>=1&&col<=5:band==='middle'?col>=4&&col<=9:col>=8&&col<=13;
}
const relevantAbilities={keeper:['goalkeeping','passing'],back:['pressing','running'],middle:['passing','running'],front:['shooting','dribbling']};
const signed=n=>(n>0?'+':'')+(Number.isInteger(n)?n:n.toFixed(1));
function displayLayout(preset){
 const positions=new Map(),backs=Number(preset.name.split('-')[0]),front=Number(preset.name.split('-').at(-1)),frontStart=11-front;
 const line=(slots,y)=>{
  const count=slots.length;
  for(const [index,slot] of slots.entries())positions.set(slot,{x:count===1?50:13+index*74/(count-1),y});
 };
 positions.set(0,{x:50,y:91});
 line(Array.from({length:backs},(_,i)=>i+1),73);
 line(Array.from({length:front},(_,i)=>frontStart+i),19);
 const mids=Array.from({length:frontStart-backs-1},(_,i)=>backs+1+i).sort((a,b)=>preset.cells[a][0]-preset.cells[b][0]||a-b),groups=[];
 for(const slot of mids){
  const col=preset.cells[slot][0],last=groups.at(-1);
  if(last&&col-last.col<=1)last.slots.push(slot);
  else groups.push({col,slots:[slot]});
 }
 const rows=groups.length===1?[48]:groups.length===2?[56,38]:[62,48,34];
 groups.forEach((group,index)=>line(group.slots.sort((a,b)=>a-b),rows[index]||34));
 return positions;
}
function topValues(values,labels,limit=2){
 return Object.entries(values||{}).filter(([,value])=>value!==0).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])||b[1]-a[1]).slice(0,limit).map(([key,value])=>preferenceText(key,value)).join(' · ')||'平衡';
}
function combined(player,instruction,keys,labels,getPreferences,strength){
 const values=blendPositionPreferences(getPreferences(player),instruction,{heard:true,strength});
 const relevant=keys.filter(key=>(instruction?.bias?.[key]||0)!==0);
 const key=(relevant.length?relevant:keys).slice().sort((a,b)=>Math.abs(values[b]||0)-Math.abs(values[a]||0))[0];
 return preferenceText(key,values[key]||0);
}
export function createFormationPanel({document,presets,state,players,benchPlayers,apply,swapBench,record,abilityLabels,preferenceKeys,preferenceLabels,getPreferences}){
 const dialog=document.getElementById('formation-dialog'),board=document.getElementById('formation-board'),choices=document.getElementById('formation-presets'),bench=document.getElementById('formation-bench'),status=document.getElementById('formation-status'),confirm=document.getElementById('formation-confirm');
 if(!dialog||!board||!choices||!bench||!status||!confirm)return;
 let selected=null,pending=null;
 const editable=()=>state.phase==='setup'||state.phase==='halftime';
 const preset=()=>presets[state.formationIndex]||presets[0];
 const occupied=slot=>players().find((p,i)=>(p.formationSlot??i)===slot);
 const person=ref=>ref?.kind==='field'?occupied(ref.index):benchPlayers()?.[ref?.index];
 const name=p=>p.num+'号 '+(p.displayName||'未命名球员');
 const say=message=>{status.textContent=message;};
 function choose(ref){
  if(selected?.kind===ref.kind&&selected.index===ref.index){selected=null;pending=null;render();return;}
  if(selected&&editable()){
   const a=person(selected),b=person(ref);
   if(selected.kind==='field'&&ref.kind==='field'&&(selected.index===0||ref.index===0)){
    selected=ref;pending=null;render();say('门将位置固定；可用替补门将更换门将。');return;
   }
   if(selected.kind!==ref.kind&&!!a?.role?.includes('门将')!==!!b?.role?.includes('门将')){
    selected=ref;pending=null;render();say('替补门将只能更换门将；外场替补可竞争外场位置。');return;
   }
   if(selected.kind==='bench'&&ref.kind==='bench'){selected=ref;pending=null;render();return;}
   pending=[selected,ref];render();return;
  }
  selected=ref;pending=null;render();
 }
 function exchange(){
  if(!editable()||!pending)return;
  const [first,second]=pending,a=person(first),b=person(second);
  if(!a||!b)return;
  if(first.kind==='field'&&second.kind==='field'){
   a.formationSlot=second.index;b.formationSlot=first.index;
   apply(state.formationIndex);record();
   selected=null;pending=null;render();say(name(a)+'与'+name(b)+'已交换；阵型位置数量不变。');
   return;
  }
  const field=first.kind==='field'?first:second,sub=first.kind==='bench'?first:second;
  const fieldIndex=players().indexOf(occupied(field.index)),incoming=person(sub);
  if(!swapBench(sub.index,fieldIndex)){pending=null;render();say('无法完成换人：请检查门将资格和剩余名额。');return;}
  if(state.phase==='setup')apply(state.formationIndex);
  record();selected=null;pending=null;render();
  say(state.phase==='setup'?name(incoming)+'进入首发，不占比赛换人名额。':name(incoming)+'上场；本场已换 '+(state.subsUsed?.[0]||0)+' 人。');
 }
 function card(ref,role,player){
  const button=document.createElement('button');button.type='button';button.className='formation-player-card';
  if(selected?.kind===ref.kind&&selected.index===ref.index)button.classList.add('selected');
  if(pending?.some(item=>item.kind===ref.kind&&item.index===ref.index))button.classList.add('pair');
  const instruction=ref.kind==='field'?player.positionInstruction||positionInstructionFor(preset(),ref.index):null;
  const personal=getPreferences(player),band=ref.kind==='field'?formationBand(preset(),ref.index):player.role.includes('门将')?'keeper':player.role.includes('前锋')?'front':player.role.includes('后卫')?'back':'middle';
  const familiarity=state.teamCoaching?.familiarity?.[0]??0,strength=COACHING_NUMBERS.familiarity[familiarity]??.6;
  const parts=[
   ['strong',name(player),''],
   ['span',role,'formation-card-role'],
   ['span',relevantAbilities[band].map(key=>(key==='awareness'?'精神':abilityLabels[key]||key)+' '+((key==='awareness'?player.mental:player[key])??'—')).join(' · '),''],
   ['span','个人 '+topValues(personal,preferenceLabels),''],
   ['span',instruction?'位置 '+topValues(instruction.bias,preferenceLabels):'位置：待分配',''],
  ];
  if(instruction)parts.push(['span','听令时 '+combined(player,instruction,preferenceKeys,preferenceLabels,getPreferences,strength),'formation-card-combined']);
  for(const [tag,value,style] of parts){const node=document.createElement(tag);node.textContent=value;if(style)node.className=style;button.append(node);}
  button.setAttribute('aria-label',name(player)+'，'+role+'。'+parts.slice(2).map(row=>row[1]).join('。'));
  button.setAttribute('aria-pressed',String(selected?.kind===ref.kind&&selected.index===ref.index));
  button.onclick=()=>choose(ref);return button;
 }
 function render(){
  const f=preset();choices.replaceChildren();board.replaceChildren();bench.replaceChildren();confirm.replaceChildren();
  for(const backs of [4,3,5]){
   const group=document.createElement('section');group.className='formation-preset-group';
   const heading=document.createElement('h3');heading.textContent=backs+'后卫';group.append(heading);
   for(const [index,value] of presets.entries())if(Number(value.name.split('-')[0])===backs){
    const button=document.createElement('button');button.type='button';button.textContent=value.name;button.className=index===state.formationIndex?'active':'';button.disabled=!editable();
    button.onclick=()=>{apply(index);selected=null;pending=null;record();render();say('已选 '+value.name+'；位置固定，点两名球员可预览交换。');};group.append(button);
   }
   choices.append(group);
  }
  board.setAttribute('aria-label',f.name+' 竖向阵型球场，向上进攻');
  const positions=displayLayout(f);
  for(let slot=0;slot<11;slot++){
   const player=occupied(slot);if(!player)continue;
   const point=positions.get(slot),button=card({kind:'field',index:slot},f.roles[slot],player);
   button.style.left=point.x+'%';button.style.top=point.y+'%';board.append(button);
  }
  for(const [index,player] of (benchPlayers()||[]).entries())bench.append(card({kind:'bench',index},'替补 · '+(player.role.includes('门将')?'门将':'外场'),player));
  const count=document.getElementById('formation-bench-count');
  if(count)count.textContent=state.phase==='halftime'?'替补 5 人 · 已换 '+(state.subsUsed?.[0]||0)+'/5':'替补 5 人 · 赛前换首发不占名额';
  const message=document.createElement('span');
  if(pending){
   const [a,b]=pending;
   const targetA=b.kind==='field'?f.roles[b.index]:'替补',targetB=a.kind==='field'?f.roles[a.index]:'替补';
   message.textContent=name(person(a))+' → '+targetA+'；'+name(person(b))+' → '+targetB;confirm.append(message);
   const accept=document.createElement('button');accept.type='button';accept.textContent=a.kind!==b.kind&&state.phase==='halftime'?'确认换人':'确认交换';accept.onclick=exchange;confirm.append(accept);
   const cancel=document.createElement('button');cancel.type='button';cancel.textContent='取消';cancel.onclick=()=>{selected=null;pending=null;render();};confirm.append(cancel);
   say('确认后才会更换首发或消耗换人名额。');
  }else{
   const chosen=person(selected),instruction=selected?.kind==='field'?chosen?.positionInstruction:null;
   message.textContent=selected?'已选 '+name(chosen)+(instruction?'｜有球：'+instruction.withBall+'｜无球：'+instruction.withoutBall:'｜个人：'+topValues(getPreferences(chosen),preferenceLabels,4))+(editable()?'；点第二人预览交换。':'；比赛进行中仅查看。'):editable()?'点球员查看详情；点第二人预览交换。':'比赛进行中：可查看球员，赛前或中场可换位。';
   confirm.append(message);
  }
 }
 document.getElementById('show-formation')?.addEventListener('click',()=>{selected=null;pending=null;render();dialog.showModal();});
 document.getElementById('close-formation')?.addEventListener('click',()=>dialog.close());
}
