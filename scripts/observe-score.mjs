import assert from 'node:assert/strict';
import {createSeason} from '../src/game/competition/season.js';
import {countMatchStatistics} from '../src/game/match-statistics.js';
import {createGame} from '../src/game/runtime.js';
import {configureFixture,fixtureResult} from '../src/game/competition/fixture.js';

const rng=seed=>()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const original=Math.random;
function play(index){
 const seeds=[124809+index*5119,172377+index*1151];
 Math.random=rng(2753221+index*16381);
 const club=index%10,s=createSeason(club),w=s.weeks.find(x=>x.kind==='league'&&x.round===1+Math.floor(index/10)%6*3);
 const f=w.games.find(x=>x.home===club||x.away===club);
 s.plan.formation=(index%10+Math.floor(index/10)*3)%10;
 const noop=()=>{};
const node = {
  style: {},
  remove: noop,
  appendChild: noop,
  append: noop,
  replaceChildren: noop,
  addEventListener: noop,
  getContext: () => ({}),
  setAttribute: noop,
};
const game = createGame({
  headless: true,formRandom:()=>seeds.shift()/4294967296,
  Math,
  crypto: globalThis.crypto,
  document: { createElement: () => ({ ...node }), getElementById: () => ({ ...node }) },
  window: {},
  innerWidth: 1920,
  innerHeight: 1080,
  addEventListener: noop,
  Image: class {},
  Audio: class {
    play() {
      return Promise.resolve();
    }
  },
  requestAnimationFrame: noop,
  performance: { now: () => 0 },
  location: { search: '' },
  records: { update: noop, archive: noop, newMatch: noop },
  setTimeout: noop,
  clearTimeout: noop,
});


const ids=configureFixture(game,s,w,f);


 const ps=()=>game.teams.flat(),goals=[],snap={};
 const snapshot=k=>snap[k]=ps().map(p=>p.side*1000+p.mental*10+p.formTier+2);
 const actions=[],tactics=[],goalevents=[];
 game.startMatch();
 let ht=false,transfers=0;
 for(let i=0;i<3500&&game.state.phase!=='end';i++){
   if(game.state.phase==='halftime'){snapshot('h');ht=true;game.resumeSecondHalf();continue}
   if(game.state.phase==='tactics')game.advanceRound();
   if(!game.state.event)game.chooseAutoAction(game.state.nextSide);
   const e=game.state.event;
   if(!e)continue;
   const round=game.state.round,score=[...game.state.score];
   if(round>=68&&!snap.l)snapshot('l');

   const changes=game.state.aiTacticalPlan?.changes||0,orders=game.state.coachOrders.slice();
   if(round>40&&tactics.at(-1)?.[0]!==round)tactics.push([round,score[1]-score[0],orders[0],orders[1],changes,game.state.aiTacticalPlan?.lastRound]);
   const side=e.side,depth=(x)=>side===0?x:116.052631578947-x;
   const behind=game.teams[side]?.filter(p=>!p.sentOff&&!p.role.includes('门将')&&depth(e.initialPositions?.get(p)?.x??p.x)<58.0263).length;
   const b=game.state.actionHistory.length;
   const prior=game.teams.map(t=>t.map(p=>[p,p.formTier]));
   e.elapsed=e.duration;game.updateEventMotion(e);game.finishEvent();
   if(round>40){
    for(const rec of game.state.actionHistory.slice(b)){
      const f=k=>(rec.eventFacts||[]).filter(a=>a.key===k).reduce((n,a)=>n+a.count,0);
      const action=({pass:'p',carry:'c',shoot:'s',scramble:'x',duel:'d',tackle:'t'})[rec.action]||rec.action;
      const start=rec.start||e.start,target=rec.intendedTarget||e.target;
      actions.push([round,rec.side,action,Math.round(depth(start?.x)),Math.round(depth(target?.x)),behind,
       rec.rules?.restart?.kind||0,rec.rules?.verdict?.kind||0,f('shots'),f('goals'),f('protectActions'),f('pressureActions'),f('tacklesWon'),f('passInterceptions'),rec.result?.outcome||0,game.state.carrier?.side??-1]);
    }
   }
   const scored=game.state.score.findIndex((v,j)=>v>score[j]);
   if(scored>=0){goals.push([round,scored]);goalevents.push([round,scored,score[0],score[1],prior.map(ps=>ps.map(([p,t])=>[p.mental,t,p.formTier]))]);}
 }
 assert(ht&&snap.l&&game.state.phase==='end');
 assert.equal(game.state.matchForm.lastTick,80);

 snapshot('z');Math.random=original;
 const history=game.state.actionHistory,all=countMatchStatistics(history).totals;
 const late=countMatchStatistics(history.filter(e=>e.round>=68)).totals;
 return {index,goals,tactics,actions,goalevents,plan:game.state.aiTacticalPlan?.history||[],subs:game.state.subsUsed,score:game.state.score};
}

const fixtures=[{"index":1,"ht":[2,1],"ft":[3,1],"goals":[[22,1],[24,0],[40,0],[59,0]]},{"index":4,"ht":[1,0],"ft":[2,1],"goals":[[38,0],[57,0],[61,1]]},{"index":5,"ht":[1,2],"ft":[2,3],"goals":[[13,1],[21,0],[33,1],[53,0],[69,1]]},{"index":6,"ht":[2,1],"ft":[2,2],"goals":[[2,0],[15,0],[36,1],[54,1]]},{"index":12,"ht":[1,0],"ft":[1,0],"goals":[[11,0]]},{"index":17,"ht":[0,1],"ft":[1,2],"goals":[[37,1],[51,1],[62,0]]},{"index":18,"ht":[3,2],"ft":[3,2],"goals":[[4,1],[29,1],[33,0],[36,0],[39,0]]},{"index":21,"ht":[2,1],"ft":[2,2],"goals":[[8,1],[12,0],[36,0],[79,1]]},{"index":23,"ht":[1,0],"ft":[4,1],"goals":[[32,0],[46,0],[52,0],[63,1],[65,0]]},{"index":27,"ht":[1,0],"ft":[2,0],"goals":[[4,0],[57,0]]},{"index":28,"ht":[1,0],"ft":[2,0],"goals":[[21,0],[49,0]]},{"index":31,"ht":[0,1],"ft":[0,2],"goals":[[16,1],[56,1]]},{"index":33,"ht":[2,1],"ft":[4,1],"goals":[[9,1],[19,0],[27,0],[55,0],[71,0]]},{"index":34,"ht":[0,1],"ft":[0,2],"goals":[[5,1],[64,1]]},{"index":35,"ht":[0,1],"ft":[2,2],"goals":[[24,1],[49,1],[65,0],[70,0]]},{"index":37,"ht":[0,1],"ft":[1,2],"goals":[[21,1],[52,0],[71,1]]},{"index":38,"ht":[0,1],"ft":[3,2],"goals":[[25,1],[45,0],[61,0],[65,1],[76,0]]},{"index":39,"ht":[2,1],"ft":[2,2],"goals":[[9,0],[26,1],[39,0],[77,1]]},{"index":41,"ht":[1,2],"ft":[2,3],"goals":[[5,1],[29,0],[38,1],[54,0],[60,1]]},{"index":46,"ht":[1,2],"ft":[2,5],"goals":[[10,0],[17,1],[26,1],[43,1],[47,0],[68,1],[77,1]]},{"index":50,"ht":[1,0],"ft":[3,1],"goals":[[26,0],[49,0],[58,1],[74,0]]},{"index":56,"ht":[2,3],"ft":[3,3],"goals":[[5,0],[11,1],[28,1],[29,1],[32,0],[79,0]]},{"index":57,"ht":[1,0],"ft":[1,1],"goals":[[15,0],[56,1]]},{"index":58,"ht":[0,1],"ft":[1,1],"goals":[[15,1],[48,0]]},{"index":59,"ht":[1,0],"ft":[2,0],"goals":[[29,0],[80,0]]},{"index":64,"ht":[0,1],"ft":[0,1],"goals":[[29,1]]},{"index":65,"ht":[1,2],"ft":[2,3],"goals":[[12,0],[22,1],[30,1],[57,0],[60,1]]},{"index":66,"ht":[2,1],"ft":[2,2],"goals":[[17,0],[28,1],[29,0],[67,1]]},{"index":69,"ht":[1,0],"ft":[2,0],"goals":[[30,0],[74,0]]},{"index":70,"ht":[1,0],"ft":[2,0],"goals":[[26,0],[80,0]]},{"index":72,"ht":[1,2],"ft":[4,2],"goals":[[13,1],[23,1],[29,0],[47,0],[67,0],[80,0]]},{"index":74,"ht":[2,1],"ft":[3,1],"goals":[[6,0],[30,0],[36,1],[74,0]]},{"index":76,"ht":[2,3],"ft":[2,5],"goals":[[6,1],[12,1],[15,0],[26,1],[35,0],[56,1],[62,1]]},{"index":77,"ht":[1,0],"ft":[2,1],"goals":[[21,0],[47,1],[55,0]]},{"index":79,"ht":[0,1],"ft":[2,3],"goals":[[23,1],[44,0],[63,1],[66,1],[73,0]]},{"index":80,"ht":[2,1],"ft":[3,2],"goals":[[12,1],[24,0],[26,0],[70,0],[75,1]]},{"index":82,"ht":[2,1],"ft":[3,2],"goals":[[8,1],[30,0],[32,0],[56,1],[57,0]]},{"index":84,"ht":[0,1],"ft":[1,3],"goals":[[12,1],[63,0],[70,1],[76,1]]},{"index":88,"ht":[1,0],"ft":[2,0],"goals":[[36,0],[65,0]]},{"index":93,"ht":[1,0],"ft":[1,0],"goals":[[35,0]]},{"index":98,"ht":[2,3],"ft":[4,4],"goals":[[5,1],[10,0],[15,1],[17,1],[31,0],[51,1],[59,0],[69,0]]},{"index":99,"ht":[1,0],"ft":[1,0],"goals":[[13,0]]},{"index":100,"ht":[1,0],"ft":[1,1],"goals":[[14,0],[67,1]]},{"index":103,"ht":[1,2],"ft":[2,3],"goals":[[6,1],[29,0],[36,1],[45,0],[75,1]]},{"index":105,"ht":[0,1],"ft":[2,1],"goals":[[29,1],[57,0],[75,0]]},{"index":108,"ht":[1,0],"ft":[2,1],"goals":[[18,0],[72,1],[77,0]]},{"index":110,"ht":[1,2],"ft":[1,2],"goals":[[27,1],[30,1],[35,0]]},{"index":112,"ht":[0,1],"ft":[0,2],"goals":[[25,1],[54,1]]},{"index":118,"ht":[1,0],"ft":[2,2],"goals":[[40,0],[53,1],[60,1],[78,0]]},{"index":119,"ht":[1,0],"ft":[1,0],"goals":[[24,0]]},{"index":121,"ht":[1,0],"ft":[2,1],"goals":[[27,0],[42,0],[59,1]]},{"index":123,"ht":[1,0],"ft":[1,0],"goals":[[37,0]]},{"index":124,"ht":[1,0],"ft":[1,1],"goals":[[25,0],[57,1]]},{"index":125,"ht":[2,3],"ft":[4,5],"goals":[[6,1],[10,0],[18,1],[25,1],[32,0],[55,0],[62,1],[65,0],[80,1]]},{"index":130,"ht":[2,1],"ft":[3,2],"goals":[[8,0],[19,1],[39,0],[62,1],[64,0]]},{"index":132,"ht":[2,3],"ft":[2,5],"goals":[[12,0],[17,1],[26,1],[28,1],[31,0],[44,1],[66,1]]},{"index":133,"ht":[2,1],"ft":[3,2],"goals":[[13,0],[22,0],[33,1],[60,1],[62,0]]},{"index":134,"ht":[0,1],"ft":[0,3],"goals":[[3,1],[50,1],[78,1]]},{"index":138,"ht":[1,0],"ft":[2,2],"goals":[[5,0],[56,1],[65,0],[68,1]]},{"index":139,"ht":[2,1],"ft":[3,1],"goals":[[5,0],[12,0],[21,1],[52,0]]},{"index":141,"ht":[2,3],"ft":[3,4],"goals":[[4,1],[14,1],[19,0],[26,1],[37,0],[45,1],[71,0]]},{"index":142,"ht":[1,2],"ft":[1,3],"goals":[[10,1],[14,0],[36,1],[62,1]]},{"index":143,"ht":[1,0],"ft":[1,1],"goals":[[26,0],[67,1]]},{"index":148,"ht":[2,1],"ft":[2,2],"goals":[[10,1],[20,0],[33,0],[50,1]]},{"index":150,"ht":[3,2],"ft":[3,2],"goals":[[2,0],[9,0],[19,1],[34,0],[40,1]]},{"index":153,"ht":[2,1],"ft":[5,1],"goals":[[10,1],[20,0],[27,0],[53,0],[60,0],[74,0]]},{"index":154,"ht":[0,1],"ft":[0,1],"goals":[[33,1]]},{"index":157,"ht":[2,1],"ft":[2,2],"goals":[[10,0],[20,1],[28,0],[50,1]]},{"index":158,"ht":[1,0],"ft":[1,0],"goals":[[36,0]]},{"index":160,"ht":[0,1],"ft":[1,1],"goals":[[14,1],[54,0]]},{"index":164,"ht":[0,1],"ft":[1,3],"goals":[[18,1],[42,0],[66,1],[74,1]]},{"index":168,"ht":[0,1],"ft":[3,1],"goals":[[11,1],[51,0],[56,0],[65,0]]},{"index":174,"ht":[0,1],"ft":[2,2],"goals":[[13,1],[49,1],[59,0],[74,0]]},{"index":175,"ht":[1,0],"ft":[1,0],"goals":[[40,0]]},{"index":176,"ht":[1,0],"ft":[1,1],"goals":[[36,0],[51,1]]},{"index":177,"ht":[1,2],"ft":[2,3],"goals":[[6,0],[12,1],[18,1],[48,0],[61,1]]},{"index":180,"ht":[0,1],"ft":[3,2],"goals":[[16,1],[45,1],[53,0],[68,0],[75,0]]},{"index":182,"ht":[1,0],"ft":[3,1],"goals":[[38,0],[46,0],[67,1],[70,0]]},{"index":183,"ht":[1,0],"ft":[2,2],"goals":[[38,0],[43,1],[60,1],[77,0]]},{"index":185,"ht":[1,0],"ft":[1,1],"goals":[[4,0],[70,1]]},{"index":187,"ht":[1,0],"ft":[2,0],"goals":[[15,0],[50,0]]},{"index":188,"ht":[0,1],"ft":[3,3],"goals":[[33,1],[44,0],[49,0],[55,1],[65,1],[69,0]]},{"index":189,"ht":[2,1],"ft":[3,2],"goals":[[15,0],[27,0],[34,1],[55,0],[66,1]]},{"index":191,"ht":[1,0],"ft":[4,1],"goals":[[11,0],[59,1],[64,0],[68,0],[78,0]]},{"index":194,"ht":[1,0],"ft":[1,3],"goals":[[26,0],[47,1],[56,1],[74,1]]},{"index":195,"ht":[0,1],"ft":[3,3],"goals":[[18,1],[43,1],[48,0],[62,0],[73,1],[78,0]]},{"index":198,"ht":[0,1],"ft":[1,2],"goals":[[17,1],[47,1],[77,0]]},{"index":202,"ht":[1,0],"ft":[2,1],"goals":[[19,0],[61,0],[76,1]]},{"index":207,"ht":[0,1],"ft":[0,3],"goals":[[20,1],[66,1],[78,1]]},{"index":208,"ht":[2,1],"ft":[3,3],"goals":[[6,0],[28,0],[39,1],[50,1],[56,1],[74,0]]},{"index":211,"ht":[2,1],"ft":[4,1],"goals":[[13,1],[30,0],[37,0],[44,0],[64,0]]},{"index":213,"ht":[1,0],"ft":[4,1],"goals":[[19,0],[48,0],[56,1],[60,0],[75,0]]},{"index":215,"ht":[2,1],"ft":[5,1],"goals":[[6,0],[10,0],[20,1],[46,0],[63,0],[67,0]]},{"index":219,"ht":[0,1],"ft":[1,1],"goals":[[18,1],[69,0]]},{"index":220,"ht":[1,0],"ft":[1,0],"goals":[[33,0]]},{"index":225,"ht":[3,2],"ft":[4,3],"goals":[[4,0],[22,1],[25,0],[29,1],[34,0],[68,0],[73,1]]},{"index":229,"ht":[1,0],"ft":[5,1],"goals":[[17,0],[43,0],[53,0],[56,1],[69,0],[73,0]]},{"index":232,"ht":[1,2],"ft":[1,3],"goals":[[6,1],[15,0],[34,1],[64,1]]},{"index":235,"ht":[1,2],"ft":[1,2],"goals":[[28,0],[33,1],[40,1]]},{"index":236,"ht":[1,0],"ft":[2,1],"goals":[[40,0],[56,1],[67,0]]},{"index":237,"ht":[0,1],"ft":[1,2],"goals":[[19,1],[66,0],[74,1]]},{"index":241,"ht":[2,1],"ft":[3,3],"goals":[[10,1],[24,0],[34,0],[46,1],[51,1],[78,0]]},{"index":245,"ht":[1,0],"ft":[1,0],"goals":[[31,0]]},{"index":246,"ht":[1,0],"ft":[3,1],"goals":[[25,0],[67,1],[71,0],[77,0]]},{"index":248,"ht":[1,0],"ft":[1,0],"goals":[[22,0]]},{"index":249,"ht":[1,0],"ft":[2,3],"goals":[[33,0],[43,1],[45,0],[54,1],[65,1]]},{"index":251,"ht":[1,0],"ft":[1,1],"goals":[[7,0],[72,1]]},{"index":252,"ht":[0,1],"ft":[1,2],"goals":[[4,1],[60,1],[72,0]]},{"index":255,"ht":[1,2],"ft":[3,3],"goals":[[15,0],[34,1],[37,1],[53,0],[72,1],[77,0]]},{"index":261,"ht":[1,2],"ft":[3,4],"goals":[[4,0],[33,1],[40,1],[44,1],[61,0],[65,1],[80,0]]},{"index":262,"ht":[2,1],"ft":[2,2],"goals":[[4,0],[34,1],[37,0],[51,1]]},{"index":269,"ht":[2,1],"ft":[4,2],"goals":[[15,0],[19,0],[32,1],[47,0],[57,1],[78,0]]},{"index":270,"ht":[1,0],"ft":[1,3],"goals":[[19,0],[59,1],[73,1],[80,1]]},{"index":272,"ht":[1,0],"ft":[1,0],"goals":[[30,0]]},{"index":273,"ht":[1,2],"ft":[1,3],"goals":[[5,1],[18,1],[30,0],[56,1]]},{"index":275,"ht":[2,3],"ft":[4,3],"goals":[[15,0],[16,1],[22,1],[28,0],[34,1],[53,0],[62,0]]},{"index":276,"ht":[1,2],"ft":[1,3],"goals":[[24,0],[26,1],[36,1],[65,1]]},{"index":277,"ht":[1,0],"ft":[3,0],"goals":[[20,0],[53,0],[76,0]]},{"index":280,"ht":[1,0],"ft":[1,0],"goals":[[25,0]]},{"index":281,"ht":[1,0],"ft":[2,0],"goals":[[33,0],[56,0]]},{"index":282,"ht":[3,2],"ft":[3,3],"goals":[[20,1],[24,0],[28,1],[32,0],[36,0],[76,1]]},{"index":285,"ht":[1,2],"ft":[2,3],"goals":[[5,1],[12,0],[24,1],[59,1],[73,0]]},{"index":287,"ht":[1,0],"ft":[2,0],"goals":[[19,0],[67,0]]},{"index":290,"ht":[0,1],"ft":[0,3],"goals":[[20,1],[54,1],[79,1]]},{"index":291,"ht":[1,0],"ft":[3,1],"goals":[[15,0],[46,1],[55,0],[60,0]]},{"index":292,"ht":[0,1],"ft":[0,2],"goals":[[34,1],[44,1]]},{"index":294,"ht":[1,0],"ft":[1,1],"goals":[[30,0],[62,1]]},{"index":295,"ht":[2,1],"ft":[3,2],"goals":[[4,1],[8,0],[12,0],[43,1],[72,0]]},{"index":296,"ht":[2,1],"ft":[4,2],"goals":[[19,0],[22,1],[35,0],[48,0],[55,0],[75,1]]},{"index":298,"ht":[1,2],"ft":[2,4],"goals":[[11,1],[15,0],[32,1],[45,1],[69,1],[72,0]]},{"index":300,"ht":[1,2],"ft":[1,2],"goals":[[6,1],[15,0],[40,1]]},{"index":301,"ht":[1,0],"ft":[2,0],"goals":[[30,0],[73,0]]},{"index":302,"ht":[1,0],"ft":[2,1],"goals":[[35,0],[53,0],[57,1]]},{"index":304,"ht":[2,1],"ft":[3,3],"goals":[[9,0],[19,1],[34,0],[50,1],[57,1],[60,0]]},{"index":306,"ht":[0,1],"ft":[3,1],"goals":[[25,1],[43,0],[51,0],[71,0]]},{"index":307,"ht":[1,0],"ft":[1,1],"goals":[[29,0],[46,1]]},{"index":308,"ht":[1,0],"ft":[2,0],"goals":[[11,0],[61,0]]},{"index":310,"ht":[1,2],"ft":[1,4],"goals":[[5,0],[18,1],[37,1],[63,1],[73,1]]},{"index":312,"ht":[1,0],"ft":[3,1],"goals":[[13,0],[44,0],[62,1],[78,0]]},{"index":313,"ht":[1,0],"ft":[2,2],"goals":[[7,0],[59,1],[62,0],[80,1]]},{"index":314,"ht":[1,2],"ft":[2,4],"goals":[[27,0],[36,1],[40,1],[50,1],[66,1],[75,0]]},{"index":315,"ht":[1,0],"ft":[2,2],"goals":[[18,0],[57,1],[64,1],[78,0]]},{"index":316,"ht":[0,1],"ft":[1,2],"goals":[[36,1],[44,0],[63,1]]},{"index":318,"ht":[2,1],"ft":[3,2],"goals":[[2,0],[17,0],[26,1],[61,1],[77,0]]},{"index":326,"ht":[1,0],"ft":[3,2],"goals":[[40,0],[63,1],[66,0],[68,1],[80,0]]},{"index":327,"ht":[1,2],"ft":[1,8],"goals":[[14,1],[17,0],[36,1],[44,1],[47,1],[52,1],[59,1],[65,1],[77,1]]},{"index":336,"ht":[0,1],"ft":[2,4],"goals":[[29,1],[48,1],[58,0],[61,1],[69,0],[75,1]]},{"index":341,"ht":[0,1],"ft":[0,5],"goals":[[14,1],[52,1],[59,1],[72,1],[80,1]]},{"index":346,"ht":[1,2],"ft":[2,3],"goals":[[8,1],[18,0],[39,1],[44,0],[67,1]]},{"index":348,"ht":[1,2],"ft":[1,3],"goals":[[5,1],[14,0],[33,1],[62,1]]},{"index":349,"ht":[0,1],"ft":[1,2],"goals":[[28,1],[46,1],[63,0]]},{"index":351,"ht":[1,0],"ft":[4,1],"goals":[[37,0],[48,0],[52,0],[71,1],[78,0]]},{"index":356,"ht":[1,0],"ft":[3,2],"goals":[[3,0],[43,0],[47,1],[65,0],[66,1]]},{"index":357,"ht":[0,1],"ft":[0,3],"goals":[[14,1],[47,1],[57,1]]},{"index":359,"ht":[0,1],"ft":[1,1],"goals":[[3,1],[68,0]]},{"index":370,"ht":[1,0],"ft":[2,0],"goals":[[21,0],[58,0]]},{"index":372,"ht":[1,0],"ft":[2,1],"goals":[[5,0],[45,1],[80,0]]},{"index":373,"ht":[1,2],"ft":[2,3],"goals":[[7,1],[35,0],[40,1],[53,1],[55,0]]},{"index":374,"ht":[0,1],"ft":[0,1],"goals":[[12,1]]},{"index":375,"ht":[1,2],"ft":[2,2],"goals":[[5,1],[31,1],[40,0],[80,0]]},{"index":378,"ht":[1,0],"ft":[2,1],"goals":[[29,0],[55,1],[64,0]]},{"index":379,"ht":[1,0],"ft":[2,0],"goals":[[35,0],[66,0]]},{"index":380,"ht":[2,1],"ft":[5,4],"goals":[[16,0],[21,1],[32,0],[47,0],[53,1],[63,1],[67,0],[70,1],[75,0]]},{"index":381,"ht":[1,0],"ft":[1,1],"goals":[[37,0],[53,1]]},{"index":384,"ht":[1,2],"ft":[2,3],"goals":[[10,1],[26,1],[38,0],[50,1],[66,0]]},{"index":387,"ht":[1,0],"ft":[1,3],"goals":[[31,0],[62,1],[74,1],[77,1]]},{"index":388,"ht":[0,1],"ft":[1,1],"goals":[[13,1],[80,0]]},{"index":389,"ht":[2,1],"ft":[2,3],"goals":[[12,0],[25,0],[32,1],[67,1],[79,1]]},{"index":391,"ht":[1,0],"ft":[3,2],"goals":[[5,0],[45,1],[46,0],[52,0],[58,1]]},{"index":394,"ht":[1,2],"ft":[2,4],"goals":[[7,0],[23,1],[29,1],[52,1],[54,0],[78,1]]},{"index":396,"ht":[1,0],"ft":[1,2],"goals":[[6,0],[60,1],[76,1]]},{"index":399,"ht":[0,1],"ft":[0,1],"goals":[[31,1]]},{"index":400,"ht":[0,1],"ft":[2,2],"goals":[[34,1],[42,1],[46,0],[62,0]]},{"index":402,"ht":[1,0],"ft":[2,0],"goals":[[22,0],[49,0]]},{"index":404,"ht":[2,1],"ft":[3,1],"goals":[[4,0],[13,0],[16,1],[75,0]]},{"index":408,"ht":[2,1],"ft":[4,5],"goals":[[5,0],[34,0],[40,1],[44,1],[46,1],[58,0],[60,0],[70,1],[74,1]]},{"index":419,"ht":[1,0],"ft":[1,0],"goals":[[39,0]]},{"index":423,"ht":[1,0],"ft":[1,1],"goals":[[17,0],[52,1]]},{"index":424,"ht":[1,0],"ft":[1,0],"goals":[[12,0]]},{"index":430,"ht":[2,1],"ft":[6,1],"goals":[[3,0],[14,1],[25,0],[56,0],[67,0],[70,0],[76,0]]},{"index":432,"ht":[2,3],"ft":[4,3],"goals":[[7,1],[12,0],[17,1],[30,0],[33,1],[47,0],[59,0]]},{"index":433,"ht":[0,1],"ft":[0,1],"goals":[[10,1]]},{"index":436,"ht":[0,1],"ft":[1,2],"goals":[[31,1],[56,1],[66,0]]},{"index":438,"ht":[0,1],"ft":[1,1],"goals":[[30,1],[63,0]]},{"index":445,"ht":[2,1],"ft":[3,1],"goals":[[8,1],[13,0],[35,0],[51,0]]},{"index":449,"ht":[1,0],"ft":[2,0],"goals":[[5,0],[43,0]]},{"index":450,"ht":[1,0],"ft":[1,1],"goals":[[6,0],[69,1]]},{"index":452,"ht":[2,1],"ft":[4,1],"goals":[[17,1],[31,0],[40,0],[57,0],[62,0]]},{"index":457,"ht":[1,0],"ft":[3,1],"goals":[[2,0],[63,1],[68,0],[80,0]]},{"index":459,"ht":[3,2],"ft":[4,4],"goals":[[10,0],[12,1],[17,0],[21,0],[34,1],[46,1],[53,0],[78,1]]},{"index":466,"ht":[2,1],"ft":[5,1],"goals":[[7,1],[15,0],[27,0],[47,0],[56,0],[65,0]]},{"index":469,"ht":[0,1],"ft":[1,2],"goals":[[16,1],[73,1],[80,0]]},{"index":473,"ht":[2,3],"ft":[4,5],"goals":[[22,1],[27,0],[33,1],[35,1],[40,0],[56,1],[61,0],[66,0],[80,1]]},{"index":477,"ht":[2,1],"ft":[6,2],"goals":[[2,0],[31,1],[32,0],[44,0],[48,0],[57,0],[63,0],[78,1]]},{"index":478,"ht":[1,0],"ft":[3,0],"goals":[[14,0],[45,0],[50,0]]}];
for(let i=Number(process.argv[2])*2+Number(process.argv[3]);i<fixtures.length;i+=40){
 const g=fixtures[i],out=play(g.index);
 assert.deepEqual(out.goals,g.goals);
 assert.deepEqual(out.score,g.ft);
 console.log('TRACEGAME '+JSON.stringify(out));
 await new Promise(r=>setImmediate(r));
}
