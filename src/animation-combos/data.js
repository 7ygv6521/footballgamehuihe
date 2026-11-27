// Review-only choreography. Every end point and outcome is fixed before playback.
// Counts are estimates from prior match records, not new match simulation.
const P=(x,y,z=0)=>({x,y,z});
const B=(name,action,outcome,actors,ball,mode='flight',focus='a',seconds=1.4,ballOwner=null,performers=null)=>({name,action,outcome,actors,ball,mode,focus,seconds,ballOwner,performers,clipFrom:action==='leadReceive'?.55:action==='oneTouch'?.32:0});

export const combos=[
 {id:'K01',name:'内切后射门',rate:'约 1–2 次/场',basis:'旧版 10 场 2 次；优化候选约 10–12 次/10 场，近期 5 场 9 次。',trigger:'前场侧路持球；向中路有合法移动终点，内切后能进入射门格。',start:{a:P(76,20),d:P(81,25),g:P(101,34)},ball:P(77,20),
  steps:[B('带球沿边线接近','carry','kept',{a:P(80,22)},P(81,22),'carry'),B('向中路变向摆脱','feint','kept',{a:P(85,29),d:P(82,26)},P(86,29),'carry'),B('调整身体直接射门','shoot','goal',{a:P(85,29),d:P(82,26),g:P(99,34)},P(105,34,0),'flight')],
  branches:{good:{label:'射门进球',ball:P(105,34)},bad:{label:'被门将扑出',ball:P(99,34,1),lastOutcome:'saved'}}},
 {id:'K02',name:'接球一脚射门',rate:'约 2–3 次/场',basis:'近期 5 场 RF01 一脚攻门 12 次。',trigger:'前场接应者已有射门窗口；来球可控且无需再调整一格。',start:{a:P(72,38),b:P(87,34),g:P(101,34)},ball:P(73,38),
  steps:[B('送到射手脚边','pass','kept',{a:P(72,38),b:P(87,34)},P(86,34),'flight'),B('不停球直接起脚','oneTouch','shot',{b:P(87,34),g:P(100,34)},P(105,34),'flight','b')],
  branches:{good:{label:'射门进球',ball:P(105,34)},bad:{label:'射门偏出',ball:P(105,24),lastOutcome:'shot'}}},
 {id:'K03',name:'二过一突破',rate:'约 1–2 次/场',basis:'近期 5 场 CA03 共 7 次。',trigger:'持球者前方有防守者，侧前方队友可回做，原持球者绕跑终点合法。',start:{a:P(67,33),b:P(72,24),d:P(73,33)},ball:P(68,33),
  steps:[B('传给队友，出脚后绕跑','pass','kept',{a:P(79,32),b:P(72,24),d:P(73,33)},P(72,24),'flight','a',1.4,null,{a:{action:'run',start:.40}}),B('队友一脚回做','oneTouch','pass',{a:P(80,32),b:P(72,24)},P(80,32),'flight','b'),B('前插者顺势领球','leadReceive','forward',{a:P(84,32)},P(85,32),'carry')],
  branches:{good:{label:'回做成功，继续推进'},bad:{label:'回做线路被截',truncateTo:2,ball:P(76,29),lastAction:'pass',lastOutcome:'intercepted',lastFocus:'b'}}},
 {id:'K04',name:'回做给第三人',rate:'约 1–2 次/场',basis:'近期 5 场 CA04 共 9 次。',trigger:'前场接应者背身接球，旁边第三人有向前出球或射门窗口。',start:{a:P(66,35),b:P(78,35),c:P(74,25),d:P(82,35)},ball:P(67,35),
  steps:[B('传给接应者，第三人同时前插','pass','kept',{a:P(66,35),b:P(78,35),c:P(84,29)},P(78,35),'flight'),B('背身者立即回做','oneTouch','pass',{b:P(78,35),c:P(84,29)},P(84,29),'flight','b'),B('第三人接球继续进攻','leadReceive','forward',{c:P(89,30)},P(90,30),'carry','c')],
  branches:{good:{label:'第三人顺势领球'},bad:{label:'回做被拦截',truncateTo:2,ball:P(81,32),lastAction:'pass',lastOutcome:'intercepted',lastFocus:'b'}}},
 {id:'K05',name:'直塞与抢先回追',rate:'约 3–4 次/场',basis:'近期 5 场 C26 直塞 22 次、C24 抢先拦截 15 次；组合频率低于两者。',trigger:'中前场存在可到位的纵向接应者；防守者也有合法回追或拦截位置。',start:{a:P(59,39),b:P(71,35),d:P(76,37)},ball:P(60,39),
  steps:[B('前锋启动，持球者同步送出直塞','pass','kept',{a:P(59,39),b:P(81,34),d:P(80,36)},P(81,34),'flight','a',1.4,null,{b:{action:'run',end:.80}}),B('接应者顺势领球','leadReceive','forward',{b:P(87,34),d:P(81,36)},P(88,34),'carry','b')],
  branches:{good:{label:'直塞到位'},bad:{label:'防守者抢先截断',truncateTo:1,ball:P(80,36),lastAction:'pass',lastOutcome:'intercepted',lastFocus:'a'}}},
 {id:'K06',name:'边路传中争顶',rate:'约 1–2 次/场',basis:'近期 5 场 CA01 共 8 次；传中 32 次、头球对抗 20 次。',trigger:'前场边路控球，禁区有合法争顶的攻守双方；无需先强制到达底线。',start:{a:P(79,50),b:P(91,35),d:P(94,34),g:P(102,34)},ball:P(80,50),
  steps:[B('边路转身传中','cross','accurate',{a:P(79,50),b:P(91,35),d:P(94,34)},P(92,35,2.8),'flight'),B('双方同时起跳争顶','header','attack',{b:P(92,35),d:P(94,35)},P(105,34,1.1),'flight','b')],
  branches:{good:{label:'进攻者顶向球门'},bad:{label:'防守者顶出',ball:P(80,25,2.5),lastOutcome:'defend'}}},
 {id:'K07',name:'高球接凌空攻门',rate:'约 1–2 次/场',basis:'近期 5 场 C19 凌空攻门 9 次。',trigger:'前场高球落向能凌空触球的队友，且该处已有射门窗口。',start:{a:P(67,30),b:P(88,34),d:P(92,37),g:P(101,34)},ball:P(68,30),
  steps:[B('挑高球越过中间线路','loftPass','accurate',{a:P(67,30),b:P(88,34)},P(87,34,2.5),'flight'),B('射手迎球凌空触球','volley','shot',{b:P(88,34),d:P(92,37),g:P(100,34)},P(105,34,1),'flight','b')],
  branches:{good:{label:'凌空射门形成威胁'},bad:{label:'防守封堵',ball:P(93,40,1),lastAction:'block',lastOutcome:'blocked',lastFocus:'d'}}},
 {id:'K08',name:'躲铲后继续进攻',rate:'约 2–3 次/场',basis:'近期 5 场 C02 跃起躲铲 17 次，其中 16 次同一控球者继续传或射。',trigger:'侧前方防守者已经决定滑铲；持球人有合法躲铲与后续出球终点。',start:{a:P(70,35),b:P(83,29),d:P(75,35)},ball:P(71,35),
  steps:[B('防守者滑铲，控球者同时跃起躲开','jumpSlide','kept',{a:P(80,35),d:P(76,36)},P(81,35),'carry'),B('躲开后直接分球','pass','kept',{a:P(80,35),b:P(83,29)},P(83,29),'flight')],
  branches:{good:{label:'躲铲后传球到位'},bad:{label:'躲铲成功，后续传偏',ball:P(88,25),lastOutcome:'misplaced'}}},
 {id:'K09',name:'彩虹过人后处理',rate:'约 0.5–1 次/场',basis:'近期 5 场彩虹 8 次，其中 4 次紧接同人传球或射门。',trigger:'正面防守者可被挑球绕过，防守者身后有合法重新控球格；后续动作单独结算。',start:{a:P(70,34),d:P(76,34),b:P(88,28)},ball:P(71,34),
  steps:[B('挑球越过防守者','rainbow','kept',{a:P(79,35),d:P(76,34)},P(80,35),'carry'),B('落地控制后传给队友','pass','kept',{a:P(79,35),b:P(88,28)},P(88,28),'flight')],
  branches:{good:{label:'过人后出球'},bad:{label:'彩虹被防守头球解围',truncateTo:1,ball:P(66,30,2),lastAction:'rainbow',lastOutcome:'lost',lastFocus:'a'}}},
 {id:'K10',name:'断球后快速反击',rate:'约 1–2 次/场',basis:'近期 5 场 CA06 共 9 次；成功抢断约 4.6 次/场。',trigger:'合法抢断或传球拦截成功，夺球者附近有向前接应者。',start:{a:P(48,33),b:P(65,27),d:P(51,33),e:P(55,36)},ball:P(50,33),
  steps:[B('站立捅球夺得控制','poke','win',{a:P(50,33),d:P(52,33)},P(51,33),'carry'),B('队友启动，断球者立即直传','pass','kept',{a:P(50,33),b:P(72,27)},P(72,27),'flight','a',1.4,null,{b:{action:'run',end:.80}}),B('接应者领球推进','leadReceive','forward',{b:P(78,27)},P(79,27),'carry','b')],
  branches:{good:{label:'断球后推进'},bad:{label:'第一脚传球被截',truncateTo:2,ball:P(61,33),lastAction:'pass',lastOutcome:'intercepted',lastFocus:'a'}}},
 {id:'K11',name:'扑出、补射、再次扑救',rate:'约 0.5–1 次/场',basis:'近期 5 场 C17 二次扑救 4 次。',trigger:'第一次射门已被门将扑出；实际落点恰好由另一进攻者取得并补射。',start:{a:P(88,34),b:P(94,39),g:P(100,34),d:P(95,31)},ball:P(89,34),
  steps:[B('第一脚射门','shoot','saved',{a:P(88,34),g:P(99,34)},P(98,36,1),'flight'),B('另一攻方球员拿到反弹球','looseBall','blue',{b:P(96,38),d:P(96,33)},P(97,38),'flight','b'),B('立即补射，门将二次扑救','shoot','saved',{b:P(96,38),g:P(101,35)},P(100,35,1),'flight','b')],
  branches:{good:{label:'第二次也扑到'},bad:{label:'补射攻破球门',ball:P(105,35),lastOutcome:'goal'}}},
 {id:'K12',name:'滑铲捅松，队友控制二点',rate:'约 0.5–1 次/场',basis:'近期记录有滑铲及松球争抢；此为两条件交集的保守估计。',trigger:'防守者选择滑铲并捅成松球，实际弹球格相邻有防守队友可先触球。',start:{a:P(67,34),d:P(72,34),e:P(63,29),b:P(69,40)},ball:P(68,34),
  steps:[B('防守者贴地滑铲','slide','loose',{a:P(68,34),d:P(69,34)},P(64,30),'flight','d'),B('队友抢先碰到松球','looseBall','red',{e:P(64,30),b:P(68,35)},P(64,30),'carry','e'),B('把球传出压力区','pass','kept',{e:P(64,30),d:P(67,33)},P(67,33),'flight','e')],
  branches:{good:{label:'防守队友控制并出球'},bad:{label:'进攻者先捡到二点',truncateTo:2,ball:P(68,35),lastAction:'looseBall',lastOutcome:'blue',lastFocus:'b'}}},
 {id:'K13',name:'拦截后快速出球',rate:'约 1–2 次/场',basis:'近期 5 场 C24 抢先拦截 15 次；其中能立即出球的比例需在游戏接入前复核。',trigger:'地面传球经过防守者所在格，拦截结果已定成功，前方有合法出球点。',start:{a:P(57,38),b:P(73,37),d:P(65,37),e:P(56,30)},ball:P(58,38),
  steps:[B('地面传球被防守者截住','pass','intercepted',{a:P(57,38),d:P(65,37)},P(65,37),'flight'),B('立即传给反击出口','pass','kept',{d:P(65,37),e:P(56,30)},P(56,30),'flight','d')],
  branches:{good:{label:'拦截后出球'},bad:{label:'碰球但未控制',truncateTo:1,ball:P(68,40),lastAction:'pass',lastOutcome:'intercepted',lastFocus:'a'}}},
 {id:'K14',name:'大脚争顶与二点控制',rate:'约 0.5–1 次/场',basis:'近期 5 场大脚解围 45 次、争顶 20 次；完整连续链估计低于两者。',trigger:'后场压力大而选择大脚；实际落点有双方争顶且二点有人可到。',start:{a:P(25,34),b:P(74,30),c:P(80,39),d:P(75,34),e:P(81,34)},ball:P(26,34),
  steps:[B('后场直接起高球','clearance','far',{a:P(25,34)},P(75,34,3),'flight'),B('双方争顶','header','attack',{b:P(75,33),d:P(75,34)},P(81,38,1),'flight','b'),B('二点球员抢先控制','looseBall','blue',{c:P(81,38),e:P(80,35)},P(82,38),'carry','c')],
  branches:{good:{label:'进攻队争下二点'},bad:{label:'防守队顶出',truncateTo:2,ball:P(69,29,2),lastAction:'header',lastOutcome:'defend',lastFocus:'d'}}},
 {id:'K15',name:'反跑甩人接直塞',rate:'设计估计 1–3 次/场',basis:'基于既有直塞候选与盯人跑位推断；完整反跑链尚未实测。',trigger:'前场队友被盯住，其身后有合法空格；传球者持球且尚无更好的直接射门窗口。',start:{a:P(62,35),b:P(78,34),d:P(81,34),e:P(88,28)},ball:P(63,35),
  steps:[B('接应者先向球回跑，防守者跟上','run','kept',{b:P(72,34),d:P(76,34)},P(63,35),'hold','b'),B('接应者反跑时，传球者送出直塞','pass','kept',{a:P(62,35),b:P(84,35),d:P(80,34)},P(84,35),'flight','a',1.4,null,{b:{action:'turn',outcome:'right',end:.84}}),B('前锋顺势领球','leadReceive','forward',{b:P(91,35)},P(92,35),'carry','b')],
  branches:{good:{label:'反跑直塞到位'},bad:{label:'回追者抢先截到直塞',truncateTo:2,ball:P(80,34),lastAction:'pass',lastOutcome:'intercepted',lastFocus:'a'}}},
 {id:'K16',name:'双人佯动，第三人接球',rate:'设计估计 1–2 次/场',basis:'利用常见的同队接应与防守跟跑；完整佯动链尚未实测。',trigger:'中前场持球者有两名可跑位队友；一人前插能牵动盯防，另一人有合法接球空格。',start:{a:P(61,35),b:P(72,28),c:P(71,43),d:P(77,30),e:P(76,41)},ball:P(62,35),
  steps:[B('一人前插，一人先拉宽','run','kept',{b:P(82,29),c:P(74,44),d:P(82,31),e:P(76,42)},P(62,35),'hold','b'),B('接应者切入时，传球者同步出球','pass','kept',{a:P(61,35),b:P(86,29),c:P(82,38),d:P(84,32),e:P(79,41)},P(82,38),'flight','a',1.4,null,{c:{action:'run',end:.84}}),B('接应者领球继续推进','leadReceive','forward',{c:P(88,37)},P(89,37),'carry','c')],
  branches:{good:{label:'佯动后接球成功'},bad:{label:'协防者看穿传球线路',truncateTo:2,ball:P(79,41),lastAction:'pass',lastOutcome:'intercepted',lastFocus:'a'}}},
 {id:'K17',name:'带球吸引后斜塞',rate:'设计估计 1–2 次/场',basis:'以常见带球接近防守和斜向接应为入口；完整连招尚未实测。',trigger:'前场带球者能吸引正面防守者上前；侧前方队友可进入射门接应格，持球者原处没有更好的直接射门。',start:{a:P(67,40),b:P(76,28),d:P(74,39),e:P(82,35),g:P(101,34)},ball:P(68,40),
  steps:[B('带球者主动逼近防线','carry','kept',{a:P(73,39),d:P(76,39)},P(74,39),'carry'),B('防守者上前，队友斜插其身后','run','kept',{a:P(76,39),b:P(84,33),d:P(78,39),e:P(83,37)},P(77,39),'carry','b',1.4,'a',{a:'carry'}),B('沿防守者身侧送出斜塞','pass','kept',{a:P(76,39),b:P(85,33),d:P(79,39)},P(85,33),'flight'),B('接球后直接起脚','oneTouch','shot',{b:P(85,33),g:P(100,34)},P(105,34),'flight','b')],
  branches:{good:{label:'斜塞后攻门得手'},bad:{label:'门将扑住最后一脚',ball:P(99,34,1),lastOutcome:'shot'}}},
 {id:'K18',name:'逼抢诱传，队友截断',rate:'设计估计 1–2 次/场',basis:'地面传球和拦截都常见，但诱传后的连续交集尚未实测。',trigger:'对手持球时一人可从正面逼抢，第二人能合法站到预判的地面出球线路。',start:{a:P(61,35),b:P(75,28),d:P(68,35),e:P(70,30)},ball:P(62,35),
  steps:[B('第一防守者上前压缩持球空间','press','kept',{a:P(62,35),d:P(65,35),e:P(70,30)},P(62,35),'hold','d'),B('持球者出球，第二防守者同时截断','pass','intercepted',{a:P(62,35),d:P(65,35),e:P(69,30)},P(70,30),'flight'),B('截球者一脚向前出球','pass','kept',{e:P(69,30),d:P(63,35)},P(63,35),'flight','e')],
  branches:{good:{label:'诱传后拦截成功'},bad:{label:'持球者改用高球越过封线',truncateTo:2,ball:P(75,28,2),lastAction:'loftPass',lastOutcome:'accurate',lastFocus:'a'}}},
 {id:'K19',name:'封堵后同伴清二点',rate:'设计估计 0.5–1 次/场',basis:'射门和封堵有样本，封堵后同伴先到二点的完整交集尚未实测。',trigger:'门前射门已被外场防守者挡出；实际反弹格附近有攻守双方，防守队友有合法处理球终点。',start:{a:P(84,35),b:P(93,41),d:P(92,35),e:P(89,41),g:P(101,34)},ball:P(85,35),
  steps:[B('射门被第一防守者挡出','shoot','blocked',{a:P(84,35),d:P(92,35)},P(92,39,1),'flight'),B('第二防守者与攻方争抢反弹','looseBall','red',{e:P(91,40),b:P(94,40)},P(90,40),'flight','e'),B('抢先触球后立即解围','clearance','far',{e:P(91,40),d:P(91,35)},P(59,29,3),'flight','e')],
  branches:{good:{label:'防守同伴清走二点'},bad:{label:'攻方抢先拿到反弹球',truncateTo:2,ball:P(94,40),lastAction:'looseBall',lastOutcome:'blue',lastFocus:'b'}}},
];

export const excluded=[
 {name:'人球分过后立刻传射',rate:'约 0.3 次/场',reason:'旧版 10 场人球分过本身仅 3 次，串接后更低；保留单人动作 A01。'},
 {name:'大范围转移后立刻传中',rate:'暂无法证实 ≥0.5 次/场',reason:'转移本身多，但没有已验证的「紧接传中」交集数据；先只用已有转移与传中单动作。'},
];

// These are examples on the same 19×11 grid as the game. Settle every
// storyboard boundary at a distinct cell centre; overlap is allowed only
// during the intervening contact motion, not as an accidental final state.
const COLS=19,ROWS=11;
const centre=(col,row)=>P((col+.5)*105/COLS,(row+.5)*68/ROWS);
function settle(positions){
 const chosen={},used=new Set();
 for(const [role,pos] of Object.entries(positions)){
  let best=null,score=Infinity;
  for(let row=0;row<ROWS;row++)for(let col=0;col<COLS;col++){
   const key=`${col}/${row}`;if(used.has(key))continue;
   const c=centre(col,row),distance=(c.x-pos.x)**2+(c.y-pos.y)**2;
   if(distance<score){best={key,point:c};score=distance;}
  }
  used.add(best.key);chosen[role]=best.point;
 }
 return chosen;
}
for(const combo of combos){
 combo.start=settle(combo.start);
 let positions=combo.start;
 const first=combo.steps[0],firstOwner=first.ballOwner||first.focus;
 if(first.mode==='carry'&&positions[firstOwner]){
  const target=first.actors[firstOwner]||positions[firstOwner],from=positions[firstOwner];
  const dx=target.x-from.x,dy=target.y-from.y,length=Math.hypot(dx,dy)||1;
  combo.ball=P(from.x+dx/length,from.y+dy/length);
 }
 let previousBall=combo.ball;
 for(const beat of combo.steps){
  const previous=positions;
  positions=settle({...positions,...beat.actors});
  beat.actors=positions;
  if(beat.mode==='carry'){
   const owner=beat.ballOwner||(beat.action==='slide'&&beat.outcome==='miss'?'a':beat.focus);
   const from=previous[owner],to=positions[owner];
   if(from&&to){
    let dx=to.x-from.x,dy=to.y-from.y,length=Math.hypot(dx,dy);
    if(length<.25){dx=previousBall.x-from.x;dy=previousBall.y-from.y;length=Math.hypot(dx,dy);}
    if(length<.25){dx=['d','e','g'].includes(owner)?-1:1;dy=0;length=1;}
    beat.ball=P(to.x+dx/length,to.y+dy/length);
   }
  }
  if(beat.action==='slide'&&beat.outcome==='loose'){
   const col=Math.max(0,Math.min(COLS-1,Math.floor(beat.ball.x*COLS/105)));
   const row=Math.max(0,Math.min(ROWS-1,Math.floor(beat.ball.y*ROWS/68)));
   beat.ball=centre(col,row);
  }
  previousBall=beat.mode==='hold'?previousBall:beat.ball;
 }
}
