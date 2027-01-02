// 文法 Lv17　文の中に入る文（間接疑問文、tell 人 that）。Lv8 の that 節の続き
import { BOTH, FULL, C, col, rowsScene, tableScene, textScene, mistakeScene, summaryScene, chg } from './lv4-common.js';
import { s, v, be, o, c, m, x, title, sec, practice, toc } from './lv10-common.js';

export const meta = { code: 'Lv17', title: '文の中に入る文　間接疑問文 と tell 人 that', toc: toc('疑問文を中に入れる', '語順のルール', '人 ＋ that 〜', '練習', 'まとめ') };

const hook = rowsScene({
  id: 'hook', toc: '1', heading: '「何を」の場所に、疑問文を入れる',
  rows: [
    { tag: 'Lv8', chunks: [s('I'), v('know'), o('[that] he is kind.', '目的語（節）')], mark: 1, jp: '私は彼が親切だと知っています。', say: 'Lv8 の復習。know の後ろに、<em>that ＋ 文</em>をまるごと入れました。' },
    { tag: '間接疑問文', color: C.x, chunks: [s('I'), v('know'), o('[where] he lives.', '目的語（節）')], mark: 1, jp: '私は彼がどこに住んでいるか知っています。', say: '今度は、<em>疑問詞で始まる文</em>を入れます。「どこに住んでいる<em>か</em>」。これを<em>間接疑問文</em>といいます。' },
  ],
});
const sec2 = sec(2, '語順のルール', '疑問詞 ＋ 主語 ＋ 動詞', '大事なのは、中に入ったときの語順です。');
const doRow = rowsScene({
  id: 'do-row', toc: '2', heading: 'do / does は消える',
  rows: [
    { tag: '疑問文', chunks: [x('Where', '疑問詞'), x('does', '合図'), s('he'), v('live?')], jp: '彼はどこに住んでいますか？', say: 'ふつうの疑問文は <em>Where does he live?</em>' },
    { tag: '文の中', color: C.x, chunks: [s('I'), v('know'), x('where', '疑問詞'), s('he'), v('live[s].')], mark: 1, jp: '私は彼がどこに住んでいるか知っています。', say: ['文の中に入ると、もう質問ではないので、<em>does は消えて</em>ふつうの語順に戻ります。', 'does がなくなった分、動詞に <em>s</em> がもどります。過去なら did が消えて、動詞が過去形になります。'] },
  ],
});
const beRow = rowsScene({
  id: 'be-row', toc: '2', heading: 'be動詞は、後ろへもどる',
  rows: [
    { tag: '疑問文', chunks: [x('What', '疑問詞'), be('is'), s('this?')], jp: 'これは何ですか？', say: '<em>What is this?</em>　疑問文では be動詞が前に出ています。' },
    { tag: '文の中', color: C.x, chunks: [s('I'), v("don't know"), x('what', '疑問詞'), s('this'), be('[is].')], mark: 1, jp: '私はこれが何かわかりません。', say: '文の中では、be動詞は主語の後ろへもどります。<em>I don\'t know what this is.</em>' },
  ],
  outro: '助動詞も同じ。When can she come? → I know when she can come.',
});
const badDo = mistakeScene({
  id: 'mistake-do', toc: '2', versions: BOTH, bad: "I don't know where <span class=\"bad\">is she</span>.", badJp: '「彼女がどこにいるかわからない」と言いたい', good: `I don't know where ${col('s', 'she')} ${col('v', 'is')}.`, goodJp: '「私は彼女がどこにいるかわかりません。」',
  say: ['よくあるまちがい。<em>I don\'t know where is she.</em>', '疑問文の語順のまま、中に入れてしまいました。', '主語 → 動詞の順にもどして、<em>I don\'t know where she is.</em>'],
});
const who = rowsScene({
  id: 'who', toc: '2', versions: FULL, heading: '疑問詞が主語なら、そのまま',
  rows: [
    { tag: '疑問文', chunks: [s('Who', '主語（疑問詞）'), v('made'), o('this cake?')], jp: 'だれがこのケーキを作りましたか？', say: '<em>Who made this cake?</em>　この Who は主語。はじめから「主語 → 動詞」の順です。' },
    { tag: '文の中', color: C.x, chunks: [s('I'), v('know'), s('who', '主語（疑問詞）'), v('made'), o('this cake.')], jp: '私はだれがこのケーキを作ったか知っています。', say: 'だから、文の中に入っても語順は同じです。' },
  ],
});
const use = textScene({
  id: 'use', toc: '2', heading: 'ていねいにたずねる',
  rows: [
    { tag: '直接', html: 'Where is the station?', jp: '駅はどこですか？', say: '<em>Where is the station?</em>　これでも通じますが、少し直接的です。' },
    { tag: 'やわらかく', color: C.x, html: `${chg('Do you know')} where the station is?`, jp: '駅がどこにあるか知っていますか？', say: '<em>Do you know</em> をつけると、やわらかいたずね方になります。' },
    { tag: 'ていねい', color: C.x, html: `${chg('Could you tell me')} where the station is?`, jp: '駅がどこにあるか教えていただけませんか？', say: '<em>Could you tell me 〜?</em> なら、もっとていねい。中はどれも where the station is です。' },
  ],
});
const sec3 = sec(3, '人 ＋ that 〜', 'tell / show / teach', '「人に、〜ということを伝える」という文です。');
const tell = rowsScene({
  id: 'tell', toc: '3', heading: '「物」の場所に、文が入る',
  rows: [
    { tag: 'Lv14', chunks: [s('He'), v('told'), o('me', '人'), o('the story.', '物')], jp: '彼は私にその話をしてくれました。', say: 'Lv14 の「人 → 物」の文。<em>He told me the story.</em>' },
    { tag: '人 ＋ that', color: C.x, chunks: [s('He'), v('told'), o('me', '人'), o('[that] he was busy.', '〜ということ')], mark: 1, jp: '彼は私に忙しいと言いました。', say: '「物」の場所に <em>that ＋ 文</em>。「〜ということを、私に言った」。この that は省略できます。' },
    { tag: '人 ＋ 疑問詞', color: C.x, chunks: [s('He'), v('told'), o('me', '人'), o('[why] he was busy.', '〜か')], mark: 1, jp: '彼は私になぜ忙しいのか話してくれました。', say: '疑問詞の節も入ります。<em>He told me why he was busy.</em>' },
  ],
});
const badSay = mistakeScene({
  id: 'mistake-say', toc: '3', bad: 'She <span class="bad">said</span> me that she was sick.', badJp: '「彼女は私に、具合が悪いと言った」と言いたい', good: `She ${col('v', 'told')} me that she was sick.`, goodJp: '「彼女は私に、具合が悪いと言いました。」',
  say: ['<em>She said me that she was sick.</em>', 'say のすぐ後ろに「人」は置けません。「人に」を入れるなら <em>tell</em> です。', '<em>She told me that she was sick.</em>　または She said that she was sick.'],
});
const verbs = tableScene({
  id: 'verbs', toc: '3', heading: '動詞 ＋ 人 ＋ that 〜', widths: [460, 560, 740], colors: [C.x, 'var(--sub)', 'var(--ink)'], size: 40, cols: ['形', '意味', '例'], height: 480,
  rows: [['tell 人 that', '人に〜と言う', 'tell him that I am here'], ['show 人 that', '人に〜を示す', 'show us that it is safe'], ['teach 人 that', '人に〜を教える', 'taught me that life is fun']],
  say: ['<em>tell 人 that</em>「人に〜と言う、伝える」。', '<em>show 人 that</em>「人に〜ということを示す」。', '<em>teach 人 that</em>「人に〜ということを教える」。'],
});
const feel = tableScene({
  id: 'feel', toc: '3', versions: FULL, heading: '気持ち ＋ that もなかま', widths: [460, 560, 740], colors: [C.x, 'var(--sub)', 'var(--ink)'], size: 40, cols: ['形', '意味', '例'], height: 480,
  rows: [["I'm glad that", '〜でうれしい', "I'm glad that you came."], ["I'm sure that", 'きっと〜だと思う', "I'm sure that you can do it."], ["I'm afraid that", '（残念ながら）〜だと思う', "I'm afraid that I can't go."]],
  say: ['形容詞の後ろにも that の文が入ります。<em>I\'m glad that you came.</em>「来てくれてうれしい。」', '<em>I\'m sure that you can do it.</em>「きみならきっとできるよ。」', '<em>I\'m afraid that I can\'t go.</em>「残念ですが、行けません。」ことわるときに便利です。'],
});
const P = practice(4, '主語 → 動詞の順を思い出そう', [
  ['私は彼女が何を好きか知っています。', [s('I'), v('know'), o('what she likes.', '目的語（節）')], 2, ['what does she like.', 'what she likes.', 'what likes she.'], 'does は消えて、<em>主語 → 動詞</em>の順。s がもどります。'],
  ['あなたはあの人がだれか知っていますか？', [x('Do', '合図'), s('you'), v('know'), o('who that man is?', '目的語（節）')], 3, ['who is that man?', 'who that man is?', 'that man is who?'], '文の中では、be動詞は主語の<em>後ろ</em>。'],
  ['私は彼がいつ日本に来たのか知りません。', [s('I'), v("don't know"), x('when', '疑問詞'), s('he'), v('came'), m('to Japan.', '場所')], 4, ['did come', 'come', 'came'], 'did が消えるので、動詞を過去形の <em>came</em> に。'],
  ['母は私に、早く寝なさいと言いました。', [s('My mother'), v('told'), o('me', '人'), x('to go to bed early.', 'すること')], 1, ['said', 'told', 'spoke'], '後ろに「人」が来るので <em>told</em>。Lv13 の tell 人 to です。'],
  ['トムは私に、試合に勝ったと言いました。', [s('Tom'), v('told me', '述部 ＋ 人'), o('that he won the game.', '〜ということ')], 1, ['said me', 'told to me', 'told me'], 'tell 人 that。to は入らず <em>told me</em>。'],
]);
const summary = summaryScene({
  toc: '5', items: [`間接疑問文：${col('x', '疑問詞')} ＋ ${col('s', '主語')} ＋ ${col('v', '動詞')}`, 'do / does / did は消える。動詞の s や過去形がもどる', 'be動詞・助動詞は、主語の後ろへもどる', `${col('v', 'tell / show / teach')} ＋ 人 ＋ ${col('x', 'that')} 〜`, 'say のすぐ後ろに「人」は置けない'],
  say: ['まとめ。文の中に入ったら、いつも「主語 → 動詞」の順です。', 'Could you tell me where 〜 is? は、道をたずねるときに使ってみよう！'],
});
export const scenes = [title(17, '文の中に入る文', '間接疑問文 と tell 人 that', '文法レベル17。文の中に、もう1つの文を入れます。'), hook, sec2, doRow, beRow, badDo, who, use, sec3, tell, badSay, verbs, feel, ...P, summary];
