// Coherent per-player football personalities. The eight axes are the stored source of truth.
import {getPlayerEntity} from './player-entities.js';
export const PREFERENCE_KEYS=Object.freeze(['xBall','xRisk','xFinish','xRun','xDefense','xWidth','xObey','xTough']);
export const PREFERENCE_LABELS=Object.freeze({xBall:'传球 / 带球',xRisk:'稳妥 / 冒险',xFinish:'配合 / 射门',xRun:'接应 / 前插',xDefense:'补位 / 逼抢',xWidth:'中路 / 边路',xObey:'自主 / 服从',xTough:'谨慎 / 凶狠'});
const clip=x=>Math.max(-2,Math.min(2,x));
export function validatePreferences(value){if(!value||typeof value!=='object')throw Error('倾向须为对象');for(const [k,v] of Object.entries(value))if(!PREFERENCE_KEYS.includes(k)||!Number.isInteger(v)||v< -2||v>2)throw Error('倾向必须为−2、−1、0、1、2：'+k);return Object.fromEntries(PREFERENCE_KEYS.map(k=>[k,value[k]??0]));}
export const PREFERENCE_DATA=Object.freeze({version:'v553-personas',note:'coherent 32-player archetypes with personal discipline'});
export function defaultPreferences(player){const e=getPlayerEntity(player?.side===1?1:0,player?.num||1);return Object.fromEntries(PREFERENCE_KEYS.map(k=>[k,e.preferences[k]??0]));}
// Compatibility view for decision consumers; derived dynamically from the 8 axes.
export function projectAxes(a={}){const n=k=>clip(Number(a[k])||0);return {...a,pass:-n('xBall'),carry:n('xBall'),dribble:n('xBall'),shoot:n('xFinish'),protect:-n('xRisk'),risk:n('xRisk'),forwardRun:n('xRun'),support:-n('xRun'),press:n('xDefense'),cover:-n('xDefense'),width:n('xWidth'),left:n('xWidth'),center:-n('xWidth'),right:n('xWidth'),aerial:0,volley:0};}
// Position instructions use the same axes; continuous values preserve moderate role effects.
export function roleAxes(p={}){const n=k=>p[k]||0;return {xBall:clip((n('carry')-n('pass'))/2),xRisk:clip((n('dribble')+n('risk')-2*n('protect'))/4),xFinish:clip((n('shoot')-(n('pass')+n('carry'))/2)/2),xRun:clip((n('forwardRun')-n('support'))/2),xDefense:clip((n('press')-n('cover'))/2),xWidth:clip((n('width')+(n('left')+n('right'))/2-n('center'))/2),xObey:0,xTough:0};}
export function preferenceText(key,value){const [left,right]=(PREFERENCE_LABELS[key]||key).split(' / '),v=Number(value)||0;return Math.abs(v)<.05?'平衡':(Math.abs(v)>=1.5?'很偏':'偏')+(v<0?left:right);}
