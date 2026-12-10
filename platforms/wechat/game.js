import './language.js';
import { createGame } from '../../src/game/runtime.js';
import { loadGamePortraits } from '../../src/game/presentation/portrait-catalog.js';
import { PATCH_DEFINITIONS } from '../../src/game/behaviour-patches.js';
import { decisionFacts } from '../../src/game/records/decision-facts.js';
import { ROUTINE_CHOICES } from '../../src/game/routines/preferences.js';
import { TEMPO_PRESETS } from '../../src/game/presentation/playback-tempo.js';
import { createWXArchive } from './archive.js';
import { makeHost } from './host.js';

const screen = wx.createCanvas(),
  ctx = screen.getContext('2d'),
  archive = createWXArchive(wx),
  host = makeHost(wx, screen, archive);
const notice = (text) =>
  wx.showModal({ title: '足球战术教练', content: String(text), showCancel: false });
const pack = (name) => new Promise((success, fail) => wx.loadSubpackage({ name, success, fail }));
function image(name) {
  return new Promise((resolve, reject) => {
    const img = wx.createImage();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = host.assetUrl(name);
  });
}
async function start() {
  await Promise.all([pack('media-a'), pack('media-b')]);
  if (!(await loadGamePortraits(image))) throw Error('球员头像未能加载');
  const game = createGame(host.platform),
    state = game.state,
    commands = game.teamCommands;
  let tuningRole = 'forward';
  let view = 'match',
    selected = null,
    person = null,
    side = 0,
    history = [],
    record = null,
    offset = 0,
    field = null,
    buttons = [],
    frame = { x: 0, y: 0, w: 1, h: 1 };
  function go(page) {
    view = page;
    offset = 0;
    selected = null;
    if (page === 'records') history = archive.list();
    paint();
  }
  host.onRecords(() => go('records'));
  const label = (p) => p.num + '号 ' + (p.displayName || p.role);
  function button(text, x, y, w, h, fn, active = false) {
    ctx.fillStyle = active ? '#4a8066' : '#233f39';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#f6fffb';
    ctx.font = '27px sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x + 10, y + h / 2, w - 18);
    buttons.push({ x, y, w, h, fn });
  }
  const cell = (text, i, fn, active = false) =>
    button(text, 40 + (i % 4) * 462, 130 + Math.floor(i / 4) * 86, 440, 70, fn, active);
  function pick(ref, p) {
    if (!commands.editable()) {
      person = p;
      go('player');
      return;
    }
    if (!selected) {
      selected = { ...ref, expected: p.num };
      paint();
      return;
    }
    if (selected.kind === ref.kind && selected.index === ref.index) {
      person = p;
      go('player');
      return;
    }
    const old = selected;
    selected = null;
    wx.showModal({
      title: '确认交换球员',
      content: old.expected + '号 与 ' + label(p),
      success: (r) => {
        if (r.confirm && !commands.exchange(old, { ...ref, expected: p.num }))
          notice('位置、人数或换人条件不允许');
        paint();
      },
    });
  }
  function pages(rows, render) {
    const size = 28;
    rows.slice(offset, offset + size).forEach((r, i) => render(r, i));
    if (offset)
      button('前一组', 80, 900, 230, 65, () => {
        offset -= size;
        paint();
      });
    if (offset + size < rows.length)
      button('后一组', 350, 900, 230, 65, () => {
        offset += size;
        paint();
      });
  }
  function panel() {
    ctx.fillStyle = '#11241f';
    ctx.fillRect(0, 0, 1920, 1080);
    button('返回球场', 30, 22, 220, 74, () => go('match'));
    if (view === 'team') {
      commands.presets.forEach((p, i) =>
        button(
          p.name,
          30 + (i % 5) * 212,
          120 + Math.floor(i / 5) * 72,
          195,
          64,
          () => {
            commands.chooseFormation(i);
            paint();
          },
          i === state.formationIndex,
        ),
      );
      const preset = commands.presets[state.formationIndex];
      for (let i = 0; i < 11; i++) {
        const p = commands.at(i),
          [col, row] = preset.cells[i];
        button(
          label(p),
          55 + row * 103,
          890 - col * 44,
          208,
          60,
          () => pick({ kind: 'field', index: i }, p),
          selected?.kind === 'field' && selected.index === i,
        );
      }
      game.benches[0].forEach((p, i) =>
        button(
          '替补 ' + label(p),
          1280,
          245 + i * 85,
          540,
          70,
          () => pick({ kind: 'bench', index: i }, p),
          selected?.kind === 'bench' && selected.index === i,
        ),
      );
      ctx.fillStyle = '#d6e8de';
      ctx.font = '26px sans-serif';
      ctx.fillText('点两名球员交换 · 再点同一人看资料', 1120, 150);
      return;
    }
    if (view === 'player') {
      ctx.fillStyle = '#fff';
      ctx.font = '34px sans-serif';
      ctx.fillText(label(person) + ' · ' + person.role, 360, 65);
      const data = Object.entries(game.abilityLabels).map(
        ([key, title]) =>
          title + ' ' + ((key === 'awareness' ? person.mental : person[key]) ?? '—'),
      );
      ctx.font = '26px sans-serif';
      ctx.fillText(data.join('  '), 40, 200, 1780);
      Object.entries(game.preferenceLabels).forEach(([key, title], i) =>
        button(
          title + '  ' + (person.preferences?.[key] ?? 0),
          45 + (i % 2) * 895,
          290 + Math.floor(i / 2) * 95,
          860,
          75,
          () =>
            wx.showActionSheet({
              itemList: ['−2', '−1', '0', '+1', '+2'],
              success: (r) => {
                if (!game.setPreference(person, key, r.tapIndex - 2)) notice('仅在赛前或中场调整');
                paint();
              },
            }),
        ),
      );
      button('阵型与阵容', 40, 960, 300, 70, () => go('team'));
      return;
    }
    if (view === 'roster') {
      pages([...game.teams[side], ...game.benches[side]], (p, i) =>
        cell(label(p) + ' · ' + p.role, i, () => {
          person = p;
          go('player');
        }),
      );
      return;
    }
    if (view === 'tuning') {
      const values = JSON.parse(
        JSON.stringify(state.pendingRoleTuning?.values || game.v429Tuning()),
      );
      const change = (fn) => {
        fn();
        game.v429QueueTuning(values);
        paint();
      };
      const numeric = (title, i, current, set, min, max, step = 1) =>
        cell(title + ' ' + current, i, () =>
          wx.showModal({
            title,
            editable: true,
            placeholderText: min + ' 至 ' + max,
            content: String(current),
            success: (r) => {
              if (!r.confirm) return;
              const n = Number(r.content);
              if (
                !r.content?.trim() ||
                !Number.isFinite(n) ||
                n < min ||
                n > max ||
                Math.abs(Math.round(n / step) * step - n) > 1e-7
              ) {
                notice('请输入范围内的数值');
                return;
              }
              change(() => set(n));
            },
          }),
        );
      for (const [i, [key, label]] of [
        ['forward', '前锋'],
        ['midfield', '中场'],
        ['defender', '后卫'],
      ].entries())
        cell(
          label,
          i,
          () => {
            tuningRole = key;
            paint();
          },
          tuningRole === key,
        );
      const role = values.teams[side][tuningRole];
      for (const [i, [key, label]] of [
        ['defence', '防守参与'],
        ['attack', '向前参与'],
        ['support', '跑位接应'],
        ['backpass', '回传意愿'],
      ].entries())
        numeric(label, 4 + i, role[key], (n) => (role[key] = n), 0, 100);
      for (const [i, [key, label, max, step]] of [
        ['longBackpassMultipliers', '长回传成本倍率', 3, 0.1],
        ['shapeAdherence', '阵型约束', 100, 1],
        ['riskyRetainPassReduction', '风险传球抑制', 100, 1],
      ].entries())
        numeric(label, 8 + i, values[key][side], (n) => (values[key][side] = n), 0, max, step);
      Object.entries(values.executionAdjustments || {}).forEach(([key, pair], i) =>
        numeric(
          {
            tackle: '抢断成功率',
            groundPass: '地面传球成功率',
            longPass: '长传成功率',
            shotOnTarget: '射正率',
            beatKeeper: '射正后突破门将',
          }[key] || key,
          12 + i,
          pair[side],
          (n) => (pair[side] = n),
          -100,
          100,
        ),
      );
      cell('场景规则', 3, () => go('rules'));
      return;
    }
    if (view === 'rules') {
      const values = JSON.parse(
        JSON.stringify(state.pendingRoleTuning?.values || game.v429Tuning()),
      );
      pages(PATCH_DEFINITIONS, (rule, i) => {
        const row = values.behaviourRules?.[rule.key];
        if (!row) return;
        cell(rule.name + ' ' + (row.enabled[side] ? '开' : '关'), i, () =>
          wx.showActionSheet({
            itemList: ['关闭', '较可能', '很可能', '总是'],
            success: (r) => {
              row.enabled[side] = !!r.tapIndex;
              if (r.tapIndex) row.level[side] = ['', 'likely', 'veryLikely', 'always'][r.tapIndex];
              game.v429QueueTuning(values);
              paint();
            },
          }),
        );
      });
      return;
    }
    if (view === 'settings') {
      const lanes = [
          ['balanced', '平衡'],
          ['left', '左路'],
          ['center', '中路'],
          ['right', '右路'],
        ],
        styles = [
          ['attack', '高位压迫'],
          ['possession', '控球渗透'],
          ['wing', '边路进攻'],
          ['counter', '防守反击'],
          ['defend', '低位固守'],
        ];
      lanes.forEach(([v, t], i) =>
        cell(
          t,
          i,
          () => {
            game.setLane(v);
            paint();
          },
          state.focusLane[0] === v,
        ),
      );
      styles.forEach(([v, t], i) =>
        cell(
          t,
          4 + i,
          () => {
            game.setOrder(v);
            paint();
          },
          state.coachOrders[0] === v,
        ),
      );
      cell(side ? '对手设置' : '我方设置', 10, () => {
        side = 1 - side;
        paint();
      });
      ['discipline', 'familiarity'].forEach((k, i) =>
        cell(
          (i ? '阵容熟悉程度' : '全队纪律') +
            ' ' +
            (state.pendingTeamCoaching?.[side]?.values?.[k] ?? game.v446Coaching()[k][side]),
          12 + i,
          () =>
            wx.showActionSheet({
              itemList: ['−2', '−1', '0', '+1', '+2'],
              success: (r) => {
                game.v446QueueCoaching(side, { [k]: r.tapIndex - 2 });
                paint();
              },
            }),
        ),
      );
      ROUTINE_CHOICES.forEach((r, i) =>
        cell(
          r.name,
          16 + i,
          () => {
            game.setRoutinePreference(
              side,
              r.id,
              !state.routinePreferences?.[side]?.includes(r.id),
            );
            paint();
          },
          state.routinePreferences?.[side]?.includes(r.id),
        ),
      );
      TEMPO_PRESETS.forEach((t, i) =>
        cell(
          t.label + ' ' + t.rate + '×',
          20 + i,
          () => {
            game.setPlaybackTempo(t.rate);
            paint();
          },
          state.playbackTempo === t.rate,
        ),
      );
      cell('球员资料', 9, () => go('roster'));
      cell('教练数值', 11, () => go('tuning'));
      cell('赛前境遇', 15, () =>
        wx.showActionSheet({
          itemList: ['正常', '连败', '连胜'],
          success: (r) => {
            if (!game.setMorale(side, ['normal', 'losing_streak', 'winning_streak'][r.tapIndex]))
              notice('仅在赛前设置');
          },
        }),
      );
      cell('比赛目标', 26, () =>
        wx.showActionSheet({
          itemList: ['普通比赛', '我方不能输', '对方不能输'],
          success: (r) => {
            if (!game.setObjective([null, 0, 1][r.tapIndex])) notice('比赛目标只能在赛前设定');
          },
        }),
      );
      return;
    }
    if (view === 'records') {
      pages(history, (r, i) =>
        cell(r.score.join(' : ') + ' · ' + r.game_version, i, () => {
          record = archive.summary(r.id);
          go('record');
        }),
      );
      if (!history.length) {
        ctx.fillStyle = '#fff';
        ctx.fillText('本机还没有已归档的比赛', 60, 180);
      }
      return;
    }
    if (view === 'record') {
      pages(record.events, (e, i) =>
        cell(e.round + '回合 ' + e.actor + ' ' + e.action, i, () => {
          const fact = decisionFacts(archive.readEvent(record.projectRecordId, offset + i));
          notice(
            [
              e.actor + ' · ' + e.action,
              '落点 ' + JSON.stringify(fact.chosen?.intendedTarget),
              '结果 ' + (fact.outcome?.result?.outcome || '—'),
              '候选 ' +
                (fact.alternatives || [])
                  .slice(0, 6)
                  .map((c) => c.reason || c.type)
                  .join('；'),
            ].join('\n'),
          );
        }),
      );
    }
  }
  function resize() {
    const info = wx.getWindowInfo?.() || wx.getSystemInfoSync();
    const d = Math.min(2, info.pixelRatio || 1);
    screen.width = Math.round(info.windowWidth * d);
    screen.height = Math.round(info.windowHeight * d);
    const scale = Math.min(info.windowWidth / 1920, info.windowHeight / 1080);
    frame = {
      x: (info.windowWidth - 1920 * scale) / 2,
      y: (info.windowHeight - 1080 * scale) / 2,
      w: scale,
      d,
    };
  }
  function paint() {
    if (!field) return;
    const { w, x, y, d } = frame;
    buttons = [];
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#091710';
    ctx.fillRect(0, 0, screen.width, screen.height);
    ctx.setTransform(w * d, 0, 0, w * d, x * d, y * d);
    if (view !== 'match') {
      panel();
      return;
    }
    ctx.drawImage(field, 0, 0, 1920, 1080);
    button('阵型与阵容', 450, 6, 205, 58, () => go('team'));
    button('教练设置', 670, 6, 175, 58, () => go('settings'));
    button('比赛记录', 860, 6, 175, 58, () => go('records'));
    if (state.phase === 'end')
      button('重新开赛', 1070, 900, 255, 80, () => {
        game.restartSavedMatch();
        paint();
      });
  }
  let nativeTouch = false;
  function touch(kind, e) {
    const t = e.changedTouches?.[0] || e.touches?.[0];
    if (!t) return;
    const x = (t.clientX - frame.x) / frame.w,
      y = (t.clientY - frame.y) / frame.w;
    if (kind === 'pointerdown') {
      const hit = buttons.findLast
        ? buttons.findLast((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h)
        : buttons
            .slice()
            .reverse()
            .find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
      nativeTouch = !hit && view === 'match';
      if (hit) {
        hit.fn();
        return;
      }
    }
    if (nativeTouch) host.input(kind, x, y);
    if (kind === 'pointerup' || kind === 'pointercancel') nativeTouch = false;
  }
  resize();
  wx.onWindowResize?.(resize);
  host.draw((c) => {
    field = c;
    paint();
  });
  wx.onTouchStart((e) => touch('pointerdown', e));
  wx.onTouchMove((e) => touch('pointermove', e));
  wx.onTouchEnd((e) => touch('pointerup', e));
  wx.onTouchCancel?.((e) => touch('pointercancel', e));
  wx.onHide(() => {
    host.hide(true);
    game.setSuspended(true);
  });
  wx.onShow(() => {
    game.setSuspended(false);
    host.hide(false);
  });
  return game;
}
export const ready = start();
ready.catch((e) => notice(e.message || e.errMsg || e));
