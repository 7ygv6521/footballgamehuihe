import {event as e0} from './kickoff/v0_1.js';
import {event as e1} from './goal_kick/v0_1.js';
import {event as e2} from './corner/v0_1.js';
import {event as e3} from './throw_in/v0_1.js';
import {event as e4} from './direct_free/v0_1.js';
import {event as e5} from './penalty/v0_1.js';
import {event as n0} from './kickoff/v0_2.js';
import {event as n1} from './goal_kick/v0_2.js';
import {event as g3} from './goal_kick/v0_3.js';
import {event as g4} from './goal_kick/v0_4.js';
import {event as n2} from './corner/v0_2.js';
import {event as n3} from './throw_in/v0_2.js';
import {event as n4} from './direct_free/v0_2.js';
import {event as n5} from './penalty/v0_2.js';
import {corner,freeKick} from './restart-layout-v03.js';
import {goalKick as g5,freeKick as f4,penalty as p3,corner as c4} from './positioning-v04.js';
import {event as p4} from './penalty/v0_4.js';
export const EVENT_ENGINE_VERSION='5.31-event-engine-3';
const versions=Object.freeze([e0,e1,e2,e3,e4,e5,n0,n1,n2,n3,n4,n5,g3,g4,corner,freeKick,g5,f4,p3,c4,p4]);
export const EVENT_LABELS=Object.freeze(Object.fromEntries(versions.map(e=>[e.kind,e.label])));
export const EVENT_VERSIONS=Object.freeze(Object.fromEntries(Object.keys(EVENT_LABELS).map(kind=>[kind,Object.freeze(Object.fromEntries(versions.filter(e=>e.kind===kind).map(e=>[e.version,e])))])));
export function resolveEventVersions(input={}){return Object.freeze(Object.fromEntries(Object.keys(EVENT_LABELS).map(kind=>{const version=input[kind]||(({goal_kick:'0.5',direct_free:'0.4',corner:'0.4',penalty:'0.4'}[kind]||'0.2'));if(!EVENT_VERSIONS[kind][version])throw Error('不支持的事件版本：'+kind+' '+version);return [kind,version];})));}
export function eventVersion(kind,manifest){const version=manifest[kind],event=EVENT_VERSIONS[kind]?.[version];if(!event)throw Error('事件版本不存在：'+kind+' '+version);return event;}
