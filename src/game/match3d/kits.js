// 30-club visual identity (3-letter broadcast codes, primary/away kits, GK kits, clash resolver)
// Aligns 1:1 with ALL_CLUBS in src/game/competition/pyramid.js (indices 0..29).

export const CLUB_KITS = [
  // Tier 0 · 超级联赛 (0..9)
  { code: 'HBC', shirt: '#d61930', trim: '#ffe8c4', shorts: '#fff6e8', socks: '#d0192c', ink: '#fff7df', crest: '#a81130', gk: '#20cb89', away: { shirt: '#f3f5ed', trim: '#c8192e', shorts: '#182436', socks: '#f3f5ed', ink: '#14263d', crest: '#c8192e' } }, // 0 海港城
  { code: 'JNL', shirt: '#1a65c8', trim: '#e8f3ff', shorts: '#123e84', socks: '#1a65c8', ink: '#ffffff', crest: '#124a9e', gk: '#ffb11a', away: { shirt: '#f4f7fb', trim: '#1a65c8', shorts: '#1a65c8', socks: '#f4f7fb', ink: '#122b4a', crest: '#1a65c8' } }, // 1 江南联
  { code: 'SCJ', shirt: '#e0531c', trim: '#fff1d6', shorts: '#1f232c', socks: '#e0531c', ink: '#fffaf0', crest: '#b83c10', gk: '#20cb89', away: { shirt: '#f6f4ef', trim: '#d84e18', shorts: '#242934', socks: '#f6f4ef', ink: '#222836', crest: '#d84e18' } }, // 2 山城竞技
  { code: 'BCH', shirt: '#6a35b8', trim: '#f2e8ff', shorts: '#2a1852', socks: '#6a35b8', ink: '#ffffff', crest: '#4d218f', gk: '#f7b731', away: { shirt: '#f3f1f8', trim: '#6a35b8', shorts: '#321c5e', socks: '#f3f1f8', ink: '#261447', crest: '#6a35b8' } }, // 3 北川
  { code: 'BHX', shirt: '#0e8fb8', trim: '#e4faff', shorts: '#0d4766', socks: '#0e8fb8', ink: '#ffffff', crest: '#086788', gk: '#ff9f1a', away: { shirt: '#f2f7f9', trim: '#0e8fb8', shorts: '#0c4360', socks: '#f2f7f9', ink: '#0d2c40', crest: '#0e8fb8' } }, // 4 滨海蓝星
  { code: 'SLN', shirt: '#1a8b48', trim: '#ecfff2', shorts: '#114a29', socks: '#1a8b48', ink: '#ffffff', crest: '#126433', gk: '#ff9f1a', away: { shirt: '#f4f7f2', trim: '#1a8b48', shorts: '#15522d', socks: '#f4f7f2', ink: '#123620', crest: '#1a8b48' } }, // 5 松林
  { code: 'HXL', shirt: '#c61f4e', trim: '#ffe6ee', shorts: '#251724', socks: '#c61f4e', ink: '#ffffff', crest: '#941439', gk: '#20cb89', away: { shirt: '#f8f3f5', trim: '#c61f4e', shorts: '#2d1c29', socks: '#f8f3f5', ink: '#2b1521', crest: '#c61f4e' } }, // 6 河西联
  { code: 'NLG', shirt: '#0d8f86', trim: '#e6fffc', shorts: '#103f44', socks: '#0d8f86', ink: '#ffffff', crest: '#096660', gk: '#ffb11a', away: { shirt: '#f2f8f7', trim: '#0d8f86', shorts: '#134247', socks: '#f2f8f7', ink: '#0e2d33', crest: '#0d8f86' } }, // 7 南岭
  { code: 'DHC', shirt: '#2148a8', trim: '#ffd65c', shorts: '#162d6b', socks: '#2148a8', ink: '#fff7d6', crest: '#173682', gk: '#20cb89', away: { shirt: '#f6f2e2', trim: '#2148a8', shorts: '#183273', socks: '#f6f2e2', ink: '#16295c', crest: '#2148a8' } }, // 8 东湖城
  { code: 'XWN', shirt: '#e6a614', trim: '#1d2433', shorts: '#1b2130', socks: '#e6a614', ink: '#181e2c', crest: '#b88008', gk: '#2799ff', away: { shirt: '#1e273a', trim: '#f2b824', shorts: '#161d2c', socks: '#1e273a', ink: '#ffdf78', crest: '#e6a614' } }, // 9 西湾

  // Tier 1 · 甲级联赛 (10..19)
  { code: 'JLF', shirt: '#cf3421', trim: '#ffe599', shorts: '#26181a', socks: '#cf3421', ink: '#fff3cc', crest: '#9e2112', gk: '#20cb89', away: { shirt: '#f7f5f0', trim: '#cf3421', shorts: '#291a1c', socks: '#f7f5f0', ink: '#291616', crest: '#cf3421' } }, // 10 金陵凤凰
  { code: 'JML', shirt: '#1b7bc4', trim: '#ffffff', shorts: '#113c6b', socks: '#1b7bc4', ink: '#ffffff', crest: '#125991', gk: '#ff9f1a', away: { shirt: '#f3f6fa', trim: '#1b7bc4', shorts: '#144173', socks: '#f3f6fa', ink: '#122b47', crest: '#1b7bc4' } }, // 11 津门海狮
  { code: 'RCZ', shirt: '#1f9959', trim: '#f2ffe8', shorts: '#144d2e', socks: '#1f9959', ink: '#ffffff', crest: '#146e3e', gk: '#ffb11a', away: { shirt: '#f5f8f4', trim: '#1f9959', shorts: '#175232', socks: '#f5f8f4', ink: '#123320', crest: '#1f9959' } }, // 12 蓉城青竹
  { code: 'LDF', shirt: '#169c92', trim: '#ffffff', shorts: '#114a4c', socks: '#169c92', ink: '#ffffff', crest: '#0e7069', gk: '#ff9f1a', away: { shirt: '#f3f8f8', trim: '#169c92', shorts: '#114a4c', socks: '#f3f8f8', ink: '#0d3133', crest: '#169c92' } }, // 13 鹭岛海风
  { code: 'QTC', shirt: '#2b54c2', trim: '#e6eeff', shorts: '#192d6b', socks: '#2b54c2', ink: '#ffffff', crest: '#1c3a8f', gk: '#ffb11a', away: { shirt: '#f4f6fc', trim: '#2b54c2', shorts: '#1a2e6e', socks: '#f4f6fc', ink: '#142454', crest: '#2b54c2' } }, // 14 钱塘江潮
  { code: 'QLT', shirt: '#e07a16', trim: '#fff4de', shorts: '#21222a', socks: '#e07a16', ink: '#fff9eb', crest: '#b35c0b', gk: '#20cb89', away: { shirt: '#f7f4ee', trim: '#e07a16', shorts: '#24252e', socks: '#f7f4ee', ink: '#291d10', crest: '#e07a16' } }, // 15 齐鲁泰岳
  { code: 'GZQ', shirt: '#7d34b8', trim: '#f5ebff', shorts: '#2c1747', socks: '#7d34b8', ink: '#ffffff', crest: '#5a1e8a', gk: '#ffb11a', away: { shirt: '#f6f2fa', trim: '#7d34b8', shorts: '#2c1747', socks: '#f6f2fa', ink: '#27133d', crest: '#7d34b8' } }, // 16 关中秦川
  { code: 'CJF', shirt: '#c7226a', trim: '#ffe6f1', shorts: '#291624', socks: '#c7226a', ink: '#ffffff', crest: '#94154d', gk: '#20cb89', away: { shirt: '#f8f2f5', trim: '#c7226a', shorts: '#2b1626', socks: '#f8f2f5', ink: '#2b1220', crest: '#c7226a' } }, // 17 楚江飞翼
  { code: 'SJT', shirt: '#3f47b8', trim: '#ebefff', shorts: '#1d225e', socks: '#3f47b8', ink: '#ffffff', crest: '#2b328a', gk: '#ffb11a', away: { shirt: '#f3f4fa', trim: '#3f47b8', shorts: '#1d225e', socks: '#f3f4fa', ink: '#181c4d', crest: '#3f47b8' } }, // 18 盛京铁骑
  { code: 'LNM', shirt: '#d42c24', trim: '#ffeae6', shorts: '#23191b', socks: '#d42c24', ink: '#ffffff', crest: '#a11b15', gk: '#20cb89', away: { shirt: '#f7f3f2', trim: '#d42c24', shorts: '#23191b', socks: '#f7f3f2', ink: '#291414', crest: '#d42c24' } }, // 19 岭南木棉

  // Tier 2 · 乙级联赛 (20..29)
  { code: 'YCO', shirt: '#f3f5ed', trim: '#1259af', shorts: '#124399', socks: '#f0f2fc', ink: '#112b46', crest: '#1558a2', gk: '#ff9f1a', away: { shirt: '#1a56a8', trim: '#f0f4ff', shorts: '#123873', socks: '#1a56a8', ink: '#ffffff', crest: '#123f7d' } }, // 20 渔村海鸥
  { code: 'TCL', shirt: '#365475', trim: '#f0b840', shorts: '#1f3045', socks: '#365475', ink: '#fff2cc', crest: '#253c57', gk: '#20cb89', away: { shirt: '#f3f5f8', trim: '#365475', shorts: '#22354a', socks: '#f3f5f8', ink: '#1c2d40', crest: '#365475' } }, // 21 铁厂联
  { code: 'YHZ', shirt: '#199474', trim: '#e8fff7', shorts: '#124a3d', socks: '#199474', ink: '#ffffff', crest: '#106b53', gk: '#ffb11a', away: { shirt: '#f2f7f5', trim: '#199474', shorts: '#124a3d', socks: '#f2f7f5', ink: '#0f3329', crest: '#199474' } }, // 22 运河舟子
  { code: 'KSX', shirt: '#b81d2b', trim: '#ffdf66', shorts: '#24181b', socks: '#b81d2b', ink: '#fff5cc', crest: '#8c121e', gk: '#20cb89', away: { shirt: '#f6f3f2', trim: '#b81d2b', shorts: '#24181b', socks: '#f6f3f2', ink: '#2b1317', crest: '#b81d2b' } }, // 23 矿山红星
  { code: 'GCX', shirt: '#d99a16', trim: '#1d2430', shorts: '#212633', socks: '#d99a16', ink: '#1a1f2b', crest: '#a8740a', gk: '#248eff', away: { shirt: '#222b3d', trim: '#ebad26', shorts: '#181f2e', socks: '#222b3d', ink: '#ffe182', crest: '#d99a16' } }, // 24 古城先锋
  { code: 'XGQ', shirt: '#2c9e4b', trim: '#ffffff', shorts: '#175429', socks: '#2c9e4b', ink: '#ffffff', crest: '#1e7335', gk: '#ff9f1a', away: { shirt: '#f4f8f4', trim: '#2c9e4b', shorts: '#175429', socks: '#f4f8f4', ink: '#13381d', crest: '#2c9e4b' } }, // 25 溪谷青年
  { code: 'YCL', shirt: '#f1f5f7', trim: '#158296', shorts: '#15596b', socks: '#f1f5f7', ink: '#103542', crest: '#126b7d', gk: '#ff9f1a', away: { shirt: '#157d91', trim: '#f1f8fa', shorts: '#0f4c59', socks: '#157d91', ink: '#ffffff', crest: '#0f5c6b' } }, // 26 盐城白鹭
  { code: 'SJL', shirt: '#c95c1e', trim: '#fff1e0', shorts: '#291f1a', socks: '#c95c1e', ink: '#ffffff', crest: '#994111', gk: '#20cb89', away: { shirt: '#f7f3ef', trim: '#c95c1e', shorts: '#291f1a', socks: '#f7f3ef', ink: '#2e1b10', crest: '#c95c1e' } }, // 27 山脚联合
  { code: 'GKD', shirt: '#4d3eb8', trim: '#f0ecff', shorts: '#201a57', socks: '#4d3eb8', ink: '#ffffff', crest: '#35298a', gk: '#ffb11a', away: { shirt: '#f4f3fa', trim: '#4d3eb8', shorts: '#201a57', socks: '#f4f3fa', ink: '#1c164a', crest: '#4d3eb8' } }, // 28 港口灯塔
  { code: 'MTY', shirt: '#7d9e1b', trim: '#1a2614', shorts: '#1f3016', socks: '#7d9e1b', ink: '#172410', crest: '#59730e', gk: '#2b8cff', away: { shirt: '#223319', trim: '#b4d63a', shorts: '#182612', socks: '#223319', ink: '#e7f5a8', crest: '#7d9e1b' } }, // 29 麦田勇士
];

function hexToRgb(hex) {
  const n = parseInt(String(hex).replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function colorDist(a, b) {
  const [r1, g1, b1] = hexToRgb(a);
  const [r2, g2, b2] = hexToRgb(b);
  const rm = (r1 + r2) * 0.5;
  return Math.sqrt((2 + rm / 256) * (r1 - r2) ** 2 + 4 * (g1 - g2) ** 2 + (2 + (255 - rm) / 256) * (b1 - b2) ** 2);
}

function lum(hex) {
  const [r, g, b] = hexToRgb(hex);
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

export function kitForClub(clubId) {
  return CLUB_KITS[((Number(clubId) || 0) % CLUB_KITS.length + CLUB_KITS.length) % CLUB_KITS.length];
}

export function resolveMatchKits(homeId, awayId, customKits = [null, null]) {
  const hBase = kitForClub(homeId);
  const aRaw = kitForClub(awayId);
  const h = customKits?.[0] ? { ...hBase, ...customKits[0], away: customKits[0].away || hBase.away } : hBase;
  const aBase = customKits?.[1] ? { ...aRaw, ...customKits[1], away: customKits[1].away || aRaw.away } : aRaw;
  const home = {
    code: h.code,
    shirt: h.shirt,
    trim: h.trim,
    shorts: h.shorts,
    socks: h.socks,
    ink: h.ink,
    crest: h.crest,
    gk: h.gk,
    accent: lum(h.shirt) > 195 ? h.trim : h.shirt,
    isLight: lum(h.shirt) > 185,
  };
  const useAway = colorDist(h.shirt, aBase.shirt) < 220;
  let awaySrc = useAway ? aBase.away : aBase;
  // Double-check if awaySrc STILL clashes with home (e.g. light home vs light away)
  if (colorDist(home.shirt, awaySrc.shirt) < 200) {
    awaySrc = lum(home.shirt) > 150
      ? { shirt: '#1a2b4c', trim: '#ffd65c', shorts: '#111d36', socks: '#1a2b4c', ink: '#ffffff', crest: '#132242' }
      : { shirt: '#f4f6f8', trim: aBase.shirt, shorts: '#1b2434', socks: '#f4f6f8', ink: '#142238', crest: aBase.crest };
  }
  let awayGk = aBase.gk;
  if (colorDist(awayGk, home.shirt) < 170 || colorDist(awayGk, awaySrc.shirt) < 170 || colorDist(awayGk, home.gk) < 140) {
    awayGk = home.gk === '#20cb89' ? '#ffb11a' : '#20cb89';
  }
  const away = {
    code: aBase.code,
    shirt: awaySrc.shirt,
    trim: awaySrc.trim,
    shorts: awaySrc.shorts,
    socks: awaySrc.socks,
    ink: awaySrc.ink,
    crest: awaySrc.crest,
    gk: awayGk,
    accent: lum(awaySrc.shirt) > 195 ? awaySrc.trim : awaySrc.shirt,
    isLight: lum(awaySrc.shirt) > 185,
  };
  return [home, away];
}
