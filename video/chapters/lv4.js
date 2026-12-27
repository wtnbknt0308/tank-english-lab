// 文法 Lv4　be動詞と一般動詞：使い分けをマスターする
// Lv2（比較・疑問文の基本）と Lv3-1（三単現の does）を受けて、迷いやすいところを整理する。
import { h, ChunkRow, layoutPositions, seg, ease, easeOutBack, fadeIn, ROLE } from '../engine/parts.js';
import { titleScene, sectionScene, transformScene, fillBlankScene, mistakeScene, hiddenDoScene, hiddenDoIntroScene } from '../engine/scenes.js';

export const meta = {
  code: 'Lv4',
  title: 'be動詞と一般動詞　使い分けをマスター',
  toc: [
    { key: '1', label: 'be動詞の2つの意味' },
    { key: '2', label: '「です」にだまされない' },
    { key: '3', label: '疑問文の作り方の選び方' },
    { key: '4', label: '早見表（主語 × 時）' },
    { key: '5', label: 'よくあるまちがい' },
    { key: '6', label: '練習' },
  ],
};

const BOTH = ['full', 'digest'];
const FULL = ['full'];
const BE = ROLE.v.color;
const hl = (s) => `<span class="hl">${s}</span>`;

// ---------------------------------------------------------------------------
// つかみ：日本語の「です」が、いつも be動詞になるわけではない
const hook = {
  id: 'hook', versions: BOTH, duration: 16,
  narration: [
    { t: 0, text: '「私は生徒です。」は <em>I am a student.</em>' },
    { t: 2.5, text: '「です」が <em>am</em> になりました。' },
    { t: 5, text: 'では、「私は犬が好きです。」は？' },
    { t: 7.5, text: '<em>I like dogs.</em>　ここに be動詞はありません！' },
    { t: 11, text: '日本語の「です」が、いつも be動詞になるわけではないのです。' },
  ],
  setup(root) {
    const head = h('div', 'heading'); head.textContent = '「です」は、いつも be動詞？'; root.appendChild(head);
    const cell = (left, top, html, size) => { const e = h('div'); e.style.cssText = `position:absolute;left:${left}px;top:${top}px;font-size:${size}px;font-weight:900;white-space:nowrap`; e.innerHTML = html; root.appendChild(e); return e; };
    const j1 = cell(180, 330, `私は生徒${hl('です')}。`, 64), e1 = cell(1020, 330, `I <span style="color:${BE}">am</span> a student.`, 68);
    const j2 = cell(180, 560, `私は犬が好き${hl('です')}。`, 64), e2 = cell(1020, 560, `I <span style="color:${BE}">like</span> dogs.`, 68);
    const a1 = cell(880, 330, '→', 64), a2 = cell(880, 560, '→', 64);
    [a1, a2].forEach((a) => { a.style.color = 'var(--sub)'; });
    const tag = (top, text, bg) => { const e = h('div', 'badge', text); e.style.left = '1560px'; e.style.top = top + 'px'; e.style.background = bg; e.style.fontSize = '34px'; root.appendChild(e); return e; };
    const t1 = tag(345, 'be動詞', BE), t2 = tag(575, '一般動詞', BE);
    const note = h('div', 'badge', '「です」＝ be動詞 とはかぎらない！'); note.style.left = '50%'; note.style.top = '760px'; note.style.transform = 'translateX(-50%)'; note.style.background = 'var(--x)'; note.style.fontSize = '40px'; root.appendChild(note);
    return { head, j1, e1, j2, e2, a1, a2, t1, t2, note, hls: [...root.querySelectorAll('.hl')] };
  },
  render(st, t) {
    fadeIn(st.head, t, 0);
    fadeIn(st.j1, t, 0.4); fadeIn(st.a1, t, 1.5, 0.4, 0); fadeIn(st.e1, t, 1.8); fadeIn(st.t1, t, 2.5);
    fadeIn(st.j2, t, 5); fadeIn(st.a2, t, 7, 0.4, 0); fadeIn(st.e2, t, 7.5); fadeIn(st.t2, t, 8.2);
    const p = ease(seg(t, 2.5, 3));
    st.hls.forEach((e) => { e.style.background = `rgba(255,214,10,${p})`; e.style.borderRadius = '10px'; });
    const n = ease(seg(t, 11, 11.5)); st.note.style.opacity = n;
  },
};

// ---------------------------------------------------------------------------
// 1 be動詞の2つの意味
const sec1 = sectionScene({ id: 'sec1', toc: '1', no: 1, title: 'be動詞の2つの意味', sub: '「〜です」と「〜にいる・ある」',
  narration: [{ t: 0.5, text: 'まずは、be動詞の意味を確認しましょう。' }] });

const beMeanings = {
  id: 'be-meanings', toc: '1', versions: BOTH, duration: 19,
  narration: [
    { t: 0, text: 'be動詞には、大きく2つの意味があります。' },
    { t: 2.5, text: '1つ目は「〜です」。<em>I am a student.</em>　I ＝ a student のイコール。' },
    { t: 8, text: '2つ目は「〜にいる・〜にある」。後ろに<em>場所</em>を表す言葉が来ます。' },
    { t: 13, text: '<em>I am in the library.</em>　<em>The book is on the desk.</em>' },
  ],
  setup(root) {
    const head = h('div', 'heading'); head.textContent = 'be動詞の2つの意味'; root.appendChild(head);
    const defs = [
      { y: 260, chunks: [{ en: 'I', role: 's' }, { en: 'am', role: 'v', label: 'be動詞' }, { en: 'a student.', role: 'c' }], tag: '〜です（＝）', jp: '私は生徒です。' },
      { y: 480, chunks: [{ en: 'I', role: 's' }, { en: 'am', role: 'v', label: 'be動詞' }, { en: 'in the library.', role: 'm' }], tag: '〜にいる', jp: '私は図書館にいます。' },
      { y: 700, chunks: [{ en: 'The book', role: 's' }, { en: 'is', role: 'v', label: 'be動詞' }, { en: 'on the desk.', role: 'm' }], tag: '〜にある', jp: 'その本は机の上にあります。' },
    ];
    const rows = defs.map((d) => {
      const row = new ChunkRow(root, d.chunks, { y: d.y, gap: 24, fontSize: 56 });
      let x = 160; const xs = row.w.en.map((w) => { const v = x; x += w + 24; return v; });
      const side = h('div'); side.style.cssText = `position:absolute;left:1180px;top:${d.y + 6}px;`;
      side.innerHTML = `<div class="badge" style="position:static;display:inline-block;background:var(--x);font-size:36px">${d.tag}</div>
        <div style="margin-top:12px;font-size:32px;font-weight:700;color:var(--sub)">「${d.jp}」</div>`;
      root.appendChild(side);
      return { row, xs, side };
    });
    return { head, rows };
  },
  render({ head, rows }, t) {
    fadeIn(head, t, 0);
    [2.5, 8, 10.5].forEach((a, k) => {
      const { row, xs, side } = rows[k];
      row.chunks.forEach((_, i) => row.set(i, { x: xs[i], w: row.w.en[i], lang: 1, colored: 1, label: 1, opacity: seg(t, a + i * 0.15, a + 0.4 + i * 0.15) }));
      fadeIn(side, t, a + 0.8);
    });
  },
};

const bePast = transformScene({
  id: 'be-past', toc: '1',
  heading: 'be動詞の過去形<small>現在 → 過去</small>',
  rows: ['現在', '過去'], jp: ['私は生徒です。', '私は生徒でした。'],
  chunks: [{ en: 'I', role: 's' }, { en: 'am', en2: 'was', role: 'v', label: 'be動詞' }, { en: 'a student.', role: 'c' }],
  baseOrder: [0, 1, 2], newOrder: [0, 1, 2], changeAlt: [1], noteAt: 1, note: 'am・is → was　are → were',
  T: { show: 0, copy: 1.5, insert: 4, alt: 4.5, note: 5, end: 13 },
  narration: [
    { t: 0, text: 'be動詞の過去形。' },
    { t: 4, text: '<em>am</em> と <em>is</em> は <em>was</em> に、<em>are</em> は <em>were</em> になります。' },
    { t: 8.5, text: '<em>I was a student.</em>「私は生徒でした。」' },
  ],
});

// ---------------------------------------------------------------------------
// 2 「です」にだまされない
const sec2 = sectionScene({ id: 'sec2', toc: '2', no: 2, title: '「です」にだまされない', sub: '気持ち・動作は一般動詞',
  narration: [{ t: 0.5, text: '日本語の「です」に、だまされないようにしましょう。' }] });

const desu = {
  id: 'desu', toc: '2', versions: BOTH, duration: 22,
  narration: [
    { t: 0, text: '日本語ではどれも「です」で終わります。でも英語では……' },
    { t: 3, text: '「好きです」は <em>like</em>。「好き」という気持ちを表す<em>一般動詞</em>です。' },
    { t: 8, text: '「ほしいです」は <em>want</em>。これも一般動詞。' },
    { t: 12.5, text: '「眠いです」は <em>am sleepy</em>。眠いのは「状態」なので be動詞。' },
    { t: 17.5, text: '「〜する・〜と思う」なら一般動詞、「〜という状態だ」なら be動詞。' },
  ],
  setup(root) {
    const head = h('div', 'heading'); head.textContent = '「です」で終わる日本語、英語では？'; root.appendChild(head);
    const items = [
      ['私は犬が好き' + hl('です') + '。', `I <span style="color:${BE}">like</span> dogs.`, '一般動詞', '気持ち'],
      ['私は新しい自転車がほしい' + hl('です') + '。', `I <span style="color:${BE}">want</span> a new bike.`, '一般動詞', '気持ち'],
      ['私は眠い' + hl('です') + '。', `I <span style="color:${BE}">am</span> sleepy.`, 'be動詞', '状態'],
    ].map(([jp, en, kind, why], i) => {
      const y = 280 + i * 170;
      const r = h('div'); r.style.cssText = `position:absolute;left:0;top:${y}px;width:1920px;height:130px;`;
      r.innerHTML = `<div style="position:absolute;left:120px;top:30px;font-size:46px;font-weight:900;white-space:nowrap">${jp}</div>
        <div style="position:absolute;left:880px;top:28px;font-size:52px;color:var(--sub);font-weight:900">→</div>
        <div class="en" style="position:absolute;left:980px;top:26px;font-size:56px;font-weight:900;white-space:nowrap">${en}</div>
        <div class="badge" style="left:1550px;top:34px;background:${kind === 'be動詞' ? ROLE.c.color : BE};font-size:30px">${kind}（${why}）</div>`;
      root.appendChild(r); return r;
    });
    return { head, items, hls: [...root.querySelectorAll('.hl')] };
  },
  render({ head, items, hls }, t) {
    fadeIn(head, t, 0);
    const p = ease(seg(t, 1, 1.6));
    hls.forEach((e) => { e.style.background = `rgba(255,214,10,${p})`; e.style.borderRadius = '8px'; });
    [3, 8, 12.5].forEach((a, i) => {
      const r = items[i];
      r.style.opacity = seg(t, 0.4 + i * 0.2, 0.8 + i * 0.2);
      const right = [...r.children].slice(1);
      right.forEach((c) => { c.style.opacity = seg(t, a, a + 0.5); });
    });
  },
};

const mistakeLike = mistakeScene({
  id: 'mistake-like', toc: '2',
  bad: 'I <span class="x">am</span> like dogs.', good: 'I like dogs.',
  why: '「好き」は一般動詞 like。be動詞はいらない',
  narration: [
    { t: 0, text: '「です」につられて、こんな文を書いていませんか？　<em>I am like dogs.</em>' },
    { t: 4, text: 'be動詞の am と、一般動詞の like。述部の動詞が2つになっています。' },
    { t: 7, text: '正しくは <em>I like dogs.</em>　動詞は1つの文に1つだけ。' },
  ],
});

// ---------------------------------------------------------------------------
// 3 疑問文の作り方の選び方
const sec3 = sectionScene({ id: 'sec3', toc: '3', no: 3, title: '疑問文の作り方の選び方', sub: 'be動詞がある？ ない？',
  narration: [{ t: 0.5, text: '疑問文は、どうやって作り方を選べばいいでしょう？' }] });

const flow = {
  id: 'flow', toc: '3', versions: BOTH, duration: 20,
  narration: [
    { t: 0, text: 'まず、文の中に <em>be動詞</em>があるかを見ます。' },
    { t: 4, text: 'ある → <em>be動詞だけ</em>が先頭へ。<em>Are you sleepy?</em>' },
    { t: 9.5, text: 'ない → 隠れた <em>do・does・did</em> が先頭へ。<em>Do you like dogs?</em>' },
    { t: 15, text: '日本語の「です」ではなく、英語の文に be動詞があるかで決めよう！' },
  ],
  setup(root) {
    const head = h('div', 'heading'); head.textContent = '疑問文の作り方の選び方'; root.appendChild(head);
    const box = (left, top, w, html, border) => {
      const b = h('div', 'box'); b.style.left = left + 'px'; b.style.top = top + 'px'; b.style.width = w + 'px';
      b.style.padding = '24px 30px'; b.style.textAlign = 'center'; b.style.borderColor = border; b.style.borderWidth = '6px'; b.innerHTML = html;
      root.appendChild(b); return b;
    };
    const q = box(460, 240, 1000, `<div style="font-size:44px;font-weight:900">文の中に be動詞がある？</div><div style="font-size:28px;color:var(--sub);font-weight:700;margin-top:8px">am・is・are・was・were</div>`, 'var(--ink)');
    const yes = box(180, 560, 700, `<div class="badge" style="position:static;display:inline-block;background:${ROLE.o.color};font-size:32px">ある</div>
      <div style="font-size:40px;font-weight:900;margin-top:14px">be動詞だけが先頭へ</div>
      <div style="font-size:48px;font-weight:900;margin-top:10px"><span style="color:${BE}">Are</span> you sleepy?</div>`, ROLE.o.color);
    const no = box(1040, 560, 700, `<div class="badge" style="position:static;display:inline-block;background:${BE};font-size:32px">ない</div>
      <div style="font-size:40px;font-weight:900;margin-top:14px">do・does・did が先頭へ</div>
      <div style="font-size:48px;font-weight:900;margin-top:10px"><span style="color:var(--x)">Do</span> you like dogs?</div>`, BE);
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '1920'); svg.setAttribute('height', '1080'); svg.style.cssText = 'position:absolute;left:0;top:0;';
    svg.innerHTML = `<defs><marker id="ah" markerWidth="10" markerHeight="10" refX="6" refY="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#5b6478"/></marker></defs>
      <path id="ay" d="M800 400 L560 545" stroke="#5b6478" stroke-width="8" fill="none" marker-end="url(#ah)"/>
      <path id="an" d="M1120 400 L1360 545" stroke="#5b6478" stroke-width="8" fill="none" marker-end="url(#ah)"/>`;
    root.insertBefore(svg, root.firstChild);
    return { head, q, yes, no, ay: svg.querySelector('#ay'), an: svg.querySelector('#an') };
  },
  render(st, t) {
    fadeIn(st.head, t, 0); fadeIn(st.q, t, 0.5);
    st.ay.style.opacity = seg(t, 3.5, 4); fadeIn(st.yes, t, 4);
    st.an.style.opacity = seg(t, 9, 9.5); fadeIn(st.no, t, 9.5);
  },
};

const beQuestion = transformScene({
  id: 'be-question', toc: '3',
  heading: 'be動詞がある文<small>肯定文 → 疑問文</small>',
  rows: ['肯定文', '疑問文'], jp: ['彼はいそがしいです。', '彼はいそがしいですか？'],
  chunks: [{ en: 'He', en2: 'he', role: 's' }, { en: 'is', en2: 'Is', role: 'v', label: 'be動詞' }, { en: 'busy.', en2: 'busy?', role: 'c' }],
  baseOrder: [0, 1, 2], newOrder: [1, 0, 2], insert: 1, changeAlt: [0, 1, 2], note: 'be動詞だけが先頭へ',
  T: { show: 0, copy: 1.5, insert: 4.5, alt: 6.5, note: 7, end: 13 },
  narration: [
    { t: 0, text: '<em>He is busy.</em>　be動詞 is がある文です。' },
    { t: 4.5, text: 'be動詞だけが先頭へ移動。主語は動きません。' },
    { t: 9, text: '<em>Is he busy?</em>' },
  ],
});

const doQuestion = transformScene({
  id: 'do-question', toc: '3',
  heading: 'be動詞がない文<small>肯定文 → 疑問文</small>',
  rows: ['肯定文', '疑問文'], jp: ['彼は犬が好きです。', '彼は犬が好きですか？'],
  chunks: [
    { en: 'doe[s]', en2: 'Doe[s]', role: 'x' }, { en: 'He', en2: 'he', role: 's' },
    { en: 'like[s]', en2: 'like', role: 'v' }, { en: 'dogs.', en2: 'dogs?', role: 'o' },
  ],
  baseOrder: [1, 2, 3], newOrder: [0, 1, 2, 3], insert: 0, behind: 2, changeAlt: [0, 1, 2, 3],
  peekNote: '隠れた does', note: '質問の合図',
  T: { show: 0, copy: 1.5, peek: 2.5, mark: 5.5, insert: 8.5, alt: 10, note: 11, end: 18 },
  narration: [
    { t: 0, text: '<em>He likes dogs.</em>　日本語は「好きです」でも、be動詞はありません。' },
    { t: 4, text: 'だから、likes の後ろに隠れた <em>does</em> の出番。' },
    { t: 8.5, text: 'does が先頭へ移動して、s も一緒に持っていきます。動詞は原形 like に。' },
    { t: 14, text: '<em>Does he like dogs?</em>' },
  ],
});

// ---------------------------------------------------------------------------
// 4 早見表
const sec4 = sectionScene({ id: 'sec4', toc: '4', no: 4, title: '早見表', sub: '主語 × 現在・過去',
  narration: [{ t: 0.5, text: '主語と時で、使う語を表にまとめます。' }] });

const table = {
  id: 'table', toc: '4', versions: BOTH, duration: 24,
  narration: [
    { t: 0, text: '左が主語、上が「be動詞か一般動詞か」と「現在か過去か」です。' },
    { t: 3.5, text: 'be動詞の現在は、am・are・is。過去は was・were。' },
    { t: 10, text: '一般動詞の疑問文・否定文で前に出るのは、現在なら do と does。' },
    { t: 15, text: '過去なら、主語に関係なく、いつも <em>did</em>。' },
    { t: 19.5, text: 'does と did が出たら、後ろの動詞は原形です。' },
  ],
  setup(root) {
    const head = h('div', 'heading'); head.textContent = '早見表'; root.appendChild(head);
    const g = h('div'); g.style.cssText = 'position:absolute;left:240px;top:240px;width:1440px;display:grid;grid-template-columns:320px repeat(4,1fr);gap:10px;font-weight:900;';
    const C = (txt, style = '', cls = '') => { const c = h('div', cls); c.style.cssText = `display:flex;align-items:center;justify-content:center;height:110px;border-radius:18px;${style}`; c.innerHTML = txt; g.appendChild(c); return c; };
    const headSt = 'background:var(--ink);color:#fff;font-size:30px;text-align:center;line-height:1.25;';
    C('', 'background:transparent');
    const heads = [C('be動詞<br>現在', headSt), C('be動詞<br>過去', headSt), C('一般動詞<br>現在の疑問・否定', headSt), C('一般動詞<br>過去の疑問・否定', headSt)];
    const subj = ['I', 'you / we / they', 'he / she / it'];
    const vals = [['am', 'was', 'do', 'did'], ['are', 'were', 'do', 'did'], ['is', 'was', 'doe[s]', 'di[d]']];
    const cells = [];
    subj.forEach((s, r) => {
      C(s, `background:#fff;border:4px solid var(--line);font-size:40px;color:${ROLE.s.color}`);
      vals[r].forEach((v, c) => {
        const color = c < 2 ? BE : 'var(--x)';
        const html = v.replace(/\[([^\]]+)\]/g, '<span class="mk" style="background:#fff;color:#1d2433;box-shadow:0 0 0 4px rgba(255,214,10,1)">$1</span>');
        cells.push({ el: C(html, `background:#fff;border:4px solid var(--line);font-size:56px;color:${color}`), c });
      });
    });
    root.appendChild(g);
    return { head, g, heads, cells };
  },
  render({ head, g, heads, cells }, t) {
    fadeIn(head, t, 0); g.style.opacity = seg(t, 0.4, 0.9);
    const at = [3.5, 7, 10, 15];
    heads.forEach((e, c) => { e.style.opacity = 0.35 + 0.65 * seg(t, at[c] - 0.3, at[c]); });
    cells.forEach(({ el, c }) => { const p = ease(seg(t, at[c], at[c] + 0.6)); el.style.opacity = p; el.style.transform = `scale(${0.9 + 0.1 * p})`; });
  },
};

// ---------------------------------------------------------------------------
// 5 よくあるまちがい
const sec5 = sectionScene({ id: 'sec5', toc: '5', no: 5, title: 'よくあるまちがい', sub: 'どこがおかしい？',
  narration: [{ t: 0.5, text: 'よくあるまちがいを見てみましょう。どこがおかしいかな？' }] });

const mis1 = mistakeScene({
  id: 'mistake1', toc: '5', no: 1,
  bad: '<span class="x">Do</span> you a student?', good: 'Are you a student?',
  why: 'be動詞の文には do を使わない。be動詞が先頭へ',
  narration: [
    { t: 0, text: '<em>Do you a student?</em>' },
    { t: 4, text: '「生徒です」は be動詞の文。do は隠れていません。' },
    { t: 7, text: '正しくは <em>Are you a student?</em>' },
  ],
});
const mis2 = mistakeScene({
  id: 'mistake2', toc: '5', no: 2, versions: FULL,
  bad: '<span class="x">Are</span> you play tennis?', good: 'Do you play tennis?',
  why: 'play は一般動詞。隠れた do が先頭へ',
  narration: [
    { t: 0, text: '<em>Are you play tennis?</em>' },
    { t: 4, text: 'play は一般動詞。be動詞はありません。' },
    { t: 7, text: '正しくは <em>Do you play tennis?</em>' },
  ],
});
const mis3 = mistakeScene({
  id: 'mistake3', toc: '5', no: 3,
  bad: 'He <span class="x">don\'t</span> like dogs.', good: 'He doesn\'t like dogs.',
  why: '主語が he なので does。does + not = doesn\'t',
  narration: [
    { t: 0, text: '<em>He don\'t like dogs.</em>' },
    { t: 4, text: '主語が he のときは、隠れた do は does の形。' },
    { t: 7, text: '正しくは <em>He doesn\'t like dogs.</em>' },
  ],
});
const mis4 = mistakeScene({
  id: 'mistake4', toc: '5', no: 4, versions: FULL,
  bad: 'Does he <span class="x">plays</span> tennis?', good: 'Does he play tennis?',
  why: 's は does が持っていく。動詞は原形',
  narration: [
    { t: 0, text: '<em>Does he plays tennis?</em>' },
    { t: 4, text: 'plays の s は、does の s。does が前に出たら、s はもう動詞にはつきません。' },
    { t: 7.5, text: '正しくは <em>Does he play tennis?</em>' },
  ],
});

// ---------------------------------------------------------------------------
// 6 練習
const sec6 = sectionScene({ id: 'sec6', toc: '6', versions: FULL, no: 6, title: '練習問題', sub: 'be動詞？ do・does・did？',
  narration: [{ t: 0.5, text: '練習問題。（　）に入る語を選ぼう。' }] });
const f = (no, jp, chunks, blank, options, why) => fillBlankScene({ id: `fill${no}`, toc: '6', no, jp, chunks, blank, options, why });
const f1 = f(1, 'あなたは音楽が好きですか？',
  [{ en: 'Do', role: 'x' }, { en: 'you', role: 's' }, { en: 'like', role: 'v' }, { en: 'music?', role: 'o' }],
  0, ['Do', 'Are', 'Does'], '「好きです」でも like は一般動詞。you なので <em>Do</em>。');
const f2 = f(2, '彼女は先生ですか？',
  [{ en: 'Is', role: 'v', label: 'be動詞' }, { en: 'she', role: 's' }, { en: 'a teacher?', role: 'c' }],
  0, ['Is', 'Does', 'Are'], 'she ＝ 先生。be動詞の文で、主語が she なので <em>Is</em>。');
const f3 = f(3, '彼はサッカーをしますか？',
  [{ en: 'Does', role: 'x' }, { en: 'he', role: 's' }, { en: 'play', role: 'v' }, { en: 'soccer?', role: 'o' }],
  0, ['Does', 'Is', 'Do'], 'play は一般動詞。主語が he なので <em>Does</em>。');
const f4 = f(4, 'あなたは昨日いそがしかったですか？',
  [{ en: 'Were', role: 'v', label: 'be動詞' }, { en: 'you', role: 's' }, { en: 'busy', role: 'c' }, { en: 'yesterday?', role: 'm' }],
  0, ['Were', 'Did', 'Was'], '「いそがしい」は状態で be動詞。過去で you なので <em>Were</em>。');
const f5 = f(5, '彼らは去年京都へ行きましたか？',
  [{ en: 'Did', role: 'x' }, { en: 'they', role: 's' }, { en: 'go', role: 'v' }, { en: 'to Kyoto', role: 'm' }, { en: 'last year?', role: 'm' }],
  0, ['Did', 'Were', 'Do'], 'go は一般動詞。過去なので、主語に関係なく <em>Did</em>。');
const f6 = f(6, '私は今、自分の部屋にいます。',
  [{ en: 'I', role: 's' }, { en: 'am', role: 'v', label: 'be動詞' }, { en: 'in my room', role: 'm' }, { en: 'now.', role: 'm' }],
  1, ['am', 'do', 'is'], '「〜にいる」は be動詞。主語が I なので <em>am</em>。');

// ---------------------------------------------------------------------------
const summary = {
  id: 'summary', versions: BOTH, duration: { full: 16, digest: 12 },
  narration: [
    { t: 0, text: 'まとめ。日本語の「です」ではなく、英語の文に be動詞があるかで決めよう。' },
    { t: 5, text: 'be動詞があれば be動詞が前へ。なければ do・does・did が前へ。' },
  ],
  setup(root) {
    const head = h('div', 'heading'); head.textContent = 'まとめ'; root.appendChild(head);
    const items = [
      `be動詞は「＝（〜です）」と「〜にいる・ある」。気持ち・動作は一般動詞`,
      `日本語の「です」につられない（好きです ＝ <b style="color:${BE}">like</b>）`,
      `be動詞の文は <b style="color:${BE}">be動詞</b>が前へ、一般動詞の文は <b style="color:var(--x)">do・does・did</b> が前へ`,
      `does・did が出たら、後ろの動詞は原形`,
    ].map((html, i) => {
      const el = h('div', 'box');
      el.style.left = '160px'; el.style.width = '1600px'; el.style.top = 250 + i * 150 + 'px';
      el.style.padding = '26px 44px'; el.style.fontSize = '42px'; el.style.fontWeight = '700';
      el.innerHTML = `<span style="color:var(--accent);font-weight:900;margin-right:24px">${i + 1}</span>${html}`;
      root.appendChild(el);
      return el;
    });
    return { head, items };
  },
  render({ head, items }, t, ctx) {
    fadeIn(head, t, 0);
    const step = ctx.version === 'digest' ? 0.7 : 1.3;
    items.forEach((el, i) => fadeIn(el, t, 0.6 + i * step));
  },
};

export const scenes = [
  titleScene({
    kicker: '文法 Lv4', main: 'be動詞と一般動詞', sub: '使い分けをマスターしよう',
    narration: [{ t: 1, text: '文法レベル4。be動詞と一般動詞の使い分けをマスターしよう。' }],
  }),
  hook,
  sec1, beMeanings, bePast,
  sec2, desu, mistakeLike,
  sec3, flow, hiddenDoIntroScene({ toc: '3' }), hiddenDoScene({ toc: '3' }), beQuestion, doQuestion,
  sec4, table,
  sec5, mis1, mis2, mis3, mis4,
  sec6, f1, f2, f3, f4, f5, f6,
  summary,
];
