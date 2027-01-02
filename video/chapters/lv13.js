// 文法 Lv13　to のひろがり（how to、It is 〜 to、ask 人 to）
import { BOTH, FULL, C, col, rowsScene, tableScene, textScene, mistakeScene, summaryScene, chg } from './lv4-common.js';
import { s, v, be, o, c, m, x, title, sec, practice, toc } from './lv10-common.js';

export const meta = { code: 'Lv13', title: 'to のひろがり　how to / It is 〜 to / ask 人 to', toc: toc('疑問詞 ＋ to', 'It is 〜 to ...', '人 ＋ to', '練習', 'まとめ') };

const howto = rowsScene({
  id: 'howto', toc: '1', heading: 'how to ＋ 原形 ＝「〜のしかた」',
  rows: [
    { tag: '名詞', chunks: [s('I'), v('know'), o('this song.')], jp: '私はこの歌を知っています。', say: '<em>I know this song.</em>　know の後ろは「何を」の場所。' },
    { tag: 'how to', color: C.x, chunks: [s('I'), v('know'), o('[how to] play this song.')], mark: 1, jp: '私はこの歌のひき方を知っています。', say: '同じ場所に <em>how to play</em> を入れると「ひき方」。how to ＋ 原形で「<em>〜のしかた、〜する方法</em>」。' },
  ],
  outro: 'Lv12 の不定詞に、疑問詞がくっついた形です。',
});
const wh = tableScene({
  id: 'wh', toc: '1', heading: '疑問詞 ＋ to ＋ 原形', widths: [380, 520, 760], colors: [C.x, 'var(--sub)', 'var(--ink)'], size: 42, cols: ['形', '意味', '例'],
  rows: [['how to', '〜のしかた', 'how to use this machine'], ['what to', '何を〜すればよいか', 'what to do'], ['where to', 'どこへ〜すればよいか', 'where to go'], ['when to', 'いつ〜すればよいか', 'when to start']],
  say: ['<em>how to use this machine</em>「この機械の使い方」。', '<em>what to do</em>「何をすればよいか」。', '<em>where to go</em>「どこへ行けばよいか」。', '<em>when to start</em>「いつ始めればよいか」。どれも「〜すればよいか」の気持ちが入ります。'],
});
const whUse = textScene({
  id: 'wh-use', toc: '1', heading: 'こんな場面で使える',
  rows: [
    { tag: '困った', html: `I don't know ${chg('what to')} say.`, jp: '何と言えばよいかわかりません。', say: "<em>I don't know what to say.</em>「何と言えばよいかわかりません。」" },
    { tag: 'たずねる', html: `Do you know ${chg('how to')} cook curry?`, jp: 'カレーの作り方を知っていますか？', say: '<em>Do you know how to cook curry?</em>「カレーの作り方を知っていますか？」' },
    { tag: 'お願い', color: C.x, html: `Please tell me ${chg('where to')} buy a ticket.`, jp: 'どこで切符を買えばよいか教えてください。', say: '<em>Please tell me where to buy a ticket.</em>　旅行でも使えます。' },
  ],
});
const sec2 = sec(2, 'It is 〜 to ...', '長い主語を、後ろにまわす', '「〜することは……です」という言い方です。');
const it = rowsScene({
  id: 'it', toc: '2', heading: '英語は、長い主語が苦手',
  rows: [
    { tag: '頭が重い', chunks: [s('To read many books'), be('is'), c('important.')], jp: 'たくさんの本を読むことは大切です。', say: '「たくさんの本を読むことは大切です。」主語が長くて、頭が重い文です。' },
    { tag: 'It で始める', color: C.x, chunks: [s('It', '仮の主語'), be('is'), c('important'), s('[to] read many books.', '本当の主語')], mark: 1, jp: 'たくさんの本を読むことは大切です。', say: ['そこで、主語の場所に短い <em>It</em> を置いて、長い主語は後ろへ。', '<em>It is important to read many books.</em>　It の中身は、to から後ろ。「それは」とは訳しません。'] },
  ],
});
const itFor = rowsScene({
  id: 'it-for', toc: '2', heading: '「だれにとって」は for 人',
  rows: [
    { tag: 'for 人', chunks: [s('It', '仮の主語'), be('is'), c('easy'), m('[for me]', 'だれにとって'), s('to swim.', '本当の主語')], mark: 1, jp: '私にとって泳ぐことは簡単です。', say: '「私にとって」を入れるなら、to の前に <em>for me</em>。' },
    { tag: '疑問文', chunks: [be('Is'), s('it', '仮の主語'), c('difficult'), m('[for you]', 'だれにとって'), s('to get up early?', '本当の主語')], mark: 1, jp: 'あなたにとって早起きは難しいですか？', say: '疑問文は、いつもの be動詞の文と同じ。<em>Is it difficult for you to get up early?</em>' },
  ],
  outro: 'easy / difficult / important / fun / interesting などと、よくいっしょに使います。',
});
const badIt = mistakeScene({
  id: 'mistake-it', toc: '2', bad: 'It is fun <span class="bad">play</span> tennis.', badJp: '「テニスをするのは楽しい」と言いたい', good: `It is fun ${col('x', 'to play')} tennis.`, goodJp: '「テニスをすることは楽しいです。」',
  say: ['よくあるまちがい。<em>It is fun play tennis.</em>', 'is と play、動詞が2つそのまま入っています。', '<em>to</em> をつけて、<em>It is fun to play tennis.</em>'],
});
const sec3 = sec(3, '人 ＋ to', 'want / ask / tell ＋ 人 ＋ to', '「人に〜してほしい」という言い方です。');
const want = rowsScene({
  id: 'want', toc: '3', heading: '歌うのは、だれ？',
  rows: [
    { tag: '自分', chunks: [s('I'), v('want'), o('to sing.')], jp: '私は歌いたいです。', note: '歌うのは I', say: '<em>I want to sing.</em>「私は歌いたい」。歌うのは自分です。' },
    { tag: '相手', color: C.x, chunks: [s('I'), v('want'), o('[you]', '人'), x('to sing.', 'すること')], mark: 1, jp: '私はあなたに歌ってほしいです。', note: '歌うのは you', say: 'to の前に <em>you</em> を入れると、歌うのは you。「私はあなたに歌ってほしい」。' },
  ],
  outro: 'to のすぐ前にいる人が、その動作をする人です。',
});
const verbs = tableScene({
  id: 'verbs', toc: '3', heading: '動詞 ＋ 人 ＋ to ＋ 原形', widths: [440, 520, 740], colors: [C.x, 'var(--sub)', 'var(--ink)'], size: 40, cols: ['形', '意味', '例'], height: 480,
  rows: [['want 人 to', '人に〜してほしい', 'want her to come'], ['ask 人 to', '人に〜するように頼む', 'asked him to open the door'], ['tell 人 to', '人に〜するように言う', 'told me to study']],
  say: ['<em>want 人 to</em>「〜してほしい」。', '<em>ask 人 to</em>「〜するように頼む」。I asked him to open the door.「彼にドアを開けるように頼みました。」', '<em>tell 人 to</em>「〜するように言う」。My mother told me to study.「母は私に勉強するように言いました。」'],
  outro: '人には、me / him / her など「〜を・に」の形を使います。',
});
const bare = rowsScene({
  id: 'bare', toc: '3', versions: FULL, heading: 'to がつかない、なかま',
  rows: [
    { tag: 'let', color: C.x, chunks: [v('Let'), o('me', '人'), x('try.', '原形')], jp: '私にやらせてください。', say: '<em>let 人 ＋ 原形</em>「人に〜させてあげる」。Let me try.「やらせて。」to は入りません。' },
    { tag: 'help', color: C.x, chunks: [s('She'), v('helped'), o('me', '人'), x('carry the bag.', '原形')], jp: '彼女は私がかばんを運ぶのを手伝ってくれました。', say: '<em>help 人 ＋ 原形</em>「人が〜するのを手伝う」。help は、to をつけることもあります。' },
  ],
});
const badThat = mistakeScene({
  id: 'mistake-that', toc: '3', versions: BOTH, bad: 'I want <span class="bad">that you help</span> me.', badJp: '「手伝ってほしい」と言いたい', good: `I want ${col('x', 'you to help')} me.`, goodJp: '「私はあなたに手伝ってほしいです。」',
  say: ['<em>I want that you help me.</em> ……', 'want の後ろに、that の文は置けません。', '人 ＋ to にして、<em>I want you to help me.</em>　目上の人には、Could you help me? のほうがていねいです。'],
});
const P = practice(4, 'to の前後に注目しよう', [
  ['私はこのコンピューターの使い方を知りません。', [s('I'), v("don't know"), o('how to use'), m('this computer.', '使うもの')], 2, ['how use', 'how to use', 'how to using'], '「使い方」は <em>how to ＋ 原形</em>。'],
  ['何をすればよいか教えてください。', [v('Please tell'), o('me', '人'), o('what to do.')], 2, ['how to do.', 'what do.', 'what to do.'], '「何を〜すればよいか」は <em>what to 〜</em>。'],
  ['英語を勉強することは大切です。', [s('It', '仮の主語'), be('is'), c('important'), s('to study English.', '本当の主語')], 0, ['It', 'That', 'To'], '長い主語は後ろへ。主語の場所には <em>It</em> を置きます。'],
  ['私にとって数学を勉強することは楽しいです。', [s('It', '仮の主語'), be('is'), c('fun'), m('for me', 'だれにとって'), s('to study math.', '本当の主語')], 3, ['to me', 'for me', 'for I'], '「〜にとって」は <em>for 人</em>。for の後ろは me の形です。'],
  ['私は彼に来てほしいです。', [s('I'), v('want'), o('him', '人'), x('to come.', 'すること')], 2, ['he', 'his', 'him'], '動詞の後ろの人は <em>him</em>。来るのは彼なので、to の前に置きます。'],
  ['先生は私たちに静かにするように言いました。', [s('Our teacher'), v('told'), o('us', '人'), x('to be quiet.', 'すること')], 3, ['be quiet.', 'to be quiet.', 'quiet.'], 'tell 人 <em>to ＋ 原形</em>。quiet は形容詞なので be が必要です。'],
]);
const summary = summaryScene({
  toc: '5', items: [`${col('x', 'how to 〜')}：〜のしかた（what / where / when もなかま）`, `${col('x', 'It is ＋ 形容詞 ＋ to 〜')}：〜することは……だ`, `「だれにとって」は to の前に ${col('x', 'for 人')}`, `${col('x', 'want / ask / tell ＋ 人 ＋ to 〜')}：するのは、to の前の人`, `to の後ろは、いつも動詞の<b>原形</b>`],
  say: ['まとめ。どの形でも、to の後ろは動詞の原形です。', 'It is fun for me to 〜. で、自分が楽しいと思うことを伝えてみよう！'],
});
export const scenes = [title(13, 'to のひろがり', 'how to / It is 〜 to / ask 人 to', '文法レベル13。不定詞の to を使った、便利な形です。'), sec(1, '疑問詞 ＋ to', 'how to 〜「〜のしかた」', 'まずは、疑問詞と to の組み合わせです。'), howto, wh, whUse, sec2, it, itFor, badIt, sec3, want, verbs, bare, badThat, ...P, summary];
