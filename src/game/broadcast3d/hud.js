function formatClock(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export function createBroadcastHUD(root) {
  root.innerHTML = `
    <div class="hud-top">
      <div class="scorebug" aria-label="比分牌">
        <span class="sb-clock" id="b3d-clock">00:00</span>
        <span class="sb-team sb-home"><i class="sb-crest red"></i><b id="b3d-home">HGC</b></span>
        <span class="sb-score" id="b3d-score">0 - 0</span>
        <span class="sb-team sb-away"><b id="b3d-away">JNL</b><i class="sb-crest white"></i></span>
        <span class="sb-tag" id="b3d-mode">11v11 实机</span>
      </div>

      <div class="toolbar" role="toolbar" aria-label="原型检视工具">
        <button type="button" id="b3d-play" title="暂停/继续">⏸ 暂停</button>
        <div class="speed-group" role="group" aria-label="速度">
          <button type="button" data-speed="0.5">0.5× 慢镜</button>
          <button type="button" data-speed="1" class="active">1.0×</button>
          <button type="button" data-speed="1.5">1.5×</button>
        </div>
        <button type="button" class="demo-btn" data-demo="goal">⚽ 演示进球</button>
        <button type="button" class="demo-btn" data-demo="save">🧤 演示扑救</button>
        <button type="button" class="demo-btn" data-demo="slide">⚡ 演示滑铲</button>
        <button type="button" id="b3d-restart">🔄 重开</button>
        <button type="button" id="b3d-sfx" aria-pressed="true">🔊 音效</button>
      </div>
    </div>

    <div class="goal-banner" id="b3d-goal" hidden>
      <div class="gb-badge">GOAL!</div>
      <div class="gb-detail">
        <strong id="b3d-goal-who">10号 陆锋</strong>
        <span id="b3d-goal-score">HGC 1 - 0 JNL</span>
      </div>
    </div>

    <div class="hud-bottom">
      <div class="player-card" id="b3d-card">
        <div class="pc-row">
          <span class="pc-num" id="b3d-pnum">10</span>
          <span class="pc-name" id="b3d-pname">陆锋</span>
          <span class="pc-role" id="b3d-prole">前锋</span>
        </div>
        <div class="pc-bar"><i id="b3d-pstam" style="width:92%"></i></div>
      </div>

      <div class="radar-wrap" aria-hidden="true">
        <canvas id="b3d-radar" width="220" height="142"></canvas>
      </div>
    </div>
  `;

  const elClock = root.querySelector('#b3d-clock');
  const elScore = root.querySelector('#b3d-score');
  const elHome = root.querySelector('#b3d-home');
  const elAway = root.querySelector('#b3d-away');
  const elMode = root.querySelector('#b3d-mode');
  const elCard = root.querySelector('#b3d-card');
  const elPNum = root.querySelector('#b3d-pnum');
  const elPName = root.querySelector('#b3d-pname');
  const elPRole = root.querySelector('#b3d-prole');
  const elPStam = root.querySelector('#b3d-pstam');
  const elGoal = root.querySelector('#b3d-goal');
  const elGoalWho = root.querySelector('#b3d-goal-who');
  const elGoalScore = root.querySelector('#b3d-goal-score');
  const radar = root.querySelector('#b3d-radar');
  const rctx = radar.getContext('2d');

  let goalTimer = 0;

  function showGoal(scorer, score, codes) {
    elGoalWho.textContent = scorer ? `${scorer.num}号 ${scorer.name}` : '精彩破门';
    elGoalScore.textContent = `${codes[0]} ${score[0]} - ${score[1]} ${codes[1]}`;
    elGoal.hidden = false;
    goalTimer = 2.6;
  }

  function drawRadar(snapshot, camState) {
    const w = radar.width;
    const h = radar.height;
    rctx.clearRect(0, 0, w, h);

    // Translucent dark pitch surface
    rctx.fillStyle = 'rgba(8, 16, 12, 0.72)';
    rctx.fillRect(0, 0, w, h);
    const px = 8, py = 8, pw = w - 16, ph = h - 16;
    rctx.strokeStyle = 'rgba(235, 242, 238, 0.55)';
    rctx.lineWidth = 1.2;
    rctx.strokeRect(px, py, pw, ph);
    rctx.beginPath();
    rctx.moveTo(w / 2, py);
    rctx.lineTo(w / 2, py + ph);
    rctx.stroke();
    rctx.beginPath();
    rctx.arc(w / 2, h / 2, ph * 0.14, 0, Math.PI * 2);
    rctx.stroke();
    // Penalty boxes
    const bw = pw * 0.157, bh = ph * 0.59;
    rctx.strokeRect(px, h / 2 - bh / 2, bw, bh);
    rctx.strokeRect(px + pw - bw, h / 2 - bh / 2, bw, bh);

    // Subtle broadcast camera focus window
    if (camState && camState.mode === 'broadcast') {
      const fx = px + ((camState.look.x / 105) + 0.5) * pw;
      rctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
      rctx.fillRect(Math.max(px, fx - pw * 0.24), py, Math.min(pw * 0.48, px + pw - Math.max(px, fx - pw * 0.24)), ph);
    }

    // Players
    for (const p of snapshot.players || []) {
      const mx = px + ((p.x / 105) + 0.5) * pw;
      const my = py + ((p.z / 68) + 0.5) * ph;
      rctx.beginPath();
      rctx.arc(mx, my, p.isCarrier ? 4.2 : 3.1, 0, Math.PI * 2);
      rctx.fillStyle = p.side === 0 ? '#ef4444' : '#f1f5f9';
      rctx.fill();
      if (p.isCarrier) {
        rctx.strokeStyle = '#ffe066';
        rctx.lineWidth = 1.4;
        rctx.stroke();
      }
    }

    // Ball dot
    const b = snapshot.ball;
    if (b) {
      const bx = px + ((b.x / 105) + 0.5) * pw;
      const by = py + ((b.z / 68) + 0.5) * ph;
      rctx.beginPath();
      rctx.arc(bx, by, 3.0, 0, Math.PI * 2);
      rctx.fillStyle = '#ffe066';
      rctx.fill();
      rctx.strokeStyle = '#000';
      rctx.lineWidth = 0.8;
      rctx.stroke();
    }
  }

  function update(snapshot, camState, dt) {
    elClock.textContent = formatClock(snapshot.clockSec);
    elScore.textContent = `${snapshot.score[0]} - ${snapshot.score[1]}`;
    elHome.textContent = snapshot.teamCodes?.[0] || 'HGC';
    elAway.textContent = snapshot.teamCodes?.[1] || 'JNL';
    elMode.textContent = camState?.mode === 'goal_closeup' ? '自动慢镜特写' : (snapshot.label || '11v11 实机');

    const ap = snapshot.activePlayer;
    if (ap) {
      elCard.dataset.side = String(ap.side);
      elPNum.textContent = String(ap.num);
      elPName.textContent = ap.name;
      elPRole.textContent = ap.role;
      elPStam.style.width = `${Math.round((ap.stamina ?? 0.9) * 100)}%`;
    }

    if (goalTimer > 0) {
      goalTimer -= dt;
      if (goalTimer <= 0) elGoal.hidden = true;
    }

    drawRadar(snapshot, camState);
  }

  function bindControls({ onPlayPause, onSpeed, onDemo, onRestart, onToggleSfx }) {
    const playBtn = root.querySelector('#b3d-play');
    const sfxBtn = root.querySelector('#b3d-sfx');
    const speedBtns = [...root.querySelectorAll('button[data-speed]')];
    playBtn.addEventListener('click', () => {
      const paused = onPlayPause();
      playBtn.textContent = paused ? '▶ 继续' : '⏸ 暂停';
    });
    for (const b of speedBtns) {
      b.addEventListener('click', () => {
        speedBtns.forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        onSpeed(Number(b.dataset.speed));
      });
    }
    for (const b of root.querySelectorAll('button[data-demo]')) {
      b.addEventListener('click', () => onDemo(b.dataset.demo));
    }
    root.querySelector('#b3d-restart').addEventListener('click', () => {
      elGoal.hidden = true;
      goalTimer = 0;
      onRestart();
    });
    sfxBtn.addEventListener('click', () => {
      const on = onToggleSfx();
      sfxBtn.setAttribute('aria-pressed', String(on));
      sfxBtn.textContent = on ? '🔊 音效' : '🔇 静音';
    });
  }

  return { update, showGoal, bindControls };
}
