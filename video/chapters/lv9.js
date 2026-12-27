// 文法 Lv9　文と文のつながり
import { titleScene, sectionScene, fillBlankScene } from '../engine/scenes.js';
import { FULL, C, col, chg, linkScene, textScene, tableScene, mistakeScene, summaryScene } from './lv4-common.js';

export const meta = {
  code: 'Lv9', title: '文と文のつながり　話の流れを作る',
  toc: [
    { key: '1', label: 'なぜつなぐ？' }, { key: '2', label: 'and / but / so / or' }, { key: '3', label: '話の流れを示す言葉' },
    { key: '4', label: '前の文を受ける言葉' }, { key: '5', label: '意見を伝える型' }, { key: '6', label: '練習・まとめ' },
  ],
};
const hook = textScene({
  id: 'hook', toc: '1', heading: '文を、ただならべると……',
  rows: [
    { tag: 'ならべる', html: 'I got up late. I ran to school. I was not late.', jp: 'おそく起きた。学校へ走った。遅刻しなかった。', say: '正しい文が3つ。でも、文と文の<em>関係</em>がわかりにくいですね。' },
    { tag: 'つなぐ', color: C.x, html: `I got up late, ${chg('so')} I ran to school. ${chg('Luckily,')} I was not late.`, jp: 'おそく起きたので、学校へ走った。運よく、遅刻しなかった。', say: '<em>so</em>「だから」、<em>Luckily</em>「運よく」。つなぐ言葉が入ると、話が流れます。' },
  ],
  outro: '読む人・聞く人に「次はこういう話だよ」と知らせる。それが<em>つなぐ言葉</em>です。',
});
const sec2 = sectionScene({ id: 'sec2', toc: '2', no: 2, title: 'and / but / so / or', sub: '2つの文を、対等につなぐ', narration: [{ t: 0.5, text: '2つの文をつなぐ、基本の4つです。' }] });
const link = linkScene({
  id: 'link', toc: '2', heading: '矢印の向きでイメージしよう',
  rows: [
    { a: 'I play the piano,', w: 'and', icon: 'add', b: 'my brother sings.', mean: 'つけたす', jp: '私はピアノをひき、兄は歌います。', say: '<em>and</em> は「そして」。同じ向きの話を<em>つけたす</em>。' },
    { a: 'I was tired,', w: 'but', icon: 'turn', b: 'I kept running.', mean: '向きが変わる', jp: '私はつかれていましたが、走り続けました。', say: '<em>but</em> は「しかし」。話の<em>向きが変わる</em>合図です。' },
    { a: 'It was hot,', w: 'so', icon: 'next', b: 'I opened the window.', mean: '結果へ進む', jp: '暑かったので、窓を開けました。', say: '<em>so</em> は「だから」。原因から<em>結果</em>へ進みます。' },
    { a: 'You can walk,', w: 'or', icon: 'fork', b: 'you can take a bus.', mean: '分かれ道', jp: '歩いてもいいし、バスに乗ってもいいです。', say: '<em>or</em> は「または」。どちらかを選ぶ<em>分かれ道</em>です。' },
  ],
});
const soBecause = linkScene({
  id: 'so-because', toc: '2', heading: 'so と because は、向きが逆',
  rows: [
    { a: 'I was sick,', w: 'so', icon: 'next', b: 'I stayed home.', mean: '原因 → 結果', jp: '具合が悪かったので、家にいました。', say: '<em>原因、so 結果</em>。I was sick, so I stayed home.' },
    { a: 'I stayed home', w: 'because', icon: 'back', b: 'I was sick.', mean: '結果 ← 原因', jp: '家にいました。具合が悪かったからです。', say: '<em>結果 because 原因</em>。同じできごとでも、順番が逆になります。' },
  ],
  outro: '<em>because の後ろは原因</em>、<em>so の後ろは結果</em>。まちがえると意味が反対になります。',
});
const bad = mistakeScene({
  id: 'mistake', toc: '2', bad: `Because I was sick, <span class="bad">so</span> I stayed home.`, badJp: '「具合が悪かった<b>ので</b>、<b>だから</b>家にいました」', good: `${col('x', 'Because')} I was sick, I stayed home.`, goodJp: '「具合が悪かったので、私は家にいました。」',
  say: ['よくあるまちがい。<em>Because 〜, so 〜.</em>', '2つの文をつなぐ言葉は1つで十分。because と so を両方使うと、つなぎすぎです。', 'どちらか1つだけ。<em>Because I was sick, I stayed home.</em>'],
});
const sec3 = sectionScene({ id: 'sec3', toc: '3', no: 3, title: '話の流れを示す言葉', sub: 'First, / For example, / However,', narration: [{ t: 0.5, text: '次は、文の最初に置いて、話の流れを示す言葉です。' }] });
const signs = tableScene({
  id: 'signs', toc: '3', heading: '次に何を話すかを知らせる', widths: [420, 640, 600], colors: ['var(--sub)', C.x, 'var(--ink)'], size: 40, cols: ['働き', '言葉', '意味'],
  rows: [['順番を示す', 'First, / Then, / Finally,', '最初に / それから / 最後に'], ['例を出す', 'For example,', 'たとえば'], ['つけたす', 'Also,', 'また'], ['向きを変える', 'However,', 'しかしながら'], ['結論を言う', "That's why ...", 'そういうわけで……']],
  say: ['順番を示す。<em>First,</em>「最初に」、<em>Then,</em>「それから」、<em>Finally,</em>「最後に」。', '例を出すときは <em>For example,</em>「たとえば」。', 'つけたすときは <em>Also,</em>「また」。', '話の向きを変えるときは <em>However,</em>。but より少しかたい言い方です。', '理由を話したあとの結論に <em>That\'s why</em>「そういうわけで」。'],
});
const steps = textScene({
  id: 'steps', toc: '3', versions: FULL, heading: '順番を示すと、わかりやすい',
  rows: [
    { html: `${chg('First,')} I washed the vegetables.`, jp: '最初に、野菜を洗いました。', say: '料理の説明です。<em>First,</em> 最初に、野菜を洗いました。' },
    { html: `${chg('Then,')} I cut them and put them in a pot.`, jp: 'それから、それらを切って、なべに入れました。', say: '<em>Then,</em> それから、切ってなべに入れました。' },
    { html: `${chg('Finally,')} I added some curry powder.`, jp: '最後に、カレー粉を加えました。', say: '<em>Finally,</em> 最後に、カレー粉を加えました。今どこの話か、すぐわかりますね。' },
  ],
});
const sec4 = sectionScene({ id: 'sec4', toc: '4', no: 4, title: '前の文を受ける言葉', sub: 'it / they / this / that', narration: [{ t: 0.5, text: '実は、代名詞も文と文をつないでいます。' }] });
const refer = textScene({
  id: 'refer', toc: '4', heading: '何を指しているか、わかるかな？',
  rows: [
    { html: 'I have a dog.', jp: '私は犬を飼っています。', say: '<em>I have a dog.</em>「犬を飼っています。」最初は a dog。' },
    { html: `${chg('His')} name is Kuro. I walk ${chg('him')} every day.`, jp: 'その犬の名前はクロです。毎日、散歩に連れて行きます。', say: '次からは <em>his</em>、<em>him</em>。前の文の犬を受けています。Lv5 の代名詞ですね。' },
    { html: `${chg('This')} makes me happy.`, jp: 'このことが、私を幸せにしてくれます。', say: 'この <em>This</em> は犬ではありません。「毎日散歩すること」、前の文<em>まるごと</em>を指しています。' },
  ],
  outro: '読むときは「この it は何？」と考えながら。流れがはっきり見えてきます。',
});
const sec5 = sectionScene({ id: 'sec5', toc: '5', no: 5, title: '意見を伝える型', sub: '意見 → 理由 → 例 → 結論', narration: [{ t: 0.5, text: '最後に、全部を使って自分の意見を伝えましょう。' }] });
const opinion = textScene({
  id: 'opinion', toc: '5', heading: '意見 → 理由 → 例 → 結論',
  rows: [
    { tag: '意見', color: C.v, html: `${chg('I think')} reading is important.`, jp: '私は、読書は大切だと思います。', say: 'まず<em>意見</em>。I think ……「私は〜だと思います。」' },
    { tag: '理由', color: C.s, html: `${chg('This is because')} we can learn many things from books.`, jp: '本から多くのことを学べるからです。', say: '次に<em>理由</em>。This is because ……「なぜなら〜だからです。」' },
    { tag: '例', color: C.o, html: `${chg('For example,')} I learned about space from this book.`, jp: 'たとえば、私はこの本から宇宙について学びました。', say: '<em>例</em>を出すと、ぐっと伝わります。For example, ……' },
    { tag: '結論', color: C.c, html: `${chg("That's why")} I want to read more books.`, jp: 'そういうわけで、私はもっと本を読みたいです。', say: '最後に<em>結論</em>。That\'s why ……「そういうわけで〜。」' },
  ],
  outro: 'オレンジの部分はそのまま使えます。中身を入れかえて、自分の意見を言ってみよう！',
});
const sec6 = sectionScene({ id: 'sec6', toc: '6', versions: FULL, no: 6, title: '練習問題', sub: '2つの文の関係を考えよう', narration: [{ t: 0.5, text: '練習問題。2つの文の関係を考えよう。' }] });
const f = (en, label) => ({ en, role: 's', label }), x = (en) => ({ en, role: 'x', label: 'つなぐ言葉' });
const P = [
  { jp: '雨が降っていたので、私たちは家にいました。', chunks: [f('It was raining,', '文1（原因）'), x('so'), f('we stayed home.', '文2（結果）')], blank: 1, options: ['but', 'so', 'or'], why: '原因 → 結果の順なので <em>so</em>。' },
  { jp: '彼は一生けんめい練習しましたが、試合に負けました。', chunks: [f('He practiced hard,', '文1'), x('but'), f('he lost the game.', '文2')], blank: 1, options: ['but', 'so', 'and'], why: '予想と反対の結果。話の向きが変わるので <em>but</em>。' },
  { jp: 'つかれていたので、早く寝ました。', chunks: [f('I went to bed early', '文1（結果）'), x('because'), f('I was tired.', '文2（原因）')], blank: 1, options: ['so', 'because', 'but'], why: '後ろに原因が来ているので <em>because</em>。' },
  { jp: '私は日本の食べ物が好きです。たとえば、すしが好きです。', chunks: [f('I like Japanese food.', '文1'), x('For example,'), f('I like sushi.', '文2')], blank: 1, options: ['However,', 'Finally,', 'For example,'], why: '後ろの文が具体的な例なので <em>For example,</em>。' },
].map((p, i) => fillBlankScene({ id: `fill${i + 1}`, toc: '6', no: i + 1, ...p }));
const summary = summaryScene({
  toc: '6', items: [`${col('x', 'and')} つけたす / ${col('x', 'but')} 向きを変える / ${col('x', 'so')} 結果へ / ${col('x', 'or')} 分かれ道`, `${col('x', 'so')} の後ろは結果、${col('x', 'because')} の後ろは原因`, `${col('x', 'First, / For example, / However,')} で流れを示す`, '代名詞や this で、前の文を受ける', '意見 → 理由 → 例 → 結論 の型で伝える'],
  say: ['まとめ。つなぐ言葉は、聞く人への道案内です。', '1文で終わらず、もう1文つなげてみましょう。'],
});
const whole = summaryScene({
  id: 'whole', heading: 'Lv1〜Lv9 で学んだこと',
  items: ['Lv1・2　語順と、疑問文・否定文の作り方', 'Lv3・4　述部の形と、2種類の動詞', 'Lv5　名前の代わりに使う代名詞', 'Lv6・7　場所・時・様子をつけたす', 'Lv8・9　文の中に文を入れ、文と文をつなぐ'],
  say: ['これで文法編は、レベル1から9まで終わりです。', '短い文から始めて、つけたし、つなげる。それが英語で伝えるしくみです。', 'わからなくなったら、いつでも前のレベルにもどってみてください。'],
});
export const scenes = [
  titleScene({ kicker: '文法 Lv9', main: '文と文のつながり', sub: '話の流れを作る', narration: [{ t: 1, text: '文法レベル9。文と文をつないで、話の流れを作ります。' }] }),
  hook, sec2, link, soBecause, bad, sec3, signs, steps, sec4, refer, sec5, opinion, sec6, ...P, summary, whole,
];
