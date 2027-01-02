// 文法 Lv11　助動詞の整理（have to、must not、be able to、依頼・許可・提案）。Lv3-2 の続き
import { BOTH, FULL, C, col, rowsScene, tableScene, textScene, mistakeScene, summaryScene, change, chg } from './lv4-common.js';
import { s, v, o, m, x, title, sec, practice, toc } from './lv10-common.js';

export const meta = { code: 'Lv11', title: '助動詞の整理　have to から Could you まで', toc: toc('have to', 'must not とのちがい', 'できる・これから', 'お願い・許可・提案', '練習', '助動詞の地図') };
const md = (en, k) => x(en, '助動詞', k);

const review = rowsScene({
  id: 'review', toc: '1', heading: '助動詞の、なかまたち',
  rows: [
    { tag: 'Lv3-2', chunks: [s('I'), md('must'), v('get up', '原形'), m('early.')], jp: '私は早く起きなければなりません。', say: 'Lv3-2 の復習。助動詞は動詞の前に置いて、動詞は<em>原形</em>でした。' },
    { tag: 'なかま', color: C.x, chunks: [s('I'), md('have to'), v('get up', '原形'), m('early.')], jp: '私は早く起きなければなりません。', say: '<em>have to</em> も「〜しなければならない」。2語で、助動詞と同じ働きをします。' },
  ],
  outro: '後ろの動詞が原形なのも同じ。ほかのなかまも、まとめて整理していきましょう。',
});
const haveForms = rowsScene({
  id: 'have-forms', toc: '1', heading: 'have to は、形が変わる',
  rows: [
    { tag: 'he / she', chunks: [s('She'), md('[has] to'), v('practice', '原形'), o('the piano.')], mark: 1, jp: '彼女はピアノを練習しなければなりません。', say: 'must は形が変わりませんが、have to は変わります。主語が she なら <em>has to</em>。' },
    { tag: '過去', chunks: [s('I'), md('[had] to'), v('walk', '原形'), m('home.')], mark: 1, jp: '私は歩いて家に帰らなければなりませんでした。', say: '過去なら <em>had to</em>。must には過去形がないので、過去のことは had to で言います。' },
    { tag: '疑問文', color: C.x, chunks: [x('[Do]', '合図'), s('you'), md('have to'), v('go', '原形'), m('now?')], mark: 1, jp: 'あなたはもう行かなければなりませんか？', say: '疑問文は、一般動詞と同じ。<em>Do you have to 〜?</em>　答えは Yes, I do. / No, I don\'t have to.' },
  ],
});
const sec2 = sec(2, 'must not とのちがい', '「してはいけない」と「しなくてもよい」', '否定文にすると、意味が大きく変わります。');
const neg = rowsScene({
  id: 'neg', toc: '2', heading: 'must と have to の否定文',
  rows: [
    { tag: '禁止', color: C.v, chunks: [s('You'), md('must not'), v('run', '原形'), m('here.')], jp: 'ここで走ってはいけません。', note: 'してはいけない', say: '<em>must not</em> は「〜してはいけない」。強い禁止です。短く mustn\'t。' },
    { tag: '不要', color: C.s, chunks: [s('You'), md("don't have to"), v('run.', '原形')], jp: '走らなくてもいいですよ。', note: 'しなくてもよい', say: '<em>don\'t have to</em> は「〜しなくてもよい」。走っても、走らなくてもいい、という意味です。' },
  ],
  outro: '肯定文では同じ意味でも、否定文ではまったくちがう意味になります。',
});
const badMust = mistakeScene({
  id: 'mistake-must', toc: '2', bad: 'You must <span class="bad">to</span> study.', badJp: '「勉強しなければならない」と言いたい', good: `You ${col('x', 'must')} study.`, goodJp: '「あなたは勉強しなければなりません。」',
  say: ['よくあるまちがい。<em>You must to study.</em>', 'have to につられて to を入れてしまいました。must の後ろは、すぐに<em>原形</em>。', '<em>You must study.</em>　または <em>You have to study.</em>'],
});
const should = rowsScene({
  id: 'should', toc: '2', versions: FULL, heading: '強さのちがい',
  rows: [
    { tag: '強い', color: C.v, chunks: [s('You'), md('must'), v('see', '原形'), o('a doctor.')], jp: '医者にみてもらわなければなりません。', say: '<em>must</em> は強い言い方。「絶対に」という気持ちです。' },
    { tag: '必要', color: C.x, chunks: [s('You'), md('have to'), v('see', '原形'), o('a doctor.')], jp: '医者にみてもらう必要があります。', say: '<em>have to</em> は、きまりや事情があって「必要がある」。' },
    { tag: 'すすめる', color: C.o, chunks: [s('You'), md('should'), v('see', '原形'), o('a doctor.')], jp: '医者にみてもらったほうがいいですよ。', say: '<em>should</em> は「〜したほうがいいよ」。友だちへのアドバイスにぴったりです。' },
  ],
});
const sec3 = sec(3, 'できる・これから', 'be able to / be going to', '「できる」と「これからすること」の言い方です。');
const able = rowsScene({
  id: 'able', toc: '3', heading: '「できる」の言い方',
  rows: [
    { tag: '今', chunks: [s('I'), md('can'), v('swim.', '原形')], jp: '私は泳げます。', say: '今「できる」なら <em>can</em>。' },
    { tag: '過去', chunks: [s('I'), md('could'), v('swim', '原形'), m('at five.')], jp: '私は5歳のとき泳げました。', say: '過去に「（いつでも）できた」なら <em>could</em>。can の過去形です。' },
    { tag: '未来', color: C.x, chunks: [s('I'), md('will be able to'), v('swim', '原形'), m('soon.')], jp: '私はもうすぐ泳げるようになるでしょう。', say: '未来に「できるようになる」なら <em>will be able to</em>。be able to は can のなかまです。' },
  ],
});
const badWill = mistakeScene({
  id: 'mistake-will', toc: '3', versions: BOTH, bad: 'I will <span class="bad">can</span> speak English.', badJp: '「英語を話せるようになるでしょう」と言いたい', good: `I will ${col('x', 'be able to')} speak English.`, goodJp: '「私は英語を話せるようになるでしょう。」',
  say: ['will と can を、両方使いたい。<em>I will can speak English.</em> ……', '助動詞は、2つならべて使えません。', 'can を <em>be able to</em> に変えます。<em>I will be able to speak English.</em>'],
});
const future = rowsScene({
  id: 'future', toc: '3', heading: 'will と be going to',
  rows: [
    { tag: '今決めた', chunks: [s('I'), md('will'), v('help', '原形'), o('you.')], jp: '手伝いますよ。', note: 'その場で決めた', say: '重そうな荷物を見て、「手伝いますよ」。その場で決めたことは <em>will</em>。' },
    { tag: '予定', color: C.x, chunks: [s('I'), md('am going to'), v('visit', '原形'), o('Nara.')], jp: '私は奈良を訪れる予定です。', note: '前から決めていた', say: '前から決めていた予定は <em>be going to</em>。be は主語に合わせて am / is / are。' },
  ],
});
const sec4 = sec(4, 'お願い・許可・提案', 'Can you 〜? / Could you 〜?', '助動詞は、人とのやりとりで大活躍します。');
const ask = textScene({
  id: 'ask', toc: '4', heading: 'お願いする・許可をもらう',
  rows: [
    { tag: 'お願い', html: `${chg('Can you')} help me?`, jp: '手伝ってくれる？', say: '友だちへのお願いは <em>Can you 〜?</em>「〜してくれる？」' },
    { tag: 'ていねい', color: C.x, html: `${chg('Could you')} help me?`, jp: '手伝っていただけませんか？', say: '先生や知らない人には <em>Could you 〜?</em>。過去の意味ではなく、ていねいになります。' },
    { tag: '許可', html: `${chg('Can I')} use your pen?`, jp: 'ペンを使ってもいい？', say: '自分がしたいときは I。<em>Can I 〜?</em>「〜してもいい？」' },
    { tag: 'ていねい', color: C.x, html: `${chg('May I')} come in?`, jp: '入ってもよろしいですか？', say: '<em>May I 〜?</em> は、ていねいな言い方。答えは Sure. や Of course. が自然です。' },
  ],
});
const offer = textScene({
  id: 'offer', toc: '4', heading: 'さそう・申し出る',
  rows: [
    { tag: 'さそう', html: `${chg('Shall we')} go to the park?`, jp: 'いっしょに公園に行きませんか？', say: '<em>Shall we 〜?</em>「いっしょに〜しませんか？」答えは Yes, let\'s.' },
    { tag: '申し出', html: `${chg('Shall I')} carry your bag?`, jp: 'かばんを持ちましょうか？', say: '<em>Shall I 〜?</em>「（私が）〜しましょうか？」答えは Yes, please. / No, thank you.' },
    { tag: 'すすめる', color: C.x, html: `${chg('Would you like to')} join us?`, jp: '参加しませんか？', say: '<em>Would you like to 〜?</em> は、Do you want to 〜? のていねいな言い方です。' },
    { tag: '希望', color: C.x, html: `I${chg("'d like to")} order a pizza.`, jp: 'ピザを注文したいのですが。', say: "自分の希望は <em>I'd like to 〜</em>。I want to よりていねいで、お店でも使えます。" },
  ],
});
const P = practice(5, 'どんな気持ちを伝えたいか考えよう', [
  ['彼は毎朝6時に起きなければなりません。', [s('He'), md('has to'), v('get up', '原形'), m('at six every morning.')], 1, ['have to', 'has to', 'must to'], '主語が He なので <em>has to</em>。must なら to はいりません。'],
  ['今日は皿を洗わなくてもいいですよ。', [s('You'), md("don't have to"), v('wash', '原形'), o('the dishes'), m('today.')], 1, ['must not', "don't have to", "can't"], '「しなくてもよい」は <em>don\'t have to</em>。must not だと「洗ってはいけない」。'],
  ['この川で泳いではいけません。', [s('You'), md('must not'), v('swim', '原形'), m('in this river.')], 1, ["don't have to", 'may', 'must not'], '「してはいけない」という禁止は <em>must not</em>。'],
  ['あなたは来年、英語を上手に話せるようになるでしょう。', [s('You'), md('will be able to'), v('speak', '原形'), o('English'), m('well next year.')], 1, ['will can', 'will able to', 'will be able to'], 'will と can はならべられないので <em>will be able to</em>。'],
  ['（先生に）もう一度言っていただけませんか？', [md('Could'), s('you'), v('say', '原形'), o('that'), m('again?')], 0, ['Could', 'May', 'Shall'], '「〜していただけませんか？」は <em>Could you 〜?</em>。'],
  ['窓を開けましょうか？', [md('Shall'), s('I'), v('open', '原形'), o('the window?')], 0, ['Will', 'Shall', 'Would'], '「（私が）〜しましょうか？」は <em>Shall I 〜?</em>。'],
]);
const map = tableScene({
  id: 'map', toc: '6', heading: '助動詞の地図', widths: [620, 420, 480], colors: ['var(--sub)', C.x, C.s], size: 42, cols: ['伝えたい気持ち', '1語の助動詞', '2語以上のなかま'],
  rows: [['できる', 'can / could', 'be able to'], ['しなければならない', 'must', 'have to'], ['これからする', 'will', 'be going to'], ['したほうがいい', 'should', '―'], ['してもよい', 'can / may', '―']],
  say: ['最後に、助動詞を気持ちで整理します。「できる」は can と <em>be able to</em>。', '「しなければならない」は must と <em>have to</em>。', '「これからする」は will と <em>be going to</em>。', '「したほうがいい」は <em>should</em>。', '「してもよい」は <em>can</em> と <em>may</em>。'],
});
const summary = summaryScene({
  toc: '6', items: ['助動詞のなかまの後ろは、いつも動詞の<b>原形</b>', `${col('x', 'have to')}：has to / had to と形が変わる`, `${col('x', 'must not')} は禁止、${col('x', "don't have to")} は「しなくてもよい」`, `助動詞は2つならべない：will can → will be able to`, `${col('x', 'Could you 〜?')} は、ていねいなお願い`],
  say: ['まとめ。形で覚えるより、「どんな気持ちを伝えたいか」で選びましょう。', 'まずは、Could you 〜? でお願いをしてみよう！'],
});
export const scenes = [title(11, '助動詞の整理', 'have to から Could you まで', '文法レベル11。助動詞のなかまを、まとめて整理します。'), review, haveForms, sec2, neg, badMust, should, sec3, able, badWill, future, sec4, ask, offer, ...P, map, summary];
