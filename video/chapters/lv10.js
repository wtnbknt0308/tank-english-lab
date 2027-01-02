// 文法 Lv10　数と There is（名詞の複数形、There is / are）
import { BOTH, FULL, C, col, rowsScene, tableScene, mistakeScene, pictureScene, summaryScene, change } from './lv4-common.js';
import { s, v, be, o, m, x, title, sec, practice, toc } from './lv10-common.js';

export const meta = { code: 'Lv10', title: '数と There is　1つ？ 2つ以上？', toc: toc('名詞の複数形', '数えられない名詞', 'There is / are', '疑問文・否定文', '練習', 'まとめ') };

const book = (x0, y0, color) => `<g transform="translate(${x0},${y0})"><rect width="96" height="34" rx="6" fill="${color}" stroke="#1d2433" stroke-width="4"/><path d="M14 10H82" stroke="#fff" stroke-width="5"/></g>`;
const desk = '<path d="M20 130H220M45 130V190M195 130V190" stroke="#1d2433" stroke-width="9" fill="none" stroke-linecap="round"/>';
const glass = `<path d="M75 40H165L153 180H87Z" fill="#fff" stroke="#1d2433" stroke-width="5"/><path d="M80 90H160L152 176H88Z" fill="#8cc3f5"/>`;

const hook = pictureScene({
  id: 'hook', toc: '1', heading: '英語は、いつも数を気にする',
  items: [
    { svg: desk + book(72, 92, C.o), word: 'a book', jp: '1冊の本', say: '日本語では、1冊でも3冊でも「本」。でも英語では、1冊なら <em>a book</em>。' },
    { svg: desk + book(72, 92, C.o) + book(66, 54, C.s) + book(76, 16, C.x), word: 'three books', jp: '3冊の本', say: '2冊以上なら、名詞の形が変わります。<em>three books</em>。この形が<em>複数形</em>です。' },
    { svg: glass, word: 'water', jp: '水<br>（数えない）', say: '水のように、1つ、2つと数えないものもあります。a も s もつけません。' },
  ],
});
const forms = tableScene({
  id: 'forms', toc: '1', heading: '複数形の作り方', widths: [560, 340, 420], colors: ['var(--sub)', 'var(--ink)', C.o], size: 42, cols: ['語の終わり', '1つ', '2つ以上'],
  rows: [['ふつうの語：s', 'dog', 'dogs'], ['s, x, ch, sh など：es', 'watch', 'watches'], ['子音字 ＋ y：y → ies', 'city', 'cities'], ['f, fe：ves', 'knife', 'knives'], ['形が変わる', 'child', 'children']],
  say: ['ふつうは、後ろに <em>s</em>。dog → dogs。', 's、x、ch、sh などで終わる語は <em>es</em>。watch → watches、box → boxes。', '子音字 ＋ y で終わる語は、y を i に変えて es。city → <em>cities</em>。', 'f や fe は ves になることが多いです。knife → <em>knives</em>。', '形が変わる語も。child → <em>children</em>、man → men、woman → women。'],
});
const sound = tableScene({
  id: 'sound', toc: '1', versions: FULL, heading: 's の発音は3つ', widths: [300, 620, 620], colors: [C.x, 'var(--ink)', 'var(--sub)'], size: 42, cols: ['音', '例', 'どんなとき？'], height: 480,
  rows: [['ス', 'books / cups', '息だけの音（k, p など）の後'], ['ズ', 'dogs / pens', '声が出る音（g, n など）の後'], ['イズ', 'buses / watches', 's や ch のような音の後']],
  say: ['s の読み方も3つあります。k や p の後は「ス」。books。', 'g や n など、声が出る音の後は「ズ」。dogs、pens。', 's や ch のような音の後は「イズ」。buses、watches。'],
});
const badLike = mistakeScene({
  id: 'mistake-like', toc: '1', versions: BOTH, bad: 'I like <span class="bad">dog</span>.', badJp: '「犬が好きです」と言いたい', good: `I like ${col('o', 'dogs')}.`, goodJp: '「私は犬が好きです。」',
  say: ['よくあるまちがい。<em>I like dog.</em>', '「犬というもの」が好き、と言うときは、1ぴきではないので複数形にします。', '<em>I like dogs.</em>'],
});

const sec2 = sec(2, '数えられない名詞', 'a も s もつけない', '数えない名詞を、整理しましょう。');
const unc = tableScene({
  id: 'unc', toc: '2', heading: '数えない名詞', widths: [420, 620, 560], colors: ['var(--sub)', C.o, 'var(--ink)'], size: 42, cols: ['どんなもの？', '例', '量の言い方'],
  height: 480,
  rows: [['液体・材料', 'water / milk / paper', 'a glass of water'], ['目に見えないもの', 'music / time / love', 'a lot of time'], ['まとめて呼ぶもの', 'homework / money', 'a little money']],
  say: ['水、牛乳、紙など。決まった形がありません。<em>a glass of water</em>「コップ1杯の水」のように、入れ物で数えます。', '音楽や時間など、目に見えないもの。', '宿題やお金は、まとめて呼ぶ言葉です。homeworks とは言いません。'],
});
const many = rowsScene({
  id: 'many', toc: '2', versions: FULL, heading: '「たくさん」の言い方',
  rows: [
    { tag: '数える', color: C.s, chunks: [s('I'), v("don't have"), o('[many] books.')], mark: 1, jp: '私は本をあまり持っていません。', say: '数える名詞には <em>many</em>。後ろは複数形です。' },
    { tag: '数えない', color: C.x, chunks: [s('I'), v("don't have"), o('[much] time.')], mark: 1, jp: '私には時間があまりありません。', say: '数えない名詞には <em>much</em>。後ろに s はつきません。' },
    { tag: 'どちらも', chunks: [s('I'), v('have'), o('[a lot of] books.')], mark: 1, jp: '私は本をたくさん持っています。', say: '<em>a lot of</em> は、どちらにも使えて便利です。some と any もどちらにも使えます。' },
  ],
});

const sec3 = sec(3, 'There is / There are', '「〜があります」「〜がいます」', '「〜があります」という言い方です。');
const make = change({
  id: 'make', toc: '3', heading: 'There is ＋ 名詞 ＋ 場所', rows: ['1つ', '2つ以上'], jp: ['机の上に本が1冊あります。', '机の上に本が2冊あります。'],
  chunks: [x('There', 'あります'), be('is', 'be動詞', { en2: 'are' }), s('a book', '主語', { en2: 'two books' }), m('on the desk.', '場所')],
  baseOrder: [0, 1, 2, 3], newOrder: [0, 1, 2, 3], changeAlt: [1, 2], noteAt: 1, note: '複数なら are',
  say: ['<em>There is a book on the desk.</em>「机の上に本が1冊あります。」', '本が2冊になると、is が <em>are</em> に変わります。<em>後ろの名詞</em>に合わせます。', '<em>There are two books on the desk.</em>'],
});
const past = tableScene({
  id: 'past', toc: '3', heading: '後ろの名詞と、いつの話かで決まる', widths: [380, 560, 620], colors: ['var(--sub)', C.v, C.v], size: 44, cols: ['', '1つ・数えない名詞', '2つ以上'], height: 400,
  rows: [['今', 'There is', 'There are'], ['過去', 'There was', 'There were']],
  say: ['今のことなら is と are。「水があります」は <em>There is some water.</em>', '過去の「〜がありました」なら、<em>was</em> と <em>were</em> です。'],
});
const badMy = mistakeScene({
  id: 'mistake-my', toc: '3', bad: '<span class="bad">There is</span> my bag on the desk.', badJp: '「私のかばんは机の上にあります」と言いたい', good: `My bag ${col('v', 'is')} on the desk.`, goodJp: '「私のかばんは机の上にあります。」',
  say: ['もう1つ。<em>There is my bag on the desk.</em>', 'There is は、相手がまだ知らないものを「ありますよ」と紹介する言い方です。my や the がつくものには、ふつう使いません。', '<em>My bag is on the desk.</em>　かばんを主語にします。'],
});

const sec4 = sec(4, '疑問文・否定文', 'be動詞が動く', '疑問文と否定文。動くのは be動詞です。');
const q = change({
  id: 'question', toc: '4', heading: 'There is の疑問文', rows: ['肯定文', '疑問文'], jp: ['この近くに駅があります。', 'この近くに駅はありますか？'],
  chunks: [x('There', 'あります', { en2: 'there' }), be('is', 'be動詞', { en2: 'Is' }), s('a station'), m('near here.', '場所', { en2: 'near here?' })],
  baseOrder: [0, 1, 2, 3], newOrder: [1, 0, 2, 3], insert: 1, changeAlt: [0, 1, 3], note: 'be動詞が先頭へ',
  say: ['<em>There is a station near here.</em>', 'Lv2 の be動詞の文と同じ。<em>be動詞</em>が先頭へ移動します。', '<em>Is there a station near here?</em>　答えは Yes, there is. / No, there isn\'t.'],
});
const neg = change({
  id: 'negative', toc: '4', heading: 'There is の否定文', rows: ['肯定文', '否定文'], jp: ['私の町には映画館がいくつかあります。', '私の町には映画館が1つもありません。'],
  chunks: [x('There', 'あります'), be('are', 'be動詞', { en2: "aren't" }), s('some theaters', '主語', { en2: 'any theaters' }), m('in my town.', '場所')],
  baseOrder: [0, 1, 2, 3], newOrder: [0, 1, 2, 3], changeAlt: [1, 2], noteAt: 2, note: 'some → any',
  say: ['<em>There are some theaters in my town.</em>', '否定文は be動詞に not。some は <em>any</em> に変えて「1つも〜ない」。', "<em>There aren't any theaters in my town.</em>"],
});
const P = practice(5, '数に注目しよう', [
  ['箱の中にりんごが3つあります。', [x('There', 'あります'), be('are'), s('three apples'), m('in the box.', '場所')], 1, ['is', 'are', 'have'], '後ろの名詞 three apples が複数なので <em>are</em>。'],
  ['彼女には子どもが2人います。', [s('She'), v('has'), o('two children.')], 2, ['two child.', 'two childs.', 'two children.'], 'child の複数形は <em>children</em>。s はつけません。'],
  ['私は水がほしいです。', [s('I'), v('want'), o('some water.')], 2, ['a water.', 'some water.', 'some waters.'], 'water は数えない名詞。a も s もつけません。'],
  ['この近くに病院はありますか？', [be('Is'), x('there', 'あります'), s('a hospital'), m('near here?', '場所')], 0, ['Is', 'Are', 'Does'], 'a hospital は1つなので <em>Is there 〜?</em>。do は使いません。'],
  ['公園にはたくさんの人がいました。', [x('There', 'あります'), be('were'), s('many people'), m('in the park.', '場所')], 1, ['are', 'was', 'were'], 'people「人々」は複数。過去なので <em>were</em>。'],
]);
const summary = summaryScene({
  toc: '6', items: ['1つなら a / an、2つ以上なら<b>複数形</b>', `複数形：books / watches / cities / knives / children`, '数えない名詞（water, homework など）は a も s もなし', `${col('x', 'There is')} ＋ 1つ、${col('x', 'There are')} ＋ 2つ以上`, '疑問文・否定文は、be動詞の文と同じ作り方'],
  say: ['まとめ。名詞を使うときは、まず「1つ？ 2つ以上？ 数えない？」と考えましょう。', 'そして There is / are は、後ろの名詞に合わせる。部屋の中にあるものを、英語で言ってみよう！'],
});
export const scenes = [title(10, '数と There is', '1つ？ 2つ以上？', '文法レベル10。名詞の複数形と、There is / are です。'), hook, forms, sound, badLike, sec2, unc, many, sec3, make, past, badMy, sec4, q, neg, ...P, summary];
