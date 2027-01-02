// 文法 Lv18　名詞を後ろから説明する（前置詞句・分詞・関係代名詞・関係副詞）。Lv8 の関係代名詞の続き
import { BOTH, FULL, C, col, rowsScene, tableScene, swapScene, mistakeScene, summaryScene } from './lv4-common.js';
import { s, v, be, o, c, m, x, title, sec, practice, toc } from './lv10-common.js';

export const meta = { code: 'Lv18', title: '名詞を後ろから説明する　分詞・関係代名詞・関係副詞', toc: toc('説明は後ろから', '分詞', '関係代名詞', '関係副詞', '練習', 'まとめ') };

const flip = swapScene({
  id: 'flip', toc: '1', heading: '日本語は前から、英語は後ろから',
  items: [
    { a: { jp: '机の上の', en: 'on the desk', role: 'x', label: '説明' }, b: { jp: '本', en: 'the book', role: 'o', label: '名詞' }, say: ['「机の上の本」。日本語は、説明が前にきます。', '英語は、先に <em>the book</em>。説明は後ろ。<em>the book on the desk</em>。'] },
    { a: { jp: '公園で走っている', en: 'running in the park', role: 'x', label: '説明' }, b: { jp: '男の子', en: 'the boy', role: 'o', label: '名詞' }, say: ['「公園で走っている男の子」。<em>the boy running in the park</em>。'] },
    { a: { jp: '私が昨日買った', en: 'that I bought yesterday', role: 'x', label: '説明' }, b: { jp: '本', en: 'the book', role: 'o', label: '名詞' }, say: ['「私が昨日買った本」。<em>the book that I bought yesterday</em>。'] },
  ],
  outro: '形はちがっても、全部「<em>名詞 ＋ 後ろから説明</em>」。まとめて整理しましょう。',
});
const sec2 = sec(2, '分詞', '〜している / 〜された', '動詞の ing 形と過去分詞で、名詞を説明します。');
const oneWord = rowsScene({
  id: 'one-word', toc: '2', heading: '1語なら前、2語以上なら後ろ',
  rows: [
    { tag: '1語', chunks: [x('the [running]', '説明'), o('boy', '名詞')], mark: 1, jp: '走っている男の子', say: '説明が1語だけなら、名詞の<em>前</em>。<em>the running boy</em>。' },
    { tag: '2語以上', color: C.x, chunks: [o('the boy', '名詞'), x('[running] in the park', '説明')], mark: 1, jp: '公園で走っている男の子', say: '「公園で」がついて2語以上になったら、名詞の<em>後ろ</em>へ。' },
  ],
});
const ingEd = rowsScene({
  id: 'ing-ed', toc: '2', heading: 'する側？ される側？',
  rows: [
    { tag: 'している', color: C.s, chunks: [s('The girl', '名詞'), x('[playing] the piano', '説明'), be('is'), c('Emi.')], mark: 1, jp: 'ピアノをひいている女の子はエミです。', note: '女の子がひく', say: '女の子は、ピアノを「ひく」側。<em>〜している</em>なら <em>ing 形</em>。' },
    { tag: 'された', color: C.v, chunks: [s('This'), be('is'), c('a picture', '名詞'), x('[painted] by Picasso.', '説明')], mark: 1, jp: 'これはピカソによって描かれた絵です。', note: '絵は描かれる', say: '絵は、「描かれる」側。<em>〜された</em>なら<em>過去分詞</em>。Lv3-4 の受動態と同じ考え方です。' },
  ],
  outro: '名詞と動詞の関係を考えるのがコツです。',
});
const badIng = mistakeScene({
  id: 'mistake-ing', toc: '2', bad: 'a language <span class="bad">speaking</span> in Canada', badJp: '「カナダで話されている言語」と言いたい', good: `a language ${col('x', 'spoken')} in Canada`, goodJp: '「カナダで話されている言語」',
  say: ['「話されて<em>いる</em>」だから ing？　<em>a language speaking in Canada</em>', '言語は、自分では話しません。人に「話される」側です。', 'だから過去分詞。<em>a language spoken in Canada</em>'],
});
const sec3 = sec(3, '関係代名詞', 'who / which / that', '文で名詞を説明するのが、関係代名詞です。');
const two = rowsScene({
  id: 'two', toc: '3', heading: '関係代名詞は、2つの型で整理',
  rows: [
    { tag: '主語の代わり', color: C.s, chunks: [s('I'), v('have'), o('a friend', '名詞'), x('[who]', '主語の代わり'), v('speaks'), o('Chinese.')], mark: 1, jp: '私には中国語を話す友だちがいます。', say: 'Lv8 の復習。<em>who</em> が主語の代わり。すぐ後ろは<em>動詞</em>です。この who は省略できません。' },
    { tag: '目的語の代わり', color: C.o, chunks: [s('This'), be('is'), c('the bag', '名詞'), x('[that]', '目的語の代わり'), s('I'), v('bought.')], mark: 1, jp: 'これは私が買ったかばんです。', say: '今度は <em>that</em> が目的語の代わり。すぐ後ろは<em>主語 ＋ 動詞</em>。この that は省略できます。' },
  ],
  outro: '省略できるかどうかは、すぐ後ろを見ればわかります。主語 ＋ 動詞なら、省略OK。',
});
const table = tableScene({
  id: 'rel-table', toc: '3', heading: '関係代名詞の表', widths: [400, 400, 440, 360], colors: ['var(--sub)', C.s, C.o, C.x], size: 42, cols: ['説明する名詞', '後ろが動詞', '後ろが主語＋動詞', '持ち主'], height: 400,
  rows: [['人', 'who / that', 'that / 省略', 'whose'], ['物・動物', 'which / that', 'which / that / 省略', 'whose']],
  say: ['人を説明するとき。後ろが動詞なら <em>who</em>、後ろが主語＋動詞なら that か省略が多いです。', '物や動物なら <em>which</em> か that。持ち主を表す <em>whose</em> は、高校で本格的に学びます。'],
});
const badIt = mistakeScene({
  id: 'mistake-it', toc: '3', versions: BOTH, bad: 'This is the cake that I made <span class="bad">it</span>.', badJp: '「これは私が作ったケーキです」と言いたい', good: `This is the cake ${col('x', 'that I made')}.`, goodJp: '「これは私が作ったケーキです。」',
  say: ['よくあるまちがい。<em>This is the cake that I made it.</em>', 'that が it の代わりをしています。it を入れると、同じものが2回出てきます。', '<em>This is the cake that I made.</em>　that を省略して the cake I made でもOK。'],
});
const same = rowsScene({
  id: 'same', toc: '3', versions: FULL, heading: '分詞との関係',
  rows: [
    { tag: '関係代名詞', chunks: [o('the boy', '名詞'), x('who is running', '説明の節'), m('over there', '場所')], jp: 'あそこで走っている男の子', say: '<em>the boy who is running over there</em>' },
    { tag: '分詞', color: C.x, chunks: [o('the boy', '名詞'), x('running', '分詞'), m('over there', '場所')], jp: 'あそこで走っている男の子', say: 'who is をとると、分詞の形になります。意味は同じ。短く言えます。' },
  ],
});
const sec4 = sec(4, '関係副詞', 'where / when / why / how', '場所や時を説明する、関係副詞です。高校で学ぶ内容の、先取りです。');
const where = rowsScene({
  id: 'where', toc: '4', heading: '「そこで」の代わりをする where',
  rows: [
    { tag: '文1', chunks: [s('This'), be('is'), c('the town.')], jp: 'これがその町です。', say: '<em>This is the town.</em>「これがその町です。」' },
    { tag: '文2', chunks: [s('I'), be('was'), c('born'), m('[there].', 'そこで')], mark: 1, jp: '私はそこで生まれました。', say: '<em>I was born there.</em>「私はそこで生まれました。」' },
    { tag: 'まとめる', color: C.x, chunks: [s('This'), be('is'), c('the town', '名詞'), x('[where] I was born.', '説明の節')], mark: 1, jp: 'ここが、私が生まれた町です。', say: 'there を <em>where</em> に変えて、町のすぐ後ろへ。<em>This is the town where I was born.</em>' },
  ],
  outro: '副詞（there）の代わりをするから、<em>関係副詞</em>といいます。',
});
const adverbs = tableScene({
  id: 'adverbs', toc: '4', heading: '関係副詞は4つ', widths: [300, 480, 860], colors: [C.x, 'var(--sub)', 'var(--ink)'], size: 42, cols: ['関係副詞', '説明する名詞', '例'],
  rows: [['where', '場所（place など）', 'the park where we met'], ['when', '時（day など）', 'the day when we met'], ['why', '理由（the reason）', 'the reason why I came'], ['how', '名詞はつけない', 'This is how I study.']],
  say: ['場所には <em>where</em>。「私たちが出会った公園」。', '時には <em>when</em>。「私たちが出会った日」。', '理由には <em>why</em>。「私が来た理由」。', '<em>how</em> は「〜する方法」。This is how I study.「これが私の勉強方法です。」the way とはいっしょに使いません。'],
});
const whichWhere = rowsScene({
  id: 'which-where', toc: '4', heading: 'which と where の見分け方',
  rows: [
    { tag: 'which', color: C.o, chunks: [c('the town', '名詞'), x('[which]', '関係代名詞'), s('I'), v('visited')], mark: 1, jp: '私が訪れた町', note: '何を？ が足りない', say: '<em>visited</em> の後ろに「何を」が足りません。名詞が足りないときは、関係<em>代名詞</em>。' },
    { tag: 'where', color: C.x, chunks: [c('the town', '名詞'), x('[where]', '関係副詞'), s('I'), v('live')], mark: 1, jp: '私が住んでいる町', note: '足りない名詞はない', say: '<em>I live</em> は、これだけで文になっています。足りないのは「そこに」だけ。だから関係<em>副詞</em>。' },
  ],
  outro: '場所だからいつも where、ではありません。後ろの文に、名詞が足りないかを見ましょう。',
});
const P = practice(5, '名詞と、後ろの説明を見よう', [
  ['本を読んでいる男の人は私の父です。', [s('The man', '名詞'), x('reading a book', '説明'), be('is'), c('my father.')], 1, ['read a book', 'reading a book', 'is reading a book'], '男の人は「読む」側なので <em>ing 形</em>。動詞は後ろの is です。'],
  ['これは日本で作られた車です。', [s('This'), be('is'), c('a car', '名詞'), x('made in Japan.', '説明')], 3, ['making in Japan.', 'made in Japan.', 'makes in Japan.'], '車は「作られる」側なので<em>過去分詞</em> made。'],
  ['私には東京で働いている姉がいます。', [s('I'), v('have'), o('a sister', '名詞'), x('who', '関係代名詞'), v('works'), m('in Tokyo.', '場所')], 3, ['who', 'which', 'she'], '人を説明していて、後ろが動詞なので <em>who</em>。'],
  ['これは私がとった写真です。', [s('This'), be('is'), c('the picture', '名詞'), x('I took.', '説明の節')], 3, ['I took it.', 'I took.', 'took I.'], 'that が省略された形。<em>it はいりません</em>。'],
  ['ここは私たちが初めて会った場所です。', [s('This'), be('is'), c('the place', '名詞'), x('where', '関係副詞'), s('we'), v('first met.')], 3, ['which', 'where', 'who'], 'we first met「そこで初めて会った」。「そこで」の代わりなので <em>where</em>。'],
  ['私はあなたが来た日を覚えています。', [s('I'), v('remember'), o('the day', '名詞'), x('when', '関係副詞'), s('you'), v('came.')], 3, ['where', 'which', 'when'], '「時」を説明していて、「その日に」の代わりなので <em>when</em>。'],
]);
const map = tableScene({
  id: 'map', toc: '6', heading: '後ろから説明する方法', widths: [420, 440, 820], colors: ['var(--sub)', C.x, 'var(--ink)'], size: 40, cols: ['方法', '目印', '例'],
  rows: [['前置詞句', 'on / in / with', 'the book on the desk'], ['不定詞', 'to ＋ 原形', 'something to drink'], ['分詞', '〜ing / 過去分詞', 'the boy running in the park'], ['関係代名詞', 'who / which / that', 'a friend who speaks Chinese'], ['関係副詞', 'where / when / why', 'the town where I was born']],
  say: ['名詞を後ろから説明する方法を、整理します。Lv6 の前置詞句。', 'Lv12 の不定詞。「飲むための何か」。', '分詞。「している」なら ing、「された」なら過去分詞。', '関係代名詞。名詞の代わりをしながら、つなぎます。', '関係副詞。「そこで」「その時に」の代わりをしながら、つなぎます。'],
});
const summary = summaryScene({
  toc: '6', items: ['英語の長い説明は、名詞の<b>後ろ</b>から', `分詞：する側なら ${col('s', '〜ing')}、される側なら ${col('v', '過去分詞')}`, `${col('x', 'who / which / that')}：後ろが「主語 ＋ 動詞」なら省略できる`, `${col('x', 'where / when')}：「そこで」「その時に」の代わり`, `後ろの文に名詞が足りない → 代名詞。足りている → 副詞`],
  say: ['まとめ。まず名詞を言ってから、後ろでくわしくする。この順番に慣れましょう。', 'I have a friend who 〜. で、友だちを紹介してみよう！'],
});
export const scenes = [title(18, '名詞を後ろから説明する', '分詞・関係代名詞・関係副詞', '文法レベル18。名詞を後ろから説明する方法を、まとめて整理します。'), flip, sec2, oneWord, ingEd, badIng, sec3, two, table, badIt, same, sec4, where, adverbs, whichWhere, ...P, map, summary];
