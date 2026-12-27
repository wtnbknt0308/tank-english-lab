// 文法 Lv6　前置詞と前置詞句
import { h, seg, ease, fadeIn } from '../engine/parts.js';
import { titleScene, sectionScene, fillBlankScene } from '../engine/scenes.js';
import { BOTH, FULL, C, col, script, rowsScene, swapScene, pictureScene, summaryScene, order } from './lv4-common.js';

export const meta = {
  code: 'Lv6', title: '前置詞と前置詞句　場所や時をつけたす',
  toc: [
    { key: '1', label: '前置詞句とは' }, { key: '2', label: '場所・動き・時' },
    { key: '3', label: '文のどこに置く？' }, { key: '4', label: '名詞を説明する' }, { key: '5', label: '練習' }, { key: '6', label: 'まとめ' },
  ],
};
const v = (en, label = '述部') => ({ en, role: 'v', label });
const m = (en, label) => ({ en, role: 'm', ...(label ? { label } : {}) });

const flip = swapScene({
  id: 'flip', toc: '1', heading: '日本語は「駅で」、英語は「で・駅」',
  items: [
    { a: { jp: '駅', en: 'the station', role: 'm', label: '名詞' }, b: { jp: 'で', en: 'at', role: 'x', label: '前置詞', jpLabel: '助詞など' }, say: ['日本語の「駅で」。「で」は、名詞の<em>後ろ</em>につきます。', '英語では逆。at が名詞の<em>前</em>に来て、<em>at the station</em>。'] },
    { a: { jp: '夕食', en: 'dinner', role: 'm', label: '名詞' }, b: { jp: 'の後に', en: 'after', role: 'x', label: '前置詞', jpLabel: '助詞など' }, say: ['「夕食の後に」も、英語では逆。<em>after dinner</em>。'] },
  ],
  outro: '名詞の前に置く言葉だから <em>前置詞</em>。「前置詞＋名詞」のまとまりが<em>前置詞句</em>です。',
});

const box = '<path d="M70 110 L95 85 H185 L160 110 Z" fill="#e8c98f" stroke="#1d2433" stroke-width="4" stroke-linejoin="round"/><path d="M160 110 L185 85 V150 L160 175 Z" fill="#c79f5c" stroke="#1d2433" stroke-width="4" stroke-linejoin="round"/><path d="M70 110 H160 V175 H70 Z" fill="#d9b273" stroke="#1d2433" stroke-width="4" stroke-linejoin="round"/>';
const ball = (x, y, r = 19) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.v}" stroke="#1d2433" stroke-width="4"/>`;
const openBox = `<path d="M60 90 L85 65 H185 L160 90 Z" fill="#a88245" stroke="#1d2433" stroke-width="4" stroke-linejoin="round"/>${ball(122, 88, 22)}<path d="M160 90 L185 65 V145 L160 170 Z" fill="#c79f5c" stroke="#1d2433" stroke-width="4" stroke-linejoin="round"/><path d="M60 90 H160 V170 H60 Z" fill="#d9b273" stroke="#1d2433" stroke-width="4" stroke-linejoin="round"/>`;
const desk = '<path d="M35 70 H205 V88 H35 Z" fill="#d9b273" stroke="#1d2433" stroke-width="4" stroke-linejoin="round"/><path d="M50 88 V175 M190 88 V175" stroke="#1d2433" stroke-width="10" stroke-linecap="round"/>';
const place = pictureScene({
  id: 'place', toc: '2', heading: '場所を表す前置詞',
  items: [
    { svg: openBox, word: 'in', jp: '〜の中に', say: '場所を表す前置詞を、絵でつかみましょう。<em>in</em> は、何かの中。' },
    { svg: box + ball(118, 78), word: 'on', jp: 'くっついて<br>（上・かべ）', say: '<em>on</em> は、くっついている。上だけでなく、かべの絵にも on を使います。' },
    { svg: desk + ball(120, 155), word: 'under', jp: '〜の下に', say: '<em>under</em> は、下。' },
    { svg: box + ball(40, 156), word: 'by', jp: '〜のすぐそばに', say: '<em>by</em> は、すぐそば。near は「近く」で、by より遠くてもかまいません。' },
    { svg: `<g transform="translate(-52,40) scale(.75)">${box}</g><g transform="translate(94,40) scale(.75)">${box}</g>${ball(121, 156, 16)}`, word: 'between', jp: '（2つ）の間に', say: '<em>between</em> は、2つの間。between A and B の形でよく使います。' },
    { svg: `<g transform="translate(-10,-35)">${box}</g>${ball(105, 160, 24)}`, word: 'in front of', jp: '〜の前に', say: '<em>in front of</em> は、前。3語でひとつの前置詞です。' },
  ],
});
const arrow = (d, id) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="${C.x}"/></marker></defs><path d="${d}" fill="none" stroke="${C.x}" stroke-width="10" stroke-linecap="round" marker-end="url(#${id})"/>`;
const house = (x) => `<g transform="translate(${x},0)"><path d="M-34 100 L0 66 L34 100 Z" fill="${C.v}" stroke="#1d2433" stroke-width="4" stroke-linejoin="round"/><path d="M-26 100 H26 V150 H-26 Z" fill="#fff" stroke="#1d2433" stroke-width="4"/><path d="M-8 150 V122 H8 V150" fill="#d9b273" stroke="#1d2433" stroke-width="4"/></g>`;
const road = (y, hgt) => `<rect x="5" y="${y}" width="230" height="${hgt}" fill="#9aa1b0"/><path d="M12 ${y + hgt / 2} H230" stroke="#fff" stroke-width="5" stroke-dasharray="20 14"/>`;
const move = pictureScene({
  id: 'move', toc: '2', heading: '動きを表す前置詞',
  items: [
    { svg: house(195) + arrow('M20 125 H140', 'a1'), word: 'to', jp: '〜へ<br>（着く先）', say: '次は動き。<em>to</em> は、向かっていく先。go to school の to です。' },
    { svg: house(45) + arrow('M95 125 H215', 'a2'), word: 'from', jp: '〜から<br>（出発点）', say: '<em>from</em> は、出発点。from A to B で「AからBまで」。' },
    { svg: openBox.replace(ball(122, 88, 22), '') + arrow('M30 25 Q105 0 120 62', 'a3'), word: 'into', jp: '〜の中へ', say: '<em>into</em> は、中へ入っていく動き。' },
    { svg: road(105, 60) + arrow('M20 80 H215', 'a4'), word: 'along', jp: '〜にそって', say: '<em>along</em> は、道や川にそって。' },
    { svg: road(75, 60) + arrow('M120 180 V38', 'a5'), word: 'across', jp: '〜を横切って', say: '<em>across</em> は、向こう側へ横切る動き。' },
    { svg: `<circle cx="120" cy="105" r="30" fill="${C.o}" stroke="#1d2433" stroke-width="4"/>` + arrow('M62 135 A66 66 0 1 1 150 164', 'a6'), word: 'around', jp: '〜のまわりを', say: '<em>around</em> は、まわりをぐるりと。' },
  ],
});

const TS = script(['時を表す at・on・in は、<em>時間の長さ</em>で使い分けます。', '<em>at</em> は、時計の1点。at seven「7時に」。', '<em>on</em> は、1日。on Sunday「日曜日に」、on May 5「5月5日に」。', '<em>in</em> は、もっと長い期間。in July「7月に」、in 2026、in summer。', '点は at、1日は on、長い期間は in。']);
const time = {
  id: 'time', toc: '2', versions: BOTH, duration: TS.end + 0.8, narration: TS.narration,
  setup(root) {
    const head = h('div', 'heading', '時を表す at・on・in'); head.style.top = '110px'; head.style.fontSize = '56px'; root.appendChild(head);
    const rows = [['at', '時刻（点）', 'at seven', '7時に', 34, C.v], ['on', '1日', 'on Sunday', '日曜日に', 230, C.x], ['in', '月・季節・年', 'in July', '7月に', 820, C.o]].map(([w, j, ex, ej, len, c], i) => {
      const g = h('div'); g.style.cssText = `position:absolute;left:0;top:${240 + i * 195}px;width:1920px;height:180px`;
      g.innerHTML = `<div class="badge" style="left:90px;top:22px;background:${c};font-size:58px;padding:4px 40px">${w}</div><div style="position:absolute;left:90px;top:122px;font-size:32px;font-weight:700;color:var(--sub)">${j}</div>
        <div style="position:absolute;left:400px;top:64px;width:860px;height:8px;border-radius:4px;background:var(--line)"></div><div class="bar" style="position:absolute;left:${830 - len / 2}px;top:51px;width:${len}px;height:34px;border-radius:17px;background:${c};transform-origin:50% 50%"></div>
        <div style="position:absolute;left:1340px;top:18px;font-size:64px;font-weight:900;color:${c}">${ex}</div><div style="position:absolute;left:1342px;top:108px;font-size:32px;font-weight:700;color:var(--sub)">「${ej}」</div>`;
      root.appendChild(g); return { g, bar: g.querySelector('.bar') };
    });
    return { head, rows };
  },
  render({ head, rows }, t) { fadeIn(head, t, 0); rows.forEach(({ g, bar }, i) => { const a = TS.at[i + 1]; fadeIn(g, t, a); bar.style.transform = `scaleX(${ease(seg(t, a + 0.4, a + 1.3))})`; }); },
};
const others = rowsScene({
  id: 'others', toc: '2', versions: FULL, heading: 'ほかにもよく使う前置詞',
  rows: [
    { tag: 'with', color: C.x, chunks: [{ en: 'I', role: 's' }, v('went'), m('to the zoo'), m('with my family.')], jp: '私は家族と動物園に行きました。', note: '〜といっしょに', say: '<em>with</em> は「〜といっしょに」。with a pen のように「〜を使って」の意味もあります。' },
    { tag: 'by', color: C.x, chunks: [{ en: 'She', role: 's' }, v('comes'), m('to school'), m('by bus.')], jp: '彼女はバスで学校に来ます。', note: '〜で（乗り物）', say: '乗り物の「〜で」は <em>by</em>。by bus、by train。a や the はつけません。' },
    { tag: 'for', color: C.x, chunks: [{ en: 'We', role: 's' }, v('talked'), m('for an hour.')], jp: '私たちは1時間話しました。', note: '〜の間', say: '<em>for</em> は時間の長さ「〜の間」。「〜のために」の意味でもよく使います。' },
  ],
});

const sec3 = sectionScene({ id: 'sec3', toc: '3', no: 3, title: '文のどこに置く？', sub: '前置詞句は「修飾語」', narration: [{ t: 0.5, text: '前置詞句は、文のどこに置くのでしょう？' }] });
const orderDemo = order({
  id: 'order', toc: '3', heading: '場所 → 時 の順で、文の後ろに置く',
  chunks: [{ jp: '私', p: 'は', en: 'I', role: 's' }, { jp: '日曜日', p: 'に', en: 'on Sundays.', role: 'm', q: 'いつ' }, { jp: '公園', p: 'で', en: 'in the park', role: 'm', q: 'どこで' }, { jp: 'テニス', p: 'を', en: 'tennis', role: 'o' }, { jp: 'します。', en: 'play', role: 'v' }],
  jpOrder: [0, 1, 2, 3, 4], enOrder: [0, 4, 3, 2, 1], sentence: 'I play tennis in the park on Sundays.',
  say: ['「私は日曜日に公園でテニスをします。」', '「日曜日に」「公園で」は、文をくわしくする<em>修飾語</em>（灰色）です。', '英語では、まず「だれが・どうする・何を」。修飾語はその後ろ。<em>場所 → 時</em>の順が基本です。'],
  done: '<em>I play tennis in the park on Sundays.</em>',
});
const front = rowsScene({
  id: 'front', toc: '3', heading: '時は、文の最初にも置ける',
  rows: [
    { tag: '後ろ', chunks: [{ en: 'I', role: 's' }, v('play'), { en: 'tennis', role: 'o' }, m('on Sundays.')], jp: '私は日曜日にテニスをします。', say: '時を表す前置詞句は、ふつうは文の後ろ。' },
    { tag: '前', color: C.x, chunks: [m('On Sundays,'), { en: 'I', role: 's' }, v('play'), { en: 'tennis.', role: 'o' }], jp: '日曜日には、私はテニスをします。', note: 'コンマで区切る', say: '「日曜日には」と先に言いたいときは、文の最初へ。後ろの語順は変わりません。' },
  ],
});

const sec4 = sectionScene({ id: 'sec4', toc: '4', no: 4, title: '名詞を説明する', sub: '机の上の本 → the book on the desk', narration: [{ t: 0.5, text: '前置詞句は、名詞を説明することもできます。' }] });
const nounFlip = swapScene({
  id: 'noun-flip', toc: '4', heading: '英語では、後ろから説明する',
  items: [
    { a: { jp: '机の上の', en: 'on the desk', role: 'm', label: '説明' }, b: { jp: '本', en: 'the book', role: 'o', label: '名詞' }, say: ['「机の上の本」。日本語は、説明が<em>前</em>。', '英語は、先に「本」。説明は<em>後ろ</em>からつけます。<em>the book on the desk</em>。'] },
    { a: { jp: '長い髪の', en: 'with long hair', role: 'm', label: '説明' }, b: { jp: '女の子', en: 'the girl', role: 'o', label: '名詞' }, say: ['「長い髪の女の子」も同じ。<em>the girl with long hair</em>。'] },
  ],
});
const nounUse = rowsScene({
  id: 'noun-use', toc: '4', heading: 'かたまりのまま、文に入れる',
  rows: [
    { tag: '主語に', color: C.s, chunks: [{ en: 'The book [on the desk]', role: 's' }, v('is', 'be動詞'), { en: 'mine.', role: 'c' }], mark: 1, jp: '机の上の本は私のものです。', say: '名詞と説明は、ひとかたまり。ここまで全部が主語です。' },
    { tag: '目的語に', color: C.o, chunks: [{ en: 'I', role: 's' }, v('know'), { en: 'the girl [with long hair].', role: 'o' }], mark: 1, jp: '私は長い髪の女の子を知っています。', say: 'こちらは、全部が目的語。長くなっても、語順のルールは同じです。' },
  ],
});

const sec5 = sectionScene({ id: 'sec5', toc: '5', versions: FULL, no: 5, title: '練習問題', sub: '絵を思いうかべて選ぼう', narration: [{ t: 0.5, text: '練習問題。絵を思いうかべて選ぼう。' }] });
const P = [
  { jp: 'ネコがいすの下にいます。', chunks: [{ en: 'The cat', role: 's' }, v('is', 'be動詞'), { en: 'under', role: 'x', label: '前置詞' }, m('the chair.')], blank: 2, options: ['on', 'under', 'in'], why: '「〜の下に」は <em>under</em>。' },
  { jp: '私は7時に起きます。', chunks: [{ en: 'I', role: 's' }, v('get up'), { en: 'at', role: 'x', label: '前置詞' }, m('seven.')], blank: 2, options: ['at', 'on', 'in'], why: '時刻は時計の1点なので <em>at</em>。' },
  { jp: '私たちは8月に沖縄へ行きました。', chunks: [{ en: 'We', role: 's' }, v('went'), m('to Okinawa'), { en: 'in', role: 'x', label: '前置詞' }, m('August.')], blank: 3, options: ['at', 'on', 'in'], why: '月は長い期間なので <em>in</em>。' },
].map((p, i) => fillBlankScene({ id: `fill${i + 1}`, toc: '5', no: i + 1, ...p }));
const p4 = order({
  id: 'practice4', toc: '5', practiceNo: 4, heading: '「私は放課後、図書館で本を読みます。」',
  chunks: [{ jp: '私', p: 'は', en: 'I', role: 's' }, { jp: '放課後', en: 'after school.', role: 'm', q: 'いつ' }, { jp: '図書館', p: 'で', en: 'in the library', role: 'm', q: 'どこで' }, { jp: '本', p: 'を', en: 'books', role: 'o' }, { jp: '読みます。', en: 'read', role: 'v' }],
  jpOrder: [0, 1, 2, 3, 4], enOrder: [0, 4, 3, 2, 1], sentence: 'I read books in the library after school.',
  say: '練習4　「私は放課後、図書館で本を読みます。」', done: '<em>I read books in the library after school.</em>　場所 → 時の順です。',
});
const p5 = fillBlankScene({ id: 'fill5', toc: '5', no: 5, jp: 'かべの絵は美しいです。', chunks: [{ en: 'The picture', role: 's' }, { en: 'on the wall', role: 'm', label: '説明' }, v('is', 'be動詞'), { en: 'beautiful.', role: 'c' }], blank: 1, options: ['in the wall', 'on the wall', 'the wall on'], why: 'くっついているので on。前置詞は名詞の前。説明は The picture の後ろ。' });

const summary = summaryScene({
  toc: '6', items: [`前置詞は名詞の<b>前</b>：駅で → ${col('x', 'at')} the station`, `時は ${col('x', 'at')}（時刻）・${col('x', 'on')}（日）・${col('x', 'in')}（月・季節・年）`, '文の後ろに 場所 → 時 の順で置く', `名詞を後ろから説明する：the book ${col('m', 'on the desk')}`],
  say: ['まとめ。前置詞は名詞の前。日本語とは順番が逆です。', '前置詞句を後ろにつけたせば、文はどんどんくわしくなります。'],
});
export const scenes = [
  titleScene({ kicker: '文法 Lv6', main: '前置詞と前置詞句', sub: '場所や時をつけたす', narration: [{ t: 1, text: '文法レベル6。in・on・at などの前置詞です。' }] }),
  flip, place, move, time, others, sec3, orderDemo, front, sec4, nounFlip, nounUse, sec5, ...P, p4, p5, summary,
];
