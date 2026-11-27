import {assignRestartTargets} from '../targets-v01.js';
export const event=Object.freeze({kind:'direct_free',label:'任意球',version:'0.1',plannerVersion:'0.1',plan:scene=>assignRestartTargets({...scene,kind:'direct_free'})});
