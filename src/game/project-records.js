import {createCloudMatchRecords} from './cloud-match-records.js';
export function createProjectRecords(getRecord,getProgress){let id=crypto.randomUUID();const cloud=createCloudMatchRecords(text=>{const label=document.getElementById('record-status');if(label&&label.textContent!==text)label.textContent=text;});
 const current=()=>({...getRecord(),projectRecordId:id});
 return {update(){
  if(getProgress&&cloud.status().staticOnly){
   const {phase,events}=getProgress();
   if(phase!=='end'){if(phase!=='setup'||events)cloud.showProgress(events);return;}
  }
  cloud.enqueue(current());
 },archive(){cloud.enqueue(current(),true);},newMatch(){id=crypto.randomUUID();},all(){return [current()];},sessionMatches:cloud.sessionMatches,current,flush:cloud.flush,pendingCount:cloud.pendingCount,show(){cloud.flush();document.getElementById('match-records-dialog')?.showModal();window.refreshMatchRecords?.();}};
}
