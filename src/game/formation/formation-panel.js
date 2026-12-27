import {obeyBadge} from '../data/player-entities.js';
import {getFormMeta} from '../mental-form.js';
import {extractPlayerTraits, currentShoutWindow, getShoutWindowLabel} from '../coach/tactical-feedback.js';

const ORDER_OPTIONS = [
  ['attack', '高位压迫'],
  ['possession', '控球渗透'],
  ['wing', '边路进攻'],
  ['counter', '防守反击'],
  ['defend', '低位固守'],
];
const LANE_OPTIONS = [
  ['balanced', '均衡'],
  ['left', '左路'],
  ['center', '中路'],
  ['right', '右路'],
];

export function formationBand(preset, slot) {
  if (slot === 0) return 'keeper';
  const backs = Number(preset.name.split('-')[0]), front = Number(preset.name.split('-').at(-1));
  return slot <= backs ? 'back' : slot >= 11 - front ? 'front' : 'middle';
}
export function formationCellAllowed(preset, slot, col, row, cells) {
  if (!Number.isInteger(col) || !Number.isInteger(row) || col < 0 || col > 14 || row < 0 || row > 8) return false;
  if (cells.some((cell, i) => i !== slot && cell[0] === col && cell[1] === row)) return false;
  const band = formationBand(preset, slot);
  return band === 'keeper' ? col <= 1 : band === 'back' ? col >= 1 && col <= 5 : band === 'middle' ? col >= 4 && col <= 9 : col >= 8 && col <= 13;
}
const relevantAbilities = {
  keeper: ['goalkeeping', 'passing'],
  back: ['pressing', 'running'],
  middle: ['passing', 'running'],
  front: ['shooting', 'dribbling'],
};
function displayLayout(preset) {
  const positions = new Map(), backs = Number(preset.name.split('-')[0]), front = Number(preset.name.split('-').at(-1)), frontStart = 11 - front;
  const line = (slots, y) => {
    const count = slots.length;
    for (const [index, slot] of slots.entries()) positions.set(slot, {x: count === 1 ? 50 : 13 + index * 74 / (count - 1), y});
  };
  positions.set(0, {x: 50, y: 91});
  line(Array.from({length: backs}, (_, i) => i + 1), 73);
  line(Array.from({length: front}, (_, i) => frontStart + i), 19);
  const mids = Array.from({length: frontStart - backs - 1}, (_, i) => backs + 1 + i).sort((a, b) => preset.cells[a][0] - preset.cells[b][0] || a - b), groups = [];
  for (const slot of mids) {
    const col = preset.cells[slot][0], last = groups.at(-1);
    if (last && col - last.col <= 1) last.slots.push(slot);
    else groups.push({col, slots: [slot]});
  }
  const rows = groups.length === 1 ? [48] : groups.length === 2 ? [56, 38] : [62, 48, 34];
  groups.forEach((group, index) => line(group.slots.sort((a, b) => a - b), rows[index] || 34));
  return positions;
}

export function createFormationPanel({
  document, presets, state, players, benchPlayers, commands, abilityLabels, getPreferences,
  getLineupPreview, stageFormation, stageExchange, clearPendingPlan, setOrder, setLane, coachShout, resumeSecondHalf, setSuspended,
}) {
  const dialog = document.getElementById('formation-dialog');
  const titleEl = document.getElementById('formation-dialog-title');
  const closeBtn = document.getElementById('close-formation');
  const liveBanner = document.getElementById('formation-live-banner');
  const tacticsStrip = document.getElementById('formation-tactics-strip');
  const halftimeShout = document.getElementById('formation-halftime-shout');
  const board = document.getElementById('formation-board');
  const choices = document.getElementById('formation-presets');
  const bench = document.getElementById('formation-bench');
  const status = document.getElementById('formation-status');
  const confirm = document.getElementById('formation-confirm');
  if (!dialog || !board || !choices || !bench || !status || !confirm) return;

  let selected = null, pending = null, pausedByDialog = false;
  const isEnd = () => state.phase === 'end';
  const editable = () => !isEnd();
  const preview = () => getLineupPreview ? getLineupPreview() : {
    formationIndex: state.formationIndex,
    field: Array.from({length: 11}, (_, slot) => ({slot, player: commands.at(slot), pendingIn: false, pendingOut: false})).filter(x => x.player),
    bench: (benchPlayers() || []).map((player, index) => ({index, player, pendingIn: false, pendingOut: false})),
    pending: false,
    pendingSubs: 0,
    summary: '',
  };
  const preset = () => presets[preview().formationIndex] || presets[0];
  const person = ref => {
    const pv = preview();
    return ref?.kind === 'field' ? pv.field[ref.index]?.player : ref?.kind === 'bench' ? pv.bench[ref.index]?.player : null;
  };
  const name = p => `${p.num}号 ${p.displayName || '未命名球员'}`;
  const say = message => { status.textContent = message; };

  function choose(ref) {
    if (selected?.kind === ref.kind && selected.index === ref.index) { selected = null; pending = null; render(); return; }
    if (selected && editable()) {
      const a = person(selected), b = person(ref);
      if (!a || !b) { selected = null; pending = null; render(); return; }
      if (selected.kind === 'field' && ref.kind === 'field' && (selected.index === 0 || ref.index === 0)) {
        selected = ref; pending = null; render(); say('门将位置固定；可用替补门将更换门将。'); return;
      }
      if (selected.kind !== ref.kind && !!a?.role?.includes('门将') !== !!b?.role?.includes('门将')) {
        selected = ref; pending = null; render(); say('替补门将只能更换门将；外场替补可竞争外场位置。'); return;
      }
      if (selected.kind === 'bench' && ref.kind === 'bench') { selected = ref; pending = null; render(); return; }
      pending = [{...selected, expected: a.num}, {...ref, expected: b.num}];
      render();
      return;
    }
    selected = ref; pending = null; render();
  }

  function exchange() {
    if (!editable() || !pending) return;
    const [first, second] = pending;
    const res = stageExchange ? stageExchange(first, second) : {ok: commands.exchange(first, second), immediate: true, summary: '已更新'};
    if (!res.ok) {
      pending = null; render(); say(res.reason || '无法完成调整：请检查门将资格和剩余换人名额。'); return;
    }
    selected = null; pending = null; render();
    say(res.immediate ? `${res.summary}（已立即生效）。` : `已挂起（下次死球自动生效）：${res.summary}`);
  }

  function card(ref, role, entry) {
    const player = entry.player;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'formation-player-card';
    if (selected?.kind === ref.kind && selected.index === ref.index) button.classList.add('selected');
    if (pending?.some(item => item.kind === ref.kind && item.index === ref.index)) button.classList.add('pair');
    if (entry.pendingIn) button.classList.add('pending-in');
    if (entry.pendingOut) button.classList.add('pending-out');
    const personal = getPreferences(player);
    const band = ref.kind === 'field'
      ? formationBand(preset(), ref.index)
      : player.role?.includes('门将') ? 'keeper' : player.role?.includes('前锋') ? 'front' : player.role?.includes('后卫') ? 'back' : 'middle';
    const disc = obeyBadge(personal?.xObey ?? 0);
    const fm = getFormMeta(player.formTier || 0);
    const traits = extractPlayerTraits(player);
    const stam = Math.round(player.currentStamina ?? 100);
    const pendingTag = entry.pendingIn ? ' · ⏳待登场' : entry.pendingOut ? ' · ⏳待下场' : '';
    const cardTag = player.yellowCards ? ' · 黄' : '';
    const discClass = (player.formTier || 0) < 0 ? 'formation-card-disc-low' : (player.formTier || 0) > 0 ? 'formation-card-disc-high' : 'formation-card-disc-mid';
    const parts = [
      ['strong', `${name(player)} · 体${stam}%${cardTag}${pendingTag}`, ''],
      ['span', `${role} · ${traits.allTags.slice(0, 2).join('·')}`, 'formation-card-role'],
      ['span', `精${player.mental ?? 5} · ${fm.short}${player.formReason && player.formReason !== '平稳开局' ? '（' + player.formReason + '）' : ''}`, discClass],
      ['span', `${relevantAbilities[band].map(k => (abilityLabels[k] || k) + (player[k] ?? '—')).join(' ')}｜${traits.mindsetTags.join('·') || disc.short}${traits.contextTags.length ? '·' + traits.contextTags[0] : ''}`, 'formation-card-combined'],
    ];
    for (const [tag, value, style] of parts) {
      const node = document.createElement(tag);
      node.textContent = value;
      if (style) node.className = style;
      button.append(node);
    }
    button.setAttribute('aria-label', `${name(player)}，${role}，体能${stam}%，特点${traits.summaryText}，精神${player.mental ?? 5}，状态${fm.label}`);
    button.setAttribute('aria-pressed', String(selected?.kind === ref.kind && selected.index === ref.index));
    button.onclick = () => choose(ref);
    return button;
  }

  function renderTacticsStrip() {
    if (!tacticsStrip) return;
    tacticsStrip.replaceChildren();
    const mkGroup = (labelText, items, activeVal, onPick) => {
      const grp = document.createElement('div');
      grp.className = 'tactics-strip-group';
      const lbl = document.createElement('small');
      lbl.textContent = labelText;
      grp.append(lbl);
      for (const [val, txt] of items) {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = txt;
        b.className = activeVal === val ? 'active' : '';
        b.disabled = !editable();
        b.onclick = () => { onPick(val); render(); };
        grp.append(b);
      }
      return grp;
    };
    tacticsStrip.append(
      mkGroup('全队策略', ORDER_OPTIONS, state.coachOrders?.[0], val => setOrder?.(val)),
      mkGroup('主攻方向', LANE_OPTIONS, state.focusLane?.[0], val => setLane?.(val))
    );
  }

  function renderHalftimeShout(pv) {
    if (!halftimeShout) return;
    if (state.phase !== 'halftime') {
      halftimeShout.hidden = true;
      halftimeShout.replaceChildren();
      return;
    }
    halftimeShout.hidden = false;
    halftimeShout.replaceChildren();
    const win = currentShoutWindow(state);
    const used = Boolean(state.coachLedger?.shoutsUsed?.[win]);
    const head = document.createElement('strong');
    head.textContent = '中场更衣室训话';
    halftimeShout.append(head);
    for (const [mode, labelText] of [['attack', '激将压上'], ['calm', '稳住心态'], ['discipline', '紧抓纪律']]) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = labelText;
      b.disabled = used;
      b.onclick = () => {
        const res = coachShout?.(mode);
        if (res?.summary) say(res.summary);
        render();
      };
      halftimeShout.append(b);
    }
    const sel = document.createElement('select');
    sel.setAttribute('aria-label', '中场点名激励球员');
    for (const entry of pv.field) {
      const p = entry.player;
      if (!p || p.sentOff) continue;
      const fm = getFormMeta(p.formTier || 0);
      sel.add(new Option(`${p.num}号${p.displayName || ''}（${fm.short}）`, String(p.num)));
    }
    sel.disabled = used;
    const pBtn = document.createElement('button');
    pBtn.type = 'button';
    pBtn.textContent = '点名激励';
    pBtn.disabled = used;
    pBtn.onclick = () => {
      const res = coachShout?.('player', Number(sel.value));
      if (res?.summary) say(res.summary);
      render();
    };
    halftimeShout.append(sel, pBtn);
    const fb = document.createElement('span');
    fb.className = 'ht-shout-fb';
    fb.textContent = used ? (state.coachLedger?.lastShoutFeedback || '已完成中场训话') : '可选 1 次全队定调或单人点将（也可直接开启下半场）';
    halftimeShout.append(fb);
  }

  function render() {
    const pv = preview();
    const f = preset();
    if (titleEl) {
      titleEl.textContent = state.phase === 'halftime'
        ? `中场休息 · 比分 ${state.score?.[0] ?? 0} - ${state.score?.[1] ?? 0}（换人 · 变阵 · 更衣室训话）`
        : state.phase === 'setup'
          ? '赛前排阵与战术'
          : `临场调整 · 第 ${Math.min(state.round || 1, 80)} / 80 回合（比分 ${state.score?.[0] ?? 0} - ${state.score?.[1] ?? 0}）`;
    }
    if (closeBtn) {
      closeBtn.textContent = state.phase === 'halftime' ? '开启下半场 →' : state.phase === 'setup' ? '返回比赛' : '继续比赛 →';
    }
    if (liveBanner) {
      if (pv.pending) {
        liveBanner.hidden = false;
        liveBanner.replaceChildren();
        const txt = document.createElement('span');
        txt.textContent = `⏳ 已挂起临场调整（下次死球自动生效）：${pv.summary}`;
        const undo = document.createElement('button');
        undo.type = 'button';
        undo.textContent = '撤销挂起';
        undo.onclick = () => { clearPendingPlan?.(); pending = null; selected = null; render(); say('已撤销挂起的临场调整。'); };
        liveBanner.append(txt, undo);
      } else if (state.phase !== 'setup' && state.phase !== 'halftime' && state.rules?.ballState !== 'dead') {
        liveBanner.hidden = false;
        liveBanner.textContent = '当前活球阶段：画面已暂停，换人与变阵将挂起并在下次死球自动生效；策略与主攻方向立即于下一回合生效。';
      } else {
        liveBanner.hidden = true;
      }
    }
    renderTacticsStrip();
    renderHalftimeShout(pv);

    choices.replaceChildren();
    board.replaceChildren();
    bench.replaceChildren();
    confirm.replaceChildren();

    for (const backs of [4, 3, 5]) {
      const group = document.createElement('section');
      group.className = 'formation-preset-group';
      const heading = document.createElement('h3');
      heading.textContent = backs + '后卫';
      group.append(heading);
      for (const [index, value] of presets.entries()) if (Number(value.name.split('-')[0]) === backs) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = value.name;
        button.className = index === pv.formationIndex ? 'active' : '';
        button.disabled = !editable();
        button.onclick = () => {
          const res = stageFormation ? stageFormation(index) : {ok: commands.chooseFormation(index), immediate: true, summary: value.name};
          if (!res.ok) return;
          selected = null; pending = null; render();
          say(res.immediate ? `已切换为 ${value.name}。` : `已挂起（下次死球生效）：${res.summary}`);
        };
        group.append(button);
      }
      choices.append(group);
    }

    board.setAttribute('aria-label', f.name + ' 竖向阵型球场，向上进攻');
    const positions = displayLayout(f);
    for (const entry of pv.field) {
      const point = positions.get(entry.slot);
      if (!point) continue;
      const btnEl = card({kind: 'field', index: entry.slot}, f.roles[entry.slot], entry);
      btnEl.style.left = point.x + '%';
      btnEl.style.top = point.y + '%';
      board.append(btnEl);
    }
    for (const entry of pv.bench) {
      bench.append(card({kind: 'bench', index: entry.index}, '替补 · ' + (entry.player.primaryPos || (entry.player.role?.includes('门将') ? '门将' : '外场')), entry));
    }

    const count = document.getElementById('formation-bench-count');
    if (count) {
      const used = state.subsUsed?.[0] || 0;
      const queued = pv.pendingSubs ? `（另挂起 ${pv.pendingSubs} 人）` : '';
      count.textContent = state.phase === 'setup'
        ? `替补 ${pv.bench.length} 人 · 赛前调整不占名额`
        : `替补 ${pv.bench.length} 人 · 已换 ${used}/5${queued}`;
    }

    const message = document.createElement('span');
    if (pending) {
      const [a, b] = pending, pa = person(a), pb = person(b);
      const targetA = b.kind === 'field' ? f.roles[b.index] : '替补', targetB = a.kind === 'field' ? f.roles[a.index] : '替补';
      message.textContent = `${name(pa)} → ${targetA}  ⇄  ${name(pb)} → ${targetB}`;
      confirm.append(message);
      const accept = document.createElement('button');
      accept.type = 'button';
      accept.textContent = a.kind !== b.kind && state.phase !== 'setup'
        ? (state.phase === 'halftime' || state.rules?.ballState === 'dead' ? '确认换人' : '挂起换人（死球生效）')
        : '确认调整';
      accept.onclick = exchange;
      confirm.append(accept);
      const cancel = document.createElement('button');
      cancel.type = 'button';
      cancel.textContent = '取消';
      cancel.onclick = () => { selected = null; pending = null; render(); };
      confirm.append(cancel);
      say(`对比：${pa?.displayName}（${extractPlayerTraits(pa).summaryText}） ⇄ ${pb?.displayName}（${extractPlayerTraits(pb).summaryText}）`);
    } else if (selected) {
      const chosen = person(selected), fm = getFormMeta(chosen?.formTier || 0), tr = extractPlayerTraits(chosen);
      message.textContent = `${name(chosen)} · 体${Math.round(chosen?.currentStamina ?? 100)}%｜特点：${tr.summaryText}｜状态 ${fm.short}`;
      confirm.append(message);
      say((chosen?.formReason ? `当前状态原因：${chosen.formReason}。` : '') + (editable() ? '点击第二名球员即可换位或换人。' : ''));
    } else {
      const winLabel = getShoutWindowLabel(currentShoutWindow(state));
      message.textContent = state.phase === 'halftime'
        ? '中场统一面板：直接调整下半场阵型、换人及上方更衣室训话，完成后点右上「开启下半场 →」。'
        : `点击任意球员查看客观特点与状态，再点另一人换位/换人（${winLabel || '赛后复盘'}）。`;
      confirm.append(message);
    }
  }

  function openDialog() {
    if (!dialog.open) {
      if (!['setup', 'halftime', 'end'].includes(state.phase)) {
        pausedByDialog = true;
        setSuspended?.(true);
      }
      selected = null; pending = null;
      render();
      dialog.showModal();
    } else {
      render();
    }
  }

  document.getElementById('show-formation')?.addEventListener('click', openDialog);
  closeBtn?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    if (pausedByDialog) {
      pausedByDialog = false;
      setSuspended?.(false);
    }
    if (state.phase === 'halftime') {
      resumeSecondHalf?.();
    }
  });
  globalThis.addEventListener?.('match:halftime', () => {
    if (state.phase === 'halftime') {
      pausedByDialog = false;
      selected = null; pending = null;
      render();
      if (!dialog.open) dialog.showModal();
    }
  });
}
