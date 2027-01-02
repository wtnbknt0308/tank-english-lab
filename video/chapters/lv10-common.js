// Lv10〜Lv19 で使う、カード・区切り・練習問題の短い書き方
import { sectionScene, fillBlankScene, titleScene } from '../engine/scenes.js';
import { BOTH, FULL } from './lv4-common.js';

const card = (role, def) => (en, label = def, o = {}) => ({ en, role, ...(label ? { label } : {}), ...o });
export const s = card('s');
export const v = card('v');
export const be = card('v', 'be動詞');
export const o = card('o');
export const c = card('c');
export const m = card('m');
export const x = card('x', '');

export const title = (n, main, sub, text) => titleScene({ kicker: `文法 Lv${n}`, main, sub, narration: [{ t: 1, text }] });
export const sec = (no, main, sub, text, versions = BOTH) => sectionScene({ id: `sec${no}`, toc: String(no), versions, no, title: main, sub, narration: [{ t: 0.5, text }] });
/** 練習問題の区切りと、空所補充の問題をまとめて作る。list: [[日本語, カード, 空所の番号, 選択肢, 理由], …] */
export const practice = (no, sub, list) => [
  sec(no, '練習問題', sub, `練習問題。${sub}。`, FULL),
  ...list.map(([jp, chunks, blank, options, why], i) => fillBlankScene({ id: `fill${i + 1}`, toc: String(no), no: i + 1, jp, chunks, blank, options, why })),
];
export const toc = (...labels) => labels.map((label, i) => ({ key: String(i + 1), label }));
