import {simulate} from './simulate.js';
self.onmessage=({data})=>{try{self.postMessage({record:simulate(data.key,data.seed)});}catch(e){self.postMessage({error:String(e.message)});}};