// 文法 Lv12　不定詞と動名詞
import { BOTH, FULL, C, col, rowsScene, tableScene, swapScene, mistakeScene, summaryScene } from './lv4-common.js';
import { s, v, be, o, c, m, x, title, sec, practice, toc } from './lv10-common.js';

export const meta = { code: 'Lv12', title: '不定詞と動名詞　動詞を「〜すること」に変える', toc: toc('動詞を変身させる', '不定詞の3つの使い方', '動名詞', '使い分け', '練習', 'まとめ') };

const hook = rowsScene({
  id: 'hook', toc: '1', heading: '「何を」の場所に、動作を入れたい',
  rows: [
    { tag: '名詞', chunks: [s('I'), v('like'), o('music.')], jp: '私は音楽が好きです。', say: '<em>I like music.</em>　「何を」の場所には、名詞が入ります。' },
    { tag: '不定詞', color: C.x, chunks: [s('I'), v('like'), o('[to] sing.')], mark: 1, jp: '私は歌うことが好きです。', say: '「歌うこと」と言いたい。動詞 sing の前に to をつけます。<em>to ＋ 原形</em>。これが<em>不定詞</em>。' },
    { tag: '動名詞', color: C.o, chunks: [s('I'), v('like'), o('sing[ing].')], mark: 1, jp: '私は歌うことが好きです。', say: 'もう1つの方法。動詞に <em>ing</em> をつけます。これが<em>動名詞</em>です。' },
  ],
  outro: '1つの文に、動詞は1つだけ。2つ目の動作は、このどちらかの形に変身させます。',
});
const badPlain = mistakeScene({
  id: 'mistake-plain', toc: '1', versions: BOTH, bad: 'I want <span class="bad">go</span> to Canada.', badJp: '「カナダに行きたい」と言いたい', good: `I want ${col('x', 'to go')} to Canada.`, goodJp: '「私はカナダに行きたいです。」',
  say: ['よくあるまちがい。<em>I want go to Canada.</em>', '動詞 want と go が、そのままならんでいます。', '2つ目の動詞に to をつけて、<em>I want to go to Canada.</em>'],
});
const sec2 = sec(2, '不定詞の3つの使い方', 'to ＋ 動詞の原形', '不定詞は、文の中で3つの働きをします。');
const noun = rowsScene({
  id: 'noun', toc: '2', heading: '① 〜すること（名詞の働き）',
  rows: [
    { tag: '目的語', chunks: [s('I'), v('want'), o('[to be] a teacher.')], mark: 1, jp: '私は先生になりたいです。', say: '1つ目は「<em>〜すること</em>」。want to 〜 は「〜することを望む」、つまり「〜したい」。' },
    { tag: '補語', chunks: [s('My dream'), be('is'), c('[to be] a teacher.')], mark: 1, jp: '私の夢は先生になることです。', say: 'be動詞の後ろにも入ります。<em>My dream is to be a teacher.</em>' },
  ],
});
const adv = rowsScene({
  id: 'adv', toc: '2', heading: '② 〜するために（副詞の働き）',
  rows: [
    { tag: '目的', chunks: [s('I'), v('went'), m('to the park', '場所'), m('[to play] soccer.', '何のために？')], mark: 1, jp: '私はサッカーをするために公園へ行きました。', say: '2つ目は「<em>〜するために</em>」。何のためにしたのか、目的をそえます。' },
    { tag: '理由', chunks: [s('I'), be('am'), c('happy'), m('[to see] you.', 'どうして？')], mark: 1, jp: '私はあなたに会えてうれしいです。', say: 'happy や sad など、気持ちの後ろでは「<em>〜して</em>」。気持ちの理由を表します。' },
  ],
  outro: 'Why 〜? と聞かれたら、<em>To play soccer.</em>「サッカーをするためです」と答えられます。',
});
const adj = swapScene({
  id: 'adj-flip', toc: '2', heading: '③ 〜するための（形容詞の働き）',
  items: [
    { a: { jp: 'するべき', en: 'to do', role: 'x', label: '不定詞' }, b: { jp: '宿題', en: 'homework', role: 'o', label: '名詞' }, say: ['3つ目は「<em>〜するための、〜すべき</em>」。名詞を説明します。', '英語では、名詞の<em>後ろ</em>に置きます。<em>homework to do</em>。'] },
    { a: { jp: '飲む（ための）', en: 'to drink', role: 'x', label: '不定詞' }, b: { jp: '何か', en: 'something', role: 'o', label: '名詞' }, say: ['「何か飲むもの」は <em>something to drink</em>。'] },
  ],
  outro: '文にすると、<em>I want something to drink.</em>「何か飲むものがほしいです。」',
});
const badS = mistakeScene({
  id: 'mistake-s', toc: '2', bad: 'She wants to <span class="bad">plays</span> tennis.', badJp: '「彼女はテニスをしたがっています」と言いたい', good: `She wants to ${col('x', 'play')} tennis.`, goodJp: '「彼女はテニスをしたがっています。」',
  say: ['主語が She だから s をつけて……　<em>She wants to plays tennis.</em>', 's がつくのは want だけ。to の後ろは、主語が何でも、過去の話でも<em>原形</em>です。', '<em>She wants to play tennis.</em>'],
});
const sec3 = sec(3, '動名詞', '動詞 ＋ ing', '動名詞は、動詞を名詞に変えた形です。');
const gerund = rowsScene({
  id: 'gerund', toc: '3', heading: '動名詞は、名詞の場所に入る',
  rows: [
    { tag: '目的語', chunks: [s('I'), v('enjoy'), o('[playing] tennis.')], mark: 1, jp: '私はテニスをするのを楽しみます。', say: '動名詞は「<em>〜すること</em>」。まず、目的語の場所。<em>I enjoy playing tennis.</em>' },
    { tag: '主語', chunks: [s('[Playing] tennis'), be('is'), c('fun.')], mark: 1, jp: 'テニスをすることは楽しいです。', say: '主語の場所にも入ります。<em>Playing tennis is fun.</em>　1つのことなので is です。' },
    { tag: '前置詞の後', color: C.x, chunks: [s('I'), be('am'), c('good'), m('at [playing] tennis.', '前置詞＋動名詞')], mark: 1, jp: '私はテニスをするのが得意です。', say: '前置詞の後ろに動作を置くときは、いつも動名詞。<em>good at playing</em>。' },
  ],
  outro: '<em>Thank you for helping me.</em>「手伝ってくれてありがとう」も、前置詞 for の後ろなので動名詞です。',
});
const ing = tableScene({
  id: 'ing', toc: '3', versions: FULL, heading: 'ing のつけ方', widths: [640, 360, 420], colors: ['var(--sub)', 'var(--ink)', C.o], size: 44, cols: ['語の終わり', '原形', 'ing 形'], height: 480,
  rows: [['そのまま ing', 'play', 'playing'], ['読まない e をとる', 'make', 'making'], ['最後の文字を重ねる', 'run', 'running']],
  say: ['ing のつけ方は、進行形と同じです。ふつうはそのまま。', 'e で終わる語は、e をとって ing。make → <em>making</em>。', 'run や swim は、最後の文字を重ねます。<em>running</em>、<em>swimming</em>。'],
});
const same = rowsScene({
  id: 'same', toc: '3', versions: FULL, heading: '進行形の ing とのちがい',
  rows: [
    { tag: '進行形', chunks: [s('I'), v('am taking', '述部'), o('pictures.')], jp: '私は写真をとっています。', note: '今している', say: '<em>I am taking pictures.</em>　これは進行形。「今、とっている」。' },
    { tag: '動名詞', color: C.o, chunks: [s('My hobby'), be('is'), c('taking pictures.')], jp: '私の趣味は写真をとることです。', note: '趣味 ＝ とること', say: '<em>My hobby is taking pictures.</em>　これは動名詞。「趣味＝写真をとること」です。' },
  ],
});
const sec4 = sec(4, '使い分け', 'to か ing かは、前の動詞で決まる', '不定詞と動名詞の使い分けです。');
const choose = tableScene({
  id: 'choose', toc: '4', heading: '前の動詞で決まる', widths: [420, 660, 560], colors: [C.x, 'var(--ink)', 'var(--sub)'], size: 42, cols: ['後ろの形', '動詞', '例'], height: 480,
  rows: [['to 〜 だけ', 'want / hope / decide', 'decide to go'], ['〜ing だけ', 'enjoy / finish / stop', 'finish reading'], ['どちらも', 'like / love / start', 'like to read / reading']],
  say: ['後ろに<em>不定詞</em>だけがくる動詞。want、hope「望む」、decide「決める」。', '後ろに<em>動名詞</em>だけがくる動詞。enjoy、finish「終える」、stop「やめる」。', 'like、love、start などは、どちらも使えます。'],
  outro: 'イメージは、to は「<em>これからすること</em>」、ing は「<em>していること、したこと</em>」。',
});
const badEnjoy = mistakeScene({
  id: 'mistake-enjoy', toc: '4', bad: 'We enjoyed <span class="bad">to talk</span>.', badJp: '「話すのを楽しみました」と言いたい', good: `We enjoyed ${col('o', 'talking')}.`, goodJp: '「私たちは話すのを楽しみました。」',
  say: ['<em>We enjoyed to talk.</em>', '楽しんだのは、実際に「していること」。enjoy の後ろは動名詞だけです。', '<em>We enjoyed talking.</em>'],
});
const stop = rowsScene({
  id: 'stop', toc: '4', versions: FULL, heading: 'stop の後ろに注意',
  rows: [
    { tag: 'ing', color: C.o, chunks: [s('He'), v('stopped'), o('talking.')], jp: '彼は話すのをやめました。', note: '話していたのをやめた', say: '<em>He stopped talking.</em>「話すのをやめました。」していたことをやめます。' },
    { tag: 'to', color: C.x, chunks: [s('He'), v('stopped'), m('to talk.', '何のために？')], jp: '彼は話すために立ち止まりました。', note: 'これから話す', say: '<em>He stopped to talk.</em>「話すために立ち止まりました。」これは②の「〜するために」です。' },
  ],
});
const P = practice(5, 'to か ing か考えよう', [
  ['私は医者になりたいです。', [s('I'), v('want'), o('to be'), m('a doctor.', 'なりたいもの')], 2, ['be', 'to be', 'being'], 'want の後ろは不定詞。「これからなる」ので <em>to be</em>。'],
  ['彼は本を読むのを終えました。', [s('He'), v('finished'), o('reading'), m('the book.', '読んだもの')], 2, ['read', 'to read', 'reading'], 'finish の後ろは動名詞。「していたこと」を終えたので <em>reading</em>。'],
  ['彼女は本を借りるために図書館へ行きました。', [s('She'), v('went'), m('to the library', '場所'), m('to borrow a book.', '何のために？')], 3, ['borrowed a book.', 'to borrow a book.', 'to borrowed a book.'], '「〜するために」は <em>to ＋ 原形</em>。過去の話でも原形です。'],
  ['何か食べるものをください。', [v('Give'), o('me'), o('something'), x('to eat.', '不定詞')], 3, ['eating.', 'eat.', 'to eat.'], '「食べるための何か」。名詞の後ろに <em>to eat</em> を置きます。'],
  ['私は料理をするのが得意です。', [s('I'), be('am'), c('good'), x('at', '前置詞'), o('cooking.', '動名詞')], 4, ['cook.', 'to cook.', 'cooking.'], '前置詞 at の後ろは、いつも<em>動名詞</em>。'],
  ['英語を話すことは楽しいです。', [s('Speaking English'), be('is'), c('fun.')], 0, ['Speak English', 'Speaking English', 'Spoke English'], '主語の場所に「〜すること」。動名詞 <em>Speaking</em> が入ります。'],
]);
const summary = summaryScene({
  toc: '6', items: [`2つ目の動作は、${col('x', 'to ＋ 原形')} か ${col('o', '〜ing')} に変身させる`, `不定詞：①〜すること ②〜するために ③〜するための`, `動名詞：〜すること。前置詞の後ろは、いつも動名詞`, `to だけ：want / hope / decide`, `ing だけ：enjoy / finish / stop`],
  say: ['まとめ。to は「これからすること」、ing は「していること」のイメージで選びましょう。', 'I want to 〜、I like 〜ing で、自分のことを言ってみよう！'],
});
export const scenes = [title(12, '不定詞と動名詞', '動詞を「〜すること」に変える', '文法レベル12。不定詞と動名詞です。'), hook, badPlain, sec2, noun, adv, adj, badS, sec3, gerund, ing, same, sec4, choose, badEnjoy, stop, ...P, summary];
