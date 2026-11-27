import {assignRestartTargets} from '../targets-v01.js';
export const event=Object.freeze({kind:'goal_kick',label:'球门球',version:'0.1',plannerVersion:'0.1',plan:scene=>assignRestartTargets({...scene,kind:'goal_kick'})});
