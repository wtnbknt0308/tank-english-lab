// 文法 Lv5　人称代名詞
import { h, seg, fadeIn } from '../engine/parts.js';
import { titleScene, sectionScene, fillBlankScene } from '../engine/scenes.js';
import { BOTH, FULL, C, col, chg, script, rowsScene, tableScene, textScene, mistakeScene, summaryScene, change } from './lv4-common.js';

export const meta = {
  code: 'Lv5', title: '人称代名詞　名前の代わりに使う言葉',
  toc: [
    { key: '1', label: '代名詞とは' }, { key: '2', label: '位置で形が変わる' },
    { key: '3', label: '「〜のもの」' }, { key: '4', label: '練習' }, { key: '5', label: 'まとめ' },
  ],
};
const v = (en, label = '述部') => ({ en, role: 'v', label });

const hook = textScene({
  id: 'hook', toc: '1', heading: '同じ名前を、何度も言うと……',
  rows: [
    { tag: '名前だけ', html: 'This is Ken. Ken is my friend. I like Ken.', jp: 'こちらはケンです。ケンは私の友だちです。私はケンが好きです。', say: '友だちの紹介です。でも、Ken、Ken、Ken……。ちょっとくどいですね。' },
    { tag: '代名詞', color: C.x, html: `This is Ken. ${chg('He')} is my friend. I like ${chg('him')}.`, jp: 'こちらはケンです。彼は私の友だちです。私は彼が好きです。', say: ['2回目からは <em>he</em> や <em>him</em>。名前の代わりに使う言葉が<em>代名詞</em>です。'] },
  ],
  outro: 'あれ？ 同じケンなのに、<em>he</em> と <em>him</em>。形がちがいますね。',
});

const person = (x, color, s = 1, y = 0) => `<g transform="translate(${x},${y}) scale(${s})"><circle cx="0" cy="-58" r="26" fill="${color}"/><path d="M-38 50 V14 Q-38 -24 0 -24 Q38 -24 38 14 V50 Z" fill="${color}"/></g>`;
const PS = script(['代名詞は「だれのことか」で3つに分かれます。', '話している自分が <em>1人称</em>。I、仲間もいっしょなら we。', '話しかけている相手が <em>2人称</em>。1人でも2人以上でも you。', 'それ以外はみんな <em>3人称</em>。男性は he、女性は she、物や動物は it。2つ以上なら they。']);
const persons = {
  id: 'persons', toc: '1', versions: BOTH, duration: PS.end + 1, narration: PS.narration,
  setup(root) {
    const head = h('div', 'heading', 'だれのこと？'); head.style.top = '110px'; head.style.fontSize = '56px'; root.appendChild(head);
    const els = [
      ['1人称', '自分', 'I', 'we', C.s, person(110, C.s) + person(205, C.s, 0.62, 18).replace('<g ', '<g opacity=".35" ')],
      ['2人称', '相手', 'you', 'you', C.o, person(110, C.o) + person(205, C.o, 0.62, 18).replace('<g ', '<g opacity=".35" ')],
      ['3人称', 'それ以外', 'he / she / it', 'they', C.x, person(65, C.x, 0.85, 7) + person(150, C.v, 0.85, 7) + '<g fill="#7a8494"><ellipse cx="232" cy="28" rx="30" ry="20"/><circle cx="258" cy="2" r="15"/><path d="M249 -8 l3 -14 l8 9 Z M262 -11 l9 -9 l2 13 Z"/></g>'],
    ].map(([n, j, one, many, c, svg], i) => {
      const e = h('div', 'box'); e.style.cssText += `left:${130 + i * 565}px;top:230px;width:530px;height:590px;border-color:${c}`;
      e.innerHTML = `<div class="badge" style="left:24px;top:20px;background:${c}">${n}</div><div style="position:absolute;right:30px;top:28px;font-size:36px;font-weight:900;color:${c}">${j}</div>
        <svg viewBox="0 -95 280 150" style="position:absolute;left:75px;top:84px;width:380px;height:204px">${svg}</svg>
        <div style="position:absolute;left:0;right:0;top:312px;text-align:center;font-size:28px;font-weight:700;color:var(--sub)">1人・1つ</div><div style="position:absolute;left:0;right:0;top:342px;text-align:center;font-size:58px;font-weight:900">${one}</div>
        <div style="position:absolute;left:0;right:0;top:446px;text-align:center;font-size:28px;font-weight:700;color:var(--sub)">2人・2つ以上</div><div style="position:absolute;left:0;right:0;top:476px;text-align:center;font-size:58px;font-weight:900">${many}</div>`;
      root.appendChild(e); return e;
    });
    return { head, els };
  },
  render({ head, els }, t) { fadeIn(head, t, 0); els.forEach((e, i) => fadeIn(e, t, PS.at[i + 1])); },
};

const sec2 = sectionScene({ id: 'sec2', toc: '2', no: 2, title: '位置で形が変わる', sub: '〜は ・ 〜の ・ 〜を', narration: [{ t: 0.5, text: '代名詞は、文の中の位置で形が変わります。' }] });
const positions = rowsScene({
  id: 'positions', toc: '2', heading: '同じ「彼」でも、位置で形が変わる',
  intro: '日本語は「彼<em>は</em>・彼<em>の</em>・彼<em>を</em>」と助詞を変えます。英語は<em>言葉の形</em>を変えます。',
  rows: [
    { tag: '〜は・が', color: C.s, chunks: [{ en: '[He]', role: 's' }, v('is', 'be動詞'), { en: 'my friend.', role: 'c' }], mark: 1, jp: '彼は私の友だちです。', note: '主語の位置', say: '主語の位置では <em>he</em>。「彼は」。' },
    { tag: '〜の', color: C.c, chunks: [{ en: '[His] bag', role: 's' }, v('is', 'be動詞'), { en: 'new.', role: 'c' }], mark: 1, jp: '彼のかばんは新しいです。', note: '名詞の前', say: '名詞の前では <em>his</em>。「彼の」。後ろに必ず名詞が来ます。' },
    { tag: '〜を・に', color: C.o, chunks: [{ en: 'I', role: 's' }, v('like'), { en: '[him].', role: 'o' }], mark: 1, jp: '私は彼が好きです。', note: '目的語の位置', say: '動詞の後ろ、目的語の位置では <em>him</em>。「彼を・彼に」。' },
  ],
});
const T = [['私', 'I', 'my', 'me', 'mine'], ['あなた（たち）', 'you', 'your', 'you', 'yours'], ['彼', 'he', 'his', 'him', 'his'], ['彼女', 'she', 'her', 'her', 'hers'], ['それ', 'it', 'its', 'it', '—'], ['私たち', 'we', 'our', 'us', 'ours'], ['彼ら・それら', 'they', 'their', 'them', 'theirs'], ['名前（ケン）', 'Ken', "Ken's", 'Ken', "Ken's"]];
const table = tableScene({
  id: 'table', toc: '2', heading: '代名詞の表', widths: [300, 290, 290, 290, 330], colors: ['var(--sub)', C.s, C.c, C.o, C.x], size: 42, top: 205, height: 625, by: 'col',
  cols: ['', '〜は・が', '〜の', '〜を・に', '〜のもの'], rows: T,
  say: ['全部まとめると、この表になります。', '1列目「〜は」。主語の位置で使う形です。', '2列目「〜の」。my、your、his……。後ろに名詞が来ます。', '3列目「〜を・に」。目的語の位置で使う形です。', '4列目「〜のもの」。これは、このあと見ていきます。'],
  outro: ['声に出して、<em>I・my・me・mine</em>、<em>he・his・him・his</em> とリズムで覚えましょう。'],
});
const afterPrep = rowsScene({
  id: 'after-prep', toc: '2', heading: '前置詞の後ろも「〜を・に」の形',
  rows: [
    { tag: 'with', color: C.m, chunks: [{ en: 'I', role: 's' }, v('play'), { en: 'tennis', role: 'o' }, { en: 'with [her].', role: 'm' }], mark: 1, jp: '私は彼女とテニスをします。', say: 'with や for などの後ろも、「〜を・に」の形。<em>with her</em>「彼女と」。' },
    { tag: 'for', color: C.m, chunks: [{ en: 'This present', role: 's' }, v('is', 'be動詞'), { en: 'for [them].', role: 'm' }], mark: 1, jp: 'このプレゼントは彼らのためのものです。', say: '<em>for them</em>「彼らのために」。with she や for they とは言いません。' },
  ],
});
const bad = mistakeScene({
  id: 'mistake', toc: '2', bad: `<span class="bad">Me</span> like <span class="bad">he</span>.`, badJp: '「私は彼が好きです」と言いたい', good: `${col('s', 'I')} like ${col('o', 'him')}.`, goodJp: '「私は彼が好きです。」',
  say: ['よくあるまちがい。<em>Me like he.</em>', 'me は「私を」、he は「彼は」。位置と形が合っていません。', '主語の位置は <em>I</em>、目的語の位置は <em>him</em>。<em>I like him.</em>'],
});

const sec3 = sectionScene({ id: 'sec3', toc: '3', no: 3, title: '「〜のもの」', sub: 'mine / yours / his / hers', narration: [{ t: 0.5, text: '「私のもの」「彼のもの」という言い方です。' }] });
const mine = change({
  id: 'mine', toc: '3', heading: '「私のかばん」→「私のもの」<small>1語にまとめる</small>', rows: ['my＋名詞', '〜のもの'], jp: ['これは私のかばんです。', 'これは私のものです。'],
  chunks: [{ en: 'This', role: 's' }, { en: 'is', role: 'v', label: 'be動詞' }, { en: 'my bag.', en2: 'mine.', role: 'c' }],
  baseOrder: [0, 1, 2], newOrder: [0, 1, 2], changeAlt: [2], noteAt: 2, note: 'my bag → mine',
  say: ['「これは私のかばんです。」<em>This is my bag.</em>', '何の話かわかっているときは、my bag を1語にまとめて <em>mine</em>。', '<em>This is mine.</em>　mine の後ろに名詞はつけません。'],
});
const whose = rowsScene({
  id: 'whose', toc: '3', versions: FULL, heading: '「だれの？」と聞かれたら',
  rows: [
    { tag: '質問', color: C.x, chunks: [{ en: 'Whose pen', role: 'c' }, v('is', 'be動詞'), { en: 'this?', role: 's' }], jp: 'これはだれのペンですか？', say: '<em>Whose</em> は「だれの」。Whose pen is this?「これはだれのペンですか？」' },
    { tag: '答え', color: C.o, chunks: [{ en: 'It', role: 's' }, v('is', 'be動詞'), { en: 'hers.', role: 'c' }], jp: '（それは）彼女のものです。', say: '答えは <em>It is hers.</em>「彼女のものです。」her pen と言っても正解です。' },
  ],
});

const sec4 = sectionScene({ id: 'sec4', toc: '4', versions: FULL, no: 4, title: '練習問題', sub: '位置を見て、形を選ぼう', narration: [{ t: 0.5, text: '練習問題。位置を見て、形を選ぼう。' }] });
const P = [
  { jp: '私は彼女を知っています。', chunks: [{ en: 'I', role: 's' }, v('know'), { en: 'her.', role: 'o' }], blank: 2, options: ['she.', 'her.', 'hers.'], why: '動詞の後ろ、目的語の位置なので <em>her</em>。' },
  { jp: '彼らは私の友だちです。', chunks: [{ en: 'They', role: 's' }, v('are', 'be動詞'), { en: 'my friends.', role: 'c' }], blank: 0, options: ['They', 'Their', 'Them'], why: '主語の位置なので <em>They</em>。' },
  { jp: '私たちの先生は親切です。', chunks: [{ en: 'Our', role: 's', label: '主語（〜の）' }, { en: 'teacher', role: 's' }, v('is', 'be動詞'), { en: 'kind.', role: 'c' }], blank: 0, options: ['We', 'Us', 'Our'], why: '後ろに名詞 teacher があるので、「〜の」の形 <em>Our</em>。' },
  { jp: '私といっしょに来てください。', chunks: [{ en: 'Please', role: 'm', label: 'ていねい' }, v('come'), { en: 'with', role: 'm', label: '前置詞' }, { en: 'me.', role: 'm', label: '代名詞' }], blank: 3, options: ['I.', 'my.', 'me.'], why: '前置詞 with の後ろは「〜を・に」の形。<em>me</em>。' },
  { jp: 'この自転車は彼のものです。', chunks: [{ en: 'This bike', role: 's' }, v('is', 'be動詞'), { en: 'his.', role: 'c' }], blank: 2, options: ['he.', 'him.', 'his.'], why: '「彼のもの」は <em>his</em>。「彼の」と同じ形です。' },
].map((p, i) => fillBlankScene({ id: `fill${i + 1}`, toc: '4', no: i + 1, ...p }));

const summary = summaryScene({
  toc: '5', items: ['代名詞は、名前の代わりに使う言葉', `主語の位置：${col('s', 'I / he / she / we / they')}（〜は）`, `名詞の前：${col('c', 'my / his / her / our / their')}（〜の）`, `動詞・前置詞の後ろ：${col('o', 'me / him / her / us / them')}（〜を・に）`, `1語で「〜のもの」：${col('x', 'mine / his / hers / ours / theirs')}`],
  say: ['まとめ。代名詞は、名前の代わりに使う言葉。', '英語は位置が大事。どの位置に入るかを見て、形を選びましょう。'],
});
export const scenes = [
  titleScene({ kicker: '文法 Lv5', main: '人称代名詞', sub: '名前の代わりに使う言葉', narration: [{ t: 1, text: '文法レベル5。I・my・me・mine などの人称代名詞です。' }] }),
  hook, persons, sec2, positions, table, afterPrep, bad, sec3, mine, whose, sec4, ...P, summary,
];
