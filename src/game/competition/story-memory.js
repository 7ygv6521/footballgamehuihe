// Shared subjects across the office, private life and match-day director.
// Use the cause and the actual dispute, never the title, speaker or item name.
export function subject(e){
 const kind=e.family||e.k,mode=e.audit?.mode;
 if(kind==='request')return ({
  custody:'property',gift:'giveaway',auction:'giveaway',tag:'property',pledge:'wager',
  cut:'film',schedule:'training',blind:'training',partner:'training',swap:'training',
  sponsor:'publicity',voice:'publicity',consent:'privacy',correction:'press',
  service:'food',bill:'food',minutes:'appeal',exception:'appeal',trial:'rule',vote:'rule'
 })[mode]||mode;
 if(kind==='object')return ['public','fake','customs'].includes(mode)?'giveaway':'property';
 if(kind==='物品')return ['纪念','礼物'].includes(e.row)?'giveaway':e.row==='照片'?'privacy':'property';
 if(kind==='private')return e.issue?.basis?'press':e.issue?.channel||e.audit?.route;
 if(kind==='short')return mode==='game'?'contest':mode==='squad'?({
   reserve:'机会',finishing:'低谷',steps:'身体',recovery:'身体',drought:'低谷',
   freeze:'film',pause:'film',consolation:'film','chat-draw':'wager',kit:'luck',wash:'luck',
   'chat-angle':'photo','chat-snapshot':'photo','chat-dad':'photo',roomVideo:'film'
 })[e.key?.split('/')[1]]||e.key:mode;
 return ({forecast:'wager',visit:'collision',clash:'scarcity',采访:'press',婚礼:'collision'})[kind]||kind;
}
export function recentTopics(L,c){
 const seen=new Map();
 let i=0;
 for(let j=L.history.length-1;j>=0&&i<52;j--){
  const e=L.history[j];
  if(e.c!==c||e.prev||e.issue?.parent)continue;
  i++;
  const tag=subject(e);
  if(!seen.has(tag))seen.set(tag,i);
 }
 return seen;
}
export function cost(seen,tag,window=20){
 const age=seen?.get(tag)??Infinity;
 return Math.max(0,1-(age-1)/window);
}
