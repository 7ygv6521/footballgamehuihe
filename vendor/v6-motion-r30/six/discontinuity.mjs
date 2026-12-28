import {record,createTape} from './tape.mjs';
const n=+process.env.OFFSET*+process.env.SIZE+Number(process.argv[2]),seed=5031+n,rec=record(seed,{halfSecs:240,shapes:[n%10,(n*7+3)%10]}),c=createTape(rec);
for(const e of c.events){const b=c.ballAt(e.time);if(Math.hypot(e.x-b[0],e.y-b[1],e.z-b[2])>.003)console.log("MISMATCH6",seed,JSON.stringify(e),b)}
