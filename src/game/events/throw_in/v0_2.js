import {assignRestartTargets} from '../targets-v02.js';
export const event=Object.freeze({kind:'throw_in',label:'界外球',version:'0.2',plannerVersion:'0.2',plan:scene=>assignRestartTargets({...scene,kind:'throw_in'})});
