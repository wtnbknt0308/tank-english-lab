/* ===== 疑問詞＋疑問詞句 data ===== */
const WH = (() => {
  const { wrap, label, qmark, person, cat, clock, calendar, bus, ground, floor, room, table, box, bed, shop, house, station, line, arrow, ball, INK, HI, ST } = K;
  const Q = (x = 205, y = 52, s = 1.2) => qmark(x, y, s);
  const tshirt = (cx, cy, c = '#4a90d9') => `<path d="M${cx - 22},${cy - 30} L${cx - 42},${cy - 18} L${cx - 34},${cy - 2} L${cx - 24},${cy - 8} L${cx - 24},${cy + 30} L${cx + 24},${cy + 30} L${cx + 24},${cy - 8} L${cx + 34},${cy - 2} L${cx + 42},${cy - 18} L${cx + 22},${cy - 30} Q${cx},${cy - 18} ${cx - 22},${cy - 30} Z" fill="${c}" ${ST}/>`;
  const tag = (x, y, t, ang = 12) => `<g transform="translate(${x},${y}) rotate(${ang})"><path d="M0,0 L14,-14 L66,-14 L66,14 L14,14 Z" fill="#fff6b8" ${ST}/><circle cx="12" cy="0" r="3" fill="${INK}"/>${label(40, 5, t, 14)}</g>`;
  const bag = (cx, gy, c = '#e06c5a') => `<path d="M${cx - 20},${gy - 50} q0,-22 20,-22 q20,0 20,22" fill="none" ${ST} stroke-width="4"/><rect x="${cx - 36}" y="${gy - 52}" width="72" height="52" rx="8" fill="${c}" ${ST}/><rect x="${cx - 20}" y="${gy - 36}" width="40" height="14" rx="3" fill="#fff" ${ST} stroke-width="1.6"/>`;
  const cup = (cx, gy, c, t) => `<path d="M${cx - 24},${gy - 48} L${cx + 24},${gy - 48} L${cx + 18},${gy} L${cx - 18},${gy} Z" fill="${c}" ${ST}/><path d="M${cx + 22},${gy - 38} q16,0 12,14 q-3,8 -14,8" fill="none" ${ST} stroke-width="3"/>${label(cx, gy + 16, t, 12)}`;
  const book = (x, y, w, c, t) => `<rect x="${x}" y="${y}" width="${w}" height="20" rx="3" fill="${c}" ${ST}/>${label(x + w / 2, y + 14.5, t, 10.5, '#fff')}`;
  const pin = (x, y, c = HI) => `<path d="M${x},${y} q-15,-20 -15,-30 a15,15 0 1 1 30,0 q0,10 -15,30z" fill="${c}" ${ST}/><circle cx="${x}" cy="${y - 30}" r="6" fill="#fff"/>`;
  const cake = (cx, gy, n = 5) => `<rect x="${cx - 50}" y="${gy - 40}" width="100" height="40" rx="6" fill="#ffc7d6" ${ST}/><path d="M${cx - 50},${gy - 30} q12,10 25,0 t25,0 t25,0 t25,0" fill="none" stroke="#fff" stroke-width="5"/><rect x="${cx - 58}" y="${gy - 4}" width="116" height="6" rx="3" fill="#fff" ${ST} stroke-width="2"/>${[...Array(n)].map((_, i) => { const x = cx - 36 + i * (72 / (n - 1)); return `<rect x="${x - 3}" y="${gy - 62}" width="6" height="22" fill="#7cb7e8" ${ST} stroke-width="1.5"/><path d="M${x},${gy - 74} q6,6 0,10 q-6,-4 0,-10z" fill="#ffb020"/>`; }).join('')}`;
  const sil = (cx, gy, s = 1) => K.at(cx, gy, s, `<circle cx="0" cy="-62" r="13" fill="#6b7280"/><path d="M-18,0 L-18,-30 q0,-18 18,-18 q18,0 18,18 L18,0 Z" fill="#6b7280"/>${label(0, -55, '?', 20, '#fff')}`);
  const icons = {
    what: () => wrap(floor(140) + person(55, 140, 1.1, '#4a90d9', 'point') + box(160, 140, 80, 56) + qmark(160, 76, 1.5)),
    time: (h = 7, m = 0) => wrap(clock(110, 82, 56, h, m) + Q(200, 60)),
    day: () => wrap(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((d, i) => `<rect x="${12 + i * 31.5}" y="70" width="28" height="40" rx="5" fill="${d === 'FRI' ? HI : '#fff'}" ${ST} stroke-width="2"/>${label(26 + i * 31.5, 95, d.slice(0, 2), 10, d === 'FRI' ? '#fff' : INK)}`).join('') + qmark(120, 55, 1.1)),
    date: () => wrap(calendar(110, 84, 'MAY', '5', 100, 96, HI, 44) + Q(200, 60)),
    color: () => wrap(`<path d="M120,30 C60,30 30,70 40,105 C50,140 95,130 100,115 C105,100 118,104 125,118 C135,140 205,135 208,90 C210,55 180,30 120,30 Z" fill="#f7e2c0" ${ST}/>` + [['#e94f37', 78, 70], ['#ffd54a', 112, 54], ['#4a90d9', 150, 60], ['#6cc070', 178, 86], ['#9b59b6', 70, 100]].map(([c, x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="${c}" ${ST} stroke-width="2"/>`).join('') + Q(215, 40, 1)),
    kind: () => wrap([['ROCK', '#2f3640', 52], ['POP', '#ff7ab6', 120], ['JAZZ', '#c58b55', 188]].map(([t, c, x]) => `<rect x="${x - 30}" y="52" width="60" height="60" rx="6" fill="${c}" ${ST}/><circle cx="${x}" cy="82" r="14" fill="#fff" opacity=".85"/>${label(x, 128, t, 12)}`).join('') + `<text x="120" y="40" font-size="20" text-anchor="middle" fill="${HI}" font-weight="900">♪ ? ♫</text>`),
    sport: () => wrap(`<circle cx="62" cy="92" r="30" fill="#fff" ${ST}/><polygon points="62,80 73,88 69,101 55,101 51,88" fill="${INK}"/><circle cx="130" cy="98" r="24" fill="#f08a24" ${ST}/><path d="M106,98 L154,98 M130,74 L130,122" ${ST} stroke-width="2"/><ellipse cx="194" cy="76" rx="22" ry="28" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M178,64 L210,64 M175,76 L213,76 M178,88 L210,88 M186,52 L186,100 M194,48 L194,104 M202,52 L202,100" stroke="#999" stroke-width="1.2"/><rect x="190" y="104" width="8" height="34" rx="3" fill="#c58b55" ${ST}/>` + qmark(130, 50, 1)),
    subject: () => wrap(book(50, 110, 140, '#e06c5a', 'MATH') + book(60, 90, 120, '#4a90d9', 'SCIENCE') + book(46, 70, 130, '#2fae6b', 'ENGLISH') + book(64, 50, 110, '#9b59b6', 'MUSIC') + `<rect x="30" y="130" width="180" height="6" fill="#c58b55"/>` + Q(210, 70)),
    food: () => wrap(`<path d="M30,120 Q30,60 62,60 Q94,60 94,120 Z" fill="#fff" ${ST}/><rect x="46" y="96" width="32" height="24" fill="#2f3640"/><ellipse cx="135" cy="80" rx="30" ry="14" fill="#e8a84f" ${ST}/><rect x="104" y="88" width="62" height="10" rx="3" fill="#6cc070" ${ST} stroke-width="2"/><rect x="104" y="98" width="62" height="10" rx="3" fill="#8b4a2b" ${ST} stroke-width="2"/><path d="M104,110 L166,110 Q166,122 135,122 Q104,122 104,110 Z" fill="#e8a84f" ${ST}/><circle cx="196" cy="100" r="20" fill="#e94f37" ${ST}/><path d="M196,80 q2,-10 10,-12" ${ST} fill="none"/>` + qmark(135, 52, 1)),
    season: () => wrap([['SPRING', '#ffd0e0', 60, 48, '🌸'], ['SUMMER', '#fff1a8', 180, 48, '☀️'], ['FALL', '#ffd8b0', 60, 112, '🍁'], ['WINTER', '#dbeeff', 180, 112, '⛄']].map(([t, c, x, y, e]) => `<rect x="${x - 54}" y="${y - 28}" width="108" height="56" rx="10" fill="${c}" ${ST} stroke-width="2"/><text x="${x - 26}" y="${y + 9}" font-size="26" text-anchor="middle">${e}</text>${label(x + 20, y + 5, t, 12)}`).join('') + qmark(120, 94, 0.9)),
    whatdo: () => wrap(ground(140) + person(70, 140, 1.15, '#2fae6b') + `<circle cx="160" cy="58" r="40" fill="#fff" ${ST}/><circle cx="114" cy="98" r="6" fill="#fff" ${ST} stroke-width="2"/><circle cx="102" cy="112" r="4" fill="#fff" ${ST} stroke-width="2"/>` + label(160, 46, 'after school', 11) + qmark(160, 88, 1)),
    who: () => wrap(floor(145) + sil(120, 145, 1.5)),
    whoplays: () => wrap(floor(145) + `<rect x="100" y="70" width="120" height="50" fill="#2f3640" ${ST}/><rect x="104" y="96" width="112" height="20" fill="#fff" ${ST} stroke-width="1.5"/>${[...Array(13)].map((_, i) => `<line x1="${104 + i * 8.6}" y1="96" x2="${104 + i * 8.6}" y2="116" stroke="${INK}" stroke-width="1"/>`).join('')}${[1, 2, 4, 5, 6, 8, 9, 11, 12].map(i => `<rect x="${102 + i * 8.6}" y="96" width="5" height="11" fill="${INK}"/>`).join('')}<rect x="110" y="120" width="8" height="25" fill="#2f3640"/><rect x="202" y="120" width="8" height="25" fill="#2f3640"/>` + sil(60, 145, 1.2) + `<text x="150" y="58" font-size="22" fill="${HI}">♪ ♫</text>`),
    whose: () => wrap(floor(140) + `<path d="M70,90 Q120,30 170,90 Z" fill="#9b59b6" ${ST}/><line x1="120" y1="90" x2="120" y2="132" ${ST} stroke-width="4"/><path d="M120,132 q0,10 -10,8" ${ST} fill="none" stroke-width="4"/>` + tag(132, 112, '?', -8) + sil(205, 140, 0.8)),
    whosebag: () => wrap(floor(140) + bag(105, 140) + tag(140, 98, 'NAME ?', 10)),
    which: () => wrap(cup(62, 120, '#c9e7c1', 'TEA') + cup(178, 120, '#a87a54', 'COFFEE') + label(120, 100, 'or', 22, HI) + qmark(120, 55, 1.1)),
    whichbus: () => wrap(ground(140, '#d6d6d6') + bus(65, 136, 0.95, '#ffc93c', '1') + bus(178, 136, 0.95, '#7cb7e8', '2') + qmark(120, 60, 1.1)),
    whichone: () => wrap([['#e94f37', 60], ['#4a90d9', 120], ['#ffd54a', 180]].map(([c, x]) => `<path d="M${x},96 q-4,20 4,44" fill="none" stroke="${INK}" stroke-width="2"/><ellipse cx="${x}" cy="66" rx="24" ry="30" fill="${c}" ${ST}/><polygon points="${x - 5},98 ${x + 5},98 ${x},92" fill="${c}" ${ST} stroke-width="1.5"/>`).join('') + qmark(212, 40, 0.9)),
    when: () => wrap(`<rect x="50" y="22" width="140" height="122" rx="8" fill="#fff" ${ST}/><rect x="50" y="22" width="140" height="24" rx="8" fill="${HI}" ${ST}/>${label(120, 39, 'CALENDAR', 12, '#fff')}${[...Array(20)].map((_, i) => `<rect x="${58 + (i % 5) * 26}" y="${54 + Math.floor(i / 5) * 21}" width="20" height="16" rx="3" fill="#eef4ff"/>`).join('')}<circle cx="${68 + 3 * 26}" cy="${62 + 2 * 21}" r="13" fill="none" stroke="${HI}" stroke-width="3"/>` + qmark(210, 60, 1)),
    whendo: () => wrap(clock(70, 82, 40, 9, 0) + `<path d="M130,60 L130,120 Q155,110 180,120 L180,60 Q155,50 130,60 Z" fill="#fff" ${ST}/><path d="M180,60 L180,120 Q205,110 228,120 L228,60 Q205,50 180,60 Z" fill="#fff" ${ST}/><path d="M140,75 h30 M140,88 h30 M190,75 h28 M190,88 h28" stroke="#aab" stroke-width="2"/>` + qmark(180, 46, 0.9)),
    where: () => wrap(`<rect x="20" y="20" width="200" height="120" rx="10" fill="#e4f3d9" ${ST}/><path d="M20,90 L220,70 M90,20 L110,140 M160,20 L150,140" stroke="#fff" stroke-width="9"/><path d="M20,90 L220,70 M90,20 L110,140 M160,20 L150,140" stroke="#c9c9c9" stroke-width="1.2" stroke-dasharray="4 4"/>` + pin(126, 100) + qmark(186, 128, 0.8)),
    wherefrom: () => wrap(`<circle cx="110" cy="82" r="58" fill="#7cc4f0" ${ST}/><path d="M70,50 q20,-12 34,0 q10,14 -6,22 q-18,6 -14,22 q-16,-10 -14,-44z M120,96 q18,-10 30,4 q4,18 -12,26 q-18,0 -18,-30z M128,44 q16,-6 28,8 q-8,8 -22,2z" fill="#6cc070" ${ST} stroke-width="1.6"/>` + pin(100, 66) + qmark(200, 52, 1.1)),
    wherego: () => wrap(ground(142) + `<rect x="114" y="40" width="10" height="102" fill="#9b6b43" ${ST}/><path d="M124,46 L196,46 L210,58 L196,70 L124,70 Z" fill="#ffd27f" ${ST}/>${label(164, 63, 'KYOTO', 12)}<path d="M114,80 L42,80 L28,92 L42,104 L114,104 Z" fill="#bfe0ff" ${ST}/>${label(72, 97, 'NARA', 12)}` + qmark(200, 120, 0.9)),
    why: () => wrap(ground(142) + person(90, 142, 1.25, '#e94f37', 'lean') + `<path d="M118,62 q-4,8 0,10 q4,-2 0,-10z M126,76 q-4,8 0,10 q4,-2 0,-10z" fill="#7cc4f0"/>` + `<circle cx="178" cy="56" r="32" fill="#fff" ${ST}/>` + label(178, 52, 'WHY', 13) + qmark(178, 82, 0.7)),
    whydont: () => wrap(floor(142) + person(55, 142, 1.1, '#4a90d9', 'point') + bed(170, 142) + `<rect x="100" y="16" width="96" height="34" rx="10" fill="#fff" ${ST} stroke-width="2"/>${label(148, 38, 'take a rest?', 12)}`),
    whydontwe: () => wrap(ground(142) + person(70, 142, 1.05, '#2fae6b') + person(112, 142, 1.05, '#ff7ab6', 'stand', true) + shop(186, 142, 0.9, 'SHOP') + `<rect x="40" y="14" width="96" height="30" rx="10" fill="#fff" ${ST} stroke-width="2"/>${label(88, 34, "Let's go!", 12)}`),
    weather: () => wrap(K.sun(70, 60, 22) + K.cloud(160, 72, 1.1) + `<path d="M140,96 l-6,12 M160,96 l-6,12 M180,96 l-6,12" stroke="#4a90d9" stroke-width="3" stroke-linecap="round"/>` + qmark(120, 140, 0.9)),
    means: () => wrap(ground(140, '#ddd') + bus(70, 136, 0.85) + `<g transform="translate(176,118)"><circle cx="-22" cy="0" r="16" fill="none" ${ST} stroke-width="3"/><circle cx="22" cy="0" r="16" fill="none" ${ST} stroke-width="3"/><path d="M-22,0 L-6,-24 L16,-24 L22,0 M-6,-24 L0,0 L16,-24 M-10,-30 L0,-30 M16,-24 L14,-34 L22,-34" fill="none" stroke="${HI}" stroke-width="3.5" stroke-linejoin="round"/></g>` + qmark(130, 52, 1)),
    many: (n = 3) => wrap(floor(140) + [...Array(n)].map((_, i) => cat(48 + i * 62, 140, 0.95, ['#f4a742', '#9c9c9c', '#2f3640'][i % 3])).join('') + qmark(120, 52, 1)),
    much: () => wrap(tshirt(95, 84, '#4a90d9') + tag(140, 70, '¥ ?', 14)),
    old: () => wrap(cake(120, 132, 5) + qmark(200, 52, 1)),
    long: () => wrap(`<path d="M80,28 L160,28 L160,36 Q160,70 124,80 Q160,90 160,124 L160,132 L80,132 L80,124 Q80,90 116,80 Q80,70 80,36 Z" fill="#e8f4ff" ${ST}/><path d="M90,44 L150,44 Q146,66 120,74 Q94,66 90,44 Z" fill="#ffd27f"/><path d="M96,128 Q120,100 144,128 Z" fill="#ffd27f"/><line x1="120" y1="80" x2="120" y2="112" stroke="#ffd27f" stroke-width="3" stroke-dasharray="2 3"/><rect x="70" y="20" width="100" height="10" rx="4" fill="#c58b55" ${ST}/><rect x="70" y="130" width="100" height="10" rx="4" fill="#c58b55" ${ST}/>` + label(205, 90, '? h', 20, HI)),
    far: () => wrap(ground(140) + house(42, 128, 0.8) + station(196, 128, 0.62) + `<path d="M64,118 Q120,90 172,118" fill="none" stroke="${HI}" stroke-width="3" stroke-dasharray="6 5"/>` + `<rect x="94" y="78" width="54" height="24" rx="8" fill="#fff" ${ST} stroke-width="2"/>` + label(121, 95, '? km', 14, HI)),
    often: () => wrap(['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => `<rect x="${12 + i * 31.5}" y="60" width="28" height="44" rx="5" fill="#fff" ${ST} stroke-width="2"/>${label(26 + i * 31.5, 75, d, 10)}${[1, 4].includes(i) ? `<path d="M${18 + i * 31.5},88 l6,7 l10,-14" fill="none" stroke="${HI}" stroke-width="3.5" stroke-linecap="round"/>` : ''}`).join('') + label(120, 136, '? times a week', 15, HI) + qmark(120, 46, 0.8)),
    tall: () => wrap(floor(145) + person(92, 145, 1.6, '#2fae6b') + `<rect x="140" y="18" width="22" height="127" fill="#fff6b8" ${ST} stroke-width="2"/>${[...Array(12)].map((_, i) => `<line x1="140" y1="${28 + i * 10}" x2="${i % 2 ? 148 : 154}" y2="${28 + i * 10}" stroke="${INK}" stroke-width="1.5"/>`).join('')}<line x1="74" y1="37" x2="138" y2="37" stroke="${HI}" stroke-width="2.5" stroke-dasharray="4 3"/>` + label(196, 44, '? cm', 18, HI)),
    times: () => wrap(`<path d="M120,34 a46,46 0 1 1 -42,28" fill="none" stroke="${HI}" stroke-width="6" stroke-linecap="round"/>` + K.head(78, 62, 115, HI, 14) + label(122, 92, '× ?', 30, INK) + label(120, 152, 'a day', 13)),
    about: () => wrap(floor(142) + person(70, 142, 1.1, '#ff7ab6', 'point') + `<g transform="translate(110,74)"><polygon points="0,6 12,40 24,6" fill="#e8a84f" ${ST}/><circle cx="12" cy="0" r="12" fill="#ffd0e0" ${ST}/></g>` + person(184, 142, 1.1, '#4a90d9', 'stand', true) + `<rect x="34" y="14" width="114" height="30" rx="10" fill="#fff" ${ST} stroke-width="2"/>${label(91, 34, 'this one?', 13)}`),
    whereCat: () => wrap(room() + floor(142) + table(130, 142, 120, 50) + cat(130, 142, 0.95) + person(36, 142, 1.05, '#4a90d9', 'stand') + `<rect x="10" y="14" width="64" height="30" rx="10" fill="#fff" ${ST} stroke-width="2"/>` + qmark(42, 42, 0.7)),
  };
  const ICON = (k, ...a) => icons[k](...a);

  // ---- items ----
  const G = [
    { k: 'what', w: 'What', ja: '何', core: '「何」をたずねる。後ろに名詞をつけると「何の〜／どんな〜」', c: '#ff7a3d', items: [
      ['what', '何', 'What is this?', 'これは何ですか。', "It's a present.", 'What', 'what'],
      ['what time', '何時', 'What time is it?', '今何時ですか。', "It's seven.", 'What time', 'time'],
      ['what day', '何曜日', 'What day is it today?', '今日は何曜日ですか。', "It's Friday.", 'What day', 'day'],
      ["what's the date", '何月何日', "What's the date today?", '今日は何月何日ですか。', "It's May 5th.", "What's the date", 'date'],
      ['what color', '何色', 'What color do you like?', 'あなたは何色が好きですか。', 'I like blue.', 'What color', 'color'],
      ['what kind of ～', 'どんな種類の～', 'What kind of music do you like?', 'どんな種類の音楽が好きですか。', 'I like rock music.', 'What kind of', 'kind'],
      ['what sport', '何のスポーツ', 'What sport do you play?', 'あなたは何のスポーツをしますか。', 'I play tennis.', 'What sport', 'sport'],
      ['what subject', '何の教科', 'What subject do you like?', 'あなたは何の教科が好きですか。', 'I like science.', 'What subject', 'subject'],
      ['what food', '何の食べ物', 'What food do you like?', 'あなたは何の食べ物が好きですか。', 'I like sushi.', 'What food', 'food'],
      ['what season', '何の季節', 'What season do you like?', 'あなたはどの季節が好きですか。', 'I like spring.', 'What season', 'season'],
      ['what ～ do', '何をする', 'What do you do after school?', '放課後に何をしますか。', 'I play soccer.', 'What', 'whatdo'],
    ] },
    { k: 'who', w: 'Who', ja: '誰', core: '「人」をたずねる。Whose は「誰の」', c: '#3f5bd9', items: [
      ['who', '誰', 'Who is that girl?', 'あの女の子は誰ですか。', 'She is Yumi.', 'Who', 'who'],
      ['who ＋動詞', '誰が～する', 'Who plays the piano?', '誰がピアノをひきますか。', 'Ken does.', 'Who', 'whoplays'],
      ['whose', '誰のもの', 'Whose is this umbrella?', 'このかさは誰のものですか。', "It's mine.", 'Whose', 'whose'],
      ['whose ＋名詞', '誰の～', 'Whose bag is this?', 'これは誰のかばんですか。', "It's Mika's.", 'Whose bag', 'whosebag'],
    ] },
    { k: 'which', w: 'Which', ja: 'どちら・どれ', core: '「選ぶ」ときにたずねる。後ろに名詞で「どの〜」', c: '#8e5bd6', items: [
      ['which', 'どちら', 'Which do you like, tea or coffee?', '紅茶とコーヒーのどちらが好きですか。', 'I like tea.', 'Which', 'which'],
      ['which ＋名詞', 'どの～', 'Which bus goes to the station?', 'どのバスが駅へ行きますか。', 'Bus No. 2 does.', 'Which bus', 'whichbus'],
      ['which one', 'どれ', 'Which one is yours?', 'どれがあなたのですか。', 'The red one.', 'Which one', 'whichone'],
    ] },
    { k: 'when', w: 'When', ja: 'いつ', core: '「時」をたずねる（日にち・時期）', c: '#2fae6b', items: [
      ['when', 'いつ', 'When is your birthday?', 'あなたの誕生日はいつですか。', "It's July 3rd.", 'When', 'when'],
      ['when do you ～?', 'いつ～しますか', 'When do you study?', 'あなたはいつ勉強しますか。', 'After dinner.', 'When', 'whendo'],
    ] },
    { k: 'where', w: 'Where', ja: 'どこ', core: '「場所」をたずねる', c: '#e0a100', items: [
      ['where', 'どこ', 'Where is my cat?', '私のネコはどこにいますか。', "It's under the table.", 'Where', 'whereCat'],
      ['where ～ from', 'どこ出身・どこから', 'Where are you from?', 'あなたはどこの出身ですか。', "I'm from Canada.", 'Where', 'wherefrom'],
      ['where ～ go', 'どこへ行く', 'Where do you want to go?', 'あなたはどこへ行きたいですか。', 'I want to go to Kyoto.', 'Where', 'wherego'],
    ] },
    { k: 'why', w: 'Why', ja: 'なぜ', core: '「理由」をたずねる。答えは Because ～。提案の形もある', c: '#e94f37', items: [
      ['why', 'なぜ', 'Why are you tired?', 'あなたはなぜ疲れているのですか。', 'Because I ran a lot.', 'Why', 'why'],
      ["why don't you ～?", '～したらどう？', "Why don't you take a rest?", '休んだらどうですか。', 'OK, I will.', "Why don't you", 'whydont'],
      ["why don't we ～?", '（一緒に）～しない？', "Why don't we go shopping?", '（一緒に）買い物に行かない？', 'Sounds good!', "Why don't we", 'whydontwe'],
    ] },
    { k: 'how', w: 'How', ja: 'どう・どのように', core: '「様子・方法」をたずねる。後ろに形容詞・副詞で「どれくらい〜」', c: '#14a3b8', items: [
      ['how', 'どう（様子）', 'How is the weather?', '天気はどうですか。', "It's sunny.", 'How', 'weather'],
      ['how（方法）', 'どうやって', 'How do you come to school?', 'あなたはどうやって学校に来ますか。', 'By bus.', 'How', 'means'],
      ['how many', 'いくつ（数）', 'How many cats do you have?', 'ネコを何匹飼っていますか。', 'I have three.', 'How many', 'many'],
      ['how much', 'いくら（値段・量）', 'How much is this T-shirt?', 'このTシャツはいくらですか。', "It's 2,000 yen.", 'How much', 'much'],
      ['how old', '何歳・どれくらい古い', 'How old are you?', 'あなたは何歳ですか。', "I'm thirteen.", 'How old', 'old'],
      ['how long', 'どれくらいの間・長さ', 'How long do you study?', 'どれくらいの間勉強しますか。', 'For two hours.', 'How long', 'long'],
      ['how far', 'どれくらい遠い（距離）', 'How far is it to the station?', '駅までどれくらいの距離ですか。', 'About two kilometers.', 'How far', 'far'],
      ['how often', 'どれくらいの頻度で', 'How often do you play tennis?', 'どれくらいの頻度でテニスをしますか。', 'Twice a week.', 'How often', 'often'],
      ['how tall', 'どれくらいの高さ・身長', 'How tall are you?', 'あなたの身長はどれくらいですか。', "I'm 160 cm tall.", 'How tall', 'tall'],
      ['how many times', '何回', 'How many times do you brush your teeth a day?', '1日に何回歯をみがきますか。', 'Three times.', 'How many times', 'times'],
      ['how about ～?', '～はどう？', 'How about this one?', 'これはどうですか。', 'I like it!', 'How about', 'about'],
    ] },
  ];
  const ITEMS = [];
  G.forEach(g => g.items.forEach(([en, ja, ex, exJa, ans, kc, ic], i) => ITEMS.push({ id: g.k + i, g, en, ja, ex, exJa, ans, kc, ic })));
  const blank = it => it.ex.replace(it.kc, '<span style="display:inline-block;min-width:3.2em;border-bottom:3px solid currentColor">　</span>');
  const blankP = it => it.ex.replace(it.kc, '＿＿＿＿');

  // situations: answer → make the question
  const SIT = [
    ['time', "It's seven.", '7時です。', 'What time is it?', '今何時ですか。'],
    ['whosebag', "It's Mika's.", 'ミカのです。', 'Whose bag is this?', 'これは誰のかばんですか。'],
    ['much', "It's 2,000 yen.", '2,000円です。', 'How much is this T-shirt?', 'このTシャツはいくらですか。'],
    ['old', "I'm thirteen.", '13歳です。', 'How old are you?', 'あなたは何歳ですか。'],
    ['many', 'I have three cats.', 'ネコを3匹飼っています。', 'How many cats do you have?', 'ネコを何匹飼っていますか。'],
    ['means', 'By bus.', 'バスで。', 'How do you come to school?', 'どうやって学校に来ますか。'],
    ['weather', "It's sunny.", '晴れです。', 'How is the weather?', '天気はどうですか。'],
    ['when', "It's July 3rd.", '7月3日です。', 'When is your birthday?', '誕生日はいつですか。'],
    ['wherefrom', "I'm from Canada.", 'カナダ出身です。', 'Where are you from?', 'どこの出身ですか。'],
    ['why', 'Because I ran a lot.', 'たくさん走ったからです。', 'Why are you tired?', 'なぜ疲れているのですか。'],
    ['day', "It's Friday.", '金曜日です。', 'What day is it today?', '今日は何曜日ですか。'],
    ['color', 'I like blue.', '青が好きです。', 'What color do you like?', '何色が好きですか。'],
    ['sport', 'I play tennis.', 'テニスをします。', 'What sport do you play?', '何のスポーツをしますか。'],
    ['often', 'Twice a week.', '週に2回です。', 'How often do you play tennis?', 'どれくらいの頻度でテニスをしますか。'],
    ['long', 'For two hours.', '2時間です。', 'How long do you study?', 'どれくらいの間勉強しますか。'],
    ['far', 'About two kilometers.', '約2キロです。', 'How far is it to the station?', '駅までどれくらいの距離ですか。'],
    ['tall', "I'm 160 cm tall.", '160センチです。', 'How tall are you?', '身長はどれくらいですか。'],
    ['whoplays', 'Ken does.', 'ケンです。', 'Who plays the piano?', '誰がピアノをひきますか。'],
    ['which', 'I like tea.', '紅茶が好きです。', 'Which do you like, tea or coffee?', '紅茶とコーヒーのどちらが好きですか。'],
    ['whereCat', "It's under the table.", 'テーブルの下にいます。', 'Where is the cat?', 'ネコはどこにいますか。'],
    ['kind', 'I like rock music.', 'ロックが好きです。', 'What kind of music do you like?', 'どんな種類の音楽が好きですか。'],
    ['subject', 'I like science.', '理科が好きです。', 'What subject do you like?', '何の教科が好きですか。'],
    ['wherego', 'I want to go to Kyoto.', '京都に行きたいです。', 'Where do you want to go?', 'どこへ行きたいですか。'],
    ['whatdo', 'I play soccer.', 'サッカーをします。', 'What do you do after school?', '放課後に何をしますか。'],
  ].map(([ic, said, saidJa, q, qJa], i) => ({ id: 'sit' + i, ic, said, saidJa, q, qJa }));

  return { G, ITEMS, SIT, ICON, blank, blankP };
})();

/* ---------- APP ---------- */
const APP = (() => {
  const { G, ITEMS, SIT, ICON, blank, blankP } = WH;
  const en = s => `<span class="en">${s}</span>`;
  const qt = (s, c = '') => `<div class="qtxt"${c ? ` style="color:${c}"` : ''}>${s}</div>`;

  /* --- video helpers --- */
  const A = (h, d = 0, c = '', st = '') => `<div class="a ${c}" style="--d:${d}s;${st}">${h}</div>`;
  const vc = (ic, e, j, d, w = 300, col = '#3f5bd9') => A(`<div class="box" style="width:${w}px;padding:10px 12px;text-align:center">${ICON(ic)}<div class="en" style="font-size:${w > 260 ? 34 : w > 225 ? 30 : 27}px;color:${col};margin-top:6px">${e}</div><div style="font-size:${w > 260 ? 25 : 22}px;font-weight:800">${j}</div></div>`, d, 'pop');
  const IT = k => ITEMS.find(i => i.ic === k);
  const W6 = [['What', '何', '#ff7a3d'], ['Who', '誰', '#3f5bd9'], ['When', 'いつ', '#2fae6b'], ['Where', 'どこ', '#e0a100'], ['Why', 'なぜ', '#e94f37'], ['How', 'どう', '#14a3b8']];

  const scenes = [
    { t: 'はじめに', d: 10, html: `<div style="text-align:center;padding-top:30px">${A('<div class="tag" style="font-size:30px">文法ワークシート解説</div>', 0)}${A('<div class="h1" style="margin-top:18px">疑問詞 ＋ <span style="color:var(--ac)">疑問詞句</span><br>マスター</div>', .3)}${A('<div class="h3" style="color:#6b7280;margin-top:10px">5W1H から広げる「たずねるかたまり」</div>', .8)}<div class="flex" style="justify-content:center;margin-top:28px;gap:16px">${['time', 'much', 'old', 'where', 'many', 'far'].map((k, i) => A(`<div style="width:150px">${ICON(k)}</div>`, 1.2 + i * .2, 'pop')).join('')}</div></div>`,
      cap: [[0, 'この動画では、<b>疑問詞</b>と<b>疑問詞句</b>を、意味・英語・イラストをセットで覚えます。'], [5.5, '最後に、<b>練習のしかた</b>と<b>チェックのしかた</b>も説明します。']] },
    { t: '5W1H とは', d: 15, chip: '基本', html: `<div class="h2">${A('5W1H ＝ たずねる「起点」の6語', 0)}</div><div class="grid" style="grid-template-columns:repeat(3,1fr)">${W6.map(([w, j, c], i) => A(`<div class="box" style="text-align:center;border:5px solid ${c}"><div class="en" style="font-size:56px;color:${c}">${w}</div><div style="font-size:34px;font-weight:900">${j}</div></div>`, .5 + i * .6, 'pop')).join('')}</div>${A('<div class="mid" style="margin-top:22px;text-align:center">＋ <span class="en" style="color:#8e5bd6">Which</span> どちら　＋ <span class="en" style="color:#3f5bd9">Whose</span> 誰の</div>', 10.5)}`,
      cap: [[0, 'まずは基本の<b>5W1H</b>。たずねるときの「起点」になる6つの言葉です。'], [5, 'What「何」、Who「誰」、When「いつ」、Where「どこ」、Why「なぜ」、How「どう」。'], [10.5, 'さらに、Which「どちら」と Whose「誰の」も仲間です。']] },
    { t: 'ルール① かたまりで文の先頭へ', d: 17, chip: 'ルール①', html: `<div class="h2">${A('疑問詞は「かたまり」ごと文の先頭へ', 0)}</div>
      ${A(`<div class="box big en" style="text-align:center">You like <span style="color:var(--ac);border:4px dashed var(--ac);border-radius:14px;padding:0 10px">what color</span> ?</div>`, 1)}
      ${A('<div style="text-align:center;font-size:70px;color:var(--ac);line-height:1.1">⬇</div>', 5)}
      ${A(`<div class="box big en" style="text-align:center"><span style="background:var(--ac);color:#fff;border-radius:14px;padding:0 12px">What color</span> do you like?</div>`, 6)}
      ${A('<div class="mid" style="text-align:center;margin-top:16px"><span class="hl">疑問詞句 ＝ 疑問詞 ＋ α</span>（意味がくわしくなる）</div>', 11)}`,
      cap: [[0, 'ルール1。疑問詞は、文の<b>いちばん前</b>に置きます。'], [5, '「何色が好き？」なら、what だけでなく <b>what color</b> を「かたまり」で前に出します。'], [11, 'このかたまりを<b>疑問詞句</b>と呼びます。「疑問詞＋α」で、たずねる内容がくわしくなります。']] },
    { t: 'ルール② 1語から広げる', d: 14, chip: 'ルール②', html: `<div class="h2">${A('1語の疑問詞を「起点」に広げる', 0)}</div><div style="position:relative;height:440px">
      ${A('<div class="box" style="position:absolute;left:430px;top:150px;width:280px;text-align:center;border:6px solid #ff7a3d"><div class="en" style="font-size:70px;color:#ff7a3d">What</div><div class="mid" style="font-weight:900">何</div></div>', .4, 'pop')}
      ${[['time', '何時', 20, 10], ['day', '何曜日', 20, 175], ['color', '何色', 20, 340], ['kind of', 'どんな種類の', 790, 10], ['sport', '何のスポーツ', 790, 175], ['subject', '何の教科', 790, 340]].map(([w, j, x, y], i) => A(`<div class="box" style="position:absolute;left:${x}px;top:${y}px;width:330px;text-align:center"><span class="en" style="font-size:40px"><span style="color:#ff7a3d">what</span> ${w}</span><div class="sm" style="font-weight:800">${j}</div></div>`, 2 + i * .7, i < 3 ? 'left' : 'right')).join('')}</div>`,
      cap: [[0, 'ルール2。1語の疑問詞を「起点」にして、後ろに言葉をつけて広げます。'], [6.5, 'What の後ろに名詞をつけると「何の〜」「どんな〜」になります。']] },
    { t: 'What の仲間', d: 17, chip: 'What', html: `<div class="h2" style="font-size:44px;margin-bottom:14px">${A('<span class="en" style="color:#ff7a3d">What</span> ＋ 名詞 ＝「何の〜」', 0)}</div><div class="grid" style="grid-template-columns:repeat(3,1fr);justify-items:center;gap:14px">${[['time', 'what time', '何時'], ['day', 'what day', '何曜日'], ['color', 'what color', '何色'], ['kind', 'what kind of', 'どんな種類の'], ['sport', 'what sport', '何のスポーツ'], ['subject', 'what subject', '何の教科']].map(([k, e, j], i) => vc(k, e, j, [0.5, 2.5, 5.5, 8, 11, 13][i], 212, '#ff7a3d')).join('')}</div>`,
      cap: [[0, 'What time は「何時」、What day は「何曜日」。'], [5.5, 'What color は「何色」、What kind of は「どんな種類の」。'], [11, 'What sport「何のスポーツ」、What subject「何の教科」。']] },
    { t: 'How の仲間', d: 22, chip: 'How', html: `<div class="h2" style="font-size:44px;margin-bottom:14px">${A('<span class="en" style="color:#14a3b8">How</span> ＋ 形容詞・副詞 ＝「どれくらい〜」', 0)}</div><div class="grid" style="grid-template-columns:repeat(4,1fr);justify-items:center;gap:12px">${[['many', 'how many', 'いくつ'], ['much', 'how much', 'いくら'], ['old', 'how old', '何歳'], ['long', 'how long', 'どれくらいの間'], ['far', 'how far', 'どれくらい遠い'], ['often', 'how often', 'どれくらいの頻度'], ['tall', 'how tall', 'どれくらいの高さ'], ['about', 'how about', '〜はどう？']].map(([k, e, j], i) => vc(k, e, j, [6, 7.5, 9, 12, 13.5, 15, 16.5, 18.5][i], 222, '#14a3b8')).join('')}</div>`,
      cap: [[0, 'How は「どう」。後ろに形容詞や副詞がつくと「どれくらい〜」になります。'], [6, 'How many は「いくつ」、How much は「いくら」、How old は「何歳」。'], [12, 'How long「どれくらいの間」、How far「どれくらい遠い」、How often「どれくらいの頻度」、How tall「どれくらいの高さ」。'], [18.5, 'How about 〜? は「〜はどう？」と提案するときに使います。']] },
    { t: 'Who・Whose・Which', d: 15, chip: 'Who / Which', html: `<div class="h2" style="font-size:44px">${A('人をたずねる・選ぶ', 0)}</div><div class="flex" style="justify-content:center;gap:16px">${[['who', 'who', '誰', '#3f5bd9'], ['whose', 'whose', '誰のもの', '#3f5bd9'], ['whosebag', 'whose bag', '誰のかばん', '#3f5bd9'], ['which', 'which', 'どちら', '#8e5bd6'], ['whichbus', 'which bus', 'どのバス', '#8e5bd6']].map(([k, e, j, c], i) => vc(k, e, j, [0.5, 2.5, 4.5, 8, 10.5][i], 214, c)).join('')}</div>`,
      cap: [[0, 'Who は「誰」。Whose は「誰の（もの）」で、Whose bag なら「誰のかばん」。'], [8, 'Which は「どちら」。Which bus なら「どのバス」と、選ぶときに使います。']] },
    { t: 'When・Where・Why', d: 16, chip: 'When / Where / Why', html: `<div class="h2" style="font-size:44px">${A('時・場所・理由をたずねる', 0)}</div><div class="flex" style="justify-content:center;gap:16px">${[['when', 'when', 'いつ', '#2fae6b'], ['whereCat', 'where', 'どこ', '#e0a100'], ['wherefrom', 'where ～ from', 'どこ出身', '#e0a100'], ['why', 'why', 'なぜ', '#e94f37'], ['whydont', "why don't you ～?", '〜したらどう？', '#e94f37']].map(([k, e, j, c], i) => vc(k, e, j, [0.5, 2.5, 5, 8.5, 11.5][i], 214, c)).join('')}</div>`,
      cap: [[0, 'When は「いつ」、Where は「どこ」。Where are you from? は「出身はどこ？」。'], [8.5, 'Why は「なぜ」。答えは Because 〜 で言います。Why don\'t you 〜? は「〜したらどう？」という提案です。']] },
    { t: 'イラスト → 疑問詞句', d: 15, chip: '練習のイメージ', html: `<div class="h2" style="font-size:44px">${A('イラストを見たら、すぐ言う！', 0)}</div><div class="flex" style="justify-content:center;gap:60px">
      <div style="text-align:center">${A(`<div style="width:420px">${ICON('time')}</div>`, .5, 'pop')}${A('<div class="mid en" style="margin-top:10px">____ is it?</div>', 1)}${A('<div class="big en" style="color:var(--ac)">What time</div>', 4, 'pop')}</div>
      <div style="text-align:center">${A(`<div style="width:420px">${ICON('old')}</div>`, 7, 'pop')}${A('<div class="mid en" style="margin-top:10px">____ are you?</div>', 7.5)}${A('<div class="big en" style="color:var(--ac)">How old</div>', 10.5, 'pop')}</div></div>`,
      cap: [[0, 'イラストを見たら、すぐに疑問詞句が言えるようにします。時計なら…'], [4, '<b>What time</b>！'], [7, 'ケーキとろうそくなら…'], [10.5, '<b>How old</b>！ 日本語を通さず、イメージと英語を直接つなげるのがコツです。']] },
    { t: '状況 → 質問を作る', d: 17, chip: '練習のイメージ', html: `<div class="h2" style="font-size:44px">${A('答えから「質問」を逆算する', 0)}</div><div class="flex" style="justify-content:center;gap:50px;align-items:flex-start">
      <div style="text-align:center;width:500px">${A(`<div style="width:320px;margin:0 auto">${ICON('much')}</div>`, .4, 'pop')}${A('<div class="box mid en" style="margin-top:10px">🗣 “It\'s 2,000 yen.”</div>', 1)}${A('<div class="mid en" style="color:var(--ac);margin-top:10px">How much is this T-shirt?</div>', 7, 'pop')}</div>
      <div style="text-align:center;width:500px">${A(`<div style="width:320px;margin:0 auto">${ICON('whereCat')}</div>`, 9.5, 'pop')}${A('<div class="box mid en" style="margin-top:10px">🗣 “It\'s under the table.”</div>', 10)}${A('<div class="mid en" style="color:var(--ac);margin-top:10px">Where is the cat?</div>', 13, 'pop')}</div></div>`,
      cap: [[0, '次は「状況」から考えます。相手が「It\'s 2,000 yen.」と答えました。どんな質問だったでしょう？'], [7, '値段をたずねるので、<b>How much is this T-shirt?</b>'], [9.5, '「It\'s under the table.」と答えたなら…'], [13, '場所をたずねる <b>Where is the cat?</b> 答えの文から逆算しよう。']] },
    { t: '練習のしかた', d: 26, chip: '練習のしかた', bg: '#f3f7ff', html: `<div class="h2" style="font-size:46px">${A('アプリの「練習」タブで STEP 1 → 5', 0)}</div><div class="grid" style="gap:12px">${[
      ['STEP 1', '英 → 日（1対1）', '<span class="en">what time</span> → 何時', 1.5],
      ['STEP 2', '日 → 英（1対1）', '何時 → <span class="en">what time</span>', 3.5],
      ['STEP 3', 'イラスト → 疑問詞句', '🕖 ____ is it? → <span class="en">What time</span>', 12],
      ['STEP 4', '質問文を英訳', '今何時ですか。→ <span class="en">What time is it?</span>', 14.5],
      ['STEP 5', '状況 → 質問を作る', '“It\'s seven.” → <span class="en">What time is it?</span>', 18.5]].map(([s, n, ex, d]) => A(`<div class="box flex" style="padding:12px 22px;gap:22px"><span class="tag" style="font-size:26px;flex:none">${s}</span><span style="font-size:32px;font-weight:900;width:380px;flex:none">${n}</span><span style="font-size:30px">${ex}</span></div>`, d, 'left')).join('')}</div>`,
      cap: [[0, '練習のしかたです。アプリの「練習」タブで、STEP 1 から順に進めます。'], [5, 'STEP 1 は英語を見て日本語、STEP 2 は日本語を見て英語。1対1で、すぐ言えるまでくり返します。'], [12, 'STEP 3 はイラストを見て疑問詞句を言う。STEP 4 は質問文をまるごと英訳します。'], [18.5, 'STEP 5 は、答えの文と状況から質問を自分で作ります。どのSTEPも、必ず声に出して言いましょう。']] },
    { t: 'チェックのしかた', d: 24, chip: 'チェックのしかた', bg: '#f3fff7', html: `<div class="h2" style="font-size:46px">${A('言う → めくる → ○△× で自己採点', 0)}</div><div class="flex" style="align-items:flex-start;gap:30px">
      ${A(`<div class="box" style="width:430px;text-align:center"><div style="width:260px;margin:0 auto">${ICON('time')}</div><div class="en" style="font-size:30px;margin:6px 0">____ is it?</div><div style="background:#3f5bd9;color:#fff;border-radius:14px;padding:10px;font-size:24px;font-weight:900">答えを見る</div><div class="flex" style="gap:8px;margin-top:10px">${[['○', '#2fae6b'], ['△', '#f0a020'], ['×', '#e94f37']].map(([g, c]) => `<div style="flex:1;background:${c};color:#fff;border-radius:12px;font-size:34px;font-weight:900">${g}</div>`).join('')}</div></div>`, .5, 'pop')}
      <div class="grid" style="gap:12px;flex:1">${[
      ['<b style="color:#2fae6b">○</b>', '3秒以内にすぐ言えた', 6], ['<b style="color:#f0a020">△</b>', '迷った・時間がかかった', 7.5], ['<b style="color:#e94f37">×</b>', '言えなかった・まちがえた', 9],
      ['🎯', '<b>90点以上で合格</b>（○1点・△0.5点）', 13], ['🔁', '△×だけ「もう一度」で言えるまで', 15.5], ['📒', '△×は自動で記録 →「苦手だけ」で復習', 18.5]].map(([i, t, d]) => A(`<div class="box" style="font-size:27px;padding:6px 18px"><span style="font-size:32px;margin-right:12px">${i}</span>${t}</div>`, d, 'right')).join('')}</div></div>`,
      cap: [[0, 'チェックのしかた。まず声に出して言ってから「答えを見る」を押し、自分で採点します。'], [6, '3秒以内にすぐ言えたら<b>○</b>、迷ったり遅かったら<b>△</b>、言えなかったら<b>×</b>。正直につけるのが上達の近道です。'], [13, '90点以上で合格。△と×は「もう一度」ボタンで、言えるまでくり返します。'], [18.5, '△×は自動で記録されるので、次の日は「苦手だけ」で復習できます。']] },
    { t: 'プリントでの練習・チェック', d: 18, chip: 'プリント', html: `<div class="h2" style="font-size:46px">${A('プリントは「折って隠す」→ 赤で丸つけ', 0)}</div><div class="flex" style="gap:40px;align-items:flex-start">
      ${A(`<div style="width:360px;height:440px;background:#fff;border-radius:8px;box-shadow:0 6px 20px rgba(0,0,0,.15);padding:18px;position:relative">${[...Array(9)].map((_, i) => `<div style="display:flex;gap:8px;align-items:center;height:42px;border-bottom:2px solid #ddd;font-size:18px"><span style="width:22px;color:#999">${i + 1}</span><span class="en" style="width:110px">${['what time', 'how much', 'how old', 'whose', 'where', 'how far', 'when', 'which', 'why'][i]}</span><span style="flex:1;border-bottom:2px solid #888;height:24px"></span><span style="width:70px;color:#c0392b;font-weight:800;border-left:3px dashed #999;padding-left:6px">${['何時', 'いくら', '何歳', '誰の', 'どこ', '距離', 'いつ', 'どちら', 'なぜ'][i]}</span></div>`).join('')}<div style="position:absolute;right:12px;top:8px;font-size:22px">✂</div></div>`, .4, 'pop')}
      <div class="grid" style="gap:12px;flex:1">${[['①', '点線で右の答えを<b>後ろに折って</b>隠す', 1], ['②', '声に出しながら書く（1問10秒以内）', 3.5], ['③', '開いて<b style="color:#c0392b">赤ペンで丸つけ</b>', 6], ['④', '×は一覧で確認 → もう一度', 8], ['👥', 'ペア：1人がイラストを指さし、もう1人が3秒で答える', 11.5]].map(([i, t, d]) => A(`<div class="box" style="font-size:29px;padding:10px 20px"><span style="font-size:34px;margin-right:12px;font-weight:900">${i}</span>${t}</div>`, d, 'right')).join('')}</div></div>`,
      cap: [[0, 'プリントの場合は、点線で右の答えを後ろに折って隠してから書きます。'], [6, '書き終わったら開いて、赤ペンで丸つけ。×の問題は一覧で確認して、もう一度。'], [11.5, 'ペア練習もおすすめ。1人がイラストを指さし、もう1人が3秒以内に答えます。']] },
    { t: 'まとめ', d: 13, chip: 'まとめ', html: `<div class="h2" style="font-size:50px;text-align:center">${A('まとめ', 0)}</div><div class="grid" style="gap:16px;max-width:980px;margin:0 auto">${[['1', '疑問詞（句）は <b>文の先頭</b> へ', .5], ['2', '1語の疑問詞 ＋ α の <b>かたまり</b> で覚える', 2], ['3', 'イラスト → 英語を <b>3秒以内</b> で言う', 3.5]].map(([n, t, d]) => A(`<div class="box" style="font-size:38px;padding:16px 26px"><span class="tag" style="font-size:30px;margin-right:16px">${n}</span>${t}</div>`, d, 'left')).join('')}</div>${A('<div class="h1 en" style="text-align:center;color:var(--ac);margin-top:26px">Let\'s try!</div>', 8.5, 'pop')}`,
      cap: [[0, 'まとめ。疑問詞句はかたまりで文の先頭へ。イメージと英語を直接つないで、3秒で言えるようにしよう。'], [8.5, 'それでは「練習」タブの STEP 1 からスタート！ Let\'s try!']] },
  ];

  /* --- list --- */
  const renderList = () => `<h2>📖 疑問詞＋疑問詞句 一覧 <span class="pill">カードをタップすると英語の音声</span></h2>
   <div class="note">1語の疑問詞（<b>5W1H</b>＋Which・Whose）を<b>起点</b>に、後ろに言葉をつけた<b>疑問詞句</b>へ広げます。<br>① イラストを見る → ② 英語を声に出す → ③ 意味を確認、の順で1枚ずつ見ていこう。疑問詞句は<b>かたまりのまま文の先頭</b>に置きます。</div>
   ${G.map(g => `<div class="grp" style="--gc:${g.c}"><div class="grp-h"><span class="big">${g.w}</span><span class="ja">${g.ja}</span><span class="core">${g.core}</span></div><div class="cards">${ITEMS.filter(i => i.g === g).map(i => `<div class="icard" data-say="${i.ex.replace(/"/g, '&quot;')}">${ICON(i.ic)}<div class="t"><div class="e">${i.en}</div><div class="j">${i.ja}</div><div class="x"><span class="en">${i.ex}</span><br>${i.exJa}<br>→ <span class="en">${i.ans}</span></div></div></div>`).join('')}</div></div>`).join('')}`;

  /* --- modes --- */
  const modes = [
    { id: 'e2j', step: 'STEP 1', icon: '🔤', label: '英 → 日（1対1）', desc: '疑問詞句を見て、すぐに日本語の意味を言う。', howto: ['英語の疑問詞句を声に出して読む。', '日本語の意味を言ってから「答えを見る」。', '3秒以内に言えたら○、迷ったら△、言えなかったら×。'],
      cards: () => ITEMS.map(i => ({ id: 'e2j_' + i.id, q: qt(en(i.en), i.g.c) + `<div class="qhint">${en(i.ex)}</div>`, qSay: i.en.replace(/[（～＋].*$/, ''), a: `<div class="ans">${i.ja}</div><div class="ans2">${i.exJa}</div>`, short: i.en, ans: i.ja })) },
    { id: 'j2e', step: 'STEP 2', icon: '🇯🇵', label: '日 → 英（1対1）', desc: '日本語を見て、すぐに英語の疑問詞句を言う。', howto: ['日本語を見て、英語の疑問詞句を声に出す。', '「答えを見る」で確認（音声も流れる）。', 'まずは「答えの自動表示：しない」で、慣れたら「3秒」に。'],
      cards: () => ITEMS.map(i => ({ id: 'j2e_' + i.id, q: qt(i.ja) + `<div class="qhint">${i.exJa}</div>`, a: `<div class="ans">${en(i.en)}</div><div class="ans2">${en(i.ex)}</div>`, say: i.ex, short: i.ja, ans: i.en })) },
    { id: 'pic', step: 'STEP 3', icon: '🖼', label: 'イラスト → 疑問詞句', desc: 'イラストと文を見て、空所に入る疑問詞句を瞬時に言う。', auto: 3, howto: ['イラストを見て、何をたずねる場面かイメージする。', '空所に入る疑問詞句を声に出す（日本語を通さない）。', '答えは3秒で自動表示。慣れたら2秒に挑戦！'],
      cards: () => ITEMS.map(i => ({ id: 'pic_' + i.id, q: ICON(i.ic) + `<div class="qtxt en" style="font-size:24px">${blank(i)}</div>`, a: `<div class="ans">${en(i.kc)}</div><div class="ans2">${en(i.ex)}<br>${i.exJa}</div>`, say: i.ex, short: blankP(i), ans: i.kc })) },
    { id: 'sen', step: 'STEP 4', icon: '✍️', label: '質問文を英訳', desc: '日本語の質問文を、英語の質問文に直す（和訳→英訳）。', howto: ['日本語の質問文を見て、英語で言う（書いてもOK）。', '疑問詞句を先頭に置けているかチェック。', '語順がちがったら△。もう一度声に出して覚える。'],
      cards: () => ITEMS.map(i => ({ id: 'sen_' + i.id, q: `<div style="width:160px">${ICON(i.ic)}</div>` + qt(i.exJa, '') , a: `<div class="ans">${en(i.ex)}</div><div class="ans2">答え方の例：${en(i.ans)}</div>`, say: i.ex, short: i.exJa, ans: i.ex })) },
    { id: 'sit', step: 'STEP 5', icon: '💬', label: '状況 → 質問を作る', desc: 'イラストと「答えの文」から、その答えになる質問を英語で作る。', howto: ['イラストと🗣の答えを見る。', '「この答えになる質問は？」を英語で言う。', '疑問詞句が合っていれば○（細かい語句のちがいは△）。'],
      cards: () => SIT.map(s => ({ id: s.id, q: ICON(s.ic) + `<div class="qtxt en" style="font-size:26px">🗣 “${s.said}”</div><div class="qhint">${s.saidJa}　→ この答えになる質問は？</div>`, qSay: s.said, a: `<div class="ans">${en(s.q)}</div><div class="ans2">${s.qJa}</div>`, say: s.q, short: s.said, ans: s.q })) },
  ];

  /* --- prints --- */
  const ins = (t, s) => ({ text: t, sub: s || '疑問詞＋疑問詞句マスター' });
  const prints = [
    { id: 'ref', label: '① 一覧表（意味・英語・イラスト）', desc: '覚えるための一覧表。ノートに貼る・机に置いて使う。',
      render: () => PRINT.chunk(ITEMS, PRINT.half(ITEMS)).map((rs, pi) => `<div class="page">${PRINT.head('疑問詞＋疑問詞句 一覧表' + (pi ? `（${pi + 1}）` : ''), 'イラスト → 英語 → 意味 の順に声に出して覚えよう')}<div class="ref sm" style="grid-template-columns:1fr 1fr 1fr">${rs.map(i => `<div class="c">${ICON(i.ic)}<div><div class="e en" style="color:${i.g.c}">${i.en}</div><div class="j">${i.ja}</div><div class="x"><span class="en">${i.ex}</span><br>${i.exJa}</div></div></div>`).join('')}</div></div>`).join('') },
    { id: 'p1', label: '② STEP1 英→日（1対1）', desc: '疑問詞句の意味を日本語で書く。',
      render: f => PRINT.fold('STEP1 疑問詞句 英→日', ins('英語の疑問詞句の意味を日本語で書こう。'), ITEMS.map(i => ({ q: `<span class="en">${i.en}</span>`, a: i.ja })), f, 20) },
    { id: 'p2', label: '③ STEP2 日→英（1対1）', desc: '日本語を見て疑問詞句を英語で書く。',
      render: f => PRINT.fold('STEP2 疑問詞句 日→英', ins('日本語の意味に合う疑問詞句を英語で書こう。'), ITEMS.map(i => ({ q: i.ja, a: `<span class="en">${i.en}</span>` })), f, 20) },
    { id: 'p3', label: '④ STEP3 イラスト→疑問詞句', desc: 'イラストを見て空所に疑問詞句を書く。',
      render: f => PRINT.grid('STEP3 イラスト→疑問詞句', ins('イラストを見て、＿＿に入る疑問詞句を書こう。'), ITEMS.map(i => ({ img: ICON(i.ic), hint: `<span class="en">${blankP(i)}</span>`, a: `<span class="en">${i.kc}</span>` })), f, 5) },
    { id: 'p4', label: '⑤ STEP4 質問文を英訳', desc: '日本語の質問文を英語に直す。',
      render: f => PRINT.fold('STEP4 質問文を英訳しよう', ins('日本語の質問文を英語に直そう。疑問詞句は文の先頭！'), ITEMS.map(i => ({ q: i.exJa, a: `<span class="en">${i.ex}</span>` })), f, 20) },
    { id: 'p5', label: '⑥ STEP5 状況→質問を作る', desc: 'イラストと答えの文から、質問文を作る。',
      render: f => PRINT.grid('STEP5 状況→質問を作ろう', ins('イラストと🗣の答えを見て、その答えになる質問を英語で書こう。'), SIT.map(s => ({ img: ICON(s.ic), hint: `🗣 <span class="en">“${s.said}”</span>`, a: `<span class="en" style="font-size:9pt">${s.q}</span>` })), f, 4, 12) },
  ];

  /* --- video-linked workbook (問題集) --- */
  const BOOK = '疑問詞＋疑問詞句 問題集';
  const E = s => `<span class="en">${s}</span>`;
  const byEn = en => ITEMS.find(i => i.en === en);
  const pick = (ens) => ens.map(byEn);
  const ord = (sent, key) => { const w = sent.replace(/[?.!,]$/, '').split(' '); const m = PRINT.mix(w.map(x => x.toLowerCase().replace(/^i$/, 'I')), key); return { q: `（ ${E(m.join(' / '))} ）`, a: E(sent) }; };
  const choiceAns = (it, pool, key) => { const w = it.kc.split(' ')[0]; return { q: `🗣 ${E(it.ans)}`, opts: PRINT.mix([w, ...PRINT.mix(pool.filter(x => x !== w), key).slice(0, 2)], key + 'o').map(E), a: E(w) }; };
  const pic = (it, mode) => ({ img: ICON(it.ic), hint: mode === 'ja' ? it.ja : `<span class="en">${blankP(it)}</span>`, a: E(mode === 'ja' ? it.en : it.kc) });
  // generic practice page for a group of items
  const prac = (its, key) => {
    const a = PRINT.mix(its, key).slice(0, 10), b = PRINT.mix(its, key + 'b').slice(0, 6), c = PRINT.mix(its, key + 'c').slice(0, 4);
    return [
      { t: 'write', h: 'A　1対1で言いかえよう（英語 ⇄ 日本語）', cols: 2, items: a.map((i, k) => k % 2 ? { q: i.ja, a: E(i.en) } : { q: E(i.en), a: i.ja }) },
      { t: 'write', h: 'B　＿＿に入る疑問詞句を書こう', items: b.map(i => ({ q: `${E(blankP(i))}<br><small style="color:#666">${i.exJa}</small>`, a: E(i.kc) })) },
      { t: 'write', h: 'C　日本語を英語の質問文にしよう（疑問詞句は文の先頭！）', grow: true, cls: 'stack', items: c.map(i => ({ q: i.exJa, a: E(i.ex) })), rh: 15 },
    ];
  };
  const copy = (ens, h) => ({ t: 'copy', h: h || '③ 動画の例文を書き写して、声に出して言おう', lines: pick(ens).map(i => `${E(i.ex)}　<small>${i.exJa}</small>`) });
  const workbook = [
    { no: 1, title: '5W1H と疑問詞のルール', sc: [1, 3], color: '#ff7a3d',
      p1: [
        { t: 'memo', h: '① 動画を見ながら（　）をうめよう', lines: [
          'たずねるときの「起点」になる6つの言葉を {5W1H} という。',
          `${E('What')}「{何}」 ${E('Who')}「{誰}」 ${E('When')}「{いつ}」 ${E('Where')}「{どこ}」 ${E('Why')}「{なぜ}」 ${E('How')}「{どう}」`,
          `仲間： ${E('Which')}「{どちら}」　${E('Whose')}「{誰の}」`,
          'ルール① 疑問詞は文の {いちばん前} に置く。',
          `「何色が好き？」なら ${E('what')} だけでなく ${E('{what color}')} を {かたまり} で前に出す。`,
          'このかたまりを {疑問詞句} という。「疑問詞＋α」で、たずねる内容がくわしくなる。',
          `ルール② 1語の疑問詞を「起点」に、後ろに言葉をつけて {広げる}。${E('What')}＋名詞＝「{何の～}・どんな～」`,
        ] },
        { t: 'pics', h: '② イラストを見て、疑問詞を英語で書こう', cols: 4, cells: pick(['what', 'who', 'when', 'where', 'why', 'how（方法）', 'which', 'whose']).map(i => ({ img: ICON(i.ic), hint: i.ja, a: E(i.kc.split(' ')[0]) })) },
        copy(['what color', 'where ～ from']),
      ],
      p2: [
        { t: 'choice', h: 'A　🗣の答えになる質問の疑問詞を選んで○をつけよう', items: pick(['what', 'who', 'when', 'where', 'why', 'which', 'how', 'whose ＋名詞']).map((i, k) => choiceAns(i, ['What', 'Who', 'Whose', 'When', 'Where', 'Why', 'How', 'Which'], 'l1' + k)) },
        { t: 'write', h: 'B　（　）の語を並べかえて、正しい質問文にしよう', items: ['What color do you like?', 'Where are you from?', 'When is your birthday?', 'Who plays the piano?', 'How old are you?'].map((x, k) => ord(x, 'o' + k)) },
        { t: 'write', h: 'C　日本語を英語の質問文にしよう', grow: true, items: pick(['what', 'who', 'when', 'where', 'why']).map(i => ({ q: i.exJa, a: E(i.ex) })) },
      ] },
    { no: 2, title: 'What の仲間（What＋名詞）', sc: [4, 4], color: '#ff7a3d',
      p1: [
        { t: 'memo', h: '① 動画を見ながら（　）をうめよう', lines: [
          `${E('What')}＋{名詞} で「何の～」「どんな～」になる。`,
          `${E('what time')}「{何時}」　${E('what day')}「{何曜日}」　${E("what's the date")}「{何月何日}」`,
          `${E('what color')}「{何色}」　${E('what kind of')} ～「{どんな種類の}～」`,
          `${E('what sport')}「{何のスポーツ}」　${E('what subject')}「{何の教科}」`,
          `質問するときは ${E('{What time}')} is it? のように、かたまりごと {文の先頭} へ。`,
        ] },
        { t: 'pics', h: '② イラストを見て、日本語に合う疑問詞句を英語で書こう', cols: 5, cells: ITEMS.filter(i => i.g.k === 'what' && i.en !== 'what').map(i => pic(i, 'ja')) },
        copy(['what time', 'what kind of ～', 'what subject']),
      ],
      p2: prac(ITEMS.filter(i => i.g.k === 'what'), 'l2') },
    { no: 3, title: 'How の仲間（How＋形容詞・副詞）', sc: [5, 5], color: '#14a3b8',
      p1: [
        { t: 'memo', h: '① 動画を見ながら（　）をうめよう', lines: [
          `${E('How')} は「{どう}」。後ろに {形容詞} や {副詞} がつくと「{どれくらい}～」になる。`,
          `${E('how many')}「{いくつ}」（数）　${E('how much')}「{いくら}」（値段・量）　${E('how old')}「{何歳}」`,
          `${E('how long')}「{どれくらいの間}」　${E('how far')}「{どれくらい遠い}」`,
          `${E('how often')}「{どれくらいの頻度}」　${E('how tall')}「{どれくらいの高さ}」`,
          `${E('How about')} ～? は「～はどう？」と {提案} するときに使う。`,
        ] },
        { t: 'pics', h: '② イラストを見て、日本語に合う疑問詞句を英語で書こう', cols: 5, cells: ITEMS.filter(i => i.g.k === 'how' && i.en !== 'how（方法）').map(i => pic(i, 'ja')) },
        copy(['how many', 'how much', 'how often']),
      ],
      p2: prac(ITEMS.filter(i => i.g.k === 'how'), 'l3') },
    { no: 4, title: 'Who・Whose・Which・When・Where・Why', sc: [6, 7], color: '#3f5bd9',
      p1: [
        { t: 'memo', h: '① 動画を見ながら（　）をうめよう', lines: [
          `${E('Who')} は「{誰}」。${E('Whose')} は「{誰の（もの）}」で、${E('Whose bag')} なら「{誰のかばん}」。`,
          `${E('Which')} は「{どちら}」。${E('Which bus')} なら「{どのバス}」と、{選ぶ} ときに使う。`,
          `${E('When')} は「{いつ}」、${E('Where')} は「{どこ}」。${E('Where are you from?')} は「{出身はどこ}？」`,
          `${E('Why')} は「{なぜ}」。答えは ${E('{Because}')} ～ で言う。`,
          `${E("Why don't you")} ～? は「{～したらどう}？」という {提案}。`,
        ] },
        { t: 'pics', h: '② イラストを見て、日本語に合う疑問詞（句）を英語で書こう', cols: 5, cells: ITEMS.filter(i => ['who', 'which', 'when', 'where', 'why'].includes(i.g.k) && !['when do you ～?', 'who ＋動詞', 'which one', 'where ～ go', "why don't we ～?"].includes(i.en)).map(i => pic(i, 'ja')) },
        copy(['whose ＋名詞', 'which ＋名詞', "why don't you ～?"]),
      ],
      p2: prac(ITEMS.filter(i => ['who', 'which', 'when', 'where', 'why'].includes(i.g.k)), 'l4') },
    { no: 5, title: 'イラスト・状況から質問を作る', sc: [8, 9], color: '#8e5bd6',
      p1: [
        { t: 'memo', h: '① 動画を見ながら（　）をうめよう', lines: [
          `イラストを見たら、すぐに {疑問詞句} が言えるようにする。時計なら → ${E('{What time}')}！`,
          `ケーキとろうそくなら → ${E('{How old}')}！　日本語を通さず、{イメージ} と英語を直接つなぐ。`,
          `相手が ${E("It's 2,000 yen.")} と答えた → 値段をたずねるので ${E('{How much}')} is this T-shirt?`,
          `${E("It's under the table.")} と答えた → 場所をたずねる ${E('{Where}')} is the cat?　答えの文から {逆算} しよう。`,
        ] },
        { t: 'pics', h: '② イラストを見て、＿＿に入る疑問詞句を書こう（3秒で言えたら合格）', cols: 5, cells: pick(['what time', 'how old', 'how many', 'which ＋名詞', 'what color', 'how far', 'whose ＋名詞', 'how often', 'what sport', 'where ～ from']).map(i => pic(i, 'cloze')) },
        copy(['how much', 'where'], '③ 答えから逆算した質問を書き写して、声に出そう'),
      ],
      p2: [
        { t: 'choice', h: 'A　🗣の答えになる質問を選んで○をつけよう', items: [0, 2, 5, 8, 9].map(k => { const s = SIT[k]; return { q: `🗣 ${E(s.said)}`, opts: PRINT.mix([s.q, ...PRINT.mix(SIT.filter(x => x !== s), 'd' + k).slice(0, 2).map(x => x.q)], 'c' + k).map(E), a: E(s.q) }; }) },
        { t: 'pics', h: 'B　イラストと🗣の答えを見て、その答えになる質問を英語で書こう', cols: 4, cells: [1, 4, 6, 7, 10, 13, 14, 19].map(k => SIT[k]).map(s => ({ img: ICON(s.ic), hint: `🗣 ${E('“' + s.said + '”')}`, a: `<span class="en" style="font-size:8.5pt">${s.q}</span>` })) },
      ] },
    { no: 6, title: '練習・チェックのしかた ＋ まとめテスト', sc: [10, 13], color: '#2fae6b',
      p1: [
        { t: 'memo', h: '① 動画を見ながら（　）をうめよう', lines: [
          'アプリの「練習」タブで STEP 1 から順に進める。STEP 1 は英語を見て {日本語}、STEP 2 は日本語を見て {英語}。',
          'STEP 3 は {イラスト} を見て疑問詞句を言う。STEP 4 は質問文をまるごと {英訳} する。',
          'STEP 5 は答えの文と状況から {質問} を自分で作る。どのSTEPも必ず {声に出して} 言う。',
          '3秒以内にすぐ言えたら {○}、迷ったり遅かったら {△}、言えなかったら {×}。',
          '{90} 点以上で合格。△と×は「{もう一度}」ボタンで、言えるまでくり返す。',
          'プリントは答えを {折って} 隠してから書き、終わったら開いて {赤ペン} で丸つけ。',
        ] },
        { t: 'record', h: '② 学習の記録（アプリやプリントで練習したら書こう）', rows: ['STEP 1　英→日（1対1）', 'STEP 2　日→英（1対1）', 'STEP 3　イラスト→疑問詞句', 'STEP 4　質問文を英訳', 'STEP 5　状況→質問を作る'] },
        { t: 'html', h: '③ ペア練習のしかた', html: '<div style="font-size:10pt;line-height:1.8">1人がイラストを指さす → もう1人が <b>3秒以内</b> に疑問詞句を言う → 交代。言えなかったものに✓をつけて、あとで動画とアプリで復習しよう。</div>' },
      ],
      p2: [
        { t: 'write', h: 'A　日本語に合う疑問詞句を英語で書こう（各2点）', cols: 2, items: PRINT.mix(ITEMS, 'test').slice(0, 20).map(i => ({ q: i.ja, a: E(i.en.replace(/（.*）/, '')) })) },
        { t: 'write', h: 'B　🗣の答えになる質問を英語で書こう（各10点）', grow: true, items: [3, 11, 15, 17, 21, 22].map(k => SIT[k]).map(s => ({ q: `🗣 ${E(s.said)}<br><small style="color:#666">（${s.saidJa}）</small>`, a: E(s.q) })) , rh: 13 },
      ], tip: '100点満点。80点以上ならOK！×の問題は Lesson にもどって、動画とアプリでくり返そう。' },
  ].map(L => ({ ...L, book: BOOK }));
  prints.push(...workbook.map(L => ({ id: 'wb' + L.no, label: `📘 問題集 Lesson ${L.no}　${L.title}`, desc: `解説動画とセットの問題集。1枚目＝動画ノート（動画を見ながら穴うめ）、2枚目＝確認問題。`, render: f => PRINT.wb(L, f) })));

  return {
    id: 'wh-question', title: '疑問詞＋疑問詞句マスター', sub: '意味・英語・イラストを一体で覚える　5W1H → 疑問詞句 → 状況で使う',
    theme: { ac: '#ff7a3d', ac2: '#3f5bd9' }, scenes, renderList, modes, prints, workbook,
    practiceGuide: `<b>STEP 1 → 5</b> の順に進もう。どの練習も <b>①声に出して言う → ②「答えを見る」→ ③○△×で自己採点</b>。<br>90点以上で次のSTEPへ。△×は自動で記録されるので「苦手だけ」で復習できます。`
  };
})();
