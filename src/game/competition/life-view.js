import {esc,btn} from './club-dialog.js';
import {dateLabel} from './calendar.js';
import {plans} from './life-game.js';

const clock = e => dateLabel({season: e.year}, e.day);
const nameOf = (L, id, fallback) => esc(fallback || L?.people?.[id]?.name || id || '');

function effects(L, e) {
  return (e.effects || []).map(v =>
    '<span class="life-delta">' + nameOf(L, v.a, v.aName) + ' × ' + nameOf(L, v.b, v.bName) + '　' + esc(v.was) + ' → ' + esc(v.now) + '</span>'
  ).join('');
}

function renderLines(s, L, e) {
  const people = s?.world?.people || {};
  const expanded = (e.lines || []).flatMap(l => l.split('：“').length > 2 ? l.split('　') : [l]);
  return expanded.map(l => {
    const i = l.indexOf('：“');
    if (i < 0) return '<p>' + esc(l) + '</p>';
    const speaker = l.slice(0, i);
    const text = l.slice(i + 1);
    const matchId = (e.actors || []).find(id => {
      const nm = people[id]?.name || L?.people?.[id]?.name;
      return nm && (speaker === nm || speaker.endsWith(nm));
    });
    const portrait = matchId && people[matchId]?.portrait ? people[matchId].portrait : null;
    if (portrait) {
      return '<div class="speech"><canvas width="112" height="112" data-head="' + esc(portrait) + '" aria-hidden="true"></canvas><div><b>' + esc(speaker) + '</b><p>' + esc(text) + '</p></div></div>';
    }
    return '<p class="life-quote"><b>' + esc(speaker) + '</b>' + esc(text) + '</p>';
  }).join('');
}

function story(s, L, e, history = false) {
  const recall = e.recall || e.contextText || '';
  const heading = recall ? '<div class="life-cause">' + esc(recall) + '</div>' : '';
  const body = renderLines(s, L, e);
  const followHtml = e.follow
    ? '<p class="life-follow">' + (e.followDay != null ? dateLabel({season: e.year}, e.followDay) + '　' : e.followSeason ? '第 ' + e.followSeason + ' 季　' : '') + esc(e.follow) + '</p>'
    : '';
  if (!history) return heading + body;
  if (!e.choices?.length) return heading + body + effects(L, e) + followHtml;
  const others = e.choices.filter(x => x !== e.answer);
  return heading + body +
    '<p class="life-choice">你的决定　' + esc(e.answer) + '</p>' +
    '<p>' + esc(e.result) + '</p>' +
    effects(L, e) + followHtml +
    (others.length ? '<details><summary>当时的其他选项</summary>' + others.map(x => '<p>' + esc(x) + '</p>').join('') + '</details>' : '');
}

export function lifeLog(s) {
  const L = s.life;
  const activeAgendas = (L?.agendas || []).filter(a => !a.done);
  const activeBar = activeAgendas.length
    ? '<div class="life-bar"><div><small>进行中的球队议程</small><b>' + activeAgendas.map(a => esc((L.people[a.a]?.name || '') + ' · ' + (L.history[a.stage1EventId - 1]?.title || ''))).join('　｜　') + '</b></div></div>'
    : '';
  return '<section class="life-log"><div class="line"><h3>执教手记 · ' + (L?.history?.length || 0) + ' 件往事</h3>' + btn('exportLife', '导出全部文案') + '</div>' +
    activeBar +
    (L?.history?.length
      ? L.history.slice().reverse().map(e =>
          '<details><summary><small>第 ' + e.year + ' 季　' + clock(e) + (e.choices?.length ? ' · 决定' : '') + '</small><strong>' + esc(e.title) + '</strong>　' +
          nameOf(L, e.a, e.aName) + (e.b ? ' · ' + nameOf(L, e.b, e.bName) : '') + '</summary>' + story(s, L, e, true) + '</details>'
        ).join('')
      : '<p>推进日历时，球员、职员和俱乐部会带着各自的主意来找你。重要决定、旧账与赛后核对都会保存在这里。</p>') +
    '</section>';
}

export function alertBar(s) {
  const L = s.life;
  if (!L || s.draft?.active) return '';
  const list = plans(s);
  const bars = list.map(v =>
    '<div class="life-bar ' + (v.final ? 'urgent' : '') + '"><div><small>' +
    (v.out ? '人员安排' : v.final ? '最后一次机会 · 尚未安排首发' : '出场承诺 · 还剩 ' + v.left + ' 场有效比赛') +
    '</small><b>' + esc(v.name) + '　' + esc(v.message) + '</b></div></div>'
  );
  for (const id of L.badges || []) {
    const e = L.history[id - 1];
    if (e?.follow) bars.push('<div class="life-bar"><b>赛后核对 · ' + esc(e.title) + '　' + esc(e.follow) + '</b>' + btn('ackLife', '知道了') + '</div>');
  }
  return bars.join('');
}

export function popup(s) {
  const L = s.life;
  if (!L) return '';
  if (L.stage) {
    const e = L.stage;
    return '<dialog id="life-scene" aria-labelledby="life-title"><article class="chapter"><div class="life-top"><small>' + clock(e) + '　·　' + esc(e.role || '更衣室') + '</small><small>' + esc(e.fixture || '') + '</small></div>' +
      '<h2 id="life-title">' + esc(e.title) + '</h2>' +
      story(s, L, e, false) +
      '<div class="life-buttons">' + btn('chapter/' + e.id + '/0', '继续', 'primary') + '</div>' +
      '</article></dialog>';
  }
  const e = L.note ? L.history[L.note - 1] : L.queue?.[0];
  if (!e) return '';
  const done = Boolean(L.note);
  const details = e.k === '机会'
    ? '以实际出场为准，首发和替补登场均可。联赛和杯赛都算，停赛顺延；仅坐替补席未登场不算。'
    : e.k === '续约'
      ? '决定会即时生效：若达成原薪续约将直接顺延合同，若同意放行或谈崩则赛季末离队。'
      : '';
  return '<dialog id="life-scene" aria-labelledby="life-title"><article><div class="life-top"><small>' + clock(e) + '　·　' + (done ? '处理结果' : '需要你决定') + '</small><small>' + esc(e.role || '主教练办公室') + '</small></div>' +
    '<h2 id="life-title">' + esc(e.title) + '</h2>' +
    (done
      ? '<p class="life-choice">你的决定　' + esc(e.answer) + '</p><p>' + esc(e.result) + '</p>' + effects(L, e) +
        '<div class="life-buttons">' + btn('lifeOk', L.queue?.length ? '处理下一件事' : '返回办公室', 'primary') + '</div>'
      : story(s, L, e, false) + (details ? '<p class="life-help">' + details + '</p>' : '') +
        '<div class="life-buttons">' + e.choices.map((x, i) => btn('lifeReply/' + e.id + '/' + i, '<i>0' + (i + 1) + '</i>' + esc(x))).join('') + '</div>') +
    '</article></dialog>';
}

export function exportHistory(s) {
  const L = s.life, all = L?.history || [];
  const lines = all.map(e => [
    '第' + e.year + '季　' + clock(e) + '　' + e.title,
    '参与人　' + (e.actors || []).map(a => L.people[a]?.name || a).join('、'),
    e.recall || e.contextText || '',
    ...(e.lines || []),
    ...(e.choices || []).map((a, i) => (i + 1) + '　' + a),
    e.choices?.length ? '决定　' + e.answer : '',
    e.choices?.length ? '结果　' + e.result : '',
    ...(e.effects || []).map(v => (v.aName || L.people[v.a]?.name || v.a) + '与' + (v.bName || L.people[v.b]?.name || v.b) + '　' + v.was + ' → ' + v.now),
    e.follow || '',
  ].filter(Boolean).join('\n'));
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\ufeff' + lines.join('\n\n')], {type: 'text/plain;charset=utf-8'}));
  a.download = '教练手记-第' + s.season + '季.txt';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
