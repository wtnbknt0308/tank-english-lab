/* ===== 前置詞・前置詞句 data ===== */
const PP = (() => {
  const { wrap, label, ball, cube, openCube, table, line, arrow, head, INK, HI, ST, person, cat, dog, tree, house, school, station, shop, door, win, desk, bench, box, river, sea, bridge, tunnel, stairs, hill, mountain, car, busStop, boat, cloud, sun, plane, bird, fence, wall, picture, street, clock, calendar, ground, floor, sky, room } = K;
  const G0 = 132; // ground line for diagrams
  const base = `<line x1="14" y1="${G0}" x2="226" y2="${G0}" stroke="#b8c4cc" stroke-width="2.5"/>`;
  const W = s => wrap(s, '#f7fbff');
  const timeline = (mark, from, to, lab) => `<line x1="20" y1="96" x2="220" y2="96" stroke="${INK}" stroke-width="3"/>${head(224, 96, 0, INK, 10)}<rect x="${from}" y="84" width="${to - from}" height="24" rx="6" fill="${HI}" opacity=".3"/><line x1="${mark}" y1="70" x2="${mark}" y2="110" stroke="${INK}" stroke-width="4"/>${label(mark, 62, lab, 13)}`;
  // ---- core image diagrams (cube = 「名詞」, red ball = 「もの」) ----
  const D = {
    in: () => { const c = openCube(115, G0, 64); return W(base + c.back + ball(122, G0 - 18, 13) + c.front); },
    on: () => W(base + cube(112, G0, 58) + ball(124, G0 - 58 - 6, 13)),
    at: () => W(`<circle cx="120" cy="82" r="56" fill="#fff" stroke="#cdd8e0" stroke-width="2"/><circle cx="120" cy="82" r="36" fill="#eef5ff" stroke="#cdd8e0" stroke-width="2"/><circle cx="120" cy="82" r="16" fill="#dfeaff" stroke="#cdd8e0" stroke-width="2"/>` + ball(120, 82, 9) + label(120, 152, '「ここ」という1点', 12)),
    under: () => W(base + table(120, G0, 130, 56, '#7cb7e8') + ball(120, G0 - 14, 13)),
    over: () => W(base + cube(112, G0, 50) + `<path d="M40,${G0 - 10} Q120,-20 200,${G0 - 10}" fill="none" stroke="${HI}" stroke-width="3" stroke-dasharray="7 5"/>` + ball(120, 46, 12)),
    above: () => W(base + cube(112, G0, 50) + ball(124, 26, 12) + `<line x1="124" y1="42" x2="124" y2="62" stroke="#999" stroke-width="2" stroke-dasharray="3 3"/>`),
    below: () => W(`<rect x="40" y="40" width="160" height="10" rx="3" fill="#7cb7e8" ${ST}/>` + ball(120, 112, 12) + `<line x1="120" y1="54" x2="120" y2="96" stroke="#999" stroke-width="2" stroke-dasharray="3 3"/>` + base),
    by: () => W(base + cube(100, G0, 56) + ball(160, G0 - 13, 13)),
    near: () => W(base + cube(66, G0, 46) + ball(180, G0 - 13, 13) + `<path d="M116,${G0 - 30} L158,${G0 - 30}" stroke="#999" stroke-width="2" stroke-dasharray="4 4"/>` + label(136, G0 - 40, '少し離れて', 11, '#777')),
    nextto: () => W(base + cube(84, G0, 52) + cube(146, G0, 52, '#f28b78')),
    between: () => W(base + cube(52, G0, 46) + cube(176, G0, 46) + ball(120, G0 - 13, 13)),
    among: () => W(base + [[40, 36], [82, 36], [170, 36], [212, 36]].map(([x, s]) => cube(x - 8, G0, s)).join('') + cube(56, G0 - 46, 30) + cube(186, G0 - 46, 30) + ball(126, G0 - 13, 13)),
    behind: () => W(base + ball(160, G0 - 60, 14) + cube(106, G0, 54)),
    infront: () => W(base + cube(116, G0 - 12, 56) + ball(110, G0 - 4, 15)),
    around: () => W(base + cube(112, G0 - 18, 46) + `<ellipse cx="124" cy="${G0 - 40}" rx="92" ry="46" fill="none" stroke="${HI}" stroke-width="3" stroke-dasharray="7 5"/>` + head(124 + 4, G0 + 6, 180) + ball(34, G0 - 40, 10)),
    against: () => W(base + cube(92, G0, 72) + `<line x1="206" y1="${G0}" x2="146" y2="${G0 - 76}" stroke="${HI}" stroke-width="9" stroke-linecap="round"/>` + label(196, 30, 'もたれる', 12, '#777')),
    into: () => { const c = openCube(150, G0, 64); return W(base + c.back + ball(36, 36, 11) + arrow(`M48,40 Q120,20 150,${G0 - 24}`, 150, G0 - 24, 80) + c.front); },
    outof: () => { const c = openCube(76, G0, 64); return W(base + c.back + c.front + arrow(`M82,${G0 - 30} Q110,10 186,52`, 186, 52, 30) + ball(204, 60, 11)); },
    onto: () => W(base + cube(150, G0, 56) + ball(36, G0 - 11, 11) + arrow(`M44,${G0 - 22} Q90,14 158,${G0 - 70}`, 158, G0 - 70, 50) + ball(162, G0 - 56 - 12, 11, '#f6b0a6')),
    off: () => W(base + cube(80, G0, 64) + ball(100, G0 - 64 - 12, 11, '#f6b0a6') + arrow(`M112,${G0 - 78} Q170,${G0 - 90} 190,${G0 - 22}`, 190, G0 - 22, 80) + ball(196, G0 - 11, 11)),
    up: () => W(`<polygon points="20,${G0} 220,${G0} 220,30" fill="#d8ebc9" ${ST}/>` + line(60, G0 - 24, 196, 40) + ball(46, G0 - 18, 11)),
    down: () => W(`<polygon points="20,30 20,${G0} 220,${G0}" fill="#d8ebc9" ${ST}/>` + ball(34, 30, 11) + line(46, 48, 186, G0 - 22)),
    across: () => W(`<rect x="0" y="58" width="240" height="46" fill="#9fd3f3"/><line x1="0" y1="58" x2="240" y2="58" stroke="${INK}" stroke-width="2"/><line x1="0" y1="104" x2="240" y2="104" stroke="${INK}" stroke-width="2"/>` + ball(120, 136, 11) + line(120, 122, 120, 26) + label(198, 86, 'こちら→向こう', 10, '#355')),
    through: () => W(`<rect x="70" y="50" width="100" height="60" fill="#c9d7e3" ${ST}/><ellipse cx="70" cy="80" rx="14" ry="30" fill="#8ea5b8" ${ST}/>` + line(14, 80, 222, 80) + `<ellipse cx="170" cy="80" rx="14" ry="30" fill="none" ${ST}/>` + ball(22, 80, 10)),
    along: () => W(`<rect x="0" y="100" width="240" height="26" fill="#9fd3f3"/><line x1="0" y1="100" x2="240" y2="100" stroke="${INK}" stroke-width="2"/>` + ball(26, 80, 10) + line(40, 80, 220, 80) + label(120, 120, '細長いもの', 11, '#355')),
    from: () => W(base + `<circle cx="48" cy="${G0 - 30}" r="22" fill="#2fae6b" opacity=".25" ${ST}/>` + label(48, G0 - 26, 'START', 10) + line(76, G0 - 30, 206, G0 - 30) + ball(48, G0 - 64, 10)),
    to: () => W(base + line(30, G0 - 30, 160, G0 - 30) + `<line x1="186" y1="${G0}" x2="186" y2="${G0 - 80}" ${ST} stroke-width="4"/><polygon points="186,${G0 - 80} 222,${G0 - 68} 186,${G0 - 56}" fill="${HI}" ${ST} stroke-width="2"/>` + ball(186, G0 - 30, 10, '#f6b0a6')),
    toward: () => W(base + ball(30, G0 - 30, 10) + line(44, G0 - 30, 140, G0 - 30) + `<path d="M150,${G0 - 30} L176,${G0 - 30}" stroke="#ccc" stroke-width="3" stroke-dasharray="3 5"/>` + cube(196, G0, 40) + label(150, 40, '方向だけ（着かなくてもOK）', 11, '#777')),
    past: () => W(base + cube(112, G0, 48) + ball(26, G0 - 74, 10) + line(40, G0 - 74, 216, G0 - 74) + `<path d="M112,${G0 - 66} L112,${G0 - 82}" stroke="#999" stroke-width="2"/>`),
    tat: () => W(clock(120, 80, 54, 7, 0) + label(208, 40, '7:00', 16, HI)),
    ton: () => W(['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => `<rect x="${12 + i * 31.5}" y="58" width="28" height="44" rx="5" fill="${i === 6 ? HI : '#fff'}" ${ST} stroke-width="2"/>${label(26 + i * 31.5, 85, d, 12, i === 6 ? '#fff' : INK)}`).join('') + label(120, 130, '曜日・日付（1日）', 12)),
    tin: () => W(`<rect x="22" y="34" width="196" height="96" rx="8" fill="#fff" ${ST}/><rect x="22" y="34" width="196" height="22" rx="8" fill="${HI}" ${ST}/>${label(120, 50, 'JULY', 13, '#fff')}${[...Array(28)].map((_, i) => `<rect x="${30 + (i % 7) * 26.5}" y="${62 + Math.floor(i / 7) * 16}" width="22" height="12" rx="2" fill="#ffd9d3"/>`).join('')}` + label(120, 150, '月・年・季節（長い期間）', 11)),
    before: () => W(timeline(150, 24, 150, 'DINNER') + label(86, 134, 'この部分', 12, HI)),
    after: () => W(timeline(90, 90, 216, 'SCHOOL') + label(154, 134, 'この部分', 12, HI)),
    during: () => W(`<line x1="20" y1="96" x2="220" y2="96" stroke="${INK}" stroke-width="3"/>${head(224, 96, 0, INK, 10)}<rect x="60" y="80" width="120" height="32" rx="8" fill="${HI}" opacity=".3"/><path d="M60,74 L60,68 L180,68 L180,74" fill="none" ${ST}/>${label(120, 58, 'SUMMER VACATION', 12)}` + label(120, 136, '期間の「間ずっと・どこかで」', 11, HI)),
  };
  const CORE = [
    ['place', '位置・場所', '#14a3b8', [
      ['in', '～の中に', '囲まれた空間の中', 'in'], ['on', '～の上に（接して）', 'くっついている（上・横・下でもOK）', 'on'], ['at', '～で（地点）', '「ここ」という1点', 'at'],
      ['under', '～の下に', '真下（おおわれて）', 'under'], ['over', '～の真上に・～を越えて', '上をおおう弧', 'over'], ['above', '～より上の方に', '離れて上の方', 'above'], ['below', '～より下の方に', '離れて下の方', 'below'],
      ['by', '～のそばに', 'すぐそば', 'by'], ['near', '～の近くに', '少し離れて近く', 'near'], ['next to', '～のとなりに', '横にならんで', 'nextto'],
      ['between', '（2つ）の間に', 'AとBの間', 'between'], ['among', '（3つ以上）の間に', 'たくさんの中', 'among'], ['behind', '～の後ろに', 'かくれて後ろ', 'behind'], ['in front of', '～の前に', '手前・正面', 'infront'],
      ['around', '～の周りに', 'ぐるりと囲む', 'around'], ['against', '～にもたれて', '押しつける・寄りかかる', 'against']]],
    ['move', '動き・方向', '#ff7a3d', [
      ['into', '～の中へ', '外 → 中', 'into'], ['out of', '～の外へ', '中 → 外', 'outof'], ['onto', '～の上へ', '動いて上にのる', 'onto'], ['off', '～から離れて', 'くっついた所から離れる', 'off'],
      ['up', '～を上って', '上へ', 'up'], ['down', '～を下って', '下へ', 'down'], ['across', '～を横切って', '平面をこちら→向こう', 'across'], ['through', '～を通り抜けて', '中を通って反対側へ', 'through'],
      ['along', '～に沿って', '細長いものに沿う', 'along'], ['from', '～から', 'スタート地点', 'from'], ['to', '～へ・～まで', 'ゴール（到着）', 'to'], ['toward', '～の方へ', '方向だけ', 'toward'], ['past', '～を通り過ぎて', 'そばを過ぎる', 'past']]],
    ['time', '時', '#2fae6b', [
      ['at', '～時に（時刻）', '時の1点', 'tat'], ['on', '～曜日に・～日に', '特定の1日', 'ton'], ['in', '～月に・～年に', '長い期間の中', 'tin'],
      ['before', '～の前に', 'ある時より前', 'before'], ['after', '～の後に', 'ある時より後', 'after'], ['during', '～の間（に）', '期間の間', 'during']]],
  ];
  const PREPS = [];
  CORE.forEach(([g, gj, c, list]) => list.forEach(([en, ja, img, d], i) => PREPS.push({ id: g + i, g, gj, c, en, ja, img, d })));

  // ---- phrase scenes ----
  const S = {
    inbox: () => wrap(room() + floor(142) + cat(120, 138, 0.9) + box(120, 142, 96, 58, true)),
    ondesk: () => wrap(room() + floor(142) + desk(120, 142, 120) + cat(116, 91, 0.9)),
    undertable: () => wrap(room() + floor(142) + table(120, 142, 130, 54) + cat(120, 142, 0.95)),
    bywindow: () => wrap(room() + floor(142) + win(100, 100, 70, 62) + person(170, 142, 1.1, '#ff7ab6')),
    nearstation: () => wrap(sky() + ground(138) + station(76, 138, 0.95) + house(190, 138, 0.9)),
    nexttodoor: () => wrap(room() + floor(142) + door(90, 142) + dog(158, 142, 1.05)),
    between: () => wrap(sky() + ground(140) + house(44, 140, 1, '#ffd27f') + house(196, 140, 1, '#bfe0ff', '#4a90d9') + tree(120, 140, 0.9)),
    among: () => wrap(sky() + ground(140) + tree(24, 140, 0.8) + tree(66, 136, 0.9) + tree(178, 136, 0.9) + tree(220, 140, 0.8) + person(122, 142, 1, '#e94f37') + tree(100, 160, 0.6) + tree(150, 160, 0.6)),
    behinddoor: () => wrap(room() + floor(142) + cat(124, 142, 1) + door(114, 142)),
    infrontschool: () => wrap(sky() + ground(118) + school(120, 118, 1.15) + person(120, 152, 1.05, '#e94f37')),
    aboveclouds: () => wrap(sky() + `<rect x="0" y="104" width="240" height="56" fill="#fff"/>` + cloud(50, 112, 1.2) + cloud(130, 108, 1.4) + cloud(206, 116, 1.1) + plane(120, 46, 1.2)),
    underbridge: () => wrap(sky() + `<rect x="0" y="80" width="40" height="80" fill="#cfe9b5"/><rect x="200" y="80" width="40" height="80" fill="#cfe9b5"/>` + river(96, 160) + bridge(30, 210, 80) + boat(120, 126, 0.9)),
    overriver: () => wrap(sky() + ground(110) + river(110, 150) + `<path d="M24,108 Q120,10 216,108" fill="none" stroke="${HI}" stroke-width="3" stroke-dasharray="7 5"/>` + head(216, 108, 60) + bird(120, 52, 1.3)),
    onwall: () => wrap(wall(0, 0, 240, 142) + floor(142) + picture(120, 64)),
    atbusstop: () => wrap(sky() + ground(140) + busStop(80, 140) + person(126, 140, 1.1, '#2fae6b')),
    inpark: () => wrap(sky() + ground(110) + tree(40, 120, 1) + tree(205, 118, 0.9) + bench(122, 146) + person(110, 128, 1, '#ff7ab6', 'sit') + `<rect x="6" y="6" width="58" height="20" rx="5" fill="#fff" ${ST} stroke-width="1.5"/>` + label(35, 20, 'PARK', 11, '#2a7a3b')),
    against: () => wrap(sky() + ground(142) + wall(0, 40, 52, 102) + person(76, 142, 1.25, '#4a90d9', 'lean')),
    topmountain: () => wrap(sky() + mountain(120, 150, 210, 118) + person(120, 34, 0.42, '#e94f37', 'up') + `<line x1="134" y1="34" x2="134" y2="10" ${ST} stroke-width="2"/><polygon points="134,10 150,15 134,20" fill="${HI}"/>`),
    insky: () => wrap(sky() + sun(196, 40, 18) + bird(70, 60, 1) + bird(110, 84, 0.9) + bird(150, 52, 0.8) + cloud(60, 128, 1)),
    onbench: () => wrap(sky() + ground(140) + bench(120, 140) + person(108, 120, 1.1, '#2fae6b', 'sit')),
    intoroom: () => wrap(room() + floor(142) + `<rect x="150" y="30" width="80" height="112" fill="#f3d7b0" ${ST}/>` + door(176, 142, 0.95, 1) + person(110, 142, 1.05, '#e94f37', 'walk') + line(128, 112, 168, 112)),
    outofcar: () => wrap(sky() + ground(140) + car(90, 140, 1.5, '#4a90d9') + person(184, 140, 1, '#e94f37', 'walk') + line(140, 90, 168, 90)),
    upstairs: () => wrap(room() + floor(142) + stairs(70, 142, 6, 25, 16) + person(108, 110, 0.95, '#2fae6b', 'walk') + line(80, 58, 180, 10)),
    downhill: () => wrap(sky() + hill() + person(78, 58, 0.9, '#ff7ab6', 'run') + arrow('M100,40 Q150,70 196,118', 196, 118, 45)),
    acrossstreet: () => wrap(`<rect width="240" height="160" rx="14" fill="#cfe9b5"/>` + street(52, 112) + person(120, 158, 0.65, '#e94f37', 'walk') + line(150, 132, 150, 34)),
    throughtunnel: () => wrap(sky() + ground(140) + tunnel(120, 140) + car(46, 140, 0.8, '#e94f37') + arrow('M80,124 L220,124', 220, 124, 0)),
    alongriver: () => wrap(sky() + ground(96) + river(118, 160) + person(46, 108, 0.8, '#2fae6b', 'walk') + line(70, 92, 220, 92)),
    aroundtree: () => wrap(sky() + ground(138) + tree(120, 128, 1.05) + `<ellipse cx="120" cy="130" rx="86" ry="20" fill="none" stroke="${HI}" stroke-width="3" stroke-dasharray="7 5"/>` + head(80, 149, 170) + dog(176, 148, 0.75)),
    homeschool: () => wrap(sky() + ground(132) + house(40, 132, 0.85) + school(184, 132, 0.8) + line(66, 118, 136, 118) + label(40, 150, 'HOME', 11) + label(184, 150, 'SCHOOL', 11)),
    towardsea: () => wrap(sky() + ground(130, '#f3e0b0') + `<polygon points="150,160 172,130 240,130 240,160" fill="#5fb3e8"/><path d="M170,138 q8,-4 16,0 t16,0 t16,0 t16,0" stroke="#fff" stroke-width="2" fill="none"/>` + person(56, 134, 1.05, '#4a90d9', 'walk') + line(80, 96, 150, 96) + sun(210, 46, 14)),
    offtable: () => wrap(room() + floor(142) + table(90, 142, 120, 50) + arrow('M140,76 Q176,66 184,116', 184, 116, 82) + ball(190, 130, 11)),
    ontotable: () => wrap(room() + floor(142) + table(150, 142, 110, 50) + cat(38, 142, 0.8) + arrow('M58,110 Q90,10 146,76', 146, 76, 45)),
    pastshop: () => wrap(sky() + ground(140) + shop(120, 140, 1.1, 'SHOP') + person(40, 142, 0.85, '#e94f37', 'walk') + line(60, 100, 222, 100)),
    overfence: () => wrap(sky() + ground(140) + fence(90, 150, 140, 40) + arrow('M40,112 Q120,0 200,112', 200, 112, 60) + dog(120, 66, 0.85)),
    outofbox: () => wrap(room() + floor(142) + box(70, 142, 82, 52) + arrow('M70,82 Q110,10 168,92', 168, 92, 60) + cat(190, 142, 0.85)),
    tat: () => wrap(clock(120, 80, 56, 7, 0)),
    ton: () => wrap(calendar(120, 82, 'SUNDAY', 'SUN', 110, 100, HI, 36)),
    tin: () => wrap(calendar(120, 82, '2026', 'JULY', 130, 100, '#2fae6b', 34)),
    beforedinner: () => wrap(room() + floor(142) + table(150, 142, 110, 46) + `<ellipse cx="150" cy="86" rx="28" ry="7" fill="#fff" ${ST} stroke-width="2"/><path d="M134,86 q16,-18 32,0" fill="#e8a84f" ${ST} stroke-width="2"/>` + person(52, 142, 1.05, '#4a90d9') + clock(50, 32, 20, 6, 0) + label(150, 24, 'DINNER', 13, HI)),
    afterschool: () => wrap(`<rect width="240" height="160" rx="14" fill="#ffd9b3"/>` + sun(200, 70, 18) + ground(132) + school(80, 132, 0.95) + person(168, 140, 0.9, '#2fae6b', 'walk') + person(196, 140, 0.9, '#ff7ab6', 'walk')),
    duringvacation: () => wrap(sea(110) + `<rect x="0" y="130" width="240" height="30" fill="#f3e0b0"/>` + sun(44, 40, 18) + `<path d="M150,130 L150,72" ${ST} stroke-width="3"/><path d="M118,78 Q150,46 182,78 Z" fill="${HI}" ${ST}/>` + person(196, 150, 0.8, '#ff7ab6', 'up') + `<rect x="74" y="8" width="150" height="22" rx="6" fill="#fff" ${ST} stroke-width="1.5"/>` + label(149, 24, 'SUMMER VACATION', 11)),
  };
  const PH = [
    ['in the box', '箱の中に', 'in', 'inbox'], ['on the desk', '机の上に', 'on', 'ondesk'], ['under the table', 'テーブルの下に', 'under', 'undertable'],
    ['by the window', '窓のそばに', 'by', 'bywindow'], ['near the station', '駅の近くに', 'near', 'nearstation'], ['next to the door', 'ドアのとなりに', 'next to', 'nexttodoor'],
    ['between the two houses', '2軒の家の間に', 'between', 'between'], ['among the trees', '木々の間に', 'among', 'among'], ['behind the door', 'ドアの後ろに', 'behind', 'behinddoor'],
    ['in front of the school', '学校の前に', 'in front of', 'infrontschool'], ['above the clouds', '雲の上に', 'above', 'aboveclouds'], ['under the bridge', '橋の下を', 'under', 'underbridge'],
    ['over the river', '川の上を（越えて）', 'over', 'overriver'], ['on the wall', '壁に（くっついて）', 'on', 'onwall'], ['at the bus stop', 'バス停で', 'at', 'atbusstop'],
    ['in the park', '公園で', 'in', 'inpark'], ['against the wall', '壁にもたれて', 'against', 'against'], ['at the top of the mountain', '山の頂上で', 'at', 'topmountain'],
    ['in the sky', '空に', 'in', 'insky'], ['on the bench', 'ベンチに（座って）', 'on', 'onbench'],
    ['into the room', '部屋の中へ', 'into', 'intoroom'], ['out of the car', '車から（外へ）', 'out of', 'outofcar'], ['up the stairs', '階段を上って', 'up', 'upstairs'],
    ['down the hill', '坂を下って', 'down', 'downhill'], ['across the street', '通りを横切って', 'across', 'acrossstreet'], ['through the tunnel', 'トンネルを通り抜けて', 'through', 'throughtunnel'],
    ['along the river', '川に沿って', 'along', 'alongriver'], ['around the tree', '木の周りを', 'around', 'aroundtree'], ['from home to school', '家から学校まで', 'from / to', 'homeschool'],
    ['toward the sea', '海の方へ', 'toward', 'towardsea'], ['off the table', 'テーブルから（落ちて）', 'off', 'offtable'], ['onto the table', 'テーブルの上へ', 'onto', 'ontotable'],
    ['past the shop', '店を通り過ぎて', 'past', 'pastshop'], ['over the fence', '柵を越えて', 'over', 'overfence'], ['out of the box', '箱から（外へ）', 'out of', 'outofbox'],
    ['at seven', '7時に', 'at', 'tat'], ['on Sunday', '日曜日に', 'on', 'ton'], ['in July', '7月に', 'in', 'tin'],
    ['before dinner', '夕食の前に', 'before', 'beforedinner'], ['after school', '放課後に', 'after', 'afterschool'], ['during summer vacation', '夏休みの間に', 'during', 'duringvacation'],
  ].map(([en, ja, p, s], i) => ({ id: 'ph' + i, en, ja, p, s }));
  return { D, S, PREPS, CORE, PH };
})();

/* ---------- APP ---------- */
const APP = (() => {
  const { D, S, PREPS, CORE, PH } = PP;
  const en = s => `<span class="en">${s}</span>`;
  const qt = (s, c) => `<div class="qtxt"${c ? ` style="color:${c}"` : ''}>${s}</div>`;
  const A = (h, d = 0, c = '', st = '') => `<div class="a ${c}" style="--d:${d}s;${st}">${h}</div>`;
  const P = (k, g = 'place') => PREPS.find(p => p.d === k);
  const vd = (k, d, w = 250) => { const p = P(k); return A(`<div class="box" style="width:${w}px;padding:10px 12px;text-align:center">${D[k]()}<div class="en" style="font-size:${w > 240 ? 40 : w > 220 ? 34 : 29}px;color:${p.c};margin-top:2px">${p.en}</div><div style="font-size:${w > 240 ? 23 : 19}px;font-weight:800">${p.ja}</div></div>`, d, 'pop'); };
  const row = (ks, ds, w) => `<div class="flex" style="justify-content:center;gap:16px">${ks.map((k, i) => vd(k, ds[i], w)).join('')}</div>`;
  const hd = (t, s = 44) => `<div class="h2" style="font-size:${s}px;margin-bottom:16px">${A(t, 0)}</div>`;

  const scenes = [
    { t: 'はじめに', d: 10, html: `<div style="text-align:center;padding-top:30px">${A('<div class="tag" style="font-size:30px">文法ワークシート解説</div>', 0)}${A('<div class="h1" style="margin-top:18px">前置詞 ＋ <span style="color:var(--ac)">前置詞句</span><br>イメージマスター</div>', .3)}${A('<div class="h3" style="color:#6b7280;margin-top:10px">イメージで覚えて、イラストを見たら瞬時に英語！</div>', .8)}<div class="flex" style="justify-content:center;margin-top:28px;gap:16px">${['undertable', 'acrossstreet', 'throughtunnel', 'between', 'upstairs', 'inbox'].map((k, i) => A(`<div style="width:150px">${S[k]()}</div>`, 1.2 + i * .2, 'pop')).join('')}</div></div>`,
      cap: [[0, 'この動画では、<b>前置詞</b>のイメージと、<b>前置詞句</b>を瞬時に英語にする方法を学びます。'], [5.5, '最後に、<b>練習のしかた</b>と<b>チェックのしかた</b>も説明します。']] },
    { t: '前置詞・前置詞句とは', d: 16, chip: '基本', html: hd('前置詞 ＝ 名詞の「前」に「置く」言葉', 46) + `<div class="flex" style="justify-content:center;gap:28px;margin-top:20px">${A('<div class="box" style="text-align:center;border:5px solid var(--ac)"><div class="en" style="font-size:80px;color:var(--ac)">on</div><div class="sm">前置詞</div></div>', 2, 'pop')}${A('<div style="font-size:70px;font-weight:900">＋</div>', 3)}${A('<div class="box" style="text-align:center;border:5px solid var(--ac2)"><div class="en" style="font-size:80px;color:var(--ac2)">the desk</div><div class="sm">名詞</div></div>', 3.5, 'pop')}${A('<div style="font-size:70px;font-weight:900">＝</div>', 6)}${A(`<div class="box" style="text-align:center;width:300px">${S.ondesk()}<div class="mid" style="font-weight:900">机の上に</div></div>`, 6.5, 'pop')}</div>${A('<div class="mid" style="text-align:center;margin-top:24px"><span class="hl">前置詞＋名詞 ＝ <b>前置詞句</b></span>（場所・動き・時）</div>', 10.5)}`,
      cap: [[0, '前置詞は、名詞の<b>前に置く</b>言葉です。'], [3.5, 'on と the desk を合わせると on the desk。「机の上に」という意味のかたまりになります。'], [10.5, 'この「前置詞＋名詞」のかたまりを<b>前置詞句</b>といいます。場所・動き・時をあらわします。']] },
    { t: '語順は日本語と逆', d: 14, chip: 'ポイント', html: hd('日本語と英語は「順番が逆」！', 46) + `<div style="position:relative;height:420px">
      ${A('<div style="position:absolute;left:150px;top:20px" class="flex"><div class="box big" style="background:#e9efff;color:var(--ac2)">机の</div><div class="box big" style="background:#fff0e6;color:var(--ac)">上に</div></div>', .5, 'left')}
      ${A('<div style="position:absolute;left:150px;top:250px" class="flex"><div class="box big en" style="background:#fff0e6;color:var(--ac)">on</div><div class="box big en" style="background:#e9efff;color:var(--ac2)">the desk</div></div>', 3, 'left')}
      ${A(`<svg style="position:absolute;left:150px;top:120px" width="500" height="130"><path d="M287,4 L62,126" stroke="#ff7a3d" stroke-width="7" stroke-dasharray="12 8"/><path d="M87,4 L305,126" stroke="#3f5bd9" stroke-width="7" stroke-dasharray="12 8"/></svg>`, 5, 'fade')}
      ${A('<div class="box" style="position:absolute;left:720px;top:90px;width:440px;font-size:30px;line-height:1.6">日本語：「上に」は<b>うしろ</b><br>英語：<span class="en" style="color:var(--ac)">on</span> は<b>まえ</b><br>→ <span class="hl">前置詞から言い始める！</span></div>', 7, 'right')}</div>`,
      cap: [[0, '日本語では「机の 上に」と、「上に」が後ろに来ます。'], [3, '英語では on the desk。前置詞が<b>前</b>に来ます。'], [7, 'だから英語にするときは、<b>前置詞から言い始める</b>のがコツです。']] },
    { t: 'イメージ：in / on / at', d: 18, chip: '位置のイメージ', html: hd('<span class="en">in・on・at</span> のコアイメージ') + row(['in', 'on', 'at'], [.5, 5, 10], 330) ,
      cap: [[0, 'ここからは、箱（名詞）とボール（もの）で、前置詞のイメージを見ていきます。'], [5, 'in は「囲まれた中」。on は「くっついている」。上だけでなく、壁にくっついていても on です。'], [10, 'at は「ここ」という<b>1点</b>。at the bus stop「バス停で」のように、場所を点としてとらえます。']] },
    { t: 'イメージ：上と下', d: 17, chip: '位置のイメージ', html: hd('上と下：<span class="en">under・over・above・below</span>') + row(['under', 'over', 'above', 'below'], [.5, 4, 9, 12], 260),
      cap: [[0, 'under は「真下」。テーブルの下のように、上からおおわれているイメージ。'], [4, 'over は「上をおおう弧」。真上にあるときや、何かを越えていくときに使います。'], [9, 'above は「離れて上の方」、below は「離れて下の方」です。']] },
    { t: 'イメージ：そば・間・前後', d: 20, chip: '位置のイメージ', html: hd('そば・間・前後') + `<div class="grid" style="grid-template-columns:repeat(4,1fr);justify-items:center;gap:12px">${['by', 'near', 'between', 'among', 'nextto', 'behind', 'infront', 'around'].map((k, i) => vd(k, [.5, 2.5, 6, 8.5, 4.5, 12, 14, 16.5][i], 212)).join('')}</div>`,
      cap: [[0, 'by は「すぐそば」、near は「少し離れて近く」、next to は「となり」。'], [6, 'between は「2つの間」、among は「3つ以上の中」。'], [12, 'behind は「後ろ」、in front of は「前」、around は「ぐるりと周り」です。']] },
    { t: 'イメージ：動きの前置詞①', d: 15, chip: '動きのイメージ', html: hd('動き：<span class="en">into・out of・onto・off</span>') + row(['into', 'outof', 'onto', 'off'], [.5, 3, 7, 10], 260),
      cap: [[0, '動きの前置詞。into は「外から中へ」、out of は「中から外へ」。'], [7, 'onto は「動いて上にのる」、off は「くっついていた所から離れる」です。']] },
    { t: 'イメージ：動きの前置詞②', d: 20, chip: '動きのイメージ', html: hd('動き：<span class="en">up・down・across・through・along・from・to・toward</span>', 38) + `<div class="grid" style="grid-template-columns:repeat(4,1fr);justify-items:center;gap:12px">${['up', 'down', 'across', 'through', 'along', 'from', 'to', 'toward'].map((k, i) => vd(k, [.5, 1.5, 4, 6.5, 9, 12.5, 14, 16][i], 212)).join('')}</div>`,
      cap: [[0, 'up は「上へ」、down は「下へ」。across は「平面をこちらから向こうへ」。'], [6.5, 'through は「中を通り抜けて」、along は「細長いものに沿って」。'], [12.5, 'from は「スタート」、to は「ゴール」、toward は「方向だけ」。着かなくても OK です。']] },
    { t: '時の前置詞', d: 15, chip: '時', html: hd('時：<span class="en">at</span>（点）→ <span class="en">on</span>（日）→ <span class="en">in</span>（期間）') + row(['tat', 'ton', 'tin'], [.5, 4, 8], 330) + A('<div class="mid" style="text-align:center;margin-top:14px">小さい ← <b>at 7:00 ・ on Sunday ・ in July</b> → 大きい</div>', 11),
      cap: [[0, '時にも同じイメージが使えます。at は時の<b>1点</b>で「7時に」。'], [4, 'on は特定の<b>1日</b>で「日曜日に」。in は長い<b>期間の中</b>で「7月に」。'], [11, '小さい順に at、on、in と覚えよう。']] },
    { t: 'イラスト → 瞬時に英語', d: 17, chip: '練習のイメージ', html: hd('イラストを見たら、3秒で前置詞句！', 46) + `<div class="flex" style="justify-content:center;gap:60px">
      <div style="text-align:center">${A(`<div style="width:430px">${S.undertable()}</div>`, .5, 'pop')}${A('<div style="height:12px"></div><div class="tbar run" style="--tt:3s;visibility:visible;height:12px"><i></i></div>', 1)}${A('<div class="big en" style="color:var(--ac);margin-top:6px">under the table</div>', 4, 'pop')}</div>
      <div style="text-align:center">${A(`<div style="width:430px">${S.acrossstreet()}</div>`, 8, 'pop')}${A('<div style="height:12px"></div><div class="tbar run" style="--tt:3s;visibility:visible;height:12px"><i></i></div>', 8.5)}${A('<div class="big en" style="color:var(--ac);margin-top:6px">across the street</div>', 11.5, 'pop')}</div></div>`,
      cap: [[0, 'イラストを見たら、3秒以内に前置詞句を言います。ネコがテーブルの下に…'], [4, '<b>under the table</b>！'], [8, '人が通りを横切っている…'], [11.5, '<b>across the street</b>！ 日本語に直さず、イメージから直接英語を出すのがコツです。']] },
    { t: '練習のしかた', d: 26, chip: '練習のしかた', bg: '#f3f7ff', html: `<div class="h2" style="font-size:46px">${A('アプリの「練習」タブで STEP 1 → 5', 0)}</div><div class="grid" style="gap:12px">${[
      ['STEP 1', '前置詞 英 → 日（1対1）', '<span class="en">through</span> → ～を通り抜けて', 1.5],
      ['STEP 2', '前置詞 日 → 英（1対1）', '～を通り抜けて → <span class="en">through</span>', 3.5],
      ['STEP 3', 'イメージ図 → 前置詞', '⚫→▢ のイメージ図 → <span class="en">into</span>', 10],
      ['STEP 4', 'イラスト → 前置詞句（3秒）', '🐈🪑 → <span class="en">under the table</span>', 14],
      ['STEP 5', '日本語 → 前置詞句', '駅の近くに → <span class="en">near the station</span>', 19]].map(([s, n, ex, d]) => A(`<div class="box flex" style="padding:12px 22px;gap:22px"><span class="tag" style="font-size:26px;flex:none">${s}</span><span style="font-size:31px;font-weight:900;width:430px;flex:none">${n}</span><span style="font-size:29px">${ex}</span></div>`, d, 'left')).join('')}</div>`,
      cap: [[0, '練習のしかたです。アプリの「練習」タブで、STEP 1 から順に進めます。'], [4, 'STEP 1 と 2 は、前置詞と日本語の1対1。どちらからでもすぐ言えるようにします。'], [10, 'STEP 3 はイメージ図を見て前置詞を言う。STEP 4 はイラストを見て、3秒以内に前置詞句を言う「瞬間英作」です。'], [19, 'STEP 5 は日本語を見て前置詞句を言います。どのSTEPも、必ず声に出しましょう。']] },
    { t: 'チェックのしかた', d: 24, chip: 'チェックのしかた', bg: '#f3fff7', html: `<div class="h2" style="font-size:46px">${A('言う → めくる → ○△× で自己採点', 0)}</div><div class="flex" style="align-items:flex-start;gap:30px">
      ${A(`<div class="box" style="width:430px;text-align:center"><div style="width:280px;margin:0 auto">${S.throughtunnel()}</div><div style="height:10px;background:#eef;border-radius:9px;margin:10px 0;overflow:hidden"><div style="height:100%;width:40%;background:#3f5bd9"></div></div><div class="en" style="font-size:30px;color:#3f5bd9">through the tunnel</div><div class="flex" style="gap:8px;margin-top:10px">${[['○', '#2fae6b'], ['△', '#f0a020'], ['×', '#e94f37']].map(([g, c]) => `<div style="flex:1;background:${c};color:#fff;border-radius:12px;font-size:34px;font-weight:900">${g}</div>`).join('')}</div></div>`, .5, 'pop')}
      <div class="grid" style="gap:12px;flex:1">${[
      ['<b style="color:#2fae6b">○</b>', '3秒以内に言えた（答えが出る前）', 6], ['<b style="color:#f0a020">△</b>', '答えが出てから言えた・前置詞は合っていた', 7.5], ['<b style="color:#e94f37">×</b>', '言えなかった・前置詞をまちがえた', 9],
      ['🎯', '<b>90点以上で合格</b>（○1点・△0.5点）', 13], ['🔁', '△×だけ「もう一度」で言えるまで', 15.5], ['⏱', '合格したら 3秒 → 2秒 に挑戦', 18.5]].map(([i, t, d]) => A(`<div class="box" style="font-size:26px;padding:6px 18px"><span style="font-size:32px;margin-right:12px">${i}</span>${t}</div>`, d, 'right')).join('')}</div></div>`,
      cap: [[0, 'チェックのしかた。STEP 4 では3秒たつと答えが自動で出ます。答えが出る前に、声に出して言いましょう。'], [6, '3秒以内に言えたら<b>○</b>、答えが出てから言えたら<b>△</b>、言えなかったら<b>×</b>。'], [13, '90点以上で合格。△と×は「もう一度」で言えるまでくり返します。'], [18.5, '合格したら、答えの表示を2秒にして、もっと速く言えるようにしよう。']] },
    { t: 'プリントでの練習・チェック', d: 18, chip: 'プリント', html: `<div class="h2" style="font-size:46px">${A('プリントは「隠す・書く・丸つけ」', 0)}</div><div class="flex" style="gap:40px;align-items:flex-start">
      ${A(`<div style="width:380px;background:#fff;border-radius:8px;box-shadow:0 6px 20px rgba(0,0,0,.15);padding:14px"><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${['inbox', 'undertable', 'upstairs', 'between'].map((k, i) => `<div style="border:2px solid #ccc;border-radius:8px;padding:4px">${S[k]()}<div style="border-bottom:2px solid #888;height:26px"></div></div>`).join('')}</div><div style="border-top:3px dashed #999;margin-top:12px;padding-top:6px;color:#c0392b;font-weight:800;font-size:16px">✂ ▼答え 1. in the box　2. under the table …</div></div>`, .4, 'pop')}
      <div class="grid" style="gap:12px;flex:1">${[['①', '下の答えを点線で<b>折って</b>隠す', 1], ['②', 'イラストを見て、前置詞句を<b>声に出してから</b>書く', 3.5], ['③', '開いて<b style="color:#c0392b">赤ペンで丸つけ</b>', 6.5], ['④', '×は一覧のイメージ図で確認 → もう一度', 8.5], ['👥', 'ペア：1人がイラストを指さし、もう1人が3秒で言う', 12]].map(([i, t, d]) => A(`<div class="box" style="font-size:28px;padding:10px 20px"><span style="font-size:34px;margin-right:12px;font-weight:900">${i}</span>${t}</div>`, d, 'right')).join('')}</div></div>`,
      cap: [[0, 'プリントの場合は、ページ下の答えを点線で折って隠します。'], [3.5, 'イラストを見て、前置詞句を声に出してから書きます。終わったら開いて赤ペンで丸つけ。'], [8.5, '×の問題は一覧のイメージ図で確認。ペアで、指さされたイラストを3秒で言う練習もおすすめです。']] },
    { t: 'まとめ', d: 13, chip: 'まとめ', html: `<div class="h2" style="font-size:50px;text-align:center">${A('まとめ', 0)}</div><div class="grid" style="gap:16px;max-width:1000px;margin:0 auto">${[['1', '前置詞は <b>イメージ図</b> で覚える', .5], ['2', '英語は <b>前置詞から</b> 言い始める（日本語と逆）', 2], ['3', 'イラスト → 前置詞句を <b>3秒以内</b> で言う', 3.5]].map(([n, t, d]) => A(`<div class="box" style="font-size:38px;padding:16px 26px"><span class="tag" style="font-size:30px;margin-right:16px">${n}</span>${t}</div>`, d, 'left')).join('')}</div>${A('<div class="h1 en" style="text-align:center;color:var(--ac);margin-top:26px">Let\'s try!</div>', 8.5, 'pop')}`,
      cap: [[0, 'まとめ。前置詞はイメージ図で覚え、英語は前置詞から言い始める。イラストを見たら3秒で言えるようにしよう。'], [8.5, 'それでは「練習」タブの STEP 1 からスタート！ Let\'s try!']] },
  ];

  const renderList = () => `<h2>📖 前置詞 イメージ一覧 <span class="pill">カードをタップすると英語の音声</span></h2>
   <div class="note">🔷 <b>箱</b>＝名詞（基準になるもの）、🔴 <b>ボール</b>＝もの・人。ボールと箱の関係が前置詞のイメージです。<br>英語は <b>前置詞＋名詞</b>（例：<span class="en">on the desk</span>）。日本語（机の上に）と<b>語順が逆</b>なので、前置詞から言い始めよう。</div>
   ${CORE.map(([g, gj, c]) => `<div class="grp" style="--gc:${c}"><div class="grp-h"><span class="big" style="font-size:24px">${gj}</span><span class="core">${g === 'time' ? '時のイメージ：点（at）→ 日（on）→ 期間（in）' : g === 'move' ? '動きと方向のイメージ（矢印）' : 'ものと基準の位置関係'}</span></div><div class="cards">${PREPS.filter(p => p.g === g).map(p => `<div class="icard" data-say="${p.en}">${D[p.d]()}<div class="t"><div class="e">${p.en}</div><div class="j">${p.ja}</div><div class="x">${p.img}</div></div></div>`).join('')}</div></div>`).join('')}
   <h2>🖼 前置詞句 イラスト一覧 <span class="pill">${PH.length}個</span></h2>
   <div class="note">イラスト → 英語 → 日本語 の順に声に出そう。慣れたら英語をかくして、イラストだけで言えるか試そう。</div>
   <div class="grp"><div class="cards">${PH.map(p => `<div class="icard" data-say="${p.en}">${S[p.s]()}<div class="t"><div class="e">${p.en}</div><div class="j">${p.ja}</div><div class="x">前置詞：<b class="en">${p.p}</b></div></div></div>`).join('')}</div></div>`;

  const modes = [
    { id: 'e2j', step: 'STEP 1', icon: '🔤', label: '前置詞 英 → 日（1対1）', desc: '前置詞を見て、すぐに日本語の意味を言う。', howto: ['前置詞を声に出して読む。', '日本語の意味を言ってから「答えを見る」。イメージ図も確認。', '3秒以内に言えたら○、迷ったら△、言えなかったら×。'],
      cards: () => PREPS.map(p => ({ id: 'e2j_' + p.id, q: qt(en(p.en), p.c) + `<div class="qhint">${p.gj}</div>`, qSay: p.en, a: `<div style="width:200px;margin:0 auto">${D[p.d]()}</div><div class="ans">${p.ja}</div><div class="ans2">${p.img}</div>`, short: p.en, ans: p.ja })) },
    { id: 'j2e', step: 'STEP 2', icon: '🇯🇵', label: '前置詞 日 → 英（1対1）', desc: '日本語を見て、すぐに英語の前置詞を言う。', howto: ['日本語を見て前置詞を英語で言う。', '「答えを見る」で確認（音声も流れる）。', '慣れたら「答えの自動表示：3秒」で。'],
      cards: () => PREPS.map(p => ({ id: 'j2e_' + p.id, q: qt(p.ja) + `<div class="qhint">${p.gj}</div>`, a: `<div class="ans">${en(p.en)}</div><div class="ans2">${p.img}</div>`, say: p.en, short: p.ja, ans: p.en })) },
    { id: 'img', step: 'STEP 3', icon: '🔴', label: 'イメージ図 → 前置詞', desc: '箱とボールのイメージ図を見て、前置詞を言う。', auto: 3, howto: ['🔷箱＝基準、🔴ボール＝もの。位置や矢印の動きを見る。', '前置詞を声に出す（日本語を通さない）。', '3秒で答えが出る。出る前に言えたら○。'],
      cards: () => PREPS.map(p => ({ id: 'img_' + p.id, q: D[p.d]() + `<div class="qhint">${p.gj}</div>`, a: `<div class="ans">${en(p.en)}</div><div class="ans2">${p.ja}（${p.img}）</div>`, say: p.en, short: p.img, ans: p.en })) },
    { id: 'pic', step: 'STEP 4', icon: '⚡', label: 'イラスト → 前置詞句（瞬間）', desc: 'イラストを見て、3秒以内に前置詞句を英語で言う。', auto: 3, howto: ['イラストを見て、何が・どこに／どう動いているかをつかむ。', '前置詞から言い始める！（例：under the table）', '3秒で答えが出る。合格したら2秒に挑戦。'],
      cards: () => PH.map(p => ({ id: 'pic_' + p.id, q: S[p.s](), a: `<div class="ans">${en(p.en)}</div><div class="ans2">${p.ja}</div>`, say: p.en, short: p.ja, ans: p.en })) },
    { id: 'j2p', step: 'STEP 5', icon: '✍️', label: '日本語 → 前置詞句', desc: '日本語を見て前置詞句を英語で言う（書く）。', howto: ['日本語を見て、イメージを思い浮かべる。', '前置詞から言い始めて英語にする。', '前置詞が合っていて冠詞（the）などが抜けたら△。'],
      cards: () => PH.map(p => ({ id: 'j2p_' + p.id, q: qt(p.ja), a: `<div style="width:200px;margin:0 auto">${S[p.s]()}</div><div class="ans">${en(p.en)}</div>`, say: p.en, short: p.ja, ans: p.en })) },
  ];

  const ins = t => ({ text: t, sub: '前置詞イメージマスター' });
  const prints = [
    { id: 'ref', label: '① 前置詞イメージ一覧表', desc: 'イメージ図・英語・意味の一覧。ノートに貼って使う。',
      render: () => PRINT.chunk(PREPS, PRINT.half(PREPS)).map((rs, pi) => `<div class="page">${PRINT.head('前置詞イメージ一覧表' + (pi ? `（${pi + 1}）` : ''), '🔷箱＝基準（名詞）　🔴ボール＝もの・人')}<div class="ref" style="grid-template-columns:1fr 1fr 1fr">${rs.map(p => `<div class="c">${D[p.d]()}<div><div class="e en" style="color:${p.c}">${p.en}</div><div class="j">${p.ja}</div><div class="x">${p.img}</div></div></div>`).join('')}</div></div>`).join('') },
    { id: 'phref', label: '② 前置詞句イラスト一覧表', desc: '前置詞句のイラスト一覧。瞬間英作の前に確認。',
      render: () => PRINT.chunk(PH, PRINT.half(PH)).map((rs, pi) => `<div class="page">${PRINT.head('前置詞句 イラスト一覧' + (pi ? `（${pi + 1}）` : ''), 'イラスト → 英語 → 日本語 の順に声に出そう')}<div class="pg" style="grid-template-columns:repeat(5,1fr)">${rs.map(p => `<div class="c">${S[p.s]()}<div class="hn"><b class="en" style="font-size:10.5pt;color:#222">${p.en}</b><br>${p.ja}</div></div>`).join('')}</div></div>`).join('') },
    { id: 'p1', label: '③ STEP1 前置詞 英→日', desc: '前置詞の意味を日本語で書く。',
      render: f => PRINT.fold('STEP1 前置詞 英→日', ins('前置詞の意味を日本語で書こう。'), PREPS.map(p => ({ q: `<span class="en">${p.en}</span>　<span style="font-size:8.5pt;color:#888">${p.gj}</span>`, a: p.ja })), f, 18) },
    { id: 'p2', label: '④ STEP2 前置詞 日→英', desc: '日本語を見て前置詞を英語で書く。',
      render: f => PRINT.fold('STEP2 前置詞 日→英', ins('日本語の意味に合う前置詞を英語で書こう。'), PREPS.map(p => ({ q: `${p.ja}　<span style="font-size:8.5pt;color:#888">${p.gj}</span>`, a: `<span class="en">${p.en}</span>` })), f, 18) },
    { id: 'p3', label: '⑤ STEP3 イメージ図→前置詞', desc: 'イメージ図を見て前置詞を書く。',
      render: f => PRINT.grid('STEP3 イメージ図→前置詞', ins('🔷箱＝基準、🔴ボール＝もの。イメージ図に合う前置詞を書こう。'), PREPS.map(p => ({ img: D[p.d](), a: `<span class="en">${p.en}</span>` })), f, 5, 20) },
    { id: 'p4', label: '⑥ STEP4 イラスト→前置詞句', desc: 'イラストを見て前置詞句を書く（瞬間英作の確認）。',
      render: f => PRINT.grid('STEP4 イラスト→前置詞句', ins('イラストを見て、前置詞句を英語で書こう。（例：under the table）'), PH.map(p => ({ img: S[p.s](), a: `<span class="en" style="font-size:9pt">${p.en}</span>` })), f, 5) },
    { id: 'p5', label: '⑦ STEP5 日本語→前置詞句', desc: '日本語を見て前置詞句を英語で書く。',
      render: f => PRINT.fold('STEP5 日本語→前置詞句', ins('日本語を英語の前置詞句に直そう。前置詞から書き始める！'), PH.map(p => ({ q: p.ja, a: `<span class="en">${p.en}</span>` })), f, 21) },
  ];

  /* --- video-linked workbook (問題集) --- */
  const BOOK = '前置詞・前置詞句 問題集';
  const E = s => `<span class="en">${s}</span>`;
  const PR = (g, ens) => ens.map(e => PREPS.find(p => p.g === g && p.en === e));
  const phOf = ens => PH.filter(h => ens.includes(h.p));
  const phByS = ks => ks.map(k => PH.find(h => h.s === k));
  const dia = ps => ps.map(p => ({ img: D[p.d](), hint: p.img, a: E(p.en) }));
  const phPic = hs => hs.map(h => ({ img: S[h.s](), hint: h.ja, a: `<span class="en" style="font-size:9pt">${h.en}</span>` }));
  const copy = hs => ({ t: 'copy', h: '③ 前置詞句を書き写して、イラストを思い浮かべながら声に出そう', lines: [hs.map(h => `${E(h.en)} <small>${h.ja}</small>`).join('　/　')] });
  const ALL = PREPS.map(p => p.en).filter((x, i, a) => a.indexOf(x) === i);
  const chP = (hs, pool, key) => hs.filter(h => h.en.startsWith(h.p + ' ')).map((h, k) => ({ q: `${h.ja}　→`, opts: PRINT.mix([h.p, ...PRINT.mix(pool.filter(x => x !== h.p), key + k).slice(0, 2)], key + 'o' + k).map(E), a: E(h.p), rest: h.en.slice(h.p.length) })).map(c => ({ ...c, tail: c.rest }));
  const prac = (ps, hs, key, pool) => {
    const a = PRINT.mix(ps, key).slice(0, 10), b = PRINT.mix(hs, key + 'b').slice(0, 6), c = PRINT.mix(hs, key + 'c').slice(0, 5);
    return [
      { t: 'write', h: 'A　1対1で言いかえよう（英語 ⇄ 日本語）', cols: 2, items: a.map((p, k) => k % 2 ? { q: p.ja, a: E(p.en) } : { q: E(p.en), a: p.ja }) },
      { t: 'choice', h: 'B　日本語に合う前置詞を選んで○をつけよう', items: chP(b, pool || ps.map(p => p.en), key).map(c => ({ q: c.q, opts: c.opts, a: c.a, after: c.tail })) },
      { t: 'pics', h: 'C　イラストを見て、前置詞句を英語で書こう（3秒で言えたら合格）', cols: 5, cells: phPic(c) },
    ];
  };
  const PLACE = PREPS.filter(p => p.g === 'place'), MOVE = PREPS.filter(p => p.g === 'move'), TIME = PREPS.filter(p => p.g === 'time');
  const L2 = PR('place', ['in', 'on', 'at', 'under', 'over', 'above', 'below']), L3 = PR('place', ['by', 'near', 'next to', 'between', 'among', 'behind', 'in front of', 'around', 'against']);
  const placePH = ens => PH.filter(h => ens.includes(h.p) && !TIME.some(t => t.d === h.s) && !['into', 'onto', 'out of', 'off', 'past', 'across', 'through', 'along', 'up', 'down', 'toward', 'from / to'].includes(h.p) && !['overriver', 'overfence', 'underbridge', 'aroundtree'].includes(h.s));
  const workbook = [
    { no: 1, title: '前置詞とは・語順は日本語と逆', sc: [1, 2], color: '#14a3b8',
      p1: [
        { t: 'memo', h: '① 動画を見ながら（　）をうめよう', lines: [
          '前置詞は、{名詞} の前に置く言葉。',
          `${E('on')} と ${E('the desk')} を合わせると ${E('{on the desk}')}。「{机の上に}」という意味のかたまりになる。`,
          'この「前置詞＋名詞」のかたまりを {前置詞句} という。{場所}・{動き}・{時} をあらわす。',
          '日本語では「机の 上に」と、「上に」が {後ろ} に来る。',
          `英語では ${E('on the desk')}。{前置詞} が前に来る。`,
          'だから英語にするときは、{前置詞から} 言い始めるのがコツ。',
        ] },
        { t: 'pics', h: '② イラストを見て、日本語に合う前置詞句を英語で書こう', cols: 5, cells: phPic(phByS(['inbox', 'ondesk', 'undertable', 'onwall', 'atbusstop'])) },
        copy(phByS(['inbox', 'ondesk', 'undertable'])),
      ],
      p2: [
        { t: 'choice', h: 'A　正しい語順の英語を選んで○をつけよう', items: phByS(['inbox', 'ondesk', 'undertable', 'nearstation', 'bywindow', 'inpark']).map((h, k) => { const [p, ...r] = [h.p, h.en.slice(h.p.length + 1)]; const bad = E(`${r} ${p}`), good = E(h.en); return { q: h.ja, opts: k % 2 ? [bad, good] : [good, bad], a: good }; }) },
        { t: 'write', h: 'B　日本語を前置詞句にしよう（前置詞から書き始める！）', cols: 2, items: phByS(['behinddoor', 'infrontschool', 'nexttodoor', 'insky', 'onbench', 'against', 'between', 'among']).map(h => ({ q: h.ja, a: E(h.en) })) },
        { t: 'write', h: 'C　英語の前置詞句を日本語にしよう', cols: 2, grow: true, items: phByS(['aboveclouds', 'topmountain', 'onwall', 'atbusstop', 'underbridge', 'bywindow']).map(h => ({ q: E(h.en), a: h.ja })) },
      ] },
    { no: 2, title: 'in・on・at と 上・下', sc: [3, 4], color: '#14a3b8',
      p1: [
        { t: 'memo', h: '① 動画を見ながら（　）をうめよう', lines: [
          '箱は {名詞}（基準）、ボールは {もの}。位置関係でイメージする。',
          `${E('in')} は「{囲まれた中}」。${E('on')} は「{くっついている}」。壁にくっついていても ${E('on')}。`,
          `${E('at')} は「ここ」という {1点}。${E('at the bus stop')}「{バス停で}」。`,
          `${E('under')} は「{真下}」（おおわれて）。${E('over')} は「上を {おおう弧}」。越えていくときにも使う。`,
          `${E('above')} は「{離れて上の方}」、${E('below')} は「{離れて下の方}」。`,
        ] },
        { t: 'pics', h: '② イメージ図を見て、前置詞を英語で書こう', cols: 4, cells: dia(L2) },
        copy(phByS(['inbox', 'onwall', 'atbusstop', 'aboveclouds'])),
      ],
      p2: prac(L2, placePH(['in', 'on', 'at', 'under', 'over', 'above']).concat(phByS(['underbridge', 'overriver'])), 'p2', ['in', 'on', 'at', 'under', 'over', 'above', 'below']) },
    { no: 3, title: 'そば・間・前後', sc: [5, 5], color: '#14a3b8',
      p1: [
        { t: 'memo', h: '① 動画を見ながら（　）をうめよう', lines: [
          `${E('by')} は「{すぐそば}」、${E('near')} は「{少し離れて近く}」、${E('next to')} は「{となり}」。`,
          `${E('between')} は「{2つの間}」、${E('among')} は「{3つ以上の中}」。`,
          `${E('behind')} は「{後ろ}」、${E('in front of')} は「{前}」、${E('around')} は「{ぐるりと周り}」。`,
          `${E('against')} は「{もたれて}」。押しつける・寄りかかるイメージ。`,
        ] },
        { t: 'pics', h: '② イメージ図を見て、前置詞を英語で書こう', cols: 5, cells: dia(L3) },
        copy(phByS(['between', 'among', 'behinddoor', 'infrontschool'])),
      ],
      p2: prac(L3, placePH(['by', 'near', 'next to', 'between', 'among', 'behind', 'in front of', 'against']).concat(phByS(['aroundtree'])), 'p3') },
    { no: 4, title: '動きの前置詞', sc: [6, 7], color: '#ff7a3d',
      p1: [
        { t: 'memo', h: '① 動画を見ながら（　）をうめよう', lines: [
          `${E('into')} は「{外から中へ}」、${E('out of')} は「{中から外へ}」。`,
          `${E('onto')} は「動いて {上にのる}」、${E('off')} は「くっついていた所から {離れる}」。`,
          `${E('up')} は「{上へ}」、${E('down')} は「{下へ}」。${E('across')} は「平面を {こちらから向こうへ}」。`,
          `${E('through')} は「中を {通り抜けて}」、${E('along')} は「細長いものに {沿って}」。`,
          `${E('from')} は「{スタート}」、${E('to')} は「{ゴール}」、${E('toward')} は「{方向だけ}」（着かなくてもOK）。`,
        ] },
        { t: 'pics', h: '② イメージ図を見て、前置詞を英語で書こう', cols: 5, cells: dia(MOVE).slice(0, 10) },
        copy(phByS(['intoroom', 'acrossstreet', 'throughtunnel', 'towardsea'])),
      ],
      p2: prac(MOVE, PH.filter(h => MOVE.some(m => m.en === h.p) || h.p === 'from / to'), 'p4') },
    { no: 5, title: '時の前置詞 ＋ イラストから瞬時に英語', sc: [8, 9], color: '#2fae6b',
      p1: [
        { t: 'memo', h: '① 動画を見ながら（　）をうめよう', lines: [
          `時にも同じイメージが使える。${E('at')} は時の {1点} で「{7時に}」→ ${E('{at} seven')}`,
          `${E('on')} は特定の {1日} で「日曜日に」→ ${E('{on} Sunday')}。${E('in')} は長い {期間} の中で「7月に」→ ${E('{in} July')}`,
          `小さい順に ${E('{at}')} → ${E('{on}')} → ${E('{in}')} と覚える。`,
          'イラストを見たら、{3秒} 以内に前置詞句を言う。ネコがテーブルの下に → <span class="en">{under the table}</span>！',
          '人が通りを横切っている → <span class="en">{across the street}</span>！　日本語に直さず、{イメージ} から直接英語を出す。',
        ] },
        { t: 'pics', h: '② イメージ図を見て、前置詞を英語で書こう', cols: 6, cells: dia(TIME) },
        copy(phByS(['tat', 'ton', 'tin', 'beforedinner', 'duringvacation'])),
      ],
      p2: [
        { t: 'write', h: 'A　1対1で言いかえよう（英語 ⇄ 日本語）', cols: 2, items: TIME.map((p, k) => k % 2 ? { q: p.ja, a: E(p.en) } : { q: E(p.en), a: p.ja }) },
        { t: 'choice', h: 'B　日本語に合う前置詞を選んで○をつけよう', items: chP(phOf(['at', 'on', 'in', 'before', 'after', 'during']).filter(h => TIME.some(t => t.d === h.s) || ['beforedinner', 'afterschool', 'duringvacation'].includes(h.s)), ['at', 'on', 'in', 'before', 'after', 'during'], 'p5').map(c => ({ q: c.q, opts: c.opts, a: c.a, after: c.tail })) },
        { t: 'pics', h: 'C　瞬間英作：イラストを見て、3秒で前置詞句を言ってから書こう', cols: 5, cells: phPic(phByS(['undertable', 'acrossstreet', 'outofcar', 'upstairs', 'alongriver', 'pastshop', 'overfence', 'ontotable', 'nearstation', 'afterschool'])) },
      ] },
    { no: 6, title: '練習・チェックのしかた ＋ まとめテスト', sc: [10, 13], color: '#8e5bd6',
      p1: [
        { t: 'memo', h: '① 動画を見ながら（　）をうめよう', lines: [
          'アプリの「練習」タブで STEP 1 から順に進める。STEP 1 と 2 は、前置詞と日本語の {1対1}。',
          'STEP 3 は {イメージ図} を見て前置詞を言う。STEP 4 はイラストを見て {3秒} 以内に前置詞句を言う「{瞬間英作}」。',
          'STEP 5 は {日本語} を見て前置詞句を言う。どのSTEPも、必ず {声に出す}。',
          '3秒以内に言えたら {○}、答えが出てから言えたら {△}、言えなかったら {×}。',
          '{90} 点以上で合格。合格したら、答えの表示を {2秒} にしてもっと速く。',
          'プリントは、ページ下の答えを点線で {折って} 隠す。終わったら開いて {赤ペン} で丸つけ。',
        ] },
        { t: 'record', h: '② 学習の記録（アプリやプリントで練習したら書こう）', rows: ['STEP 1　前置詞 英→日', 'STEP 2　前置詞 日→英', 'STEP 3　イメージ図→前置詞', 'STEP 4　イラスト→前置詞句', 'STEP 5　日本語→前置詞句'] },
        { t: 'html', h: '③ ペア練習のしかた', html: '<div style="font-size:10pt;line-height:1.8">1人がイラストを指さす → もう1人が <b>3秒以内</b> に前置詞句を言う → 交代。言えなかったものに✓をつけて、あとで一覧のイメージ図と動画で復習しよう。</div>' },
      ],
      p2: [
        { t: 'write', h: 'A　日本語に合う前置詞を英語で書こう（各2点）', cols: 2, items: PRINT.mix(PREPS.filter(p => p.g !== 'time'), 'test').slice(0, 17).concat(TIME.slice(0, 3)).map(p => ({ q: `${p.ja}${p.g === 'time' ? '　<small>（時）</small>' : ''}`, a: E(p.en) })) },
        { t: 'pics', h: 'B　イラストを見て、前置詞句を英語で書こう（各6点）', cols: 5, cells: phPic(PRINT.mix(PH, 'test2').slice(0, 10)) },
      ], tip: '100点満点。80点以上ならOK！×の問題は Lesson にもどって、動画とアプリでくり返そう。' },
  ].map(L => ({ ...L, book: BOOK }));
  prints.push(...workbook.map(L => ({ id: 'wb' + L.no, label: `📘 問題集 Lesson ${L.no}　${L.title}`, desc: '解説動画とセットの問題集。1枚目＝動画ノート（動画を見ながら穴うめ）、2枚目＝確認問題。', render: f => PRINT.wb(L, f) })));

  return {
    id: 'preposition', title: '前置詞イメージマスター', sub: '前置詞のイメージ → 前置詞句 → イラストを見て瞬時に英語',
    theme: { ac: '#14a3b8', ac2: '#ff7a3d' }, scenes, renderList, modes, prints, workbook,
    practiceGuide: `<b>STEP 1 → 5</b> の順に進もう。どの練習も <b>①声に出して言う → ②「答えを見る」→ ③○△×で自己採点</b>。<br>STEP 3・4 は<b>3秒で答えが自動表示</b>（瞬間英作）。答えが出る前に言えたら○。90点以上で次のSTEPへ。`
  };
})();
