// 6 逼抢靠近: the four beat boundaries are shared by the visible script and
// the sampler. This action establishes pressure; it never awards a tackle.
export const PRESS_DURATION=1.25;
const beat=(time,atom,ball,people,end)=>({until:time/PRESS_DURATION,atom,ball,people,end,time});
export const PRESS_BEATS=Object.freeze([
 beat(.16,'启动','控球=蓝队9号；球留在脚边','红队4号:面向持球者起跑准备；蓝队9号:原地观察','准备接近'),
 beat(.56,'快速靠近','控球=蓝队9号；球不移动','红队4号:沿场上位置接近至相邻范围；蓝队9号:保持原格','接近但未触球'),
 beat(.82,'降速封线','控球=蓝队9号；球仍在脚边','红队4号:减速并面向持球者站稳；蓝队9号:轻微护球，不离开原格','形成压迫'),
 beat(1.25,'稳住','控球=蓝队9号；球不换主人','红队4号:保持封线；蓝队9号:保持控球','等待下一次比赛决策'),
]);
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x);};
const lerp=(a,b,q)=>a+(b-a)*ease(q);

export function samplePressScene(time){
 const t=Math.max(0,Math.min(PRESS_DURATION,time)),start=PRESS_BEATS[0].time,approach=PRESS_BEATS[1].time,settle=PRESS_BEATS[2].time;
 const defenderX=t<start?61.5:t<approach?lerp(61.5,57.5,(t-start)/(approach-start)):t<settle?lerp(57.5,57.1,(t-approach)/(settle-approach)):57.1;
 const defenderPose=t<start?'start':t<approach?(t-start)% .24<.12?'sprintLow':'sprintHigh':t<settle?'brake':'defend';
 const carrierPose=t<approach?'stand':t<settle?'shield':'stand';
 return {actors:[
  {x:54,y:34,pose:carrierPose,dir:1,num:'9',color:'#1e6fff'},
  {x:defenderX,y:34,pose:defenderPose,dir:-1,num:'4',color:'#e53935'},
 ],ball:{x:55.1,y:34,z:0},label:'逼抢到位 · 尚未抢断 · 9号仍控制球',legacy:true,beat:PRESS_BEATS.findIndex(b=>t<b.time)};
}
