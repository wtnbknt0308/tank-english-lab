// 文法 Lv16　現在完了進行形。Lv3-3 進行形、Lv3-5 現在完了形の続き
import { h, seg, ease, fadeIn } from '../engine/parts.js';
import { BOTH, FULL, C, col, script, rowsScene, tableScene, textScene, mistakeScene, summaryScene, change, chg } from './lv4-common.js';
import { s, v, be, o, c, m, x, title, sec, practice, toc } from './lv10-common.js';

export const meta = { code: 'Lv16', title: '現在完了進行形　ずっと〜し続けている', toc: toc('形と意味', '現在完了形とのちがい', '疑問文と答え方', '練習', 'まとめ') };

// 時間の線。過去(左)から今(右)へ。rows: [{ tag, html, jp, from, to, color }]（from / to は 0〜1。1 が今）
const LINES = [
  { tag: '進行形', html: `It ${chg('is raining')}.`, jp: '（今）雨が降っています。', from: 0.96, to: 1.04, color: C.m },
  { tag: '完了進行形', html: `It ${chg('has been raining')} for three hours.`, jp: '3時間ずっと雨が降り続いています。', from: 0.35, to: 1, color: C.x },
];
const LS = script(['今、雨が降っています。<em>It is raining.</em>　進行形は「今」だけを見ています。', '3時間前に降り始めて、今もまだ降っています。', '「過去に始まって、<em>今も続いている動作</em>」。これを表すのが、現在完了進行形です。']);
const line = {
  id: 'line', toc: '1', versions: BOTH, duration: LS.end + 1, narration: LS.narration,
  setup(root) {
    const head = h('div', 'heading', '「今」だけ？ ずっと続いている？'); head.style.top = '110px'; head.style.fontSize = '56px'; root.appendChild(head);
    const X0 = 420, X1 = 1460;
    const rows = LINES.map((r, i) => {
      const g = h('div'); g.style.cssText = `position:absolute;left:0;top:${235 + i * 300}px;width:1920px;height:290px`;
      const a = X0 + (X1 - X0) * r.from, b = X0 + (X1 - X0) * r.to;
      g.innerHTML = `<div class="badge" style="left:70px;top:14px;background:${r.color}">${r.tag}</div>
        <div style="position:absolute;left:420px;top:4px;font-size:58px;font-weight:900;white-space:pre">${r.html}</div>
        <div style="position:absolute;left:424px;top:84px;font-size:32px;font-weight:700;color:var(--sub)">「${r.jp}」</div>
        <svg style="position:absolute;left:0;top:130px" width="1920" height="160"><path d="M${X0} 60H1640M1615 42L1642 60L1615 78" fill="none" stroke="#1d2433" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        <rect class="bar" x="${a}" y="42" width="${b - a}" height="36" rx="18" fill="${r.color}"/><path d="M${X1} 30V90" stroke="#e0483e" stroke-width="8"/></svg>
        <div style="position:absolute;left:${X1 - 60}px;top:222px;width:120px;text-align:center;font-size:32px;font-weight:900;color:#e0483e">今</div>
        ${i ? `<div style="position:absolute;left:${a - 100}px;top:222px;width:200px;text-align:center;font-size:32px;font-weight:900;color:var(--sub)">3時間前</div>` : ''}`;
      root.appendChild(g);
      return { g, bar: g.querySelector('.bar'), w: b - a, hl: [...g.querySelectorAll('.chg')] };
    });
    return { head, rows };
  },
  render({ head, rows }, t) {
    fadeIn(head, t, 0);
    rows.forEach(({ g, bar, w, hl }, i) => {
      const a = i ? LS.at[1] : 0.5; fadeIn(g, t, a);
      bar.setAttribute('width', w * ease(seg(t, a + 0.6, a + (i ? 2.6 : 1))));
      const p = ease(seg(t, i ? LS.at[2] : 1.4, (i ? LS.at[2] : 1.4) + 0.5));
      hl.forEach((e) => { e.style.background = `rgba(242,157,18,${p})`; e.style.color = p > 0.5 ? '#fff' : 'var(--ink)'; });
    });
  },
};
const make = change({
  id: 'make', toc: '1', heading: 'have been ＋ 〜ing', rows: ['進行形', 'ずっと'], jp: ['私はテニスをしています。', '私は2時間ずっとテニスをしています。'],
  chunks: [s('I'), x('am', 'be動詞', { en2: 'have been' }), v('playing', '〜ing'), o('tennis.', '目的語', { en2: 'tennis' }), m('for two hours.', 'どのくらい')],
  baseOrder: [0, 1, 2, 3], newOrder: [0, 1, 2, 3, 4], changeAlt: [1, 3], extra: [4], noteAt: 1, note: 'am → have been',
  say: ['進行形は <em>I am playing tennis.</em>', 'be動詞の過去分詞は been。だから am が <em>have been</em> に変わります。', '<em>I have been playing tennis for two hours.</em>'],
});
const has = rowsScene({
  id: 'has', toc: '1', heading: '主語が he / she / it なら has',
  rows: [
    { tag: 'have', chunks: [s('They'), x('have been'), v('dancing', '〜ing'), m('since noon.', 'いつから')], jp: '彼らは正午からずっとおどっています。', say: '<em>They have been dancing since noon.</em>　短く They\'ve been とも言います。' },
    { tag: 'has', color: C.x, chunks: [s('She'), x('[has] been'), v('sleeping', '〜ing'), m('since noon.', 'いつから')], mark: 1, jp: '彼女は正午からずっと眠っています。', say: '主語が she なら <em>has been</em>。been と -ing は変わりません。' },
  ],
});
const since = tableScene({
  id: 'since', toc: '1', heading: 'for と since', widths: [300, 480, 860], colors: [C.x, 'var(--sub)', 'var(--ink)'], size: 42, cols: ['', '後ろにくるもの', '例'], height: 400,
  rows: [['for', '時間の長さ', 'for an hour / for three days'], ['since', '始まった時', 'since this morning / since I got up']],
  say: ['<em>for</em> の後ろは、時間の<em>長さ</em>。「1時間」「3日間」。', '<em>since</em> の後ろは、<em>始まった時</em>。「今朝から」「起きてから」。文を置くこともできます。'],
});
const badAm = mistakeScene({
  id: 'mistake-am', toc: '1', versions: BOTH, bad: 'I <span class="bad">am</span> waiting for an hour.', badJp: '「1時間ずっと待っている」と言いたい', good: `I ${col('x', 'have been')} waiting for an hour.`, goodJp: '「私は1時間ずっと待っています。」',
  say: ['よくあるまちがい。<em>I am waiting for an hour.</em>', '日本語はどちらも「待っている」。でも「1時間前から今まで」なら、現在完了進行形です。', '<em>I have been waiting for an hour.</em>'],
});
const sec2 = sec(2, '現在完了形とのちがい', '動作か、状態か', '現在完了形の「継続」とは、どうちがうのでしょう？');
const state = rowsScene({
  id: 'state', toc: '2', heading: '動作は進行形、状態は完了形',
  rows: [
    { tag: '動作', color: C.x, chunks: [s('I'), x('have been'), v('reading', '動作'), m('since noon.', 'いつから')], jp: '私は正午からずっと読書をしています。', note: '動いている', say: '読む、走る、待つなど、<em>動作</em>がずっと続くときは、現在完了<em>進行形</em>。' },
    { tag: '状態', chunks: [s('I'), x('have'), v('known', '状態'), o('him'), m('for ten years.', 'どのくらい')], jp: '私は10年間ずっと彼を知っています。', note: '動きがない', say: 'know、like、want、be など、<em>状態</em>を表す動詞は進行形にしません。現在完了形を使います。' },
  ],
  outro: 'live、study、work などは、どちらの形でもよく使います。',
});
const finish = rowsScene({
  id: 'finish', toc: '2', versions: FULL, heading: '終わった？ まだ続いている？',
  rows: [
    { tag: '完了形', chunks: [s('I'), x('have'), v('read'), o('the book.')], jp: '私はその本を読み終えました。', note: '読み終えた', say: '<em>I have read the book.</em>　この read は過去分詞で「レッド」。もう読み終わっています。' },
    { tag: '完了進行形', color: C.x, chunks: [s('I'), x('have been'), v('reading'), o('the book.')], jp: '私はその本をずっと読んでいます。', note: 'まだ途中', say: '<em>I have been reading the book.</em>　こちらは、読み続けているところです。' },
  ],
});
const three = tableScene({
  id: 'three', toc: '2', heading: '3つの形をならべると', widths: [420, 620, 620], colors: ['var(--sub)', C.v, 'var(--ink)'], size: 40, cols: ['', '形', '意味'], height: 480,
  rows: [['進行形', 'be ＋ 〜ing', '今、〜している'], ['現在完了形', 'have ＋ 過去分詞', '〜した・したことがある・ずっと〜だ'], ['現在完了進行形', 'have been ＋ 〜ing', 'ずっと〜し続けている']],
  say: ['進行形は、今の動作。', '現在完了形は、完了・経験・継続の3つ。', '現在完了進行形は、動作の継続。2つの形を合わせたものです。'],
});
const sec3 = sec(3, '疑問文と答え方', 'have だけが動く', '疑問文の作り方です。');
const q = change({
  id: 'question', toc: '3', heading: 'have / has が先頭へ', rows: ['肯定文', '疑問文'], jp: ['あなたはずっと走っています。', 'あなたはずっと走っているのですか？'],
  chunks: [s('You', '主語', { en2: 'you' }), x('have', 'have', { en2: 'Have' }), x('been', 'been'), v('running.', '〜ing', { en2: 'running?' })],
  baseOrder: [0, 1, 2, 3], newOrder: [1, 0, 2, 3], insert: 1, changeAlt: [0, 1, 3], note: 'have だけが先頭へ',
  say: ['<em>You have been running.</em>', 'Lv3-5 と同じ。<em>have だけ</em>が先頭へ移動します。been は残ります。', '<em>Have you been running?</em>　答えは Yes, I have. / No, I haven\'t.'],
});
const how = textScene({
  id: 'how', toc: '3', heading: 'どのくらい続いている？',
  rows: [
    { tag: '質問', html: `${chg('How long')} have you been waiting?`, jp: 'どのくらいの間、待っているのですか？', say: '「どのくらいの間？」は <em>How long</em>。後ろは疑問文の語順です。' },
    { tag: '答え', html: `${chg('For')} thirty minutes.`, jp: '30分間です。', say: '長さで答えるなら <em>For thirty minutes.</em>' },
    { tag: '答え', html: `${chg('Since')} two o'clock.`, jp: '2時からです。', say: "始まった時で答えるなら <em>Since two o'clock.</em>" },
  ],
});
const P = practice(4, 'いつから続いているか考えよう', [
  ['彼は3時間ずっと勉強しています。', [s('He'), x('has been'), v('studying', '〜ing'), m('for three hours.', 'どのくらい')], 1, ['is', 'has been', 'have been'], '3時間前から今まで続く動作。主語が He なので <em>has been</em>。'],
  ['今朝からずっと雪が降っています。', [s('It'), x('has been'), v('snowing', '〜ing'), m('since this morning.', 'いつから')], 3, ['for this morning.', 'in this morning.', 'since this morning.'], '「今朝から」は始まった時なので <em>since</em>。'],
  ['私は子どものころからずっと彼女を知っています。', [s('I'), v('have known'), o('her'), m('since I was a child.', 'いつから')], 1, ['have known', 'have been knowing', 'am knowing'], 'know は状態を表す動詞。進行形にせず <em>have known</em>。'],
  ['あなたはどのくらいピアノを練習しているのですか？', [x('How long', 'どのくらい'), x('have', 'have'), s('you'), v('been practicing', '述部'), o('the piano?')], 0, ['How many', 'How long', 'How often'], '「どのくらいの間」は <em>How long</em>。'],
  ['彼らは2時からずっと話しています。', [s('They'), x('have been'), v('talking', '〜ing'), m("since two o'clock.", 'いつから')], 2, ['talk', 'talked', 'talking'], 'have been の後ろは <em>〜ing</em>。'],
]);
const summary = summaryScene({
  toc: '5', items: [`${col('x', 'have / has been ＋ 〜ing')}：ずっと〜し続けている`, '過去に始まって、今も続いている<b>動作</b>に使う', 'know / like / want などの<b>状態</b>は、現在完了形で', `${col('x', 'for')} ＋ 長さ、${col('x', 'since')} ＋ 始まった時`, `「どのくらい？」は ${col('x', 'How long 〜?')}`],
  say: ['まとめ。「いつから、ずっと？」と考えるのがポイントです。', '今続けていることを、I have been 〜ing for ... で言ってみよう！'],
});
export const scenes = [title(16, '現在完了進行形', 'ずっと〜し続けている', '文法レベル16。現在完了進行形です。'), line, make, has, since, badAm, sec2, state, finish, three, sec3, q, how, ...P, summary];
