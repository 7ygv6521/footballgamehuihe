import {createGame} from '../runtime.js';
import {preplanNextAction} from './continuous-preplan.js';
import {packPlaybackTransfer,unpackPlaybackTransfer} from './continuous-transfer.js';

const noop=()=>{},node={style:{},remove:noop,append:noop,appendChild:noop,replaceChildren:noop,addEventListener:noop,getContext:()=>({}),setAttribute:noop};
const shadow=createGame({headless:true,Math,crypto:globalThis.crypto,document:{createElement:()=>({...node}),getElementById:()=>({...node})},window:{},innerWidth:1920,innerHeight:1080,addEventListener:noop,Image:class{},Audio:class{play(){return Promise.resolve()}},requestAnimationFrame:noop,performance,location:{search:''},records:{update:noop,archive:noop,newMatch:noop},setTimeout,clearTimeout});
self.onmessage=({data})=>{
 const started=performance.now();
 try{unpackPlaybackTransfer(data);const plan=preplanNextAction(shadow,data.source,data.routineState,data.seed);self.postMessage(packPlaybackTransfer({id:data.id,plan,planMs:performance.now()-started}));}
 catch(error){self.postMessage({id:data.id,error:String(error?.stack||error)});}
};
