// 文法 Lv14　動詞の後ろの形（look・become、SVOO、SVOC）
import { BOTH, FULL, C, col, rowsScene, tableScene, mistakeScene, summaryScene, order } from './lv4-common.js';
import { s, v, be, o, c, m, x, title, sec, practice, toc } from './lv10-common.js';

export const meta = { code: 'Lv14', title: '動詞の後ろの形　look / give / call', toc: toc('「＝」になる動詞', '人に物を〜する', '人を〜と呼ぶ・する', '見分け方', '練習', 'まとめ') };

const svc = rowsScene({
  id: 'svc', toc: '1', heading: 'be動詞のほかにも「＝」がある',
  rows: [
    { tag: 'be動詞', chunks: [s('He'), be('is'), c('a doctor.')], jp: '彼は医者です。', note: '彼 ＝ 医者', say: 'Lv4 の復習。be動詞は「主語 ＝ 後ろ」の文を作りました。' },
    { tag: 'become', color: C.x, chunks: [s('He'), v('became'), c('a doctor.')], jp: '彼は医者になりました。', note: '彼 ＝ 医者', say: '<em>become</em>「〜になる」。これも「彼 ＝ 医者」です。' },
    { tag: 'look', color: C.x, chunks: [s('He'), v('looks'), c('happy.')], jp: '彼はうれしそうに見えます。', note: '彼 ＝ うれしい', say: '<em>look ＋ 形容詞</em>は「〜に見える」。これも「彼 ＝ うれしい」です。' },
  ],
  outro: '後ろにくる紫の言葉を、<em>補語</em>といいます。主語を説明する言葉です。',
});
const svcTable = tableScene({
  id: 'svc-table', toc: '1', heading: '「＝」になる動詞', widths: [340, 520, 680], colors: [C.v, 'var(--sub)', 'var(--ink)'], size: 42, cols: ['動詞', '意味', '例'],
  rows: [['become', '〜になる', 'become a singer'], ['get', '〜（の状態）になる', 'get tired'], ['look', '〜に見える', 'look sad'], ['feel', '〜と感じる', 'feel good'], ['sound', '〜に聞こえる', 'sound interesting']],
  say: ['<em>become</em>「〜になる」。後ろは名詞も形容詞も使えます。', '<em>get</em> も「〜になる」。get tired「疲れる」、get dark「暗くなる」。', '<em>look</em>「〜に見える」。', '<em>feel</em>「〜と感じる」。', '<em>sound</em>「〜に聞こえる」。That sounds good!「いいね！」は会話でよく使います。'],
});
const look = rowsScene({
  id: 'look', toc: '1', versions: FULL, heading: 'look の3つの形',
  rows: [
    { tag: 'look', chunks: [s('She'), v('looks'), c('kind.')], jp: '彼女は親切そうに見えます。', note: '＋ 形容詞', say: '<em>look ＋ 形容詞</em>で「〜に見える」。' },
    { tag: 'look like', chunks: [s('She'), v('looks [like]'), c('a teacher.')], mark: 1, jp: '彼女は先生のように見えます。', note: '＋ 名詞', say: '後ろが名詞なら <em>look like</em>「〜のように見える、〜に似ている」。' },
    { tag: 'look at', chunks: [s('She'), v('looked [at]'), o('the picture.')], mark: 1, jp: '彼女はその絵を見ました。', note: '見る', say: '<em>look at</em> は「〜を見る」。「＝」の文ではありません。' },
  ],
});
const sec2 = sec(2, '人に物を〜する', 'give ＋ 人 ＋ 物', '「だれに」と「何を」の、2つを言う文です。');
const svoo = order({
  id: 'order', toc: '2', heading: '「人に」が先、「物を」が後',
  chunks: [{ jp: '父', p: 'は', en: 'My father', role: 's' }, { jp: '私', p: 'に', en: 'me', role: 'o', q: 'だれに' }, { jp: '時計', p: 'を', en: 'a watch.', role: 'o', q: '何を' }, { jp: 'くれました。', en: 'gave', role: 'v' }],
  jpOrder: [0, 1, 2, 3], enOrder: [0, 3, 1, 2], sentence: 'My father gave me a watch.',
  say: ['「父は私に時計をくれました。」', '「私に」と「時計を」、目的語が2つあります。', '動詞の後ろは、<em>人 → 物</em>の順番です。'],
  done: '<em>My father gave me a watch.</em>',
});
const svooTo = rowsScene({
  id: 'svoo-to', toc: '2', heading: '物を先に言うこともできる',
  rows: [
    { tag: '人 → 物', chunks: [s('I'), v('gave'), o('her', '人'), o('a book.', '物')], jp: '私は彼女に本をあげました。', say: '<em>I gave her a book.</em>　人が先、物が後。' },
    { tag: '物 → 人', color: C.x, chunks: [s('I'), v('gave'), o('a book', '物'), m('[to] her.', 'to ＋ 人')], mark: 1, jp: '私は本を彼女にあげました。', say: '物を先に言うときは、人の前に <em>to</em> が必要です。<em>I gave a book to her.</em>' },
  ],
});
const toFor = tableScene({
  id: 'to-for', toc: '2', heading: 'to の動詞、for の動詞', widths: [280, 760, 620], colors: [C.x, 'var(--ink)', 'var(--sub)'], size: 42, cols: ['', '動詞', '物を先にした例'], height: 400,
  rows: [['to', 'give / show / teach / send / tell', 'show a picture to him'], ['for', 'buy / make / cook', 'make a cake for him']],
  say: ['相手に届ける動詞は <em>to</em>。あげる、見せる、教える、送る、話す。', '相手のためにしてあげる動詞は <em>for</em>。買う、作る、料理する。相手がいなくてもできる動作です。'],
});
const badTo = mistakeScene({
  id: 'mistake-to', toc: '2', bad: 'He showed <span class="bad">to</span> me a picture.', badJp: '「私に写真を見せてくれた」と言いたい', good: `He showed ${col('o', 'me a picture')}.`, goodJp: '「彼は私に写真を見せてくれました。」',
  say: ['よくあるまちがい。<em>He showed to me a picture.</em>', '人が先のときは、to はいりません。順番だけで「人に」とわかります。', '<em>He showed me a picture.</em>　または <em>He showed a picture to me.</em>'],
});
const sec3 = sec(3, '人を〜と呼ぶ・する', 'call / name / make', '「人を〜と呼ぶ」「人を〜にする」という文です。');
const svoc = rowsScene({
  id: 'svoc', toc: '3', heading: '目的語 ＝ 補語',
  rows: [
    { tag: 'call', color: C.x, chunks: [s('We'), v('call'), o('him'), c('Ken.')], jp: '私たちは彼をケンと呼びます。', note: '彼 ＝ ケン', say: '<em>call A B</em>「AをBと呼ぶ」。him ＝ Ken の関係です。' },
    { tag: 'name', color: C.x, chunks: [s('They'), v('named'), o('the dog'), c('Koro.')], jp: '彼らはその犬をコロと名づけました。', note: '犬 ＝ コロ', say: '<em>name A B</em>「AをBと名づける」。the dog ＝ Koro。' },
    { tag: 'make', color: C.x, chunks: [s('The news'), v('made'), o('me'), c('happy.')], jp: 'その知らせは私をうれしくさせました。', note: '私 ＝ うれしい', say: '<em>make A B</em>「AをBにする」。me ＝ happy。「その知らせを聞いて、うれしくなった」という意味です。' },
  ],
  outro: '<em>目的語と、その後ろが「＝」</em>。これがこの文の目印です。',
});
const badMake = mistakeScene({
  id: 'mistake-make', toc: '3', bad: 'This song makes me <span class="bad">happily</span>.', badJp: '「この歌は私を楽しくさせる」と言いたい', good: `This song makes me ${col('c', 'happy')}.`, goodJp: '「この歌を聞くと、私は楽しくなります。」',
  say: ['<em>This song makes me happily.</em>', 'me ＝ 〜 の場所には、副詞ではなく<em>形容詞</em>か名詞が入ります。', '<em>This song makes me happy.</em>'],
});
const sec4 = sec(4, '見分け方', '「＝」になるかどうか', '形が似ている文を、見分けましょう。');
const diff = rowsScene({
  id: 'diff', toc: '4', heading: 'made her の後ろは？',
  rows: [
    { tag: '人に物を', chunks: [s('I'), v('made'), o('her', '人'), o('a cake.', '物')], jp: '私は彼女にケーキを作りました。', note: '彼女 ≠ ケーキ', say: '<em>I made her a cake.</em>　彼女はケーキではありません。「＝」にならないので「彼女に、ケーキを」。' },
    { tag: '人を〜に', color: C.x, chunks: [s('I'), v('made'), o('her'), c('happy.')], jp: '私は彼女を幸せにしました。', note: '彼女 ＝ 幸せ', say: '<em>I made her happy.</em>　彼女 ＝ 幸せ。「＝」になるので「彼女を、幸せに」。' },
  ],
});
const five = tableScene({
  id: 'five', toc: '4', heading: '英語の文は、5つの形', widths: [700, 640, 320], colors: ['var(--sub)', 'var(--ink)', C.x], size: 40, cols: ['形', '例', '目印'],
  rows: [['主語 ＋ 動詞', 'I run.', '―'], ['主語 ＋ 動詞 ＋ 補語', 'He looks happy.', '主語 ＝ 補語'], ['主語 ＋ 動詞 ＋ 目的語', 'I like music.', '何を'], ['主語 ＋ 動詞 ＋ 人 ＋ 物', 'He gave me a watch.', '人 ≠ 物'], ['主語 ＋ 動詞 ＋ 目的語 ＋ 補語', 'We call him Ken.', '目的語 ＝ 補語']],
  say: ['最後に全体の整理です。1つ目は、主語と動詞だけ。', '2つ目。主語 ＝ 補語。', '3つ目。「何を」が1つ。', '4つ目。「だれに」「何を」で、目的語が2つ。', '5つ目。目的語 ＝ 補語。'],
});
const P = practice(5, '「＝」になるか考えよう', [
  ['あなたは疲れているように見えます。', [s('You'), v('look'), c('tired.')], 1, ['look', 'look at', 'look like'], '後ろが形容詞 tired なので <em>look</em> だけ。'],
  ['彼女は有名な歌手になりました。', [s('She'), v('became'), c('a famous singer.')], 1, ['looked', 'became', 'gave'], '「〜になりました」は <em>became</em>。彼女 ＝ 歌手。'],
  ['祖母は私にかばんを買ってくれました。', [s('My grandmother'), v('bought'), o('me a bag.', '人 ＋ 物')], 2, ['a bag me.', 'to me a bag.', 'me a bag.'], '順番は<em>人 → 物</em>。人が先なら to も for もいりません。'],
  ['ケンは私たちに写真を見せてくれました。', [s('Ken'), v('showed'), o('some pictures', '物'), m('to us.', 'だれに')], 3, ['us.', 'to us.', 'for us.'], '物が先なので前置詞が必要。show は <em>to</em> です。'],
  ['私の友だちは私をミキと呼びます。', [s('My friends'), v('call'), o('me'), c('Miki.')], 2, ['I', 'me', 'my'], 'call A B。A には目的語の形 <em>me</em> が入ります。'],
  ['その映画は私たちを悲しくさせました。', [s('The movie'), v('made'), o('us'), c('sad.')], 3, ['sad.', 'sadly.', 'sadness.'], '私たち ＝ 悲しい。「＝」の場所には形容詞 <em>sad</em>。'],
]);
const summary = summaryScene({
  toc: '6', items: [`${col('v', 'look / become / get / feel / sound')}：主語 ＝ 後ろ`, `${col('v', 'give / show / teach')} ＋ 人 ＋ 物（順番は人が先）`, '物が先なら、物 ＋ to / for ＋ 人', `${col('v', 'call / name / make')} ＋ A ＋ B：A ＝ B`, '迷ったら、「＝」で結べるか考える'],
  say: ['まとめ。動詞が決まると、後ろの形が決まります。', '動詞は、後ろの形といっしょに覚えましょう。'],
});
export const scenes = [title(14, '動詞の後ろの形', 'look / give / call', '文法レベル14。動詞の後ろの形を、まとめて整理します。'), svc, svcTable, look, sec2, svoo, svooTo, toFor, badTo, sec3, svoc, badMake, sec4, diff, five, ...P, summary];
