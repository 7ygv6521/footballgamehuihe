import {keeperTouchAt} from '../keeper-contact.js';
import {keeperContactMode,liveDive} from '../presentation/match-keeper.js';
import {prepareFootballFigure,drawFootballFigure,footballSkinTone,getMangaPortraitCell} from '../presentation/figure.js';
import {getGamePortrait,GAME_PORTRAIT_FIT} from '../presentation/portrait-catalog.js';
import {controlledBallVisual} from '../presentation/recorded-event.js';
import {tensionKind} from '../presentation/tension-focus.js';
import {combinationSkills,COMBINATION_SKILL_LABELS} from '../config/combination-skills.js';
import {hasOffballRunSkill} from '../config/offball-running.js';
import {obeyBadge,describePersonaAxes} from '../data/player-entities.js';
import {getFormMeta} from '../mental-form.js';
import {extractPlayerTraits} from '../coach/tactical-feedback.js';

// Match figures and the ball retain a constant size at every pitch depth.
// The midpoint of the previous depth scale preserves the familiar size.
const MATCH_OBJECT_SCALE=.925;
export function createRenderer(runtime){
function drawMotionFigureStage0(player,s,r,poseName,facing) {
 const raw=poseName&&typeof poseName==='object'?poseName:runtime.MOTION_POSES[poseName]||runtime.MOTION_POSES.stand;
 const d=player.motionDirection||{x:facing||runtime.attackDir(player.side),y:0};
 const figure=prepareFootballFigure(s,r,raw,d,{slide:!!raw.slideFoot,q:player.motionSample?.clipQ||0});
 const a=figure.anchors;
 let dx=0,dy=0;const e=runtime.state.event,clip=player.motionSample?.clip,q=player.motionSample?.clipQ||0;
 const weight=Math.sin(Math.PI*runtime.clamp(q/.9,0,1));
 if(false&&clip&&['slide_win','slide_loose'].includes(clip.key)&&e?.contact){
  const target=runtime.project(e.contact.point.x,e.contact.point.y),br=8*target.s;
  dx=(target.x-d.x*br*.8-a.footToe.x)*weight;dy=(target.y-6-d.y*br*.8-a.footToe.y)*weight;
 }
 if(false&&clip&&['header_attack','header_defend'].includes(clip.key)&&e?.result.aerial){
  const v=e.result.aerial.contactPoint,t=runtime.project(v.x,v.y);dx=(t.x-a.head.x)*weight;dy=(t.y-6-v.z*18.615384615384617*t.s-a.head.y)*weight;
 }
 const sample=player.motionSample||{};
 let hands=sample.keeperHands||'open',handMotion=null;
 if(runtime.isGoalkeeper(player)){
  const ball=runtime.project(runtime.state.ball.x,runtime.state.ball.y);
  const figureScale=r/(14*MATCH_OBJECT_SCALE);
  const live={x:ball.x,y:ball.y-6*figureScale-runtime.state.ballHeight*.8461538461538461};
  const hit=e?.result?.impactPoint||e?.ballFlight?.end;
  const box=runtime.gridPenaltyBox(player.side);
  const inside=hit&&hit.x>=box.xMin&&hit.x<=box.xMax&&hit.y>=box.yMin&&hit.y<=box.yMax;
  const mode=keeperContactMode(e,player,inside);
  if(mode&&hit){
   const initial=e.initialPositions?.get(player)||player,origin=runtime.project(initial.x,initial.y);
   const projected=runtime.project(hit.x,hit.y),z=hit.z??e.ballFlight.end.z??0;
   const contact={x:projected.x,y:projected.y-6*figureScale-z*18.615384615384617*projected.s};
   // Approach the same body position that made this contact reachable in settlement.
   const reachRoot=e.result.keeperTouchRoot;
   const body=reachRoot&&keeperTouchAt(reachRoot,hit,e.impactTime-e.releaseTime);
   if(body){
    const at=runtime.project(body.x,body.y),u=runtime.clamp((e.elapsed-e.releaseTime)/Math.max(.002,e.impactTime-e.releaseTime),0,1);
    const v=runtime.clamp((e.elapsed-e.impactTime)/Math.max(.08,e.duration-e.impactTime),0,1);
    const phase=u*u*(3-2*u)*(1-v*v*(3-2*v));
    dx=(at.x-s.x)*phase;dy=(at.y-s.y)*phase;
   }
   const save=liveDive({mode,time:e.elapsed,release:e.releaseTime,impact:e.impactTime,end:e.duration,
    origin,pivot:{x:a.pivot.x+dx,y:a.pivot.y+dy},contact,live,r,facing:player.side===0?1:-1});
   figure.oriented.pose.lean=save.angle;
   dx+=save.x;dy+=save.y;hands=save.mode;handMotion=save.motion;
  }else if(player===runtime.state.carrier&&runtime.state.keeperBallMode==='hands'&&(!e||player!==e.actor||e.elapsed<e.releaseTime)){
   hands='hold';handMotion={target:live,reach:1};
  }
 }
 const previewPortrait=typeof globalThis.__footballPortraitSample==='function';
 const headSample=previewPortrait?globalThis.__footballPortraitSample(player.side,player.num):getGamePortrait(...(player.portrait||[player.side,player.num]));
 drawFootballFigure(runtime.ctx,{radius:r,figure,side:player.side,num:player.num,portrait:player.portrait||null,goalkeeper:runtime.isGoalkeeper(player),offset:{x:dx,y:dy},keeperHands:hands,keeperMotion:handMotion,
  headSample,headSeatR:previewPortrait?null:(headSample?.normalized ? GAME_PORTRAIT_FIT.seatR : 0),headSideR:previewPortrait?null:(headSample?.normalized ? GAME_PORTRAIT_FIT.sideR : 0)});
}

function drawActionAnimations() {
  // All former spectacle-only overlays are disabled in the basic-action build.
  return;
  const event=runtime.state.phase==='resolving'?runtime.state.event:null;
  if (!event) return;
  if((event.trace?.highlight?.selectedId==='C11'||event.trace?.spectacles?.some(s=>s.id==='C11'))&&event.ballRoute?.table?.length){
    const route=event.ballRoute.table,progress=runtime.clamp((event.elapsed-event.releaseTime)/Math.max(.01,event.impactTime-event.releaseTime),0,1),count=Math.max(1,Math.floor(progress*(route.length-1)));
    if(count>1){runtime.ctx.save();const a=runtime.project(route[0].x,route[0].y),b=runtime.project(route.at(-1).x,route.at(-1).y);runtime.ctx.strokeStyle='#ff79797d';runtime.ctx.lineWidth=2;runtime.ctx.setLineDash([5,6]);runtime.ctx.beginPath();runtime.ctx.moveTo(a.x,a.y);runtime.ctx.lineTo(b.x,b.y);runtime.ctx.stroke();runtime.ctx.strokeStyle='#ffed9bd9';runtime.ctx.lineWidth=3;runtime.ctx.setLineDash([]);runtime.ctx.beginPath();for(let i=0;i<=count;i++){const q=route[i],s=runtime.project(q.x,q.y);if(i)runtime.ctx.lineTo(s.x,s.y-(q.z||0)*18.615384615384617*s.s);else runtime.ctx.moveTo(s.x,s.y-(q.z||0)*18.615384615384617*s.s);}runtime.ctx.stroke();runtime.ctx.restore();}
  }
  if (event.result.outcome==='goal' && event.elapsed>=event.impactTime) {
    const s=runtime.project(event.end.x,event.end.y),q=runtime.clamp((event.elapsed-event.impactTime)/event.timeline.config.recover,0,1);
    runtime.ctx.save();runtime.ctx.globalAlpha=Math.sin(q*Math.PI)*0.75;runtime.ctx.strokeStyle='#ffd54f';runtime.ctx.lineWidth=3;
    runtime.ctx.beginPath();runtime.ctx.ellipse(s.x,s.y,18+q*45,9+q*20,0,0,Math.PI*2);runtime.ctx.stroke();runtime.ctx.restore();
  }
}

function drawPitchSurface() {
  for (let i = 0; i < 12; i++) {
    const a = runtime.project(runtime.FIELD_L * i / 12, 0);
    const b = runtime.project(runtime.FIELD_L * (i + 1) / 12, 0);
    const c = runtime.project(runtime.FIELD_L * (i + 1) / 12, runtime.FIELD_W);
    const d = runtime.project(runtime.FIELD_L * i / 12, runtime.FIELD_W);
    runtime.ctx.fillStyle = i % 2 ? '#2f7d32' : '#378c3a';
    runtime.ctx.beginPath(); runtime.ctx.moveTo(a.x, a.y); runtime.ctx.lineTo(b.x, b.y); runtime.ctx.lineTo(c.x, c.y); runtime.ctx.lineTo(d.x, d.y); runtime.ctx.fill();
  }
  runtime.ctx.strokeStyle = 'rgba(255,255,255,0.84)';
  runtime.ctx.lineWidth = 3;
  poly([runtime.project(0, 0), runtime.project(runtime.FIELD_L, 0), runtime.project(runtime.FIELD_L, runtime.FIELD_W), runtime.project(0, runtime.FIELD_W)]);
  poly([runtime.project(runtime.FIELD_L / 2, 0), runtime.project(runtime.FIELD_L / 2, runtime.FIELD_W)], false);
  for (const side of [0,1]) {
    const box=runtime.gridPenaltyBox(side), goalX=side===0?box.xMin:box.xMax, frontX=side===0?box.xMax:box.xMin;
    poly([runtime.project(goalX,box.yMin),runtime.project(frontX,box.yMin),runtime.project(frontX,box.yMax),runtime.project(goalX,box.yMax)],false);
  }
  for (const side of [0,1]) {
    const box=runtime.gridGoalArea(side),goalLine=side===0?box.xMin:box.xMax,front=side===0?box.xMax:box.xMin;
    poly([runtime.project(goalLine,box.yMin),runtime.project(front,box.yMin),runtime.project(front,box.yMax),runtime.project(goalLine,box.yMax)],false);
    const dot=runtime.penaltySpot(side),screen=runtime.project(dot.x,dot.y);runtime.ctx.fillStyle='#fff';runtime.ctx.beginPath();runtime.ctx.ellipse(screen.x,screen.y,3.2*screen.s,2.2*screen.s,0,0,Math.PI*2);runtime.ctx.fill();
  }
  const circle = [];
  for (let i = 0; i <= 36; i++) {
    const a = i / 36 * Math.PI * 2;
    circle.push(runtime.project(58.0263157894737 + Math.cos(a) * 9.15, 40.1818181818182 + Math.sin(a) * 9.15));
  }
  poly(circle);
  drawGoal(0);
  drawGoal(runtime.FIELD_L);
  drawGrid();
}
function drawPitch() {
  drawFocusLane();
  drawIntentLines();
  drawBallTrail();
  drawLandingReticle();
}

function drawFocusLane() {
  if (!['setup', 'tactics', 'halftime'].includes(runtime.state.phase) || runtime.state.focusLane[0]==='balanced') return;
  const [y0, y1] = runtime.laneRange(0, runtime.state.focusLane[0]);
  const corners = [runtime.project(0, y0), runtime.project(runtime.FIELD_L, y0), runtime.project(runtime.FIELD_L, y1), runtime.project(0, y1)];
  runtime.ctx.save();
  runtime.ctx.fillStyle = 'rgba(30,111,255,0.14)';
  runtime.ctx.strokeStyle = 'rgba(120,170,255,0.55)';
  runtime.ctx.setLineDash([14, 10]);
  runtime.ctx.lineWidth = 2;
  runtime.ctx.beginPath();
  corners.forEach((p, i) => i ? runtime.ctx.lineTo(p.x, p.y) : runtime.ctx.moveTo(p.x, p.y));
  runtime.ctx.closePath();
  runtime.ctx.fill();
  runtime.ctx.stroke();
  runtime.ctx.restore();
}

function drawBallTrail() {
  const event = runtime.state.phase === 'resolving' ? runtime.state.event : null;
  if (!event) return;
  const concealShot=tensionKind(event)==='shot'&&event.elapsed<event.impactTime;
  if(event.ballFlight){
    runtime.ctx.save();
    if(event.elapsed<event.impactTime&&!concealShot){
      const cells=event.trace.ballRoute.actual.cells;
      for(const cell of cells){const x0=cell.col*runtime.CELL_X,y0=cell.row*runtime.CELL_Y;
        const points=[runtime.project(x0,y0),runtime.project(x0+runtime.CELL_X,y0),runtime.project(x0+runtime.CELL_X,y0+runtime.CELL_Y),runtime.project(x0,y0+runtime.CELL_Y)];
        runtime.ctx.fillStyle='rgba(255,213,79,0.045)';runtime.ctx.beginPath();points.forEach((p,i)=>i?runtime.ctx.lineTo(p.x,p.y):runtime.ctx.moveTo(p.x,p.y));runtime.ctx.closePath();runtime.ctx.fill();
      }
    }
    const drawPath=(route,until=1,solid=false)=>{
      runtime.ctx.beginPath();for(let i=0;i<=80;i++){const b=runtime.routePoint(route,until*i/80),p=runtime.project(b.x,b.y),y=p.y-6-b.z*18.615384615384617*p.s;if(i)runtime.ctx.lineTo(p.x,y);else runtime.ctx.moveTo(p.x,y);}
      runtime.ctx.setLineDash(solid?[]:[10,8]);runtime.ctx.stroke();
    };
    runtime.ctx.strokeStyle=event.type==='shoot'?'rgba(255,213,79,.40)':'rgba(255,255,255,.35)';runtime.ctx.lineWidth=2;
    if(event.elapsed<event.impactTime){if(!concealShot)drawPath(event.ballRoute);}
    else for(const leg of event.ballAfter)drawPath(leg);
    if(event.elapsed>=event.releaseTime){
      const specialShot=event.specialMoves?.find(m=>m.kind==='shot');
      if(specialShot){
        runtime.ctx.lineCap='round';
        runtime.ctx.strokeStyle='rgba(255,75,31,0.36)';runtime.ctx.lineWidth=13;drawPath(event.ballRoute,event.ballFlight.progress,true);
        runtime.ctx.strokeStyle='rgba(255,182,56,0.88)';runtime.ctx.lineWidth=6.5;drawPath(event.ballRoute,event.ballFlight.progress,true);
        runtime.ctx.strokeStyle='#fff9d6';runtime.ctx.lineWidth=2.6;drawPath(event.ballRoute,event.ballFlight.progress,true);
      }else{
        runtime.ctx.strokeStyle=event.type==='shoot'?'rgba(255,213,79,.85)':'rgba(255,255,255,.75)';runtime.ctx.lineWidth=3;drawPath(event.ballRoute,event.ballFlight.progress,true);
      }
    }
    runtime.ctx.restore();return;
  }
  if (event.target && event.type !== 'tackle') {
    const a = runtime.project(event.start.x, event.start.y);
    const b = runtime.project(event.target.x, event.target.y);
    runtime.ctx.save();
    runtime.ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    runtime.ctx.lineWidth = 2;
    runtime.ctx.setLineDash([8, 8]);
    runtime.ctx.beginPath(); runtime.ctx.moveTo(a.x, a.y); runtime.ctx.lineTo(b.x, b.y); runtime.ctx.stroke();
    runtime.ctx.restore();
  }
}

function drawLandingReticle() {
  const event = runtime.state.phase === 'resolving' ? runtime.state.event : null;
  if (!event?.ballFlight) return;
  if(tensionKind(event)==='shot'&&event.elapsed<event.impactTime)return;
  const progress = runtime.clamp((event.elapsed-event.releaseTime)/event.flightDuration,0,1);
  const target = event.elapsed < event.impactTime ? event.flightTarget : event.result.landing || event.ballFlight.end;
  const p = runtime.project(target.x, target.y);
  const reticle = event.ballFlight.reticle || { from: 30, to: 6 };
  const radius = (reticle.from + (reticle.to - reticle.from) * progress) * p.s;
  const isShot = event.type === 'shoot';
  runtime.ctx.save();
  runtime.ctx.strokeStyle = isShot ? 'rgba(255,213,79,0.9)' : 'rgba(150,215,255,0.85)';
  runtime.ctx.lineWidth = 2.5;
  runtime.ctx.globalAlpha = 0.45 + progress * 0.55;
  runtime.ctx.beginPath();
  runtime.ctx.ellipse(p.x, p.y, radius, radius * 0.45, 0, 0, Math.PI * 2);
  runtime.ctx.stroke();
  if(event.type==='pass'&&event.trace.ballRoute.targetMissed&&event.elapsed<event.impactTime){
    const intended=runtime.project(event.target.x,event.target.y);runtime.ctx.globalAlpha=.35;runtime.ctx.strokeStyle='#fff';runtime.ctx.setLineDash([4,5]);runtime.ctx.beginPath();runtime.ctx.ellipse(intended.x,intended.y,15*intended.s,7*intended.s,0,0,Math.PI*2);runtime.ctx.stroke();runtime.ctx.setLineDash([]);
  }
  // 内圈在接近落点时变得更亮，形成"锁定"感
  runtime.ctx.globalAlpha = progress;
  runtime.ctx.strokeStyle = isShot ? '#ffd54f' : '#96d7ff';
  runtime.ctx.lineWidth = 2;
  runtime.ctx.beginPath();
  runtime.ctx.ellipse(p.x, p.y, radius * 0.5, radius * 0.22, 0, 0, Math.PI * 2);
  runtime.ctx.stroke();
  runtime.ctx.restore();
}

function drawIntentLines() {
  const event = runtime.state.phase === 'resolving' ? runtime.state.event : null;
  if (!event || event.responsesComplete) return;
  const progress = runtime.clamp(event.elapsed / Math.max(0.01, event.responseDuration), 0, 1);
  runtime.ctx.save();
  runtime.ctx.lineWidth = 1.8;
  runtime.ctx.setLineDash([6, 6]);
  for (const response of event.responses) {
    const from = runtime.project(response.player.x, response.player.y);
    const to = runtime.project(response.player.anim?.to.x ?? response.player.tx, response.player.anim?.to.y ?? response.player.ty);
    const moved = Math.hypot(from.x - to.x, from.y - to.y);
    if (moved < 6) continue;
    runtime.ctx.globalAlpha = 0.20 + progress * 0.25;
    runtime.ctx.strokeStyle = response.player.side === 0 ? '#8fc0ff' : '#ffb0ab';
    runtime.ctx.beginPath(); runtime.ctx.moveTo(from.x, from.y); runtime.ctx.lineTo(to.x, to.y); runtime.ctx.stroke();
  }
  runtime.ctx.restore();
}

function drawGrid() {
  runtime.ctx.save();
  runtime.ctx.strokeStyle = 'rgba(239,248,255,0.23)';
  runtime.ctx.lineWidth = 1.25;
  for (let col = 1; col < runtime.GRID_COLS; col++) {
    poly([runtime.project(col * runtime.CELL_X, 0), runtime.project(col * runtime.CELL_X, runtime.FIELD_W)], false);
  }
  for (let row = 1; row < runtime.GRID_ROWS; row++) {
    poly([runtime.project(0, row * runtime.CELL_Y), runtime.project(runtime.FIELD_L, row * runtime.CELL_Y)], false);
  }
  runtime.ctx.restore();
}

function drawCellOutline(point, color) {
  const cell = runtime.cellOf(point);
  const x0 = cell.col * runtime.CELL_X;
  const x1 = (cell.col + 1) * runtime.CELL_X;
  const y0 = cell.row * runtime.CELL_Y;
  const y1 = (cell.row + 1) * runtime.CELL_Y;
  const corners = [runtime.project(x0, y0), runtime.project(x1, y0), runtime.project(x1, y1), runtime.project(x0, y1)];
  runtime.ctx.save();
  runtime.ctx.fillStyle = 'rgba(255,213,79,0.12)';
  runtime.ctx.strokeStyle = color;
  runtime.ctx.lineWidth = 3;
  runtime.ctx.beginPath();
  corners.forEach((p, i) => i ? runtime.ctx.lineTo(p.x, p.y) : runtime.ctx.moveTo(p.x, p.y));
  runtime.ctx.closePath();
  runtime.ctx.fill();
  runtime.ctx.stroke();
  runtime.ctx.restore();
}

function drawGoal(x) {
  const a = runtime.project(x, 36.5218181818182);
  const b = runtime.project(x, 43.8418181818182);
  runtime.ctx.strokeStyle = '#fff'; runtime.ctx.lineWidth = 4;
  runtime.ctx.beginPath(); runtime.ctx.moveTo(a.x, a.y); runtime.ctx.lineTo(a.x, a.y - 2.44*18.615384615384617*a.s); runtime.ctx.lineTo(b.x, b.y - 2.44*18.615384615384617*b.s); runtime.ctx.lineTo(b.x, b.y); runtime.ctx.stroke();
}

function poly(points, close = true) {
  runtime.ctx.beginPath();
  points.forEach((p, i) => i ? runtime.ctx.lineTo(p.x, p.y) : runtime.ctx.moveTo(p.x, p.y));
  if (close) runtime.ctx.closePath();
  runtime.ctx.stroke();
}

// Compass direction on screen; the projection also handles up/down touchlines.
function restartDrawing(e,p,s,r){
 const kind=e?.result?.restart?.kind;
 if(p!==e?.actor||(kind!=='throw_in'&&kind!=='direct_free')||e.elapsed>e.releaseTime+.18)return null;
 const aim=runtime.project(e.target.x,e.target.y),dx=aim.x-s.x,dy=aim.y-s.y,len=Math.hypot(dx,dy)||1;
 const pre=e.elapsed<e.releaseTime,u=pre?runtime.clamp(e.elapsed/Math.max(.001,e.releaseTime),0,1):1;
 const follow=pre?0:runtime.clamp((e.elapsed-e.releaseTime)/.18,0,1),wind=Math.sin(u*Math.PI);
 const ball=runtime.project(runtime.state.ball.x,runtime.state.ball.y);
 const scale=r/(14*MATCH_OBJECT_SCALE);
 const ballY=ball.y-6*scale-runtime.state.ballHeight*.8461538461538461;
 const fx=dx/len,fy=dy/len;
 const overlay={kind,fx,fy,wind,follow,u,pre};
 if(kind==='throw_in'){
  // Both offsets vanish at release so the original flight starts at the same pixel.
  overlay.ball={x:ball.x-fx*r*1.15*wind,y:ballY-(r*1.65+fy*r*.45)*wind};
 }else{
  const strike=pre?Math.max(0,(u-.58)/.42):1-follow;
  const spot=runtime.project(e.result.restart.point.x,e.result.restart.point.y);
  const lead=pre?strike:1,followThrough=pre?0:Math.sin(follow*Math.PI)*r*.8;
  overlay.toe={x:s.x+(spot.x-s.x)*lead+fx*(followThrough-r*wind),y:s.y+(spot.y-6*scale-s.y)*lead+fy*(followThrough-r*wind)-r*.24*wind};
 }
 return overlay;
}
function drawPlayers() {
  const figureScale=Number.isFinite(globalThis.__footballDoubleFigureScale)?Math.max(.5,Math.min(1,globalThis.__footballDoubleFigureScale)):.85;
  const objectScale=MATCH_OBJECT_SCALE*figureScale;
  drawCellOutline({ x: runtime.state.ball.x, y: runtime.state.ball.y }, runtime.state.carrier ? '#ffd54f' : '#fff');
  const all = runtime.teams[0].concat(runtime.teams[1]).sort((a, b) => a.y - b.y);
  let thrownBall=null;
  const reactionLabels = [];
  const reactionText = { AERIAL_DEFEND:'抢点防守', AERIAL_ATTACK:'争顶', DOUBLE_PRESS:'夹抢', WALL_RUN:'传后前插', PROTECT:'护球', RECEIVE: '接应', SUPPORT: '接应', SUPPORT_WIDE: '拉边', FORWARD_RUN: '前插', SECOND_BALL: '争二点', REBOUND_READY:'跟进', SHAPE:'保持阵型', REGROUP:'回防', KEEPER_RETURN:'回位', APPROACH_BALL:'靠近球', INTERCEPT: '拦截', MARK: '盯防', CHALLENGE: '上抢', PRESS: '逼抢', BLOCK: '封堵', SAVE: '扑救', CLAIM: '出击', COME_OUT: '出击', BEAT: '变向突破', CUT_LANE: '封线', COVER: '补位' };
  for (const p of all) {
    // 正在播放独立动画的球员由动画层接管，避免同一个球员被画两次
    // One renderer owns each athlete; poses never draw a second copy.
    const s = runtime.project(p.x, p.y);
    const r = 14 * objectScale;
    const shirtY = s.y - r * 3;
    runtime.ctx.fillStyle = 'rgba(0,0,0,0.35)';
    runtime.ctx.beginPath(); runtime.ctx.ellipse(s.x, s.y, r, r * 0.4, 0, 0, Math.PI * 2); runtime.ctx.fill();
    if (p === runtime.state.draggingPlayer) {
      runtime.ctx.strokeStyle = '#ffd54f'; runtime.ctx.lineWidth = 5;
      runtime.ctx.beginPath(); runtime.ctx.ellipse(s.x, s.y, r * 1.8, r * 0.82, 0, 0, Math.PI * 2); runtime.ctx.stroke();
    }
    const visibleOwner = runtime.v437VisibleOwner(runtime.state.phase==='resolving'?runtime.state.event:null);
    if (p === visibleOwner) {
      runtime.ctx.strokeStyle = '#fff'; runtime.ctx.lineWidth = 2;
      runtime.ctx.beginPath(); runtime.ctx.ellipse(s.x, s.y, r * 1.25, r * 0.54, 0, 0, Math.PI * 2); runtime.ctx.stroke();
    }
    const event = runtime.state.phase === 'resolving' ? runtime.state.event : null;
    const winning = runtime.state.score[p.side] - runtime.state.score[1-p.side];
    const globalPose = runtime.state.phase === 'end' ? (winning>0?'celebrate':winning<0?'lose':'draw')
      : p.currentStamina<=45?'fatigue':runtime.state.phase==='setup'?'stand':'observe';
    const liveStoppage = !event && !['setup','end'].includes(runtime.state.phase) && p.motionPose;
    const restart=restartDrawing(event,p,s,r);
    if(restart?.pre&&restart.kind==='throw_in')thrownBall=restart.ball;
    const livePose=restart?{lean:restart.kind==='throw_in'?-15*restart.wind+19*Math.sin(restart.follow*Math.PI):(-19*restart.wind+24*(1-restart.follow)*restart.u),shift:0,lift:0,lag:0,squash:[1,1],restart}:p.motionPose;
    runtime.drawMotionFigure(p,s,r,event?livePose:(liveStoppage?p.motionPose:globalPose),event?p.motionFacing:(liveStoppage?(p.motionFacing||runtime.attackDir(p.side)):runtime.attackDir(p.side)));
    if (p.reaction && !p.reaction.startsWith('主动·')) {
      const label = reactionText[p.reaction] || p.reaction;
      runtime.ctx.font = `bold ${Math.round(13 * MATCH_OBJECT_SCALE)}px Inter`;
      const labelWidth = runtime.ctx.measureText(label).width + 14;
      const labelHeight = 21;
      let labelY = shirtY - 27;
      const overlaps = (y) => reactionLabels.some((box) =>
        s.x + labelWidth / 2 > box.left && s.x - labelWidth / 2 < box.right
        && y + labelHeight > box.top && y < box.bottom
      );
      let attempts = 0;
      while (overlaps(labelY) && attempts < 8) { labelY -= labelHeight + 3; attempts++; }
      reactionLabels.push({ left: s.x - labelWidth / 2, right: s.x + labelWidth / 2, top: labelY, bottom: labelY + labelHeight });
      runtime.ctx.fillStyle = 'rgba(8,15,28,0.88)';
      roundRect(s.x - labelWidth / 2, labelY, labelWidth, labelHeight, 7); runtime.ctx.fill();
      runtime.ctx.strokeStyle = p.side === 0 ? '#ffe082' : '#ffaaa4'; runtime.ctx.lineWidth = 1.5; runtime.ctx.stroke();
      runtime.ctx.fillStyle = p.side === 0 ? '#fff2a8' : '#ffd3cf';
      runtime.ctx.textAlign = 'center';
      runtime.ctx.fillText(label, s.x, labelY + 15);
    }
  }
  const currentEvent=runtime.state.phase==='resolving'?runtime.state.event:null;
  const lastRecord=runtime.state.actionHistory?.at(-1);
  const cutInterception=currentEvent?.trace?.highlight?.selectedId==='C24'||
    !currentEvent&&lastRecord?.highlight?.selectedId==='C24';
  const owner=cutInterception?(currentEvent?.motion?.owner||runtime.state.carrier):null;
  const progress=currentEvent?runtime.clamp((currentEvent.elapsed/currentEvent.duration-.88)/.12,0,1):1;
  const ballPoint=owner?controlledBallVisual(runtime.state.ball,owner,progress):runtime.state.ball;
  const ball = runtime.project(ballPoint.x, ballPoint.y);
  const ballScreenY = ball.y - 6 * figureScale - runtime.state.ballHeight*0.8461538461538461;
  runtime.ctx.fillStyle='rgba(0,0,0,.35)';runtime.ctx.beginPath();runtime.ctx.ellipse(ball.x,ball.y,9*objectScale,3.5*objectScale,0,0,Math.PI*2);runtime.ctx.fill();
  if(currentEvent?.specialMoves?.some(m=>m.kind==='shot')&&currentEvent.elapsed>=currentEvent.releaseTime&&currentEvent.elapsed<=(currentEvent.impactTime??currentEvent.duration)+0.10){
    runtime.ctx.save();
    const grad=runtime.ctx.createRadialGradient(ball.x,ballScreenY,2*objectScale,ball.x,ballScreenY,22*objectScale);
    grad.addColorStop(0,'rgba(255,248,196,0.95)');
    grad.addColorStop(0.45,'rgba(255,158,44,0.72)');
    grad.addColorStop(1,'rgba(255,60,20,0)');
    runtime.ctx.fillStyle=grad;
    runtime.ctx.beginPath();runtime.ctx.arc(ball.x,ballScreenY,22*objectScale,0,Math.PI*2);runtime.ctx.fill();
    runtime.ctx.restore();
  }
  runtime.ctx.fillStyle = '#fff'; runtime.ctx.strokeStyle = '#161616'; runtime.ctx.lineWidth = 2;
  runtime.ctx.beginPath(); runtime.ctx.arc(thrownBall?.x??ball.x, thrownBall?.y??ballScreenY, 8 * objectScale, 0, Math.PI * 2); runtime.ctx.fill(); runtime.ctx.stroke();
}

function drawSpecialBannerCard(ctx, move, event, { x, y, w, h, alignRight, enterProgress, settled, isWinner, isDuel }) {
  const skew = 18;
  const slideOffset = (1 - enterProgress) * (alignRight ? 170 : -170);
  const bx = x + slideOffset;
  const dim = settled && isDuel && !isWinner ? 0.62 : 1;
  ctx.save();
  ctx.globalAlpha *= enterProgress * dim;

  const tracePoly = () => {
    ctx.beginPath();
    ctx.moveTo(bx + skew, y);
    ctx.lineTo(bx + w, y);
    ctx.lineTo(bx + w - skew, y + h);
    ctx.lineTo(bx, y + h);
    ctx.closePath();
  };

  // Clipped interior with team metallic gradient + comic speedlines + manga portrait
  ctx.save();
  tracePoly();
  ctx.clip();
  const bg = ctx.createLinearGradient(bx, y, bx + w, y + h);
  if (move.side === 0) {
    bg.addColorStop(0, 'rgba(9,25,54,0.95)');
    bg.addColorStop(0.6, 'rgba(18,54,108,0.93)');
    bg.addColorStop(1, 'rgba(12,32,68,0.95)');
  } else {
    bg.addColorStop(0, 'rgba(54,12,20,0.95)');
    bg.addColorStop(0.6, 'rgba(104,22,34,0.93)');
    bg.addColorStop(1, 'rgba(58,14,22,0.95)');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(bx - 10, y - 4, w + 20, h + 8);

  // Diagonal comic speed-lines
  ctx.strokeStyle = move.kind === 'shot' ? 'rgba(255,190,72,0.16)' : 'rgba(92,242,255,0.16)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    const ly = y + 8 + i * 10;
    ctx.beginPath();
    ctx.moveTo(bx + (i % 2) * 28, ly);
    ctx.lineTo(bx + w - ((i + 1) % 3) * 32, ly - 5);
    ctx.stroke();
  }

  // Manga portrait (128x128 cell from portrait-team-{side}.webp, fallback to head-team)
  const pSize = 84;
  const px = alignRight ? bx + w - skew - pSize - 8 : bx + skew + 6;
  const py = y + 2;
  const cell = getMangaPortraitCell(move.side, move.num);
  const fallback = !cell ? getGamePortrait(move.side, move.num) : null;
  if (cell?.image) {
    ctx.save();
    if (alignRight) {
      ctx.translate(px + pSize, py);
      ctx.scale(-1, 1);
      ctx.drawImage(cell.image, cell.sx, cell.sy, cell.sw, cell.sh, 0, 0, pSize, pSize);
    } else {
      ctx.drawImage(cell.image, cell.sx, cell.sy, cell.sw, cell.sh, px, py, pSize, pSize);
    }
    ctx.restore();
  } else if (fallback?.image) {
    ctx.save();
    if (alignRight) {
      ctx.translate(px + pSize, py);
      ctx.scale(-1, 1);
      ctx.drawImage(fallback.image, fallback.sx, fallback.sy, fallback.sw, fallback.sh, 4, 4, pSize - 8, pSize - 8);
    } else {
      ctx.drawImage(fallback.image, fallback.sx, fallback.sy, fallback.sw, fallback.sh, px + 4, py + 4, pSize - 8, pSize - 8);
    }
    ctx.restore();
  } else {
    ctx.fillStyle = move.side === 0 ? '#1e6fff' : '#e53935';
    ctx.beginPath();
    ctx.arc(px + pSize / 2, py + pSize / 2, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 24px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(move.num), px + pSize / 2, py + pSize / 2 + 1);
  }
  ctx.restore();

  // Outer slanted border
  tracePoly();
  ctx.strokeStyle = settled && isWinner ? '#ffe97a' : move.color;
  ctx.lineWidth = settled && isWinner ? 3.4 : 2.5;
  ctx.stroke();

  // Text block inside banner
  const textX = alignRight ? bx + w - skew - pSize - 20 : bx + skew + pSize + 18;
  ctx.textAlign = alignRight ? 'right' : 'left';
  ctx.textBaseline = 'alphabetic';
  const teamLabel = move.side === 0 ? '我方' : '对手';
  const who = `${teamLabel} ${move.num}号 ${move.displayName || move.role}`;
  ctx.font = 'bold 14px system-ui, Inter, sans-serif';
  ctx.fillStyle = move.color;
  ctx.fillText(`【${move.badge}】 ${who}`, textX, y + 27);

  ctx.font = '900 30px system-ui, Inter, sans-serif';
  ctx.lineWidth = 4;
  ctx.strokeStyle = 'rgba(5,10,20,0.92)';
  ctx.strokeText(move.name, textX, y + 66);
  ctx.fillStyle = settled && isWinner ? '#fff7b2' : '#ffffff';
  ctx.fillText(move.name, textX, y + 66);

  if (settled) {
    const outcome = event.result?.outcome;
    let stamp = '';
    let stampColor = '#ffd54f';
    if (move.kind === 'shot') {
      if (outcome === 'goal') { stamp = isDuel ? '★ 拼点胜出·破门' : '★ 轰入球门'; stampColor = '#ffe566'; }
      else if (outcome === 'saved') { stamp = '被门将化解'; stampColor = '#b0c4de'; }
      else if (outcome === 'blocked') { stamp = '被后卫封堵'; stampColor = '#ffc878'; }
      else { stamp = '擦柱偏出'; stampColor = '#b0c4de'; }
    } else {
      if (outcome === 'saved') { stamp = event.result?.caught ? '★ 神扑稳稳摘下' : '★ 拼点神扑挡出'; stampColor = '#6ef7ff'; }
      else { stamp = '未能拦下'; stampColor = '#ffb0ab'; }
    }
    if (stamp) {
      ctx.font = 'bold 13px system-ui, Inter, sans-serif';
      const sw = ctx.measureText(stamp).width + 16;
      const sx = alignRight ? bx + 22 : bx + w - skew - sw - 10;
      const sy = y + 10;
      ctx.fillStyle = 'rgba(6,14,26,0.88)';
      roundRect(sx, sy, sw, 22, 11);
      ctx.fill();
      ctx.strokeStyle = stampColor;
      ctx.lineWidth = 1.4;
      roundRect(sx, sy, sw, 22, 11);
      ctx.stroke();
      ctx.fillStyle = stampColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(stamp, sx + sw / 2, sy + 11.5);
    }
  }
  ctx.restore();
}

function drawSpecialMovesPresentation(event) {
  const moves = event.specialMoves;
  if (!moves?.length) return false;
  const ctx = runtime.ctx;
  const releaseAt = event.releaseTime ?? 0.18;
  const impactAt = event.impactTime ?? releaseAt + 0.5;
  const post = Math.max(0, event.elapsed - impactAt);
  if (post > 0.64) return true;
  const fadeOut = post > 0.42 ? runtime.clamp(1 - (post - 0.42) / 0.22, 0, 1) : 1;
  if (fadeOut <= 0.02) return true;

  const shotMove = moves.find(m => m.kind === 'shot');
  const saveMove = moves.find(m => m.kind === 'save');
  const isDuel = !!(shotMove && saveMove);
  const settled = event.elapsed >= impactAt;
  const outcome = event.result?.outcome;

  ctx.save();
  ctx.globalAlpha = fadeOut;

  // 1. Subtle edge vignette around outer stadium while keeping the pitch 100% clear and visible
  const focusWorld = event.elapsed < impactAt ? runtime.state.ball : (event.result?.impactPoint || event.end || runtime.state.ball);
  const fp = runtime.project(focusWorld.x, focusWorld.y);
  const vig = ctx.createRadialGradient(fp.x, fp.y, 260, fp.x, fp.y, 1050);
  vig.addColorStop(0, 'rgba(4,10,24,0)');
  vig.addColorStop(0.55, 'rgba(4,10,24,0.06)');
  vig.addColorStop(1, 'rgba(4,10,24,0.34)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, runtime.W, runtime.H);

  // 2. Local foot / goalmouth energy rings on the pitch
  if (shotMove && event.elapsed <= releaseAt + 0.16) {
    const sp = runtime.project(event.actor.x, event.actor.y);
    const pulse = runtime.clamp(event.elapsed / Math.max(0.08, releaseAt), 0, 1);
    ctx.strokeStyle = 'rgba(255,182,56,0.88)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(sp.x, sp.y, (16 + pulse * 22) * sp.s, (7 + pulse * 9) * sp.s, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (saveMove && event.elapsed >= Math.max(0, releaseAt - 0.04) && post <= 0.36) {
    const keeper = runtime.teams[saveMove.side]?.find(p => p.num === saveMove.num) || runtime.teams[saveMove.side]?.find(runtime.isGoalkeeper);
    if (keeper) {
      const kp = runtime.project(keeper.x, keeper.y);
      ctx.strokeStyle = 'rgba(92,242,255,0.88)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(kp.x, kp.y, 28 * kp.s, 12 * kp.s, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  if (settled && post <= 0.48) {
    const ip = runtime.project((event.result?.impactPoint || event.end).x, (event.result?.impactPoint || event.end).y);
    const q = runtime.clamp(post / 0.48, 0, 1);
    ctx.save();
    ctx.globalAlpha *= (1 - q * 0.85);
    ctx.strokeStyle = outcome === 'goal' ? '#ffe566' : outcome === 'saved' ? '#5cf2ff' : '#ffc878';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.ellipse(ip.x, ip.y - 10 * ip.s, (18 + q * 54) * ip.s, (8 + q * 22) * ip.s, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // 3. Slanted manga portrait banner(s) in the sky band (y = 192..278, above P_TOP = 300 so pitch is never blocked)
  const easeOut = u => 1 - (1 - u) ** 3;
  const bannerY = 192, bannerW = 492, bannerH = 86;
  const saveStart = isDuel ? Math.min(0.15, releaseAt * 0.65) : 0;

  for (const m of moves) {
    const startAt = m.kind === 'save' ? saveStart : 0;
    if (event.elapsed < startAt) continue;
    const enter = easeOut(runtime.clamp((event.elapsed - startAt) / 0.17, 0, 1));
    const alignRight = m.side === 1;
    const bx = alignRight ? 1024 : 404;
    const isWinner = (m.kind === 'shot' && outcome === 'goal') || (m.kind === 'save' && outcome === 'saved');
    drawSpecialBannerCard(ctx, m, event, { x: bx, y: bannerY, w: bannerW, h: bannerH, alignRight, enterProgress: enter, settled, isWinner, isDuel });
  }

  // 4. Center VS clash badge when both attack and keeper specials contest head-on
  if (isDuel && event.elapsed >= saveStart + 0.04) {
    const vsEnter = easeOut(runtime.clamp((event.elapsed - saveStart - 0.04) / 0.14, 0, 1));
    const cx = 960, cy = bannerY + bannerH / 2;
    ctx.save();
    ctx.globalAlpha *= vsEnter;
    const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 42);
    grad.addColorStop(0, 'rgba(255,248,190,0.98)');
    grad.addColorStop(0.55, 'rgba(255,120,36,0.92)');
    grad.addColorStop(1, 'rgba(255,60,20,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, 42, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0b1628';
    ctx.beginPath();
    ctx.arc(cx, cy, 25, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffe566';
    ctx.lineWidth = 2.6;
    ctx.stroke();

    ctx.font = '900 22px Orbitron, Inter, system-ui, sans-serif';
    ctx.fillStyle = '#ffe97a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('VS', cx, cy + 1);
    ctx.restore();
  }

  // 5. Compact goalmouth outcome pill at impact so pitch focus also confirms the result
  if (settled) {
    const anchor = event.result?.impactPoint || event.end;
    if (anchor) {
      const p = runtime.project(anchor.x, anchor.y);
      const lift = Math.min(14, post * 24);
      const px = runtime.clamp(p.x, 110, runtime.W - 110);
      const py = runtime.clamp(p.y - 56 * p.s - lift, 262, 830);
      const pillText = outcome === 'goal'
        ? (isDuel ? '必杀拼点 · 破门得分！' : `${shotMove?.name || '必杀'} · 破门！`)
        : outcome === 'saved'
          ? (saveMove ? `${saveMove.name} · 神扑化解！` : '门将扑救')
          : outcome === 'blocked'
            ? '后卫奋勇封堵'
            : '轰门偏出';
      const pillColor = outcome === 'goal' ? '#ffe566' : outcome === 'saved' ? '#6ef7ff' : '#ffc878';
      ctx.font = 'bold 15px system-ui, Inter, sans-serif';
      const pw = Math.max(96, ctx.measureText(pillText).width + 24), ph = 26;
      ctx.fillStyle = 'rgba(8,20,34,0.88)';
      roundRect(px - pw / 2, py - ph / 2, pw, ph, 13);
      ctx.fill();
      ctx.strokeStyle = pillColor;
      ctx.lineWidth = 1.6;
      roundRect(px - pw / 2, py - ph / 2, pw, ph, 13);
      ctx.stroke();
      ctx.fillStyle = pillColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(pillText, px, py + 0.5);
    }
  }

  ctx.restore();
  return true;
}

function drawWhistleStoppageCue(event) {
  const savedCue = runtime.state.whistleCue;
  const clock = runtime.state.motionClock || 0;
  let cue = null, progress = 0;
  if (event?.rules?.verdict && event.rules.verdict.kind !== 'goal' && (!event.rules.stop || event.elapsed >= event.rules.stop.at)) {
    const v = event.rules.verdict;
    const startAt = event.rules.stop?.at ?? (event.impactTime || 0);
    progress = runtime.clamp((event.elapsed - startAt) / Math.max(.22, event.duration - startAt), 0, .55);
    cue = {
      kind: v.kind,
      restartLabel: runtime.RESTART_NAMES[v.restart === 'indirect_free' ? 'direct_free' : v.restart] || '定位球',
      side: v.side,
      spot: { x: v.point?.x ?? event.end.x, y: v.point?.y ?? event.end.y },
      offenderId: v.offender ? `${v.offender.side}-${v.offender.num}` : null,
      card: v.card || null
    };
  } else if (savedCue && (clock - savedCue.startedAt) < savedCue.duration) {
    cue = savedCue;
    progress = runtime.clamp((clock - savedCue.startedAt) / savedCue.duration, 0, 1);
  }
  if (!cue || !cue.spot) return false;
  const ctx = runtime.ctx;
  const alpha = progress < .72 ? 1 : runtime.clamp((1 - progress) / .28, 0, 1);
  if (alpha <= .02) return false;
  const sp = runtime.project(cue.spot.x, cue.spot.y);
  const accent = cue.kind === 'foul' ? '#ff9e6d' : cue.kind === 'offside' ? '#ffd54f' : '#8ae4ff';
  ctx.save();
  // Twin expanding sonic whistle ripples on the pitch plane
  for (let i = 0; i < 2; i++) {
    const w = (progress * 1.45 + i * .34) % 1;
    const rx = (12 + w * 42) * sp.s, ry = rx * .46;
    ctx.globalAlpha = alpha * (1 - w) * .78;
    ctx.strokeStyle = i === 0 ? accent : '#fff6d6';
    ctx.lineWidth = 2.4 - w * 1.1;
    ctx.beginPath();
    ctx.ellipse(sp.x, sp.y, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Floating card badge over booked offender
  if (cue.card && cue.offenderId) {
    const [oSide, oNum] = cue.offenderId.split('-').map(Number);
    const offender = runtime.teams[oSide]?.find(q => q.num === oNum);
    if (offender) {
      const op = runtime.project(offender.x, offender.y);
      const lift = Math.min(10, progress * 22);
      ctx.globalAlpha = alpha * .95;
      ctx.fillStyle = cue.card === 'red' ? '#ff3b30' : '#ffd60a';
      roundRect(op.x - 7, op.y - 68 * op.s - lift, 14, 20, 3);
      ctx.fill();
      ctx.strokeStyle = '#111';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }
  // Crisp referee whistle banner pill above incident (clamped cleanly inside viewport)
  const sideLabel = cue.side === 0 ? '我方' : '对手';
  const kindLabel = cue.kind === 'foul' ? '哨响 · 犯规判罚' : cue.kind === 'offside' ? '哨响 · 越位违例' : '哨响 · 球出边/底线';
  const text = `${kindLabel}  →  ${sideLabel}${cue.restartLabel}`;
  ctx.globalAlpha = alpha * .94;
  ctx.font = 'bold 14px system-ui, Inter, sans-serif';
  const pw = Math.max(150, ctx.measureText(text).width + 28), ph = 26;
  const bx = runtime.clamp(sp.x, 405 + pw / 2, 1518 - pw / 2);
  const by = runtime.clamp(sp.y - 52 * sp.s - Math.min(8, progress * 14), 252, 825);
  ctx.fillStyle = 'rgba(10, 20, 36, 0.88)';
  roundRect(bx - pw / 2, by - ph / 2, pw, ph, 13);
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.6;
  roundRect(bx - pw / 2, by - ph / 2, pw, ph, 13);
  ctx.stroke();
  ctx.fillStyle = '#fff8e1';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, bx, by + .5);
  ctx.restore();
  return true;
}

function drawTensionFocus() {
  const event=runtime.state.phase==='resolving'?runtime.state.event:null;
  if(!event){drawWhistleStoppageCue(null);return;}
  if(event.v434Preparation)return;
  if(event.specialMoves?.length){drawSpecialMovesPresentation(event);return;}
  if(drawWhistleStoppageCue(event))return;
  let label=null,color='#ffe6a3',anchorWorld=null,at=event.impactTime??event.releaseTime??0;
  if((event.type==='carry'||event.type==='duel')&&event.contact?.challenger&&event.result?.contactOccurred){
    at=event.contact.time??event.impactTime??0;
    anchorWorld=event.contact.a|| runtime.playerPoint(event.actor);
    if(event.elapsed<at){
      if(at-event.elapsed>0.32)return;
      label='一对一对抗';color='#ffe6a3';
    }else{
      const kept=event.result.outcome==='kept'||event.result.outcome==='beaten'||event.motion?.owner?.side===event.side;
      const loose=!event.motion?.owner&&event.result.outcome==='loose';
      label=loose?'对抗弹球':kept?'突破成功':'贴身断球';
      color=loose?'#ffc878':kept?'#8df0b8':'#8ad8ff';
    }
  }else if(event.type==='pass'&&event.result?.outcome==='intercept'&&event.result.intercepter){
    at=event.impactTime??0;if(event.elapsed<at)return;
    anchorWorld=event.result.impactPoint||runtime.playerPoint(event.result.intercepter);
    label='线路拦截';color='#8ad8ff';
  }else if(event.type==='shoot'&&['blocked','saved','goal'].includes(event.result?.outcome)){
    at=event.impactTime??0;if(event.elapsed<at)return;
    anchorWorld=event.result.impactPoint||event.end;
    label=event.result.outcome==='goal'?'破门得分':event.result.outcome==='blocked'?'封堵射门':'门将扑救';
    color=event.result.outcome==='goal'?'#ffe566':event.result.outcome==='blocked'?'#ffd089':'#9be7ff';
  }
  if(!label||!anchorWorld)return;
  const post=Math.max(0,event.elapsed-at);
  if(post>0.58)return;
  const alpha=event.elapsed<at?runtime.clamp(1-(at-event.elapsed)/0.32,0,0.88):runtime.clamp(1-post/0.58,0,0.96);
  if(alpha<=0.02)return;
  const p=runtime.project(anchorWorld.x,anchorWorld.y);
  const lift=post>0?Math.min(12,post*22):0;
  const x=runtime.clamp(p.x,90,runtime.W-90),y=runtime.clamp(p.y-54*p.s-lift,258,830);
  const ctx=runtime.ctx;
  ctx.save();
  ctx.globalAlpha=alpha;
  ctx.font='bold 14px system-ui, Inter, sans-serif';
  const w=Math.max(76,ctx.measureText(label).width+22),h=24;
  ctx.fillStyle='rgba(8,20,34,0.82)';
  roundRect(x-w/2,y-h/2,w,h,12);
  ctx.fill();
  ctx.strokeStyle=color;
  ctx.lineWidth=1.4;
  roundRect(x-w/2,y-h/2,w,h,12);
  ctx.stroke();
  ctx.fillStyle=color;
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  ctx.fillText(label,x,y+0.5);
  ctx.restore();
}

function drawHUDStage0() {
  const stakes = runtime.state.matchStakes;
  if (stakes?.badge) {
    const cx = runtime.W / 2;
    const isGold = stakes.tier === 'gold';
    const isSky = stakes.tier === 'sky';
    const badgeColor = isGold ? '#ffe082' : isSky ? '#9be0ff' : '#ffb08e';
    const bgFill = isGold ? 'rgba(62,45,12,0.92)' : isSky ? 'rgba(18,44,62,0.92)' : 'rgba(64,24,18,0.92)';
    runtime.ctx.save();
    runtime.ctx.font = 'bold 15px system-ui, Inter, sans-serif';
    const bw = Math.max(150, runtime.ctx.measureText(stakes.badge).width + 28);
    runtime.ctx.fillStyle = bgFill;
    roundRect(cx - bw / 2, 2, bw, 22, 11);
    runtime.ctx.fill();
    runtime.ctx.strokeStyle = badgeColor;
    runtime.ctx.lineWidth = 1.5;
    roundRect(cx - bw / 2, 2, bw, 22, 11);
    runtime.ctx.stroke();
    runtime.ctx.fillStyle = badgeColor;
    runtime.ctx.textAlign = 'center';
    runtime.ctx.textBaseline = 'middle';
    runtime.ctx.fillText(stakes.badge, cx, 13.5);
    runtime.ctx.restore();
  }
  panel(runtime.W / 2 - 330, stakes?.badge ? 26 : 18, 660, stakes?.badge ? 110 : 116);
  runtime.ctx.textAlign = 'center'; runtime.ctx.fillStyle = '#fff'; runtime.ctx.font = 'bold 52px Orbitron';
  runtime.ctx.fillText(`${runtime.state.score[0]}  -  ${runtime.state.score[1]}`, runtime.W / 2, stakes?.badge ? 84 : 80);
  const homeLabel = runtime.state.teamNames?.[0] || '我方 FC';
  const awayLabel = runtime.state.teamNames?.[1] || '对手 United';
  runtime.ctx.font = 'bold 24px Inter'; runtime.ctx.fillStyle = '#6aa8ff'; runtime.ctx.fillText(homeLabel, runtime.W / 2 - 220, stakes?.badge ? 78 : 74);
  runtime.ctx.fillStyle = '#ff7a75'; runtime.ctx.fillText(awayLabel, runtime.W / 2 + 220, stakes?.badge ? 78 : 74);
  const elapsedMinutes = runtime.state.phase === 'end' ? 90 : Math.min(90, (runtime.state.round - 1) * (90/runtime.TOTAL_ROUNDS));
  runtime.ctx.fillStyle = '#ffd54f'; runtime.ctx.font = '20px Inter';
  const clockLabel = runtime.state.phase === 'setup' ? `赛前布阵 · ${runtime.GRID_COLS} × ${runtime.GRID_ROWS} 格` : `第 ${Math.min(runtime.state.round, runtime.TOTAL_ROUNDS)} / ${runtime.TOTAL_ROUNDS} 回合 · ${elapsedMinutes}'`;
  const moveLabel = runtime.state.phase === 'setup' ? '球员各占一格' : `球相关 ${runtime.state.event?.responses?.length || 0} 人 · 普通跑位 ${runtime.state.event?.trace.teamMovement?.ordinaryMovers || 0} 人`;
  const shownCarrier = runtime.v437VisibleOwner(runtime.state.phase==='resolving'?runtime.state.event:null);
  const dead=runtime.state.rules?.ballState==='dead'||runtime.state.event?.rules?.stop&&runtime.state.event.elapsed>=runtime.state.event.rules.stop.at;
  const possessionLabel = dead?'死球 · 等待重启':shownCarrier?.side === 0 ? '我方控球' : shownCarrier?.side === 1 ? '对手控球' : '争抢球权';
  runtime.ctx.fillText(`${clockLabel} · ${moveLabel} · ${possessionLabel}`, runtime.W / 2, stakes?.badge ? 120 : 116);

  drawCoachPanel();
  drawEventPanel();
  drawBottomPanel();
  drawSquadStrip();

  panel(runtime.muteButton.x - 5, runtime.muteButton.y - 5, runtime.muteButton.w + 10, runtime.muteButton.h + 10);
  runtime.ctx.textAlign = 'center'; runtime.ctx.fillStyle = '#fff'; runtime.ctx.font = '28px Inter';
  runtime.ctx.fillText(runtime.muted ? '🔇' : '🔊', runtime.muteButton.x + runtime.muteButton.w / 2, runtime.muteButton.y + 39);

  if (runtime.state.flash > 0) {
    const f = runtime.state.flash;
    const alpha = Math.min(1, f / 0.55, (2.2 - f) / 0.16 + 0.15);
    const gb = runtime.state.goalBanner;
    const cx = runtime.W / 2, cy = 415;
    runtime.ctx.save();
    runtime.ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    const accent = gb?.side === 1 ? '#ff8a7a' : '#ffe066';
    const bw = 620, bh = gb ? 132 : 104;
    runtime.ctx.fillStyle = 'rgba(10,22,18,0.88)';
    roundRect(cx - bw / 2, cy - bh / 2, bw, bh, 18);
    runtime.ctx.fill();
    runtime.ctx.strokeStyle = accent;
    runtime.ctx.lineWidth = 3.5;
    roundRect(cx - bw / 2, cy - bh / 2, bw, bh, 18);
    runtime.ctx.stroke();
    runtime.ctx.textAlign = 'center';
    runtime.ctx.fillStyle = accent;
    runtime.ctx.font = 'bold 62px Orbitron, Inter, sans-serif';
    runtime.ctx.fillText('GOAL!', cx, gb ? cy - 8 : cy + 20);
    if (gb) {
      const subText = `${gb.num ? gb.num + '号 ' : ''}${gb.scorer} 破门 · ${gb.tag}`;
      runtime.ctx.fillStyle = '#ffffff';
      runtime.ctx.font = 'bold 24px system-ui, Inter, sans-serif';
      runtime.ctx.fillText(subText, cx, cy + 28);
      runtime.ctx.fillStyle = '#c8e6c9';
      runtime.ctx.font = 'bold 19px system-ui, Inter, sans-serif';
      runtime.ctx.fillText(`${homeLabel}  ${gb.score[0]} - ${gb.score[1]}  ${awayLabel}`, cx, cy + 54);
    }
    runtime.ctx.restore();
  }
  if (runtime.state.phase === 'end') {
    runtime.ctx.fillStyle = runtime.state.championEnd ? 'rgba(8,14,10,0.76)' : 'rgba(0,0,0,0.72)';
    runtime.ctx.fillRect(0, 0, runtime.W, runtime.H);
    const confetti = runtime.state.confetti;
    if (runtime.state.championEnd && Array.isArray(confetti) && confetti.length) {
      runtime.ctx.save();
      for (const c of confetti) {
        runtime.ctx.save();
        runtime.ctx.translate(c.x, c.y);
        runtime.ctx.rotate(c.rot);
        runtime.ctx.globalAlpha = c.alpha;
        runtime.ctx.fillStyle = c.color;
        runtime.ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        runtime.ctx.restore();
      }
      runtime.ctx.restore();
    }
    const [a, b] = runtime.state.score;
    runtime.ctx.fillStyle = runtime.state.championEnd ? '#ffe066' : a > b ? '#7dff6a' : a < b ? '#ff7a75' : '#ffd54f';
    runtime.ctx.font = runtime.state.championEnd ? 'bold 92px Inter' : 'bold 112px Inter';
    runtime.ctx.textAlign = 'center';
    const endTitle = runtime.state.championEnd ? '🏆 冠军诞生！' : a > b ? '胜利！' : a < b ? '失利' : '平局';
    runtime.ctx.fillText(endTitle, runtime.W / 2, 445);
    runtime.ctx.fillStyle = '#fff'; runtime.ctx.font = 'bold 72px Orbitron'; runtime.ctx.fillText(`${a} - ${b}`, runtime.W / 2, 550);
    const totalPossession = runtime.state.possessionTicks[0] + runtime.state.possessionTicks[1];
    const share = (side) => (totalPossession ? Math.round(runtime.state.possessionTicks[side] / totalPossession * 100) : 0);
    runtime.ctx.font = '24px Inter';
    runtime.ctx.fillText(`射门 ${runtime.state.stats[0].shots} : ${runtime.state.stats[1].shots} · 控球 ${share(0)}% : ${share(1)}% · 传球成功 ${runtime.passRate(0)}% : ${runtime.passRate(1)}%`, runtime.W / 2, 638);
    const returnLabel = runtime.state.managerTraits?.some(Boolean) ? '返回办公室' : '重新开始';
    runtime.ctx.fillText(`换人 ${runtime.state.subsUsed[0]} : ${runtime.state.subsUsed[1]} · 点击下方「${returnLabel}」按钮`, runtime.W / 2, 675);
  }
}

function toggleButton(rect, active, label, activeFill) {
  runtime.ctx.fillStyle = active ? activeFill : 'rgba(255,255,255,0.12)';
  roundRect(rect.x, rect.y, rect.w, rect.h, 9); runtime.ctx.fill();
  runtime.ctx.strokeStyle = active ? '#ffe082' : 'rgba(255,255,255,0.35)';
  runtime.ctx.lineWidth = active ? 2.5 : 1.5;
  roundRect(rect.x, rect.y, rect.w, rect.h, 9); runtime.ctx.stroke();
  runtime.ctx.fillStyle = active ? '#fff' : 'rgba(255,255,255,0.72)';
  runtime.ctx.textAlign = 'center';
  runtime.ctx.font = `bold ${rect.w >= 130 ? 16 : 14}px Inter`;
  runtime.ctx.fillText(label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 6);
}

function primaryButton(rect, label, fill = '#1e6fff', fontSize = 24) {
  runtime.ctx.fillStyle = fill; roundRect(rect.x, rect.y, rect.w, rect.h, 10); runtime.ctx.fill();
  runtime.ctx.strokeStyle = 'rgba(255,224,130,0.9)'; runtime.ctx.lineWidth = 2;
  roundRect(rect.x, rect.y, rect.w, rect.h, 10); runtime.ctx.stroke();
  runtime.ctx.fillStyle = '#fff'; runtime.ctx.textAlign = 'center'; runtime.ctx.font = `bold ${fontSize}px Inter`;
  runtime.ctx.fillText(label, rect.x + rect.w / 2, rect.y + rect.h / 2 + fontSize * 0.36);
}

function drawCoachPanel() {
  panel(24, 262, 306, 620);
  runtime.ctx.textAlign = 'left';
  runtime.ctx.fillStyle = '#ffd54f'; runtime.ctx.font = 'bold 22px Inter';
  runtime.ctx.fillText(runtime.state.phase === 'setup' ? '赛前布阵 · 战术板' : '教练席 · 战术板', 44, 298);
  runtime.ctx.fillStyle = '#fff'; runtime.ctx.font = 'bold 18px Inter';
  const phaseLabel = runtime.state.phase === 'setup' ? runtime.FORMATION_PRESETS[runtime.state.formationIndex].name
    : runtime.state.phase === 'end' ? '全场比赛结束'
      : runtime.state.phase === 'halftime' ? '中场休息'
        : runtime.state.phase === 'tactics' ? '等待确认战术' : '比赛进行中';
  runtime.ctx.fillText(phaseLabel, 44, 328);
  runtime.ctx.fillStyle = '#c9d4e6'; runtime.ctx.font = '16px Inter';
  const shownCarrier = runtime.v437VisibleOwner(runtime.state.phase==='resolving'?runtime.state.event:null);
  runtime.ctx.fillText(`球权：${shownCarrier?.side === 0 ? '我方' : shownCarrier?.side === 1 ? '对手' : '争抢中'}`, 44, 360);
  runtime.ctx.fillText(`持球：${shownCarrier ? runtime.nameOf(shownCarrier) : '无人控制'}`, 44, 384);

  runtime.ctx.fillStyle = '#ffd54f'; runtime.ctx.font = 'bold 16px Inter';
  runtime.ctx.fillText('进攻方向', 44, 418);
  for (const button of runtime.laneButtons) toggleButton(button, runtime.state.focusLane[0] === button.lane, runtime.LANE_LABELS[button.lane], '#1e6fff');
  runtime.ctx.textAlign = 'left';
  runtime.ctx.fillStyle = '#ffd54f'; runtime.ctx.font = 'bold 16px Inter';
  runtime.ctx.fillText('全队策略', 44, 494);
  for (const button of runtime.styleButtons) {
    toggleButton(button, runtime.state.coachOrders[0] === button.style, runtime.COACH_LABELS[button.style],
      button.style === 'defend' || button.style === 'counter' ? '#bd5d38' : '#1e6fff');
  }
  runtime.ctx.textAlign = 'left';
  runtime.ctx.fillStyle = '#9eabc2'; runtime.ctx.font = '14px Inter';
  runtime.ctx.fillText(runtime.COACH_HINTS[runtime.state.coachOrders[0]], 44, 633);

  const aiPlan = runtime.state.aiTacticalPlan || runtime.state.preMatchAiPreview;
  runtime.ctx.fillStyle = '#ffd54f'; runtime.ctx.font = 'bold 16px Inter';
  runtime.ctx.fillText('对手教练 · '+(aiPlan?.label||'赛前准备'), 44, 660);
  runtime.ctx.fillStyle = '#ffb0ab'; runtime.ctx.font = '17px Inter';
  runtime.ctx.fillText(`${runtime.COACH_LABELS[runtime.state.coachOrders[1]]} · ${runtime.LANE_LABELS[runtime.state.focusLane[1]]} · ${['4-3-3','4-4-2','3-5-2','4-2-3-1','4-1-4-1','5-4-1','4-2-2-2','3-4-3','3-4-2-1','5-3-2'][aiPlan?.formation||0]}`, 44, 684);

  const inspected = runtime.state.selectedPlayer || runtime.v415RolePlayer(0,9);
  const disc = obeyBadge(inspected.preferences?.xObey ?? 0), fm = getFormMeta(inspected.formTier || 0);
  const objTraits = extractPlayerTraits(inspected);
  runtime.ctx.fillStyle = '#ffd54f'; runtime.ctx.font = 'bold 15px Inter';
  runtime.ctx.fillText('球员特点与状态 · 点击球员查看', 44, 712);
  runtime.ctx.fillStyle = '#fff'; runtime.ctx.font = 'bold 16px Inter';
  const titleText = `${inspected.num}号 ${inspected.displayName || ''} · ${inspected.role}`;
  runtime.ctx.fillText(titleText, 44, 733, 266);
  const formColor = fm.tier >= 1 ? '#7dff8e' : fm.tier <= -1 ? '#ff9478' : disc.level === 'high' ? '#8ef5a8' : disc.level === 'low' ? '#ffb399' : '#b9d8e7';
  runtime.ctx.fillStyle = formColor;
  runtime.ctx.font = 'bold 13px Inter';
  runtime.ctx.fillText(`精神${inspected.mental ?? 5} · 状态 ${fm.short}（${inspected.formReason || '平稳开局'}）`, 44, 751, 266);
  runtime.ctx.fillStyle = '#e5f59f'; runtime.ctx.font = '13px Inter';
  runtime.ctx.fillText(`特点：${objTraits.summaryText}`, 44, 768, 266);
  runtime.ctx.fillStyle = '#dce4ef'; runtime.ctx.font = '13.5px Inter';
  const displayedSkills = runtime.SKILL_KEYS.map(k=>`${runtime.SKILL_LABELS[k]} ${k==='awareness'?inspected.mental:inspected[k]}`);
  displayedSkills.forEach((label,index)=>runtime.ctx.fillText(label,index%2?180:44,786+Math.floor(index/2)*14.5));
  runtime.ctx.fillStyle = '#c9d4e6'; runtime.ctx.font = '13px Inter';
  const tailText = `体${Math.round(inspected.currentStamina)}% · ${disc.short}${inspected.yellowCards?' · 黄牌':''}`;
  runtime.ctx.fillText(tailText, 44, 875, 266);

}

// Wrapping measures every successive Chinese character. Log entries are
// immutable strings and the visible list has at most twelve entries.
let lastLines=[],lastWrap=[],fontStatus;
function wrappedEventLines(lines){
  const fonts=runtime.ctx.canvas?.ownerDocument?.fonts?.status;
  if(fonts===fontStatus&&lines.length===lastLines.length&&lines.every((line,i)=>line===lastLines[i]))return lastWrap;
  const maxW = 326, wrapped = [];
  for (let idx = 0; idx < lines.length && wrapped.length < 13; idx++) {
    const line = String(lines[idx] || '');
    runtime.ctx.font = `${idx === 0 ? 'bold ' : ''}16px Inter`;
    let cur = '';
    for (const ch of line) {
      if (runtime.ctx.measureText(cur + ch).width > maxW && cur) {
        wrapped.push({ text: cur, first: idx === 0 });
        cur = ch;
        if (wrapped.length >= 13) break;
      } else cur += ch;
    }
    if (cur && wrapped.length < 13) wrapped.push({ text: cur, first: idx === 0 });
  }
  lastLines=lines.slice();lastWrap=wrapped;fontStatus=fonts;
  return wrapped;
}
function drawEventPanel() {
  panel(1534, 290, 366, 550);
  runtime.ctx.textAlign = 'left';
  runtime.ctx.fillStyle = '#ffd54f'; runtime.ctx.font = 'bold 23px Inter'; runtime.ctx.fillText('比赛事件', 1554, 328);
  runtime.ctx.textAlign = 'left';
  runtime.ctx.fillStyle = '#9eabc2'; runtime.ctx.font = '16px Inter';
  const routeEvent=runtime.state.phase==='resolving'?runtime.state.event:null;
  const stageRouteLabels={'man-ball-split':'人球分过','rainbow-over-scripted-slide':'彩虹过人','double-save':'连续射门与扑救','cut-through-pass':'穿透传球被截','first-touch-escape':'第一脚领球'};
  const routeLabel=routeEvent&&stageRouteLabels[routeEvent.trace.highlight?.stagedSequence?.kind]||runtime.BALL_ROUTE_LABELS[routeEvent?.routeKind]||'预演球路';
  const routeText=routeEvent?.ballRoute ? `球路：${routeLabel}${routeEvent.type==='pass'&&routeEvent.trace.ballRoute?.targetMissed?' · 落点有偏差':''}` : runtime.state.phase==='setup'?'开赛后双方将自动比赛':'传球 · 带球 · 射门 · 防守';
  runtime.ctx.fillText(routeText,1554,366);
  const wrapped=wrappedEventLines(runtime.state.log);
  wrapped.forEach((row, i) => {
    runtime.ctx.fillStyle = row.first ? '#fff' : 'rgba(255,255,255,0.68)';
    runtime.ctx.font = `${row.first ? 'bold ' : ''}16px Inter`;
    runtime.ctx.fillText(row.text, 1554, 402 + i * 24);
  });
  const totalPossession = runtime.state.possessionTicks[0] + runtime.state.possessionTicks[1];
  const share = (side) => (totalPossession ? Math.round(runtime.state.possessionTicks[side] / totalPossession * 100) : 0);
  runtime.ctx.fillStyle = '#aebbd0'; runtime.ctx.font = '16px Inter';
  runtime.ctx.fillText(`射门 ${runtime.state.stats[0].shots} : ${runtime.state.stats[1].shots}   传球 ${runtime.state.stats[0].passes} : ${runtime.state.stats[1].passes}`, 1554, 760);
  runtime.ctx.fillText(`上抢 ${runtime.state.stats[0].tackles} : ${runtime.state.stats[1].tackles}   扑救 ${runtime.state.stats[0].saves} : ${runtime.state.stats[1].saves}`, 1554, 784);
  runtime.ctx.fillText(`控球率 ${share(0)}% : ${share(1)}%   换人 ${runtime.state.subsUsed[0]} : ${runtime.state.subsUsed[1]}`, 1554, 808);
  runtime.ctx.fillText(`传球成功 ${runtime.passRate(0)}% : ${runtime.passRate(1)}%`, 1554, 832);
}

function drawSquadCard(p, rect, selected) {
  const carrier = runtime.state.carrier === p;
  runtime.ctx.fillStyle = selected ? 'rgba(255,213,79,0.22)' : carrier ? 'rgba(255,255,255,0.17)' : 'rgba(255,255,255,0.06)';
  roundRect(rect.x, rect.y, rect.w, rect.h, 6); runtime.ctx.fill();
  runtime.ctx.strokeStyle = selected ? '#ffd54f' : carrier ? '#ffffff' : 'rgba(255,255,255,0.15)';
  runtime.ctx.lineWidth = selected || carrier ? 2 : 1;
  roundRect(rect.x, rect.y, rect.w, rect.h, 6); runtime.ctx.stroke();
  // 第一行：号码 + 姓名 + 状态箭头 + 球风靠左，体力条靠右
  const disc = obeyBadge(p.preferences?.xObey ?? 0), fm = getFormMeta(p.formTier || 0);
  runtime.ctx.textAlign = 'left';
  runtime.ctx.font = 'bold 13.5px Inter';
  runtime.ctx.fillStyle = selected ? '#ffd54f' : fm.tier <= -1 ? '#ffb09c' : fm.tier >= 1 ? '#9ff7b5' : '#fff';
  runtime.ctx.fillText(`${p.num}号 ${p.displayName || ''}[${fm.arrow}] · ${p.archetypeLabel || p.role}`, rect.x + 8, rect.y + 14, rect.w - 100);
  const ratio = runtime.clamp(p.currentStamina / 100, 0, 1);
  const barW = 50, barX = rect.x + rect.w - barW - 28;
  runtime.ctx.fillStyle = 'rgba(255,255,255,0.15)';
  roundRect(barX, rect.y + 6, barW, 8, 4); runtime.ctx.fill();
  runtime.ctx.fillStyle = ratio > 0.66 ? '#4caf50' : ratio > 0.4 ? '#ffd54f' : '#e53935';
  roundRect(barX, rect.y + 6, Math.max(3, barW * ratio), 8, 4); runtime.ctx.fill();
  runtime.ctx.font = '12px Inter';
  runtime.ctx.fillStyle = ratio > 0.4 ? '#c9d4e6' : '#ff8b82';
  runtime.ctx.fillText(String(Math.round(p.currentStamina)), barX + barW + 5, rect.y + 14);
  // 第二行：五档纪律 + 精神 + 状态 + 关键属性
  const isKeeper = runtime.isGoalkeeper(p);
  runtime.ctx.fillStyle = fm.tier <= -1 ? '#ff9478' : disc.level === 'high' ? '#9ff7b5' : disc.level === 'low' ? '#ffb399' : '#aebbd0';
  runtime.ctx.fillText(`${disc.short}·精${p.mental??5}·${fm.short}｜` + (isKeeper
    ? `门${p.goalkeeping} 传${p.passing}`
    : `传${p.passing} 带${p.dribbling} 射${p.shooting} 抢${p.pressing}`), rect.x + 8, rect.y + 28, rect.w - 16);
}

function drawSquadStrip() {
  panel(runtime.SQUAD_STRIP.x - 6, runtime.SQUAD_STRIP.y - 6, runtime.SQUAD_STRIP.w + 12, runtime.SQUAD_STRIP.h + 12);
  const rowH = 32, gapX = 6, gapY = 4;
  // 按号码排，门将排在最前
  const squad = [...runtime.teams[0]].sort((a, b) => a.num - b.num);
  const rows = [squad.slice(0, 6), squad.slice(6)];
  rows.forEach((members, rowIndex) => {
    if (!members.length) return;
    const rowY = runtime.SQUAD_STRIP.y + rowIndex * (rowH + gapY);
    const cardW = (runtime.SQUAD_STRIP.w - gapX * (members.length - 1)) / members.length;
    members.forEach((p, i) => {
      drawSquadCard(p, { x: runtime.SQUAD_STRIP.x + i * (cardW + gapX), y: rowY, w: cardW, h: rowH },
        runtime.state.selectedPlayer === p);
    });
  });
}

function drawBottomPanel() {
  panel(348, 880, 1150, 122);
  runtime.ctx.textAlign = 'center';
  if (runtime.state.phase === 'setup') {
    runtime.ctx.fillStyle = '#dce4ef'; runtime.ctx.font = '18px Inter';
    runtime.ctx.fillText('可随时点顶部「场边喊话」鼓劲，或点「阵型与阵容」排定首发与战术', runtime.W / 2, 904);
    for (const button of runtime.formationButtons) toggleButton(button, runtime.state.formationIndex === button.index, button.name, '#1e6fff');
    primaryButton(runtime.startButton, '开赛', '#1e6fff', 24);
    return;
  }
  if (runtime.state.phase === 'tactics' && !runtime.state.autoPlay) {
    runtime.ctx.fillStyle = '#ffd54f'; runtime.ctx.font = 'bold 22px Inter';
    runtime.ctx.fillText(`第 ${Math.min(runtime.state.round, runtime.TOTAL_ROUNDS)} / ${runtime.TOTAL_ROUNDS} 回合 · 我方${runtime.COACH_LABELS[runtime.state.coachOrders[0]]} · 主攻${runtime.LANE_LABELS[runtime.state.focusLane[0]]}`, runtime.W / 2, 906);
    runtime.ctx.fillStyle = '#9eabc2'; runtime.ctx.font = '17px Inter';
    runtime.ctx.fillText(`对手：${runtime.COACH_LABELS[runtime.state.coachOrders[1]]} · ${runtime.LANE_LABELS[runtime.state.focusLane[1]]} · 空格执行回合`, 540, 934);
    primaryButton(runtime.advanceButton, '执行回合', '#1e6fff', 24);
    return;
  }
  runtime.ctx.fillStyle = '#dce4ef'; runtime.ctx.font = '20px Inter';
  if (runtime.state.phase === 'end') runtime.ctx.fillText('全场比赛结束 · 可查看下方执教复盘与比赛记录', runtime.W / 2, 944);
  else if (runtime.state.phase === 'halftime') runtime.ctx.fillText('中场休息 · 已打开统一换人 / 战术 / 更衣室训话面板', runtime.W / 2, 944);
  else if (runtime.state.whistleCue) runtime.ctx.fillText('主裁判鸣哨判罚 · 双方按规则重新落位中……', 720, 944);
  else if (runtime.state.pendingHumanPlan) runtime.ctx.fillText(`已挂起临场调整（下次死球生效）：${runtime.state.pendingHumanPlan.summary}`, 720, 944);
  else if (runtime.state.phase === 'resolving') runtime.ctx.fillText('比赛进行中 · 可随时点「临场调整」暂停换人变阵', 720, 944);
  else runtime.ctx.fillText('比赛进行中 · 场边喊话与临场变阵随时生效', 720, 944);
}

function drawPlayerRow(player, rect, selected = false) {
  const disc = obeyBadge(player.preferences?.xObey ?? 0), fm = getFormMeta(player.formTier || 0);
  runtime.ctx.fillStyle = selected ? 'rgba(255,213,79,0.20)' : 'rgba(255,255,255,0.06)';
  roundRect(rect.x, rect.y, rect.w, rect.h, 8); runtime.ctx.fill();
  runtime.ctx.strokeStyle = selected ? '#ffd54f' : fm.tier <= -1 ? 'rgba(255,148,120,0.45)' : 'rgba(255,255,255,0.16)';
  runtime.ctx.lineWidth = selected ? 2.5 : 1;
  roundRect(rect.x, rect.y, rect.w, rect.h, 8); runtime.ctx.stroke();
  runtime.ctx.textAlign = 'left';
  runtime.ctx.fillStyle = '#fff'; runtime.ctx.font = 'bold 16px Inter';
  runtime.ctx.fillText(`${player.num}号 ${player.displayName || ''} · ${player.role}`, rect.x + 14, rect.y + 21, 224);
  runtime.ctx.fillStyle = fm.tier <= -1 ? '#ff9478' : fm.tier >= 1 ? '#9ff7b5' : disc.level === 'low' ? '#ffb399' : '#9fe2ff';
  runtime.ctx.font = 'bold 13px Inter';
  runtime.ctx.fillText(`${player.archetypeLabel || '均衡'} · ${disc.short} · ${fm.short}`, rect.x + 14, rect.y + 39, 226);
  const barX = rect.x + 248;
  const barW = 132;
  runtime.ctx.fillStyle = 'rgba(255,255,255,0.14)';
  roundRect(barX, rect.y + 10, barW, 10, 5); runtime.ctx.fill();
  const ratio = runtime.clamp(player.currentStamina / 100, 0, 1);
  runtime.ctx.fillStyle = ratio > 0.66 ? '#4caf50' : ratio > 0.4 ? '#ffd54f' : '#e53935';
  roundRect(barX, rect.y + 10, Math.max(4, barW * ratio), 10, 5); runtime.ctx.fill();
  runtime.ctx.fillStyle = '#c9d4e6'; runtime.ctx.font = '13px Inter';
  runtime.ctx.fillText(`体${Math.round(player.currentStamina)} · 精${player.mental??5} · €${player.marketValueM ?? 30}M`, barX + barW + 8, rect.y + 20);
  runtime.ctx.fillStyle = '#e5f59f'; runtime.ctx.font = '12.5px Inter';
  const isKeeper = runtime.isGoalkeeper(player);
  runtime.ctx.fillText((isKeeper ? `门${player.goalkeeping} 传${player.passing}` : `传${player.passing} 带${player.dribbling} 射${player.shooting} 抢${player.pressing}`) + `｜${describePersonaAxes(player.preferences, 2)}`, barX, rect.y + 39, rect.w - 256);
}

function drawHalftime() {
  if(typeof document!=='undefined'&&document.getElementById('formation-dialog')?.open)return;
  runtime.ctx.fillStyle = 'rgba(0,0,0,0.76)'; runtime.ctx.fillRect(0, 0, runtime.W, runtime.H);
  panel(240, 106, 1440, 862);
  runtime.ctx.textAlign = 'center';
  runtime.ctx.fillStyle = '#ffd54f'; runtime.ctx.font = 'bold 40px Inter';
  runtime.ctx.fillText('中场休息 · 阵容与战术调整', runtime.W / 2, 164);
  runtime.ctx.fillStyle = '#c9d4e6'; runtime.ctx.font = '19px Inter';
  runtime.ctx.fillText(`比分 ${runtime.state.score[0]} - ${runtime.state.score[1]} · 已换人 ${runtime.state.subsUsed[0]}/${runtime.MAX_SUBS} · 先点击替补选中，再点击左侧场上球员完成换人`, runtime.W / 2, 200);
  runtime.ctx.textAlign = 'left';
  runtime.ctx.fillStyle = '#ffd54f'; runtime.ctx.font = 'bold 22px Inter';
  runtime.ctx.fillText('场上阵容', 280, 248);
  runtime.ctx.fillText('替补席', 980, 248);
  runtime.halftimeFieldRows.forEach((rect, i) => {
    const player = runtime.teams[0][i];
    if(!player)return;
    const pending = runtime.state.benchSelection !== null;
    const highlighted = pending && runtime.canSwap(runtime.benches[0][runtime.state.benchSelection], i);
    drawPlayerRow(player, rect, highlighted || runtime.state.selectedPlayer === player);
  });
  runtime.halftimeBenchRows.forEach((rect, i) => { const p = runtime.benches[0][i]; if (p) drawPlayerRow(p, rect, runtime.state.benchSelection === i); });
  runtime.ctx.textAlign = 'left';
  runtime.ctx.fillStyle = '#ffd54f'; runtime.ctx.font = 'bold 18px Inter';
  runtime.ctx.fillText('下半场阵型', 280, 838);
  for (const button of runtime.halftimeFormationButtons) toggleButton(button, runtime.state.formationIndex === button.index, button.name, '#1e6fff');
  primaryButton(runtime.halftimeContinueButton, '继续下半场', '#1e6fff', 24);
}

function panel(x, y, w, h) {
  runtime.ctx.fillStyle = 'rgba(10,15,30,0.83)'; roundRect(x, y, w, h, 14); runtime.ctx.fill();
}

function roundRect(x, y, w, h, r) { runtime.ctx.beginPath(); runtime.ctx.roundRect(x, y, w, h, r); }

function drawMotionFigureStage1(p,s,r,pose,facing){runtime.v413Draw(p,s,r,pose,facing);if(false){runtime.ctx.save();runtime.ctx.fillStyle='#ffcf6a';runtime.ctx.font=`bold ${Math.max(10,12*s.s)}px system-ui`;runtime.ctx.textAlign='center';runtime.ctx.fillText('硬直',s.x,s.y-r*2.6);runtime.ctx.restore();}}

function drawMotionFigureStage2(p,s,r,pose,facing){runtime.v415Draw(p,s,r,pose,facing);
 const action=pose?.restart;
 if(action){
  const ctx=runtime.ctx,skin=footballSkinTone(...(p.portrait||[p.side,p.num])),fade=1-action.follow;
  ctx.save();ctx.globalAlpha*=fade;ctx.lineCap='round';ctx.lineJoin='round';
  if(action.kind==='throw_in'){
   const direction={x:action.fx,y:action.fy};
   const head=prepareFootballFigure(s,r,pose,direction).anchors.head;
   const followHands={x:head.x+direction.x*r*(1.1+action.follow*.5),y:head.y+direction.y*r*.6};
   let hands=action.ball;
   if(!action.pre){
    const e=runtime.state.event,root=e.result.restart.point;
    const dx=e.target.x-root.x,dy=e.target.y-root.y,length=Math.hypot(dx,dy)||1;
    const release=runtime.project(root.x+.45*dx/length,root.y+.45*dy/length);
    const y=release.y-6*r/(14*MATCH_OBJECT_SCALE)-2.05*22*release.s*.8461538461538461;
    hands={x:release.x+(followHands.x-release.x)*action.follow,y:y+(followHands.y-y)*action.follow};
   }
   for(const sign of [-1,1]){
    ctx.strokeStyle=skin;ctx.lineWidth=.31*r;ctx.beginPath();ctx.moveTo(head.x+sign*.55*r,head.y+.78*r);
    ctx.quadraticCurveTo(hands.x+sign*r*1.35,hands.y+r*(.75+.35*action.wind),hands.x+sign*r*.49,hands.y);
    ctx.stroke();
   }
  }else{
   ctx.strokeStyle=p.side===0?'#266cd1':'#ba3035';ctx.lineWidth=.42*r;ctx.beginPath();
   ctx.moveTo(s.x,s.y-r*1.25);ctx.lineTo(action.toe.x,action.toe.y);ctx.stroke();
   ctx.strokeStyle='#172131';ctx.lineWidth=.42*r;ctx.beginPath();ctx.moveTo(action.toe.x,action.toe.y);
   ctx.lineTo(action.toe.x+action.fx*.46*r,action.toe.y+action.fy*.46*r);ctx.stroke();
  }
  ctx.restore();
 }
 if(p.yellowCards){runtime.ctx.save();runtime.ctx.fillStyle='#ffe166';runtime.ctx.fillRect(s.x+r*.8,s.y-r*2.6,r*.3,r*.45);runtime.ctx.restore();}
}

function drawHUDStage1(){runtime.v415Hud();const rules=runtime.v415Rules();if(runtime.state.phase==='setup')return;runtime.ctx.save();runtime.ctx.font='bold 16px system-ui';runtime.ctx.textAlign='center';runtime.ctx.fillStyle='#ffe7a1';const e=runtime.state.event,verdict=e?.rules?.verdict,visible=verdict&&(!e.rules.stop||e.elapsed>=e.rules.stop.at),text=visible?verdict.kind==='foul'?'身体接触犯规 · '+runtime.RESTART_NAMES[verdict.restart]:verdict.kind==='offside'?'越位 · 直接任意球':verdict.kind==='out'?'出界 · '+runtime.RESTART_NAMES[verdict.restart]:null:rules.pending?runtime.RESTART_NAMES[rules.pending.kind]+' · '+(rules.pending.side===0?'我方':'对手'):e?.result.restart?runtime.RESTART_NAMES[e.result.restart.kind]:null;if(text)runtime.ctx.fillText(text,960,156);runtime.ctx.font='14px system-ui';runtime.ctx.fillStyle='#d5e4e7';runtime.ctx.fillText(`人数 ${runtime.teams[0].length} : ${runtime.teams[1].length}  ·  黄牌 ${rules.cards[0].yellow} : ${rules.cards[1].yellow}  ·  红牌 ${rules.cards[0].red} : ${rules.cards[1].red}`,960,180);runtime.ctx.restore();}

function drawHUDStage2(){runtime.v434HUD();const prep=runtime.v434PrepareState();if(!prep)return;runtime.ctx.save();runtime.ctx.fillStyle='#102034';runtime.ctx.fillRect(630,128,660,40);runtime.ctx.fillStyle='#ffe48b';runtime.ctx.font='bold 18px system-ui';runtime.ctx.textAlign='center';runtime.ctx.fillText(`${prep.restart?.coachIncident?(prep.restart.coachIncident.coach===0?'我方':'对方')+'教练黄牌 · ':''}${prep.kind==='keeper_hold'?'门将保护持球':runtime.RESTART_NAMES[prep.kind]} · 准备 ${Math.min(prep.completed+1,prep.total)}/${prep.total} · 不占比赛回合`,960,155);runtime.ctx.restore();}
return {drawMotionFigureStage0,drawActionAnimations,drawPitchSurface,drawPitch,drawFocusLane,drawBallTrail,drawLandingReticle,drawIntentLines,drawGrid,drawCellOutline,drawGoal,poly,drawPlayers,drawTensionFocus,drawHUDStage0,toggleButton,primaryButton,drawCoachPanel,drawEventPanel,drawSquadCard,drawSquadStrip,drawBottomPanel,drawPlayerRow,drawHalftime,panel,roundRect,drawMotionFigureStage1,drawMotionFigureStage2,drawHUDStage1,drawHUDStage2};
}
