// 文法 Lv8　主節と従属節
import { titleScene, sectionScene, fillBlankScene } from '../engine/scenes.js';
import { FULL, C, col, rowsScene, swapScene, clauseScene, tableScene, mistakeScene, summaryScene } from './lv4-common.js';

export const meta = {
  code: 'Lv8', title: '主節と従属節　文の中に、もう1つの文',
  toc: [
    { key: '1', label: '節とは' }, { key: '2', label: 'when / if / because' }, { key: '3', label: 'that ＋ 文' },
    { key: '4', label: '名詞を説明する節' }, { key: '5', label: '練習' }, { key: '6', label: 'まとめ' },
  ],
};
const v = (en, label = '述部', o = {}) => ({ en, role: 'v', label, ...o });
const s = (en, o = {}) => ({ en, role: 's', ...o });
const x = (en, label = '接続詞', o = {}) => ({ en, role: 'x', label, ...o });
const o = (en, k = {}) => ({ en, role: 'o', ...k });
const c = (en, k = {}) => ({ en, role: 'c', ...k });

const clause = rowsScene({
  id: 'clause', toc: '1', heading: '「句」と「節」のちがい',
  rows: [
    { tag: '句', chunks: [x('after', '前置詞'), { en: 'dinner', role: 'm', label: '名詞' }], jp: '夕食の後に', note: '主語・述部がない', say: 'Lv6 の <em>after dinner</em>「夕食の後に」。主語も述部もないまとまりが<em>句</em>。' },
    { tag: '節', color: C.x, chunks: [x('after'), s('I'), v('eat'), o('dinner')], jp: '私が夕食を食べた後に', note: '主語・述部がある', say: '<em>after I eat dinner</em>「私が夕食を食べた後に」。主語と述部があるまとまりが<em>節</em>です。' },
  ],
  outro: '節は、いわば「<em>文の中の、小さな文</em>」です。',
});
const mainSub = clauseScene({
  id: 'main-sub', toc: '1', heading: '主節と従属節',
  main: { chunks: [s('I'), v('was', 'be動詞'), c('happy')] },
  sub: { chunks: [x('because'), s('we'), v('won'), o('the game.')] },
  jp: ['試合に勝ったので、私はうれしかったです。'],
  say: ['節が2つある文を見てみましょう。', '<em>I was happy</em>「私はうれしかった」。いちばん言いたいこと。これが<em>主節</em>です。', '<em>because we won the game</em>「試合に勝ったので」。理由をそえています。これが<em>従属節</em>。', 'because のような<em>接続詞</em>が先頭につくのが、従属節の目印です。'],
});

const sec2 = sectionScene({ id: 'sec2', toc: '2', no: 2, title: 'when / if / because', sub: '時・条件・理由をそえる', narration: [{ t: 0.5, text: '時・条件・理由をそえる従属節です。' }] });
const conj = tableScene({
  id: 'conj', toc: '2', heading: 'よく使う接続詞', widths: [300, 420, 900], colors: [C.x, 'var(--sub)', 'var(--ink)'], size: 42, cols: ['接続詞', '意味', '例'],
  rows: [['when', '〜するとき', 'when I was a child'], ['if', 'もし〜なら', 'if you are free'], ['because', '〜なので', 'because it was raining'], ['before / after', '〜する前に / 後に', 'before you go to bed']],
  say: ['<em>when</em>「〜するとき」。when I was a child「私が子どものとき」。', '<em>if</em>「もし〜なら」。if you are free「もしあなたがひまなら」。', '<em>because</em>「〜なので」。because it was raining「雨が降っていたので」。', '<em>before</em> と <em>after</em>。前置詞だけでなく、接続詞としても使えます。'],
});
const swap = clauseScene({
  id: 'swap', toc: '2', heading: '従属節は、前にも後ろにも置ける', swap: true,
  main: { tag: '主節', chunks: [s('I'), v('was watching'), o('TV', { en2: 'TV.' })] },
  sub: { tag: '従属節', chunks: [x('when', '接続詞', { en2: 'When' }), s('she'), v('called'), o('me.', { en2: 'me,' })] },
  jp: ['彼女が電話をくれたとき、私はテレビを見ていました。', '彼女が電話をくれたとき、私はテレビを見ていました。'],
  say: ['「彼女が電話をくれたとき、私はテレビを見ていました。」', '主節は <em>I was watching TV</em>。', '従属節は <em>when she called me</em>。', '従属節を前に出すこともできます。意味は同じ。', '前に出したら、節の終わりに<em>コンマ</em>。<em>When she called me, I was watching TV.</em>'],
});
const badIf = mistakeScene({
  id: 'mistake-if', toc: '2', versions: ['full', 'digest'], bad: `If it <span class="bad">will rain</span> tomorrow, I will stay home.`, badJp: '「もし明日雨が降ったら、家にいます」と言いたい', good: `If it ${col('v', 'rains')} tomorrow, I will stay home.`, goodJp: '「もし明日雨が降ったら、私は家にいます。」',
  say: ['明日のことだから will？　<em>If it will rain tomorrow</em> ……', '「もし〜なら」の if や「〜するとき」の when の節では、未来のことでも<em>現在形</em>を使います。', '<em>If it rains tomorrow, I will stay home.</em>　will は主節だけです。'],
});
const badBecause = mistakeScene({
  id: 'mistake-because', toc: '2', bad: `I was late. <span class="bad">Because</span> I missed the bus.`, badJp: '従属節だけで、文を終わらせている', good: `I was late ${col('x', 'because')} I missed the bus.`, goodJp: '「バスに乗りおくれたので、私は遅刻しました。」',
  say: ['作文でよくあるまちがい。<em>I was late. Because I missed the bus.</em>', '従属節は、ひとりでは文になれません。主節といっしょに使います。', 'ピリオドで切らずにつなげて、<em>I was late because I missed the bus.</em>'],
});

const sec3 = sectionScene({ id: 'sec3', toc: '3', no: 3, title: 'that ＋ 文', sub: '「〜ということ」', narration: [{ t: 0.5, text: '文をまるごと、目的語にする方法です。' }] });
const that = rowsScene({
  id: 'that', toc: '3', heading: '目的語の場所に、文が入る',
  rows: [
    { tag: '名詞', color: C.o, chunks: [s('I'), v('know'), o('Ken.')], jp: '私はケンを知っています。', say: '<em>I know Ken.</em>　know の後ろ、「何を」の場所に Ken が入っています。' },
    { tag: 'that 節', color: C.x, chunks: [s('I'), v('know'), o('[that] Ken is kind.', { label: '目的語（節）' })], mark: 1, jp: '私はケンが親切だということを知っています。', say: ['同じ場所に、文をまるごと入れます。先頭に <em>that</em>「〜ということ」。', 'この that は省略できます。<em>I know Ken is kind.</em>'] },
    { tag: '疑問詞の節', color: C.x, chunks: [s('I'), v('know'), o('[where] Ken lives.', { label: '目的語（節）' })], mark: 1, jp: '私はケンがどこに住んでいるか知っています。', say: '疑問詞でもできます。<em>where Ken lives</em>。中の語順は<em>主語 → 動詞</em>。does Ken live とはしません。' },
  ],
  outro: 'think、know、hope、say などの後ろでよく使います。',
});

const sec4 = sectionScene({ id: 'sec4', toc: '4', no: 4, title: '名詞を説明する節', sub: '関係代名詞 who / which / that', narration: [{ t: 0.5, text: '節で、名詞を説明することもできます。' }] });
const relFlip = swapScene({
  id: 'rel-flip', toc: '4', heading: '長い説明は、名詞の後ろから',
  items: [
    { a: { jp: 'カナダに住んでいる', en: 'who lives in Canada', role: 'x', label: '説明の節' }, b: { jp: '友だち', en: 'a friend', role: 'o', label: '名詞' }, say: ['「カナダに住んでいる友だち」。日本語は、説明が前。', '英語は、先に <em>a friend</em>。<em>who</em> でつないで、後ろから説明します。'] },
    { a: { jp: '私が昨日買った', en: 'that I bought yesterday', role: 'x', label: '説明の節' }, b: { jp: '本', en: 'the book', role: 'o', label: '名詞' }, say: ['「私が昨日買った本」。<em>the book that I bought yesterday</em>。この that は省略できます。'] },
  ],
  outro: 'Lv6 の <em>the book on the desk</em> と同じ。英語の長い説明は、後ろから！',
});
const relUse = rowsScene({
  id: 'rel-use', toc: '4', heading: '2つの文を、1つにまとめる',
  rows: [
    { tag: '文1', chunks: [s('I'), v('have'), o('a friend.')], jp: '私には友だちがいます。', say: '<em>I have a friend.</em>「友だちがいます。」' },
    { tag: '文2', chunks: [s('[She]'), v('lives'), { en: 'in Canada.', role: 'm' }], mark: 1, jp: '彼女はカナダに住んでいます。', say: '<em>She lives in Canada.</em>「彼女はカナダに住んでいます。」' },
    { tag: 'まとめる', color: C.x, chunks: [s('I'), v('have'), o('a friend'), x('[who] lives in Canada.', '説明の節')], mark: 1, jp: '私にはカナダに住んでいる友だちがいます。', say: ['she を <em>who</em> に変えて、つなげます。<em>I have a friend who lives in Canada.</em>'] },
  ],
});
const relTable = tableScene({
  id: 'rel-table', toc: '4', heading: '何を説明するかで使い分ける', widths: [380, 420, 860], colors: ['var(--sub)', C.x, 'var(--ink)'], size: 40, cols: ['説明する名詞', '関係代名詞', '例'], height: 480,
  rows: [['人', 'who / that', 'the boy who is playing tennis'], ['物・動物', 'which / that', 'the bus which goes to the station'], ['（後ろが主語＋動詞）', '省略できる', 'the book I bought yesterday']],
  say: ['人を説明するときは <em>who</em> か that。', '物や動物を説明するときは <em>which</em> か that。', '後ろに「主語＋動詞」が続くときは、省略できます。'],
});

const sec5 = sectionScene({ id: 'sec5', toc: '5', versions: FULL, no: 5, title: '練習問題', sub: '2つの節の関係を考えよう', narration: [{ t: 0.5, text: '練習問題。2つの節の関係を考えよう。' }] });
const cl = (en, label) => ({ en, role: 's', label });
const P = [
  { jp: '私が帰宅したとき、母は料理をしていました。', chunks: [x('When'), cl('I got home,', '従属節の中身'), cl('my mother was cooking.', '主節')], blank: 0, options: ['Because', 'When', 'If'], why: '「〜したとき」なので <em>When</em>。前に置いたのでコンマがあります。' },
  { jp: 'もし明日晴れたら、海へ行きましょう。', chunks: [x('If'), s('it'), v('is', 'be動詞'), c('sunny tomorrow,'), cl("let's go to the sea.", '主節')], blank: 2, options: ['will be', 'was', 'is'], why: 'if の節では、未来のことでも<em>現在形</em>。' },
  { jp: '私は彼が正しいと思います。', chunks: [s('I'), v('think'), x('that'), cl('he is right.', '従属節の中身')], blank: 2, options: ['that', 'when', 'who'], why: '「〜ということを思う」。目的語の文をみちびく <em>that</em>。省略もできます。' },
  { jp: 'あなたは彼がどこにいるか知っていますか？', chunks: [x('Do', '合図'), s('you'), v('know'), o('where he is?', { label: '目的語（節）' })], blank: 3, options: ['where is he?', 'where he is?', 'he is where?'], why: '文の中に入った疑問詞の節は、<em>主語 → 動詞</em>の順。' },
  { jp: '私には京都に住んでいるおじがいます。', chunks: [s('I'), v('have'), o('an uncle'), x('who', '関係代名詞'), v('lives'), { en: 'in Kyoto.', role: 'm' }], blank: 3, options: ['which', 'who', 'he'], why: '人（an uncle）を説明するので <em>who</em>。' },
].map((p, i) => fillBlankScene({ id: `fill${i + 1}`, toc: '5', no: i + 1, ...p }));

const summary = summaryScene({
  toc: '6', items: ['節＝主語と述部があるまとまり。文の中の、小さな文', `${col('s', '主節')}が中心。${col('x', '従属節')}は、ひとりでは文になれない`, `${col('x', 'when / if / because')}：時・条件・理由をそえる`, `${col('x', 'that')} ＋ 文：「〜ということ」。目的語の場所に入る`, `${col('x', 'who / which / that')}：名詞を後ろから説明する`],
  say: ['まとめ。まず<em>主節</em>をさがすと、長い文も読めるようになります。', '主節で言いたいことを言って、従属節でくわしくする。これで長い文が作れます。'],
});
export const scenes = [
  titleScene({ kicker: '文法 Lv8', main: '主節と従属節', sub: '文の中に、もう1つの文', narration: [{ t: 1, text: '文法レベル8。長い文を作る、主節と従属節です。' }] }),
  clause, mainSub, sec2, conj, swap, badIf, badBecause, sec3, that, sec4, relFlip, relUse, relTable, sec5, ...P, summary,
];
