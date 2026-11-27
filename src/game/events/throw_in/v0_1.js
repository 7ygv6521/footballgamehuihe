import {assignRestartTargets} from '../targets-v01.js';
export const event=Object.freeze({kind:'throw_in',label:'界外球',version:'0.1',plannerVersion:'0.1',plan:scene=>assignRestartTargets({...scene,kind:'throw_in'})});
