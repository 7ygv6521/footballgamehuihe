import {esc,btn} from './club-dialog.js';
import {dateLabel} from './calendar.js';
import {plans} from './life-game.js';
import {marketOpen,preview} from './deals.js';
import {defaultOutForTarget} from './progression.js';

const clock = e => dateLabel({season: e.year}, e.day);
const nameOf = (L, id, fallback) => esc(fallback || L?.people?.[id]?.name || id || '');

function accentOf(e, isStage = false) {
  if (isStage || !e?.choices?.length) return 'lime';
  if (e.arc === 'lifecycle:growth') return 'lime';
  if (e.arc === 'lifecycle:early_decline' || e.arc === 'lifecycle:aged_twilight') return 'gold';
  if (e.k === '兑现' || /冲突|风波|摩擦|摊牌/.test(e.role || '') || /broken|clash/.test(e.arc || '')) return 'coral';
  if (e.k === '续约' || e.kind === 'jianghu' || /合同|董事|请假|婚/.test(e.role || '')) return 'gold';
  return 'lime';
}

function effects(L, e) {
  const relHtml = (e.effects || []).map(v => {
    const w = Number(v.was), n = Number(v.now);
    const cls = n > w ? ' good' : n < w ? ' bad' : '';
    const arrow = n > w ? '▲ ' : n < w ? '▼ ' : '';
    return '<span class="life-delta' + cls + '">' + arrow + nameOf(L, v.a, v.aName) + ' × ' + nameOf(L, v.b, v.bName) + ' ' + esc(v.was) + ' → ' + esc(v.now) + '</span>';
  }).join('');
  const mechHtml = (e.mechNotes || []).map(m => {
    const cls = m.tone === 'good' ? ' good' : m.tone === 'bad' ? ' bad' : ' mech';
    return '<span class="life-delta' + cls + '">' + esc(m.label) + '</span>';
  }).join('');
  return relHtml + mechHtml;
}

function findPortrait(s, L, e, speaker) {
  const people = s?.world?.people || {};
  const matchName = (nm) => nm && (speaker === nm || speaker.startsWith(nm) || speaker.endsWith(nm));
  const matchId = (e.actors || []).find(id => matchName(people[id]?.name || L?.people?.[id]?.name))
    || Object.keys(people).find(id => people[id]?.portrait && matchName(people[id]?.name));
  return matchId && people[matchId]?.portrait ? people[matchId].portrait : null;
}

function fallbackBadge(speaker) {
  if (/队医|医生|医疗/.test(speaker)) return { ch: '医', cls: ' doctor' };
  if (/助教|助理/.test(speaker)) return { ch: '助', cls: ' staff' };
  if (/董事|主席|老板/.test(speaker)) return { ch: '董', cls: ' staff' };
  if (/球迷|记者|媒体/.test(speaker)) return { ch: '迷', cls: ' fan' };
  const ch = (speaker || '?').trim().slice(0, 1) || '?';
  return { ch, cls: '' };
}

function avatarNode(portrait, speaker, ring = '') {
  if (portrait) {
    return '<canvas class="saka-avatar' + (ring ? ' ' + ring : '') + '" width="112" height="112" data-head="' + esc(portrait) + '" aria-hidden="true"></canvas>';
  }
  const fb = fallbackBadge(speaker);
  return '<span class="saka-avatar-fallback' + fb.cls + '" aria-hidden="true">' + esc(fb.ch) + '</span>';
}

function cleanQuoteText(text) {
  return esc(text);
}

function renderLines(s, L, e, ring = '') {
  const expanded = (e.lines || []).flatMap(l => l.split('：“').length > 2 ? l.split('　') : [l]);
  const hasDialogue = expanded.some(l => l.indexOf('：“') >= 0);
  if (!hasDialogue) {
    return expanded.map(l => '<p class="saka-intro">' + esc(l) + '</p>').join('');
  }
  let seenDialogue = false;
  let firstSpeaker = '';
  let lastDialogueIdx = -1;
  expanded.forEach((l, idx) => { if (l.indexOf('：“') >= 0) lastDialogueIdx = idx; });

  const out = [];
  let bubbles = [];
  const flushBubbles = () => {
    if (!bubbles.length) return;
    out.push('<div class="saka-bubbles">' + bubbles.join('') + '</div>');
    bubbles = [];
  };

  expanded.forEach((l, idx) => {
    const i = l.indexOf('：“');
    if (i < 0) {
      if (!seenDialogue) {
        out.push('<p class="saka-intro">' + esc(l) + '</p>');
      } else {
        flushBubbles();
        out.push('<p class="saka-punch">' + esc(l) + '</p>');
      }
      return;
    }
    seenDialogue = true;
    const speaker = l.slice(0, i);
    const text = l.slice(i + 1);
    if (!firstSpeaker) firstSpeaker = speaker;
    const isRight = speaker !== firstSpeaker;
    const portrait = findPortrait(s, L, e, speaker);
    const fb = portrait ? null : fallbackBadge(speaker);
    const whoCls = fb?.cls || '';
    const av = avatarNode(portrait, speaker, isRight ? '' : ring);
    const bubble = '<div class="saka-bubble' + (isRight ? ' right' : '') + '"><div class="saka-who' + whoCls + '">' + esc(speaker) + '</div><div>' + cleanQuoteText(text) + '</div></div>';
    bubbles.push('<div class="saka-row' + (isRight ? ' right' : '') + '">' + (isRight ? bubble + av : av + bubble) + '</div>');
    if (idx === lastDialogueIdx) flushBubbles();
  });
  flushBubbles();
  return out.join('');
}

function story(s, L, e, history = false) {
  const recall = e.recall || e.contextText || '';
  const heading = recall
    ? '<p class="' + (history ? 'life-cause' : 'saka-grudge') + '">' + (history ? '' : '<b>旧账</b>') + esc(history ? recall : recall.replace(/^前情[：:]\s*/, '')) + '</p>'
    : '';
  const accent = accentOf(e, false);
  const ring = history ? '' : (accent === 'coral' ? 'coral' : accent === 'gold' ? 'gold' : '');
  const body = history
    ? (e.lines || []).flatMap(l => l.split('：“').length > 2 ? l.split('　') : [l]).map(l => {
        const i = l.indexOf('：“');
        if (i < 0) return '<p>' + esc(l) + '</p>';
        return '<p class="life-quote"><b>' + esc(l.slice(0, i)) + '</b>' + esc(l.slice(i + 1)) + '</p>';
      }).join('')
    : renderLines(s, L, e, ring);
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
  if (s.draft?.active) return '';
  const bars = [];
  const alerts = s.growthAlerts || [];
  if (alerts.length) {
    for (const a of alerts) {
      const p = s.world?.people?.[a.uid];
      const av = p?.portrait
        ? '<canvas class="saka-avatar" width="112" height="112" data-head="' + esc(p.portrait) + '" aria-hidden="true"></canvas>'
        : '<span class="saka-avatar-fallback" aria-hidden="true">★</span>';
      bars.push(
        '<div class="breakthrough-banner" role="status">' +
          '<div class="breakthrough-main">' + av +
            '<div><small>🎉 实战成长满 100% 突破！ · 本季突破 ' + (a.breaksUsed || 1) + '/' + (a.breaksMax || 1) + ' 次</small>' +
            '<strong>' + (a.num ? a.num + '号 ' : '') + esc(a.name) + '（' + esc(a.pos || '') + ' · 现评分 ' + (a.rating || '') + '）</strong>　' +
            '<span>' + esc(a.detail) + '</span></div>' +
          '</div>' +
          '<div class="actions">' +
            btn('scout/' + a.uid, '查看档案') +
            btn('ackBreak/' + a.id, '太棒了 ✓', 'primary') +
            (alerts.length > 1 ? btn('ackBreak/all', '全部收起') : '') +
          '</div>' +
        '</div>'
      );
    }
  }
  if (marketOpen(s) && Array.isArray(s.shortlist) && s.shortlist.length) {
    const validSl = s.shortlist.filter(uid => s.world?.people?.[uid] && !s.world.clubs[s.club].shirts.includes(uid));
    if (validSl.length) {
      const readyCount = validSl.filter(uid => {
        const outId = defaultOutForTarget(s, uid);
        return outId && (!preview(s, 'buy', uid, 0, outId).reason || !preview(s, 'buy', uid, 25, outId).reason);
      }).length;
      bars.push(
        '<div class="life-bar market-alert"><div><small>转会窗口开启中 · 推进日历即关窗</small>' +
        '<b>引援目标清单共有 ' + validSl.length + ' 人就位' + (readyCount ? '（其中 ' + readyCount + ' 人当前金库可直接一口价签下）' : '') + '</b></div>' +
        '<div class="actions">' + btn('goShortlist', '打开引援目标清单 →', 'primary') + '</div></div>'
      );
    }
  }
  if (!L) return bars.join('');
  const list = plans(s);
  for (const v of list) {
    bars.push(
      '<div class="life-bar ' + (v.final ? 'urgent' : '') + '"><div><small>' +
      esc(v.tag || (v.out ? '人员安排' : v.final ? '最后一次机会' : '待履约承诺')) +
      '</small><b>' + esc(v.name) + '　' + esc(v.message) + '</b></div></div>'
    );
  }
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
    const accent = accentOf(e, true);
    return '<dialog id="life-scene" aria-labelledby="life-title"><article class="saka-modal saka-' + accent + '">' +
      '<div><div class="saka-meta"><span>' + esc(e.role || '更衣室') + (e.fixture ? ' · ' + esc(e.fixture) : '') + '</span><span>' + clock(e) + '</span></div>' +
      '<h2 id="life-title" class="saka-title">' + esc(e.title) + '</h2></div>' +
      story(s, L, e, false) +
      '<div class="saka-foot end">' + btn('chapter/' + e.id + '/0', '继续 →', 'primary') + '</div>' +
      '</article></dialog>';
  }
  const e = L.note ? L.history[L.note - 1] : L.queue?.[0];
  if (!e) return '';
  const done = Boolean(L.note);
  const accent = accentOf(e, false);
  const ring = accent === 'coral' ? 'coral' : accent === 'gold' ? 'gold' : '';
  const details = e.k === '机会'
    ? '首发或替补登场均算数，停赛顺延；仅坐替补席不算。'
    : e.k === '续约'
      ? (e.arc === 'contract:grudge'
          ? '有旧账在身：选择道歉续约仍存在谈崩离队风险；放行则季末必走。'
          : '无旧账且关系 ≥ 0 时同意原薪即 100% 签约；放行则季末必走。')
      : '';
  const primaryId = e.a;
  const primaryName = primaryId ? (s?.world?.people?.[primaryId]?.name || L?.people?.[primaryId]?.name || e.aName || '') : (e.aName || '');
  const primaryPortrait = primaryId && s?.world?.people?.[primaryId]?.portrait ? s.world.people[primaryId].portrait : null;
  const deltasHtml = effects(L, e);
  const recall = e.recall || e.contextText || '';
  const doneHeader = recall ? '<p class="saka-grudge"><b>旧账</b>' + esc(recall.replace(/^前情[：:]\s*/, '')) + '</p>' : '';

  return '<dialog id="life-scene" aria-labelledby="life-title"><article class="saka-modal saka-' + accent + '">' +
    '<div><div class="saka-meta"><span>' + esc(e.role || '主教练办公室') + (done ? ' · 处理结果' : '') + '</span><span>' + clock(e) + '</span></div>' +
    '<h2 id="life-title" class="saka-title">' + esc(e.title) + '</h2></div>' +
    (done
      ? doneHeader +
        '<div class="saka-outcome">' +
          '<div class="saka-your-line">你的决定：' + esc(e.answer) + '</div>' +
          '<div class="saka-row">' + avatarNode(primaryPortrait, primaryName, ring) +
            '<div class="saka-bubble">' + (primaryName ? '<div class="saka-who">' + esc(primaryName) + '</div>' : '') + '<div>' + esc(e.result) + '</div></div>' +
          '</div>' +
          (deltasHtml ? '<div class="saka-deltas">' + deltasHtml + '</div>' : '') +
          '<div class="saka-foot end">' + btn('lifeOk', L.queue?.length ? '处理下一件事 →' : '返回办公室 →', 'primary') + '</div>' +
        '</div>'
      : story(s, L, e, false) +
        (details ? '<p class="saka-rule">' + esc(details) + '</p>' : '') +
        '<div class="saka-choices">' + e.choices.map((x, i) => btn('lifeReply/' + e.id + '/' + i, esc(x), 'saka-choice-btn')).join('') + '</div>') +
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
