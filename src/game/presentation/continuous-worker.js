import {installPlanner} from './planner-endpoint.js';
installPlanner({listen:fn=>{self.onmessage=e=>fn(e.data);},send:data=>self.postMessage(data)},performance);
