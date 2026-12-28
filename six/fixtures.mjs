import {match,tick} from './rules.mjs';
const index=+process.env.OFFSET*+process.env.SIZE+Number(process.argv[2]);
const seed=+(process.env.BASE||5031)+index,shapes=[index%10,(index*7+3)%10];
const w=match(seed,{shapes,halfSecs:240});
while(w.phase!=='end')tick(w);
const events=w.log.filter(e=>['goal','shot','header','corner','save','setup','offside','tackle','slide','pass','trap'].includes(e.type));
const highlights=events.filter(e=>['goal','save','shot','header'].includes(e.type)).map(e=>[e.type,e.t,e.id,Math.round(e.x),Math.round(e.z),e.restart||'',!!e.ownGoal]);
console.log('PICK6 '+JSON.stringify({seed,shapes,score:w.score,shots:w.stats.shot,highlights}));