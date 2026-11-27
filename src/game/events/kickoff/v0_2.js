import {assignRestartTargets} from '../targets-v02.js';
export const event=Object.freeze({kind:'kickoff',label:'中圈开球',version:'0.2',plannerVersion:'0.2',plan:scene=>assignRestartTargets({...scene,kind:'kickoff'})});
