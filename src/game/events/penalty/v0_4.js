import {event as ordinarySetup} from './v0_2.js';
// Legal setup only. A live rebound uses the ordinary loose-ball decision.
export const event=Object.freeze({...ordinarySetup,version:'0.4'});
