// 文法 Lv15　比較
import { BOTH, FULL, C, col, rowsScene, tableScene, textScene, pictureScene, mistakeScene, summaryScene, change, chg } from './lv4-common.js';
import { s, v, be, o, c, m, x, title, sec, practice, toc } from './lv10-common.js';

export const meta = { code: 'Lv15', title: '比較　くらべて伝える', toc: toc('2つをくらべる', 'いちばん', '同じくらい', '形の作り方', '練習', 'まとめ') };

const man = (cx, hgt, color) => { const t = 188 - hgt; return `<g fill="${color}" stroke="#1d2433" stroke-width="4"><circle cx="${cx}" cy="${t + 17}" r="17"/><path d="M${cx - 20} ${t + 58}a20 20 0 0 1 40 0V188H${cx - 20}Z"/></g>`; };
const floor = '<path d="M15 190H225" stroke="#1d2433" stroke-width="5" stroke-linecap="round"/>';
const hook = pictureScene({
  id: 'hook', toc: '1', heading: 'くらべると、形が変わる',
  items: [
    { svg: man(120, 120, C.s) + floor, word: 'tall', jp: '背が高い', say: '1人だけを見て「背が高い」。これは、そのままの形 <em>tall</em>。' },
    { svg: man(80, 105, C.m) + man(160, 145, C.s) + floor, word: 'taller', jp: 'もっと高い<br>（2人で）', say: '2人をくらべて「より高い」なら <em>taller</em>。これを<em>比較級</em>といいます。' },
    { svg: man(50, 105, C.m) + man(120, 168, C.s) + man(190, 130, C.m) + floor, word: 'the tallest', jp: 'いちばん高い<br>（3人以上で）', say: '3人以上の中で「いちばん高い」なら <em>the tallest</em>。これが<em>最上級</em>です。' },
  ],
});
const er = change({
  id: 'er', toc: '1', heading: '比較級 ＋ than', rows: ['もとの文', '比較級'], jp: ['ケンは背が高いです。', 'ケンはトムより背が高いです。'],
  chunks: [s('Ken'), be('is'), c('tall.', '補語', { en2: 'taller' }), m('than Tom.', '〜より')],
  baseOrder: [0, 1, 2], newOrder: [0, 1, 2, 3], changeAlt: [2], extra: [3], noteAt: 2, note: '-er ＋ than',
  say: ['<em>Ken is tall.</em>「ケンは背が高い。」', 'tall に <em>-er</em> をつけて、くらべる相手を <em>than</em>「〜より」でそえます。', '<em>Ken is taller than Tom.</em>「ケンはトムより背が高い。」'],
});
const more = rowsScene({
  id: 'more', toc: '1', heading: '長い語には more',
  rows: [
    { tag: '短い語', chunks: [s('This bag'), be('is'), c('small[er]'), m('than that one.', '〜より')], mark: 1, jp: 'このかばんはあれより小さいです。', say: '短い語には <em>-er</em>。smaller than。' },
    { tag: '長い語', color: C.x, chunks: [s('This book'), be('is'), c('[more] interesting'), m('than that one.', '〜より')], mark: 1, jp: 'この本はあれよりおもしろいです。', say: 'interesting のような長い語は、形を変えずに、前に <em>more</em> を置きます。' },
  ],
  outro: 'that one の one は、bag や book のくり返しをさけるための言葉です。',
});
const badMore = mistakeScene({
  id: 'mistake-more', toc: '1', versions: BOTH, bad: 'He is <span class="bad">more</span> taller than me.', badJp: '「彼は私より背が高い」と言いたい', good: `He is ${col('c', 'taller')} than me.`, goodJp: '「彼は私より背が高いです。」',
  say: ['よくあるまちがい。<em>He is more taller than me.</em>', '-er と more、両方つけてしまいました。使うのは<em>どちらか1つ</em>だけです。', '<em>He is taller than me.</em>'],
});
const sec2 = sec(2, 'いちばん', 'the ＋ 最上級', '「いちばん〜」という言い方です。');
const est = rowsScene({
  id: 'est', toc: '2', heading: 'the -est / the most',
  rows: [
    { tag: '-est', chunks: [s('Ken'), be('is'), c('[the] tall[est]'), m('in his class.', 'どの中で')], mark: 1, jp: 'ケンはクラスでいちばん背が高いです。', say: '短い語には <em>-est</em>。いちばんは1つに決まるので、<em>the</em> をつけます。' },
    { tag: 'most', color: C.x, chunks: [s('This'), be('is'), c('[the most] popular song'), m('of the five.', 'どの中で')], mark: 1, jp: 'これは5曲の中でいちばん人気のある歌です。', say: '長い語には <em>the most</em>。後ろに名詞を置くこともできます。' },
  ],
});
const inOf = tableScene({
  id: 'in-of', toc: '2', heading: '「〜の中で」は in と of', widths: [240, 620, 760], colors: [C.x, 'var(--sub)', 'var(--ink)'], size: 42, cols: ['', 'どんなとき？', '例'], height: 400,
  rows: [['in', '場所・グループ', 'in Japan / in my family'], ['of', '数・all・同じなかま', 'of the three / of all']],
  say: ['場所やグループの中なら <em>in</em>。in Japan「日本で」、in my family「家族で」。', '数や all の前は <em>of</em>。of the three「3つの中で」、of all「すべての中で」。'],
});
const sec3 = sec(3, '同じくらい', 'as 〜 as', '「同じくらい〜」という言い方です。');
const as = rowsScene({
  id: 'as', toc: '3', heading: 'as ＋ そのままの形 ＋ as',
  rows: [
    { tag: '同じ', chunks: [s('I'), be('am'), c('[as] tall [as]'), m('my mother.', 'くらべる相手')], mark: 1, jp: '私は母と同じくらいの背の高さです。', note: '私 ＝ 母', say: '<em>as tall as</em> で「同じくらいの高さ」。2つの as の間は、<em>そのままの形</em>。taller にはしません。' },
    { tag: '否定文', color: C.x, chunks: [s('I'), be('am not'), c('[as] tall [as]'), m('my father.', 'くらべる相手')], mark: 1, jp: '私は父ほど背が高くありません。', note: '私 ＜ 父', say: '否定文は注意。「同じではない」ではなく、「父<em>ほど</em>高くない」。つまり、父のほうが高い。' },
  ],
  outro: '<em>I am not as tall as my father.</em>　これは My father is taller than me. と同じ内容です。',
});
const sec4 = sec(4, '形の作り方', '-er / -est / more / most', '比較級と最上級の作り方を、整理します。');
const forms = tableScene({
  id: 'forms', toc: '4', heading: '比較級・最上級の作り方', widths: [460, 340, 420, 420], colors: ['var(--sub)', 'var(--ink)', C.s, C.v], size: 40, cols: ['', 'もとの形', '比較級', '最上級'],
  rows: [['そのまま er / est', 'tall', 'taller', 'tallest'], ['e で終わる：r / st', 'large', 'larger', 'largest'], ['y → ier / iest', 'easy', 'easier', 'easiest'], ['最後の文字を重ねる', 'big', 'bigger', 'biggest'], ['長い語', 'popular', 'more popular', 'most popular']],
  say: ['ふつうは、<em>-er</em> と <em>-est</em>。', 'e で終わる語は、r と st だけ。', '子音字 ＋ y で終わる語は、y を i に変えます。<em>easier</em>。', 'big や hot は、最後の文字を重ねます。<em>bigger</em>。', '長い語は <em>more</em> と <em>most</em>。famous、difficult、beautiful なども同じです。'],
});
const irregular = tableScene({
  id: 'irregular', toc: '4', heading: '形がすっかり変わる語', widths: [460, 420, 420], colors: ['var(--ink)', C.s, C.v], size: 46, cols: ['もとの形', '比較級', '最上級'], height: 480,
  rows: [['good / well', 'better', 'best'], ['many / much', 'more', 'most'], ['bad', 'worse', 'worst']],
  say: ['good「よい」と well「上手に」は、<em>better - best</em>。', 'many と much は、<em>more - most</em>。', 'bad「悪い」は、<em>worse - worst</em>。よく使うので、そのまま覚えましょう。'],
});
const like = rowsScene({
  id: 'like', toc: '4', heading: '動作をくらべる・好みを言う',
  rows: [
    { tag: '動作', chunks: [s('She'), v('runs'), m('[faster]', '副詞'), m('than me.', '〜より')], mark: 1, jp: '彼女は私より速く走ります。', say: '副詞もくらべられます。<em>She runs faster than me.</em>' },
    { tag: '好み', color: C.x, chunks: [s('I'), v('like'), o('dogs'), m('[better]', '副詞'), m('than cats.', '〜より')], mark: 1, jp: '私はねこより犬のほうが好きです。', say: '「BよりAが好き」は <em>like A better than B</em>。' },
    { tag: '一番好き', color: C.x, chunks: [s('I'), v('like'), o('summer'), m('[the best]', '副詞'), m('of all seasons.', 'どの中で')], mark: 1, jp: '私はすべての季節の中で夏がいちばん好きです。', say: '「いちばん好き」は <em>like A the best</em>。' },
  ],
});
const ask = textScene({
  id: 'ask', toc: '4', versions: FULL, heading: 'どちらが？ いちばんは？',
  rows: [
    { tag: '2つ', html: `${chg('Which is larger')}, Canada or Australia?`, jp: 'カナダとオーストラリアでは、どちらが大きいですか？', say: '2つをくらべる質問。<em>Which is larger, A or B?</em>' },
    { tag: '答え', html: 'Canada is.', jp: 'カナダです。', say: '答えは短く <em>Canada is.</em>' },
    { tag: '3つ以上', html: `${chg('Who is the tallest')} in your family?`, jp: 'あなたの家族でだれがいちばん背が高いですか？', say: '「いちばん」をたずねるなら、the ＋ 最上級。人なら <em>Who</em>。' },
    { tag: '答え', html: 'My brother is.', jp: '兄です。', say: '答えは <em>My brother is.</em>' },
  ],
});
const P = practice(5, '何と何をくらべているか考えよう', [
  ['この川はあの川より長いです。', [s('This river'), be('is'), c('longer'), m('than that one.', '〜より')], 2, ['long', 'longer', 'longest'], 'than「〜より」があるので比較級 <em>longer</em>。'],
  ['富士山は日本でいちばん高い山です。', [s('Mt. Fuji'), be('is'), c('the highest'), m('mountain in Japan.', '名詞＋どの中で')], 2, ['higher', 'highest', 'the highest'], '「いちばん」は <em>the ＋ 最上級</em>。the を忘れずに。'],
  ['この問題はあの問題より難しいです。', [s('This question'), be('is'), c('more difficult'), m('than that one.', '〜より')], 2, ['difficulter', 'more difficult', 'most difficult'], 'difficult は長い語なので <em>more</em> をつけます。'],
  ['私の自転車はあなたのと同じくらい新しいです。', [s('My bike'), be('is'), c('as new as'), m('yours.', 'くらべる相手')], 2, ['as new as', 'as newer as', 'newer than'], 'as と as の間は、<em>そのままの形</em>。'],
  ['私は夏より冬のほうが好きです。', [s('I'), v('like'), o('winter'), m('better', '副詞'), m('than summer.', '〜より')], 3, ['more good', 'best', 'better'], '「BよりAが好き」は like A <em>better</em> than B。'],
  ['彼は3人の中でいちばん速く走ります。', [s('He'), v('runs'), m('the fastest', '副詞'), m('of the three.', 'どの中で')], 3, ['in the three.', 'of the three.', 'than the three.'], '数の前は <em>of</em>。in は場所やグループに使います。'],
]);
const summary = summaryScene({
  toc: '6', items: [`2つをくらべる：${col('s', '-er / more')} ＋ than`, `3つ以上でいちばん：${col('v', 'the -est / the most')} ＋ in / of`, `同じくらい：${col('c', 'as 〜 as')}（間はそのままの形）`, `not as 〜 as ＝「…ほど〜ない」`, `特別な形：good - better - best`],
  say: ['まとめ。いくつのものを、くらべているか。まずそこを考えましょう。', '好きな食べ物や季節をくらべて、I like A better than B. と言ってみよう！'],
});
export const scenes = [title(15, '比較', 'くらべて伝える', '文法レベル15。ものをくらべる言い方です。'), hook, er, more, badMore, sec2, est, inOf, sec3, as, sec4, forms, irregular, like, ask, ...P, summary];
