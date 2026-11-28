import {createCloudMatchRecords} from './cloud-match-records.js';
export function createProjectRecords(getRecord){let id=crypto.randomUUID();const cloud=createCloudMatchRecords(text=>{const label=document.getElementById('record-status');if(label)label.textContent=text;});
 const current=()=>({...getRecord(),projectRecordId:id});
 return {update(){cloud.enqueue(current());},archive(){cloud.enqueue(current(),true);},newMatch(){id=crypto.randomUUID();},all(){return [current()];},sessionMatches:cloud.sessionMatches,current,flush:cloud.flush,pendingCount:cloud.pendingCount,show(){cloud.flush();document.getElementById('match-records-dialog')?.showModal();window.refreshMatchRecords?.();}};
}
