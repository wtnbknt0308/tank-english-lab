// 文法 Lv4　be動詞と一般動詞の見分け方（「です」のわな）
import { h, seg, ease, mix, fadeIn } from '../engine/parts.js';
import { titleScene, sectionScene, fillBlankScene } from '../engine/scenes.js';
import { BOTH, FULL, C, col, script, rowsScene, tableScene, mistakeScene, summaryScene, change } from './lv4-common.js';

export const meta = {
  code: 'Lv4', title: 'be動詞と一般動詞の見分け方（「です」のわな）',
  toc: [
    { key: '1', label: '「です」のわな' }, { key: '2', label: '見分け方' },
    { key: '3', label: '形の変わり方' }, { key: '4', label: '練習' }, { key: '5', label: 'まとめ' },
  ],
};
const be = (en, o = {}) => ({ en, role: 'v', label: 'be動詞', ...o });
const gv = (en, o = {}) => ({ en, role: 'v', label: '一般動詞', ...o });

const trap = rowsScene({
  id: 'trap', toc: '1', heading: 'どちらも「〜です」だけど……',
  intro: '日本語の「です」。英語では、いつも be動詞になるとはかぎりません。',
  rows: [
    { tag: 'be動詞', color: C.c, chunks: [{ en: 'I', role: 's' }, be('am'), { en: 'a student.', role: 'c' }], jp: '私は生徒です。', note: '私 ＝ 生徒', say: '「私は生徒<em>です</em>。」は <em>I am a student.</em>' },
    { tag: '一般動詞', color: C.v, chunks: [{ en: 'I', role: 's' }, gv('like'), { en: 'music.', role: 'o' }], jp: '私は音楽が好きです。', note: '私 ＝ 音楽 ではない', say: ['でも、「私は音楽が好き<em>です</em>。」は <em>I like music.</em>　am は使いません。', '「私 ＝ 音楽」ではないからです。'] },
  ],
  outro: '日本語の「です」ではなく、<em>意味</em>で見分けましょう。',
});

const sec2 = sectionScene({ id: 'sec2', toc: '2', no: 2, title: '見分け方', sub: '「＝」で結べるか？', narration: [{ t: 0.5, text: '見分けるカギは「＝（イコール）」です。' }] });

const beUses = rowsScene({
  id: 'be-uses', toc: '2', heading: 'be動詞：主語と後ろを「＝」でつなぐ',
  rows: [
    { tag: '名前・身分', color: C.c, chunks: [{ en: 'He', role: 's' }, be('is'), { en: 'my brother.', role: 'c' }], jp: '彼は私の兄です。', note: '彼 ＝ 兄', say: 'be動詞の文は3種類。1つ目は「だれ・何」。彼 ＝ 兄。' },
    { tag: '様子', color: C.c, chunks: [{ en: 'I', role: 's' }, be('am'), { en: 'hungry.', role: 'c' }], jp: '私はおなかがすいています。', note: '私 ＝ 空腹', say: '2つ目は「どんな様子か」。私 ＝ おなかがすいた状態。' },
    { tag: 'いる場所', color: C.m, chunks: [{ en: 'They', role: 's' }, be('are'), { en: 'in the gym.', role: 'm' }], jp: '彼らは体育館にいます。', note: '「いる・ある」', say: '3つ目は「どこにいるか」。このときは「いる・ある」という意味です。' },
  ],
});
const genUses = rowsScene({
  id: 'gen-uses', toc: '2', heading: '一般動詞：動き・気持ち・持っている',
  rows: [
    { tag: '動き', color: C.v, chunks: [{ en: 'We', role: 's' }, gv('play'), { en: 'soccer.', role: 'o' }], jp: '私たちはサッカーをします。', say: '一般動詞は、まず「動き」。play、run、study など。' },
    { tag: '気持ち・考え', color: C.v, chunks: [{ en: 'I', role: 's' }, gv('want'), { en: 'a new bike.', role: 'o' }], jp: '私は新しい自転車がほしいです。', say: '体が動かない「気持ち・考え」も一般動詞。like、want、know など。' },
    { tag: '持っている', color: C.v, chunks: [{ en: 'She', role: 's' }, gv('has'), { en: 'two cats.', role: 'o' }], jp: '彼女はネコを2匹飼っています。', say: '「持っている・飼っている」の have も一般動詞です。' },
  ],
});

// 言葉を2つの箱に仕分ける
const WORDS = [['busy', 'いそがしい', 0], ['run', '走る', 1], ['a teacher', '先生', 0], ['know', '知っている', 1], ['from Osaka', '大阪出身', 0], ['like', '好き', 1]];
const sortS = script(['仕分けてみましょう。「I ＿ …」に、be動詞はいるかな？', ...WORDS.map(([w, j, b]) => `<em>${w}</em>「${j}」　${b ? '動詞そのもの → be動詞はいらない' : '「私 ＝ 〜」と言える → be動詞がいる'}`)]);
const sort = {
  id: 'sort', toc: '2', versions: BOTH, duration: sortS.end + 1.5, narration: sortS.narration,
  setup(root) {
    const head = h('div', 'heading', 'どちらの箱に入る？'); head.style.top = '110px'; head.style.fontSize = '56px'; root.appendChild(head);
    const bins = [['be動詞がいる', 'I am …', C.c], ['一般動詞（そのまま）', 'I …', C.v]].map(([n, ex, c], i) => {
      const b = h('div', 'box'); b.style.cssText += `left:${130 + i * 860}px;top:400px;width:800px;height:420px;border-color:${c}`;
      b.innerHTML = `<div class="badge" style="left:30px;top:-34px;background:${c};font-size:36px">${n}</div><div style="position:absolute;right:36px;top:18px;font-size:40px;font-weight:900;color:${c}">${ex}</div>`;
      root.appendChild(b); return b;
    });
    const count = [0, 0];
    const words = WORDS.map(([w, , bin]) => {
      const e = h('div', 'box', w); e.style.cssText += `left:0;top:0;padding:0 34px;height:90px;display:flex;align-items:center;font-size:52px;font-weight:900;color:#fff;border-color:transparent;background:${bin ? C.v : C.c};white-space:nowrap`;
      root.appendChild(e); const width = e.getBoundingClientRect().width;
      return { e, x0: 960 - width / 2, x1: 130 + bin * 860 + 400 - width / 2, y1: 485 + 108 * count[bin]++ };
    });
    return { head, bins, words };
  },
  render({ head, bins, words }, t) {
    fadeIn(head, t, 0); bins.forEach((b, i) => fadeIn(b, t, 0.5 + i * 0.3));
    words.forEach(({ e, x0, x1, y1 }, i) => {
      const a = sortS.at[i + 1], p = ease(seg(t, a + 1.5, a + 2.4));
      e.style.opacity = seg(t, a, a + 0.3);
      e.style.transform = `translate(${mix(x0, x1, p)}px, ${mix(240, y1, p)}px)`;
    });
  },
};

const bad1 = mistakeScene({
  id: 'mistake-noverb', toc: '2', bad: `I <span style="text-decoration:underline wavy #e0483e 6px;text-underline-offset:12px">busy</span> today.`, badJp: '「今日はいそがしい」と言いたい', good: `I ${col('v', 'am')} busy today.`, goodJp: '「私は今日いそがしいです。」',
  say: ['よくあるまちがい。<em>I busy today.</em>', 'busy は「いそがしい」という様子の言葉。動詞ではないので、述部がありません。', '私 ＝ いそがしい、なので be動詞を入れて <em>I am busy today.</em>'],
});
const bad2 = mistakeScene({
  id: 'mistake-two', toc: '2', bad: `He <span class="bad">is</span> ${col('v', 'likes')} dogs.`, badJp: '「彼は犬が好きです」と言いたい', good: `He ${col('v', 'likes')} dogs.`, goodJp: '「彼は犬が好きです。」',
  say: ['もう1つ。<em>He is likes dogs.</em>', '「好きです」につられて is を入れると、is と likes がならんでしまいます。', 'like は一般動詞なので、is はいりません。<em>He likes dogs.</em>'],
});

const sec3 = sectionScene({ id: 'sec3', toc: '3', no: 3, title: '形の変わり方', sub: '2つをならべてくらべよう', narration: [{ t: 0.5, text: '2つの動詞の形を、ならべてくらべます。' }] });
const forms = tableScene({
  id: 'forms', toc: '3', heading: 'be動詞と一般動詞をくらべると', widths: [260, 640, 640], colors: ['var(--sub)', C.c, C.v], size: 42,
  cols: ['', 'be動詞', '一般動詞（play）'],
  rows: [
    ['現在', 'am / is / are', 'play / plays'], ['過去', 'was / were', 'played'],
    ['疑問文', 'Are you busy?', 'Do you play tennis?'], ['否定文', 'I am not busy.', "I don't play tennis."], ['過去の疑問文', 'Were you busy?', 'Did you play tennis?'],
  ],
  say: ['現在の形。be動詞は主語で am・is・are に変わります。一般動詞は、he や she のとき s がつきます。', '過去の形。am と is は <em>was</em>、are は <em>were</em>。一般動詞は <em>-ed</em> など。', '疑問文は、be動詞なら自分が前へ。一般動詞なら <em>do</em> が出てきます。', '否定文は、be動詞の後ろに not。一般動詞は <em>don\'t</em>。', '過去の疑問文は <em>Were 〜?</em> と <em>Did 〜?</em>。Did のとき、動詞は原形にもどります。'],
});
const past = change({
  id: 'be-past', toc: '3', heading: 'be動詞を過去にすると<small>現在 → 過去</small>', rows: ['現在', '過去'], jp: ['私はいそがしいです。', '私は昨日いそがしかったです。'],
  chunks: [{ en: 'I', role: 's' }, be('am', { en2: 'was' }), { en: 'busy.', en2: 'busy', role: 'c' }, { en: 'yesterday.', role: 'm' }],
  baseOrder: [0, 1, 2], newOrder: [0, 1, 2, 3], changeAlt: [1, 2], extra: [3], noteAt: 1, note: 'am → was',
  say: ['「いそがしかったです」と、過去のことを言うときは……', '変わるのは be動詞だけ。am が <em>was</em> になります。busy は変わりません。', '<em>I was busy yesterday.</em>　主語が you や they なら were です。'],
});

const sec4 = sectionScene({ id: 'sec4', toc: '4', versions: FULL, no: 4, title: '練習問題', sub: '「＝」で結べるかを考えよう', narration: [{ t: 0.5, text: '練習問題。「＝」で結べるかを考えよう。' }] });
const P = [
  { jp: '私は数学が好きです。', chunks: [{ en: 'I', role: 's' }, gv('like'), { en: 'math.', role: 'o' }], blank: 1, options: ['am', 'like', 'is'], why: '「私 ＝ 数学」ではないので、一般動詞の <em>like</em>。「です」にだまされない！' },
  { jp: '私の姉は背が高いです。', chunks: [{ en: 'My sister', role: 's' }, be('is'), { en: 'tall.', role: 'c' }], blank: 1, options: ['is', 'does', 'has'], why: '「姉 ＝ 背が高い」と言えるので be動詞。主語が1人なので <em>is</em>。' },
  { jp: 'ケンは昨日、図書館にいました。', chunks: [{ en: 'Ken', role: 's' }, be('was'), { en: 'in the library', role: 'm' }, { en: 'yesterday.', role: 'm' }], blank: 1, options: ['is', 'did', 'was'], why: '「いる」は be動詞。昨日のことなので <em>was</em>。' },
  { jp: 'あなたはつかれていますか？', chunks: [be('Are'), { en: 'you', role: 's' }, { en: 'tired?', role: 'c' }], blank: 0, options: ['Do', 'Are', 'Did'], why: 'tired は様子の言葉。「あなた ＝ つかれた状態」なので <em>Are</em>。' },
  { jp: '彼らはこの近くに住んでいますか？', chunks: [{ en: 'Do', role: 'x', label: '合図' }, { en: 'they', role: 's' }, gv('live'), { en: 'near here?', role: 'm' }], blank: 0, options: ['Are', 'Does', 'Do'], why: 'live は一般動詞。主語が they なので <em>Do</em>。' },
].map((p, i) => fillBlankScene({ id: `fill${i + 1}`, toc: '4', no: i + 1, ...p }));

const summary = summaryScene({
  toc: '5', items: [`${col('c', 'be動詞')}：主語 ＝ 後ろ（だれ・様子・いる場所）`, `${col('v', '一般動詞')}：動き・気持ち・持っている`, '「です」につられない。意味で見分ける', '疑問文：be動詞は自分が前へ、一般動詞は do が出てくる'],
  say: ['まとめ。「主語 ＝ 後ろ」と言えたら be動詞。言えなければ一般動詞。', '日本語の「です」につられず、意味で見分けましょう。'],
});
export const scenes = [
  titleScene({ kicker: '文法 Lv4', main: 'be動詞と一般動詞の見分け方', sub: '「です」のわな', narration: [{ t: 1, text: '文法レベル4。be動詞と一般動詞の見分け方です。' }] }),
  trap, sec2, beUses, genUses, sort, bad1, bad2, sec3, forms, past, sec4, ...P, summary,
];
