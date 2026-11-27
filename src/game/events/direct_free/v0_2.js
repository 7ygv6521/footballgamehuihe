import {assignRestartTargets} from '../targets-v02.js';
export const event=Object.freeze({kind:'direct_free',label:'任意球',version:'0.2',plannerVersion:'0.2',plan:scene=>assignRestartTargets({...scene,kind:'direct_free'})});
