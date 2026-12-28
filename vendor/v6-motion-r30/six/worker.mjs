import {record} from './tape.mjs';
import {fixtures} from './menu.mjs';
self.onmessage=e=>{
 const {index,custom}=e.data,opts=fixtures[index-1];
 const data=record(custom??opts.seed,opts,progress=>self.postMessage({progress}));
 self.postMessage({data},[data.motion.buffer,data.balls.buffer,data.info.buffer]);
 self.close()
}