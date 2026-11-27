import {assignRestartTargets} from '../targets-v02.js';
export const event=Object.freeze({kind:'goal_kick',label:'球门球',version:'0.2',plannerVersion:'0.2',plan:scene=>assignRestartTargets({...scene,kind:'goal_kick'})});
