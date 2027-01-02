// 文法 Lv19　仮定法過去
import { BOTH, FULL, C, col, rowsScene, tableScene, textScene, clauseScene, mistakeScene, summaryScene, chg } from './lv4-common.js';
import { s, v, be, o, c, m, x, title, sec, practice, toc } from './lv10-common.js';

export const meta = { code: 'Lv19', title: '仮定法過去　もし〜だったらなあ', toc: toc('現実とちがう話', 'If の文の形', 'ふつうの if とのちがい', 'I wish 〜', '練習', 'まとめ') };
const md = (en) => x(en, '助動詞');

const hook = rowsScene({
  id: 'hook', toc: '1', heading: '現実と、想像',
  rows: [
    { tag: '現実', chunks: [s('I'), v("don't have"), o('wings.')], jp: '私には羽がありません。', say: '<em>I don\'t have wings.</em>「私には羽がありません。」これが現実です。' },
    { tag: '想像', color: C.x, chunks: [x('If', '接続詞'), s('I'), v('[had]'), o('wings,'), s('I'), md('[could]'), v('fly.', '原形')], mark: 1, jp: 'もし羽があったら、飛べるのになあ。', say: ['「もし羽があったら、飛べるのになあ。」現実とはちがう想像です。', '今の話なのに、have が <em>had</em>、can が <em>could</em>。<em>過去形</em>になっています。'] },
  ],
});
const why = tableScene({
  id: 'why', toc: '1', heading: 'なぜ、今の話なのに過去形？', widths: [520, 480, 600], colors: ['var(--sub)', C.v, 'var(--ink)'], size: 44, cols: ['過去形が表す「遠さ」', '形', '意味'], height: 480,
  rows: [['時間が遠い', 'I had a dog.', '昔、飼っていた'], ['相手との間が遠い', 'Could you 〜?', 'ていねいなお願い'], ['現実から遠い', 'If I had wings', 'ありえない想像']],
  say: ['過去形は、「<em>遠さ</em>」を表す形だと考えてみましょう。ふつうの過去形は、時間が遠い。', 'Lv11 の Could you 〜? は、相手との間をあけるから、ていねいになります。', 'そして、<em>現実から遠い</em>のが、この文。これを<em>仮定法過去</em>といいます。'],
});
const sec2 = sec(2, 'If の文の形', 'If ＋ 過去形、would / could ＋ 原形', '仮定法過去の、文の形です。');
const form = clauseScene({
  id: 'form', toc: '2', heading: '2つの節で、できている', swap: true,
  main: { tag: '主節', chunks: [s('I'), md('would'), v('help', '原形'), o('you', '目的語', { en2: 'you.' })] },
  sub: { tag: 'if 節', chunks: [x('if', '接続詞', { en2: 'If' }), s('I'), v('had', '過去形'), o('time.', '目的語', { en2: 'time,' })] },
  jp: ['もし時間があれば、あなたを手伝うのに。', 'もし時間があれば、あなたを手伝うのに。'],
  say: ['「もし時間があれば、あなたを手伝うのに。」本当は、時間がありません。', '主節は <em>would ＋ 原形</em>。「〜するのに」。', 'if 節は<em>過去形</em>。「もし〜なら」。', 'if 節を前に出すこともできます。このときはコンマをつけます。', '<em>If I had time, I would help you.</em>'],
});
const were = rowsScene({
  id: 'were', toc: '2', heading: 'be動詞は were',
  rows: [
    { tag: 'were', color: C.x, chunks: [x('If', '接続詞'), s('I'), be('[were]'), c('a bird,'), s('I'), md('could'), v('fly.', '原形')], mark: 1, jp: 'もし私が鳥なら、飛べるのになあ。', say: '仮定法の be動詞は、主語が I でも he でも、ふつう <em>were</em> を使います。会話では was と言うこともあります。' },
    { tag: '助言', chunks: [x('If', '接続詞'), s('I'), be('[were]'), c('you,'), s('I'), md('would'), v('say', '原形'), o('sorry.')], mark: 1, jp: '私があなたなら、あやまるけどな。', say: '<em>If I were you, I would 〜.</em>「私があなたなら、〜するよ」。やさしいアドバイスになります。' },
  ],
});
const parts = tableScene({
  id: 'parts', toc: '2', heading: '主節の助動詞で、気持ちが変わる', widths: [420, 520, 720], colors: [C.x, 'var(--sub)', 'var(--ink)'], size: 42, cols: ['主節', '意味', '例'], height: 400,
  rows: [['would ＋ 原形', '〜するのに', 'I would buy a house.'], ['could ＋ 原形', '〜できるのに', 'I could travel the world.']],
  say: ['<em>If I were rich</em>「もしお金持ちなら」。would なら「家を買うのに」。', 'could なら「世界中を旅行できるのに」。will の過去形が would、can の過去形が could です。'],
});
const badWould = mistakeScene({
  id: 'mistake-would', toc: '2', bad: 'If I <span class="bad">would have</span> time, I would go.', badJp: '「もし時間があれば、行くのに」と言いたい', good: `If I ${col('v', 'had')} time, I would go.`, goodJp: '「もし時間があれば、行くのに。」',
  say: ['<em>If I would have time, I would go.</em>', 'would を使うのは主節だけ。if 節には、動詞の<em>過去形</em>を入れます。', '<em>If I had time, I would go.</em>'],
});
const sec3 = sec(3, 'ふつうの if とのちがい', 'ありえる？ ありえない？', 'Lv8 の if の文と、くらべてみましょう。');
const diff = rowsScene({
  id: 'diff', toc: '3', heading: '時間がある？ ない？',
  rows: [
    { tag: 'ふつうの if', chunks: [x('If', '接続詞'), s('I'), v('have'), o('time,'), s('I'), md('will'), v('help', '原形'), o('you.')], jp: '時間があれば、手伝います。', note: 'ありえる', say: '<em>If I have time, I will help you.</em>　時間があるかもしれない。本当に手伝う可能性があります。' },
    { tag: '仮定法', color: C.x, chunks: [x('If', '接続詞'), s('I'), v('had'), o('time,'), s('I'), md('would'), v('help', '原形'), o('you.')], jp: '時間があれば、手伝うのに。', note: '今は時間がない', say: '<em>If I had time, I would help you.</em>　本当は時間がない。だから手伝えない、という意味です。' },
  ],
  outro: '動詞と助動詞の形を見れば、話している人の気持ちがわかります。',
});
const sec4 = sec(4, 'I wish 〜', '「〜だったらなあ」', '願いを表す I wish の文です。');
const wish = rowsScene({
  id: 'wish', toc: '4', heading: 'I wish ＋ 過去形',
  rows: [
    { tag: '一般動詞', chunks: [s('I'), v('wish'), s('I'), v('[had]', '過去形'), o('a brother.')], mark: 1, jp: '兄弟がいたらなあ。', say: '<em>I wish I had a brother.</em>　本当は、兄弟がいません。' },
    { tag: 'be動詞', chunks: [s('I'), v('wish'), s('I'), be('[were]'), c('taller.')], mark: 1, jp: 'もっと背が高かったらなあ。', say: '<em>I wish I were taller.</em>　be動詞は、ここでも were。' },
    { tag: '助動詞', color: C.x, chunks: [s('I'), v('wish'), s('I'), md('[could]'), v('speak', '原形'), o('French.')], mark: 1, jp: 'フランス語を話せたらなあ。', say: '<em>I wish I could speak French.</em>　「〜できたらなあ」は could ＋ 原形。' },
  ],
  outro: 'どれも「今は、そうではない」という残念な気持ちが入っています。',
});
const badWish = mistakeScene({
  id: 'mistake-wish', toc: '4', versions: BOTH, bad: 'I wish I <span class="bad">can</span> fly.', badJp: '「飛べたらなあ」と言いたい', good: `I wish I ${col('x', 'could')} fly.`, goodJp: '「飛べたらなあ。」',
  say: ['よくあるまちがい。<em>I wish I can fly.</em>', '現実とはちがう願いなので、過去形にします。', '<em>I wish I could fly.</em>'],
});
const talk = textScene({
  id: 'talk', toc: '4', versions: FULL, heading: '会話で使ってみよう',
  rows: [
    { tag: 'A', color: C.s, html: `What ${chg('would')} you do if you ${chg('had')} a million yen?`, jp: 'もし100万円あったら、何をしますか？', say: '<em>What would you do if 〜?</em>「もし〜なら、何をする？」' },
    { tag: 'B', color: C.o, html: `I ${chg('would')} travel to Hawaii.`, jp: 'ハワイに旅行するなあ。', say: '答えも would。<em>I would travel to Hawaii.</em>' },
    { tag: 'A', color: C.s, html: `I wish I ${chg('could')} go with you!`, jp: 'いっしょに行けたらなあ！', say: '<em>I wish I could go with you!</em>「いっしょに行けたらなあ！」' },
  ],
});
const P = practice(5, '現実とちがう話かどうか考えよう', [
  ['もしコンピューターを持っていたら、それを使うのに。', [x('If', '接続詞'), s('I'), v('had'), o('a computer,'), s('I'), md('would'), v('use it.', '原形')], 2, ['have', 'had', 'would have'], '本当は持っていません。if 節は<em>過去形</em> had。'],
  ['もし私があなたなら、医者に行くのに。', [x('If', '接続詞'), s('I'), be('were'), c('you,'), s('I'), md('would'), v('see a doctor.', '原形')], 2, ['am', 'will be', 'were'], '私はあなたになれません。仮定法の be動詞は <em>were</em>。'],
  ['もしひまなら、あなたと遊べるのに。', [x('If', '接続詞'), s('I'), be('were'), c('free,'), s('I'), md('could'), v('play with you.', '原形')], 5, ['can', 'could', 'will'], '現実とちがうので、can も過去形の <em>could</em>。'],
  ['もし明日晴れたら、テニスをします。', [x('If', '接続詞'), s('it'), be('is'), c('sunny tomorrow,'), s('I'), md('will'), v('play tennis.', '原形')], 5, ['would', 'will', 'could'], '明日晴れることは、ありえる話。ふつうの if なので <em>will</em>。'],
  ['英語を上手に話せたらなあ。', [s('I'), v('wish'), s('I'), md('could'), v('speak', '原形'), o('English'), m('well.', '上手に')], 3, ['can', 'will', 'could'], 'I wish の後ろは過去形。「〜できたらなあ」は <em>could</em>。'],
]);
const summary = summaryScene({
  toc: '6', items: [`仮定法過去：<b>今の現実とちがう</b>想像や願い`, `If ＋ 主語 ＋ ${col('v', '過去形')}, 主語 ＋ ${col('x', 'would / could')} ＋ 原形`, `be動詞は、主語が何でもふつう ${col('v', 'were')}`, `${col('x', 'I wish')} ＋ 主語 ＋ 過去形：〜だったらなあ`, 'ありえる話なら、ふつうの if（If I have ..., I will ...）'],
  say: ['まとめ。今の話なのに過去形なら、「現実とはちがうんだな」と読み取りましょう。', 'I wish I could 〜. で、自分の願いを言ってみよう！'],
});
export const scenes = [title(19, '仮定法過去', 'もし〜だったらなあ', '文法レベル19。仮定法過去です。'), hook, why, sec2, form, were, parts, badWould, sec3, diff, sec4, wish, badWish, talk, ...P, summary];
