// Exercise the actual embedded modules against a non-rendering test DOM.
import {JSDOM} from 'jsdom';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
const html=fs.readFileSync('coach-preview/Football-V5.66.4.html','utf8');
const json=html.split('type="application/json">')[1].split('</script>')[0];
const payload=JSON.parse(json);
assert.equal(payload.pages.index.body.includes('id="coach-report"'),true);
assert(!payload.pages.index.js.includes('/game-v5-28-preferences/assets/'));
const empty=()=>{};
const ctx=new Proxy({measureText:t=>({width:t.length*9}),createLinearGradient:()=>({addColorStop:empty}),createRadialGradient:()=>({addColorStop:empty})},{get:(o,k)=>o[k]||empty});
async function mount(key){
 const p=payload.pages[key];
 const dom=new JSDOM('<!doctype html><body>'+p.body+'</body>',{url:'https://unit.invalid/Football-V5.66.4.html'+(key==='index'?'':'?career=1')});
 const w=dom.window;
 for(const name of ['window','document','location','localStorage','Option','HTMLElement','HTMLCanvasElement','Event','CustomEvent','innerWidth','innerHeight','Image','Audio','Node','HTMLInputElement','Element','HTMLSelectElement','sessionStorage'])globalThis[name]=w[name];
 globalThis.offlineImages=payload.data;globalThis.plannerURL='blob:mock';
 globalThis.requestAnimationFrame=empty;globalThis.cancelAnimationFrame=empty;
 globalThis.addEventListener=w.addEventListener.bind(w);
 globalThis.getComputedStyle=w.getComputedStyle.bind(w);
 w.HTMLCanvasElement.prototype.getContext=()=>ctx;
 w.HTMLImageElement.prototype.decode=async()=>{};
 w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
 w.HTMLDialogElement.prototype.close=function(){this.open=false};
 globalThis.records={update:empty,archive:empty,newMatch:empty,show:empty};
 globalThis.ResizeObserver=class {observe(){}disconnect(){}};
 const file='./'+key+'-test.mjs';
 fs.writeFileSync(file,p.js);
 const entry=await import(pathToFileURL(file).href);
 if(key==='index'){
  const report=document.querySelector('#coach-report');
  report.click();
  const controls=document.querySelectorAll('#staff-review select');
  assert.equal(controls.length,2);
  assert.equal(controls[0].options.length,3);assert.equal(controls[1].options.length,6);
  controls[0].value=1;controls[0].dispatchEvent(new w.Event('change'));
  controls[1].value=4;controls[1].dispatchEvent(new w.Event('change'));
  const g=entry.game;
  g.startMatch();
  assert.equal(g.state.aiTacticalPlan.label,'中级·反击');
  g.render();
  for(let i=0;i<3600&&g.state.phase!=='end';i++){
   if(g.state.phase==='halftime'){g.resumeSecondHalf();continue}
   if(g.state.phase==='tactics')g.advanceRound();
   if(!g.state.event)g.chooseAutoAction(g.state.nextSide);
   const e=g.state.event;if(!e)continue;
   e.elapsed=e.duration;g.updateEventMotion(e);g.finishEvent();
  }
  assert.equal(g.state.phase,'end');
  g.render();report.click();
  assert(document.querySelector('#staff-review section').textContent.includes('中级·反击'));
  assert.equal(g.state.touchline.plans[0],null);
  assert(document.querySelector('#staff-review section').textContent.includes('首发号码'));
  assert(document.querySelector('#staff-review section').textContent.includes('开场替补'));
  console.log('PACKED MATCH PASS',g.state.aiTacticalPlan.label);
 }else{
  assert.equal(document.querySelectorAll('#club option').length,11);
  console.log('PACKED CAREER PASS');
 }
}
await mount('index');await mount('career');process.exit(0);
