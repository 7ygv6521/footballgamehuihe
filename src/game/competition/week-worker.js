import {simulate} from './simulate.js';
self.onmessage=({data:{season,week,fixture}})=>{
 try{self.postMessage({result:simulate(season,week,fixture)})}catch(error){self.postMessage({error:String(error.stack||error)})}
};