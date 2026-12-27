// 文法 Lv7　副詞と副詞句
import { h, seg, ease, fadeIn } from '../engine/parts.js';
import { titleScene, sectionScene, fillBlankScene } from '../engine/scenes.js';
import { BOTH, FULL, C, col, script, rowsScene, tableScene, mistakeScene, summaryScene, change, order } from './lv4-common.js';

export const meta = {
  code: 'Lv7', title: '副詞と副詞句　動作をくわしくする',
  toc: [
    { key: '1', label: '副詞とは' }, { key: '2', label: '形容詞とのちがい' }, { key: '3', label: '副詞の位置' },
    { key: '4', label: '副詞句' }, { key: '5', label: '練習' }, { key: '6', label: 'まとめ' },
  ],
};
const v = (en, label = '述部') => ({ en, role: 'v', label });
const a = (en, label = '副詞') => ({ en, role: 'm', label });
const s = (en) => ({ en, role: 's' });

const hook = rowsScene({
  id: 'hook', toc: '1', heading: '1語つけたすと、様子が見えてくる',
  rows: [
    { chunks: [s('I'), v('run.')], jp: '私は走ります。', say: '<em>I run.</em>「私は走ります。」これだけでも正しい文です。' },
    { chunks: [s('I'), v('run'), a('fast.')], jp: '私は速く走ります。', note: 'どのように？', say: '<em>fast</em> をつけると、「どのように」走るかがわかります。' },
    { chunks: [s('I'), v('run'), a('fast'), a('here'), a('every day.', '副詞句')], jp: '私は毎日ここで速く走ります。', note: 'どこで？ いつ？', say: ['<em>here</em> で「どこで」、<em>every day</em> で「いつ」。どんどんくわしくなります。'] },
  ],
  outro: '動作の様子・場所・時などをくわしくする言葉を、<em>副詞</em>といいます。',
});
const kinds = tableScene({
  id: 'kinds', toc: '1', heading: '副詞が答える「質問」', widths: [430, 640, 560], colors: [C.x, C.m, 'var(--sub)'], size: 42,
  cols: ['質問', '副詞', '意味'],
  rows: [['どのように？', 'well / fast / slowly', '上手に / 速く / ゆっくり'], ['どこで？', 'here / there / home', 'ここで / そこで / 家へ'], ['いつ？', 'now / yesterday / soon', '今 / 昨日 / すぐに'], ['どのくらいよく？', 'always / often / never', 'いつも / よく / 決して〜ない'], ['どのくらい？', 'very / really / too', 'とても / 本当に / 〜すぎる']],
  say: ['副詞は、いろいろな質問に答えます。「どのように？」', '「どこで？」', '「いつ？」', '「どのくらいよく？」これを<em>頻度</em>といいます。', '「どのくらい？」very などは、形容詞やほかの副詞を強めます。'],
});

const sec2 = sectionScene({ id: 'sec2', toc: '2', no: 2, title: '形容詞とのちがい', sub: 'careful と carefully', narration: [{ t: 0.5, text: '形容詞と副詞。どこがちがうのでしょう？' }] });
const adjAdv = rowsScene({
  id: 'adj-adv', toc: '2', heading: '何をくわしくしている？',
  rows: [
    { tag: '形容詞', color: C.c, chunks: [s('He'), v('is', 'be動詞'), { en: 'a [careful] driver.', role: 'c' }], mark: 1, jp: '彼は注意深い運転手です。', note: '名詞をくわしく', say: '<em>careful</em> は、driver「運転手」という<em>名詞</em>をくわしくしています。これが形容詞。' },
    { tag: '副詞', color: C.m, chunks: [s('He'), v('drives'), a('[carefully].')], mark: 1, jp: '彼は注意深く運転します。', note: '動作をくわしく', say: '<em>carefully</em> は、drives「運転する」という<em>動作</em>をくわしくしています。これが副詞。' },
  ],
  outro: '日本語でも、「注意深<em>い</em>」と「注意深<em>く</em>」。形が変わりますね。',
});
const ly = tableScene({
  id: 'ly', toc: '2', heading: '副詞の作り方', widths: [330, 440, 440, 440], colors: ['var(--sub)', C.c, C.m, 'var(--sub)'], size: 44,
  cols: ['', '形容詞', '副詞', '副詞の意味'],
  rows: [['＋ ly', 'slow', 'slowly', 'ゆっくり'], ['y → ily', 'easy', 'easily', '簡単に'], ['形が変わる', 'good', 'well', '上手に'], ['同じ形', 'fast', 'fast', '速く']],
  say: ['多くの副詞は、形容詞に <em>-ly</em> をつけて作ります。slow → slowly。', 'y で終わる語は、y を i に変えて -ly。easy → easily。', 'まったく形が変わるものも。good → <em>well</em>。', 'fast や hard は、形容詞も副詞も同じ形です。fastly とは言いません。'],
});

const sec3 = sectionScene({ id: 'sec3', toc: '3', no: 3, title: '副詞の位置', sub: 'always / often はどこに入る？', narration: [{ t: 0.5, text: '副詞は、文のどこに置くのでしょう？' }] });
const FR = [['always', 'いつも', 100], ['usually', 'たいてい', 80], ['often', 'よく', 60], ['sometimes', 'ときどき', 35], ['never', '決して〜ない', 0]];
const FS = script(['「どのくらいよくするか」を表す副詞を、多い順にならべます。', '<em>always</em>「いつも」、<em>usually</em>「たいてい」。', '<em>often</em>「よく」、<em>sometimes</em>「ときどき」。', '<em>never</em> は「決して〜ない」。not がなくても否定の意味になります。']);
const FT = [FS.at[1], FS.at[1] + 1.6, FS.at[2], FS.at[2] + 1.6, FS.at[3]];
const freq = {
  id: 'freq', toc: '3', versions: BOTH, duration: FS.end + 0.8, narration: FS.narration,
  setup(root) {
    const head = h('div', 'heading', '頻度を表す副詞'); head.style.top = '110px'; head.style.fontSize = '56px'; root.appendChild(head);
    const rows = FR.map(([w, j, p], i) => {
      const g = h('div'); g.style.cssText = `position:absolute;left:0;top:${235 + i * 118}px;width:1920px;height:110px`;
      g.innerHTML = `<div style="position:absolute;left:190px;top:12px;font-size:58px;font-weight:900">${w}</div><div style="position:absolute;left:560px;top:30px;font-size:34px;font-weight:700;color:var(--sub)">${j}</div>
        <div style="position:absolute;left:840px;top:24px;width:860px;height:56px;border-radius:28px;background:var(--line);overflow:hidden"><div class="bar" style="width:${p}%;height:100%;border-radius:28px;background:${C.x};transform-origin:0 50%"></div></div>`;
      root.appendChild(g); return { g, bar: g.querySelector('.bar') };
    });
    return { head, rows };
  },
  render({ head, rows }, t) { fadeIn(head, t, 0); rows.forEach(({ g, bar }, i) => { fadeIn(g, t, FT[i]); bar.style.transform = `scaleX(${ease(seg(t, FT[i] + 0.3, FT[i] + 1.1))})`; }); },
};
const oftenGen = change({
  id: 'often-gen', toc: '3', heading: '一般動詞の文<small>頻度の副詞は、動詞の前</small>', rows: ['もとの文', '副詞を入れる'], jp: ['私は公園でテニスをします。', '私はよく公園でテニスをします。'],
  chunks: [s('I'), a('often'), v('play', '一般動詞'), { en: 'tennis', role: 'o' }, a('in the park.', '修飾語')],
  baseOrder: [0, 2, 3, 4], newOrder: [0, 1, 2, 3, 4], insert: 1, note: '一般動詞の前',
  say: ['「<em>よく</em>テニスをします」と言いたい。often はどこに入る？', '一般動詞の文では、<em>動詞の前</em>に入れます。', '<em>I often play tennis in the park.</em>'],
});
const alwaysBe = change({
  id: 'always-be', toc: '3', heading: 'be動詞の文<small>頻度の副詞は、be動詞の後ろ</small>', rows: ['もとの文', '副詞を入れる'], jp: ['彼は親切です。', '彼はいつも親切です。'],
  chunks: [s('He'), v('is', 'be動詞'), a('always'), { en: 'kind.', role: 'c' }],
  baseOrder: [0, 1, 3], newOrder: [0, 1, 2, 3], insert: 2, note: 'be動詞の後ろ',
  say: ['be動詞の文ではどうでしょう？　<em>He is kind.</em>', '<em>be動詞の後ろ</em>に入れます。not と同じ場所、と覚えると簡単です。', '<em>He is always kind.</em>「彼はいつも親切です。」'],
});
const bad1 = mistakeScene({
  id: 'mistake-very', toc: '3', versions: BOTH, bad: 'I <span class="bad">very</span> like music.', badJp: '「音楽がとても好き」と言いたい', good: `I like music ${col('x', 'very much')}.`, goodJp: '「私は音楽がとても好きです。」',
  say: ['よくあるまちがい。<em>I very like music.</em>', 'very は形容詞や副詞を強める言葉。動詞 like の前には置けません。', '動詞を強めるときは、文の後ろに <em>very much</em>。または <em>I really like music.</em>'],
});
const bad2 = mistakeScene({
  id: 'mistake-home', toc: '3', bad: 'I went <span class="bad">to</span> home.', badJp: '「家に帰りました」と言いたい', good: `I went ${col('x', 'home')}.`, goodJp: '「私は家に帰りました。」',
  say: ['もう1つ。<em>I went to home.</em>', 'この home は「家へ」という副詞。「へ」の意味がもう入っているので、to はいりません。', '<em>I went home.</em>　here や there も同じです。'],
});

const sec4 = sectionScene({ id: 'sec4', toc: '4', no: 4, title: '副詞句', sub: '2語以上で、副詞の働きをする', narration: [{ t: 0.5, text: '2語以上のまとまりが、副詞の働きをすることもあります。' }] });
const phrases = rowsScene({
  id: 'phrases', toc: '4', heading: '1語でも、まとまりでも、働きは同じ',
  rows: [
    { tag: '副詞', chunks: [s('I'), v('study'), { en: 'English', role: 'o' }, a('here.')], jp: '私はここで英語を勉強します。', note: 'どこで？', say: '<em>here</em>「ここで」は1語の副詞。' },
    { tag: '副詞句', color: C.x, chunks: [s('I'), v('study'), { en: 'English', role: 'o' }, a('at the library.', '副詞句')], jp: '私は図書館で英語を勉強します。', note: 'どこで？', say: '<em>at the library</em>「図書館で」。Lv6 の前置詞句も、同じ働き。これが<em>副詞句</em>です。' },
    { tag: '副詞句', color: C.x, chunks: [s('I'), v('study'), { en: 'English', role: 'o' }, a('to go abroad.', '副詞句')], jp: '私は外国へ行くために英語を勉強します。', note: '何のために？', say: '<em>to go abroad</em>「外国へ行くために」。to ＋ 動詞の原形も、目的を表す副詞句になります。' },
  ],
});
const orderDemo = order({
  id: 'order', toc: '4', heading: 'ならべる順：様子 → 場所 → 時',
  chunks: [{ jp: '彼', p: 'は', en: 'He', role: 's' }, { jp: '昨日', en: 'yesterday.', role: 'm', q: 'いつ' }, { jp: '公園', p: 'で', en: 'in the park', role: 'm', q: 'どこで' }, { jp: '速く', en: 'fast', role: 'm', q: 'どのように' }, { jp: '走りました。', en: 'ran', role: 'v' }],
  jpOrder: [0, 1, 2, 3, 4], enOrder: [0, 4, 3, 2, 1], sentence: 'He ran fast in the park yesterday.',
  say: ['「彼は昨日、公園で速く走りました。」', '副詞や副詞句（灰色）が3つもあります。どうならべるのでしょう？', '基本は、<em>様子 → 場所 → 時</em>。日本語とほぼ逆の順番です。'],
  done: '<em>He ran fast in the park yesterday.</em>',
});

const sec5 = sectionScene({ id: 'sec5', toc: '5', versions: FULL, no: 5, title: '練習問題', sub: '何をくわしくしているか考えよう', narration: [{ t: 0.5, text: '練習問題。何をくわしくしているか考えよう。' }] });
const P = [
  { jp: '彼女は上手に歌います。', chunks: [s('She'), v('sings'), a('well.')], blank: 2, options: ['good.', 'well.', 'nice.'], why: '「歌う」という動作をくわしくするので、副詞の <em>well</em>。' },
  { jp: 'ゆっくり話してください。', chunks: [a('Please', 'ていねい'), v('speak'), a('slowly.')], blank: 2, options: ['slow.', 'slower.', 'slowly.'], why: '「話す」という動作の様子なので、副詞の <em>slowly</em>。' },
  { jp: '彼はよく学校に遅刻します。', chunks: [s('He'), v('is often', '述部＋副詞'), { en: 'late', role: 'c' }, a('for school.', '修飾語')], blank: 1, options: ['often is', 'is often', 'does often'], why: 'be動詞の文では、often は <em>be動詞の後ろ</em>。' },
].map((p, i) => fillBlankScene({ id: `fill${i + 1}`, toc: '5', no: i + 1, ...p }));
const p4 = order({
  id: 'practice4', toc: '5', practiceNo: 4, heading: '「トムは昨日、図書館で静かに勉強しました。」',
  chunks: [{ jp: 'トム', p: 'は', en: 'Tom', role: 's' }, { jp: '昨日', en: 'yesterday.', role: 'm', q: 'いつ' }, { jp: '図書館', p: 'で', en: 'in the library', role: 'm', q: 'どこで' }, { jp: '静かに', en: 'quietly', role: 'm', q: 'どのように' }, { jp: '勉強しました。', en: 'studied', role: 'v' }],
  jpOrder: [0, 1, 2, 3, 4], enOrder: [0, 4, 3, 2, 1], sentence: 'Tom studied quietly in the library yesterday.',
  say: '練習4　「トムは昨日、図書館で静かに勉強しました。」', done: '<em>Tom studied quietly in the library yesterday.</em>　様子 → 場所 → 時。',
});
const p5 = fillBlankScene({ id: 'fill5', toc: '5', no: 5, jp: '私は友だちに会うために公園へ行きました。', chunks: [s('I'), v('went'), a('to the park', '副詞句'), a('to meet my friend.', '副詞句')], blank: 3, options: ['meet my friend.', 'to meet my friend.', 'met my friend.'], why: '「〜するために」は <em>to ＋ 動詞の原形</em>。' });

const summary = summaryScene({
  toc: '6', items: [`副詞は、動作の${col('x', '様子・場所・時・頻度')}などをくわしくする`, `名詞をくわしくするのは形容詞、動作をくわしくするのは副詞`, `頻度の副詞：一般動詞の<b>前</b>、be動詞の<b>後ろ</b>`, `2語以上でも同じ働き＝副詞句（in the park / to go abroad）`, `ならべる順：様子 → 場所 → 時`],
  say: ['まとめ。副詞は、動作をくわしくする言葉です。', 'どのように、どこで、いつ。自分の文に1つつけたして、くわしく伝えましょう。'],
});
export const scenes = [
  titleScene({ kicker: '文法 Lv7', main: '副詞と副詞句', sub: '動作をくわしくする', narration: [{ t: 1, text: '文法レベル7。副詞と副詞句です。' }] }),
  hook, kinds, sec2, adjAdv, ly, sec3, freq, oftenGen, alwaysBe, bad1, bad2, sec4, phrases, orderDemo, sec5, ...P, p4, p5, summary,
];
