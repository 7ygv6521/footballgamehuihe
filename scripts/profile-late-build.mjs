// Add temporary timing probes to an isolated worktree only.
import fs from 'node:fs';
const runtime='src/game/runtime.js',controller='src/game/presentation/continuous-controller.js';
const hook="const timed=(name,fn)=>globalThis.frameProbe?globalThis.frameProbe(name,fn):fn();\n";
let s=fs.readFileSync(runtime,'utf8');
function replace(a,b){if(!s.includes(a))throw Error(a);s=s.replace(a,b);}
replace('try{update(dt);render();}',"try{timed('update',()=>update(dt*(globalThis.profileClockRate||1)));timed('draw',()=>render());}");
replace('      finishEvent();',"      timed('finish',()=>finishEvent());");
replace('if (state.timer<=0) chooseAutoAction(state.nextSide);',"if (state.timer<=0) timed('choose',()=>chooseAutoAction(state.nextSide));");
fs.writeFileSync(runtime,hook+s);
s=fs.readFileSync(controller,'utf8');
for(const name of ['send','receive','apply']){
 const needle='function '+name+'(';
 replace(needle,'function '+name+"(...args){return timed('"+name+"',()=>instrumented"+name+"(...args));}\n function instrumented"+name+'(');
}
fs.writeFileSync(controller,hook+s);
// On the unmodified reference runtime capture the input to serialization, so
// a slow send that fails before postMessage remains reproducible as well.
if(process.env.CAPTURE_FIXTURES){
 let controllerText=fs.readFileSync(controller,'utf8');
 const before='copyForPlaybackTransfer(game.exportRoutineRuntime())';
 if(!controllerText.includes(before))throw Error('Reference export missing');
 controllerText=controllerText.replace(before,'copyForPlaybackTransfer(((value)=>{globalThis.captureRawQueue?.(source,value);return value;})(game.exportRoutineRuntime()))');
 fs.writeFileSync(controller,controllerText);
}
