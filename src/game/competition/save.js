import {STORE_KEY,ensureCareer} from './season.js';
export function read(){const raw=localStorage.getItem(STORE_KEY);return raw?ensureCareer(JSON.parse(raw)):null}
export async function change(edit){
 const update=()=>{const s=edit(read());if(s)localStorage.setItem(STORE_KEY,JSON.stringify(s));return s};
 return navigator.locks? navigator.locks.request(STORE_KEY,update):update();
}
