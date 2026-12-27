// Lv4〜Lv9 で共通に使う場面。字幕の長さから時刻を自動で決める。
import { h, ChunkRow, seg, ease, easeOutBack, mix, fadeIn, ROLE } from '../engine/parts.js';
import { transformScene, anchorStory, practiceTimes } from '../engine/scenes.js';

export const BOTH = ['full', 'digest'];
export const FULL = ['full'];
export const C = Object.fromEntries(Object.entries(ROLE).map(([k, v]) => [k, v.color]));
export const chg = (s) => `<span class="chg">${s}</span>`;
export const col = (role, s) => `<span style="color:${C[role]}">${s}</span>`;

/** 字幕1枚を読むのに必要な秒数（日本語1文字＝1、英数字＝0.5 として数える） */
export function readTime(text) {
  const s = text.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ');
  let w = 0;
  for (const ch of s) w += /[\u0000-\u00ff]/.test(ch) ? 0.5 : 1;
  return Math.max(3, Math.round((1.3 + w / 7.5) * 10) / 10);
}
/** 字幕の列に時刻をつける。返り値：{ narration, at:[各行の開始], end } */
export function script(lines, start = 0) {
  let t = start;
  const at = [], narration = [];
  for (const text of lines) { at.push(t); narration.push({ t, text }); t = Math.round((t + readTime(text)) * 10) / 10; }
  return { narration, at, end: t };
}
/** 行ごとに say（文字列か配列）を持つ場面の時刻表。say のない行は直前の行の少しあとに出る */
function rowScript(intro, rows, outro) {
  const lines = [...[intro ?? []].flat()], first = [];
  rows.forEach((r) => { first.push(r.say ? lines.length : -1); lines.push(...[r.say ?? []].flat()); });
  const outroIdx = lines.length;
  lines.push(...[outro ?? []].flat());
  const s = script(lines);
  let last = 0.6;
  const at = first.map((i) => { last = i >= 0 ? Math.max(0.6, s.at[i]) : last + 0.6; return last; });
  return { ...s, rowAt: at, outroAt: s.at[outroIdx] ?? s.end, end: s.end + 0.8 };
}

function heading(root, html, top = 110) { const e = h('div', 'heading'); e.style.top = top + 'px'; e.style.fontSize = '56px'; e.innerHTML = html; root.appendChild(e); return e; }
function badge(root, text, x, y, bg, size = 34) {
  const e = h('div', 'badge'); e.innerHTML = text; e.style.left = x + 'px'; e.style.top = y + 'px'; e.style.background = bg; e.style.fontSize = size + 'px';
  root.appendChild(e); return e;
}
/** 左づめのカード列を、拡大縮小できる入れ物に入れて作る */
function cardGroup(root, chunks, gap = 22) {
  const box = h('div'); box.style.cssText = 'position:absolute;left:0;top:0;width:0;height:0;transform-origin:0 0;';
  root.appendChild(box);
  const row = new ChunkRow(box, chunks, { y: 0, gap });
  const lay = (key) => { const xs = []; let x = 0; row.w[key].forEach((w) => { xs.push(x); x += w + gap; }); return { xs, w: row.w[key], total: x - gap }; };
  const a = lay('en'), b = lay('en2');
  return { box, row, a, b, total: Math.max(a.total, b.total) };
}

/**
 * 英文を何行か並べてくらべる。
 * rows: [{ tag, color, chunks, jp, note, say }]
 */
export function rowsScene({ id, toc, versions = BOTH, heading: hd, intro, rows, outro }) {
  const S = rowScript(intro, rows, outro);
  const n = rows.length;
  const pitch = { 1: 300, 2: 290, 3: 205, 4: 152 }[n], base = { 1: 1, 2: 0.95, 3: 0.78, 4: 0.6 }[n];
  const y0 = { 1: 380, 2: 260, 3: 232, 4: 228 }[n];
  return {
    id, toc, versions, duration: S.end, narration: S.narration,
    setup(root) {
      const head = heading(root, hd);
      const tags = rows.map((r) => (r.tag ? badge(root, r.tag, 56, 0, r.color ?? 'var(--sub)', n > 3 ? 28 : 32) : null));
      const X = Math.max(120, ...tags.map((e) => (e ? 56 + e.getBoundingClientRect().width + 36 : 0)));
      const notes = rows.map((r) => (r.note ? badge(root, r.note, 0, 0, 'var(--x)', n > 3 ? 28 : 32) : null));
      const groups = rows.map((r) => cardGroup(root, r.chunks));
      // 全部の行を同じ倍率にして、右のメモまで画面に収める
      const s = Math.min(base, ...groups.map((g, i) => (1870 - X - (notes[i] ? notes[i].getBoundingClientRect().width + 34 : 0)) / g.total));
      const jps = rows.map((r) => { const e = h('div', '', r.jp ? `「${r.jp}」` : ''); e.style.cssText = `position:absolute;font-size:${n > 3 ? 26 : 32}px;font-weight:700;color:var(--sub);white-space:nowrap`; root.appendChild(e); return e; });
      rows.forEach((r, i) => {
        const y = y0 + i * pitch, mid = y + 66 * s;
        groups[i].box.style.transform = `translate(${X}px, ${y}px) scale(${s})`;
        if (tags[i]) tags[i].style.top = mid - tags[i].getBoundingClientRect().height / 2 + 'px';
        if (notes[i]) { notes[i].style.left = X + groups[i].total * s + 34 + 'px'; notes[i].style.top = mid - notes[i].getBoundingClientRect().height / 2 + 'px'; }
        jps[i].style.left = X + 6 + 'px'; jps[i].style.top = y + (n === 2 || n === 1 ? 200 : 192) * s + 'px';
      });
      return { head, tags, notes, groups, jps };
    },
    render({ head, tags, notes, groups, jps }, t) {
      fadeIn(head, t, 0);
      rows.forEach((r, i) => {
        const a = S.rowAt[i], g = groups[i];
        if (tags[i]) fadeIn(tags[i], t, a);
        r.chunks.forEach((_, j) => g.row.set(j, { x: g.a.xs[j], w: g.a.w[j], lang: 1, colored: 1, label: 1, opacity: seg(t, a + 0.2 + j * 0.15, a + 0.6 + j * 0.15), mark: r.mark ? ease(seg(t, a + 1.6, a + 2.2)) : 0 }));
        fadeIn(jps[i], t, a + 0.8);
        if (notes[i]) fadeIn(notes[i], t, a + 1.6);
      });
    },
  };
}

/** 表。by:'row' なら1行ずつ、'col' なら1列ずつ出す。colors は列の文字色 */
export function tableScene({ id, toc, versions = BOTH, heading: hd, intro, cols, rows, widths, colors = [], by = 'row', say = [], outro, size = 44, top = 234, height = 585 }) {
  const count = by === 'row' ? rows.length : cols.length;
  const S = rowScript(intro, Array.from({ length: count }, (_, i) => ({ say: say[i] })), outro);
  return {
    id, toc, versions, duration: S.end, narration: S.narration,
    setup(root) {
      const head = heading(root, hd);
      const total = widths.reduce((a, b) => a + b, 0), X = (1920 - total) / 2;
      const rh = Math.min(120, height / (rows.length + (cols.some(Boolean) ? 1 : 0)));
      const y0 = top + (height - rh * (rows.length + (cols.some(Boolean) ? 1 : 0))) / 2;
      const cell = (r, c, html, isHead) => {
        const e = h('div'); const x = X + widths.slice(0, c).reduce((a, b) => a + b, 0);
        e.style.cssText = `position:absolute;left:${x + 5}px;top:${y0 + r * rh + 4}px;width:${widths[c] - 10}px;height:${rh - 8}px;border-radius:14px;display:flex;align-items:center;justify-content:center;text-align:center;white-space:nowrap;font-weight:900;font-size:${isHead ? Math.min(34, size) : size}px;`
          + (isHead ? `background:${colors[c] ?? 'var(--sub)'};color:#fff;` : `background:#fff;border:3px solid var(--line);color:${colors[c] ?? 'var(--ink)'};`);
        e.innerHTML = `<span>${html}</span>`; root.appendChild(e);
        // はみ出すときは文字を小さくする
        let fs = parseFloat(e.style.fontSize);
        while (fs > 24 && e.firstChild.getBoundingClientRect().width > widths[c] - 30) { fs -= 1; e.style.fontSize = fs + 'px'; }
        return e;
      };
      const hasHead = cols.some(Boolean);
      const heads = hasHead ? cols.map((c, j) => cell(0, j, c, true)) : [];
      const cells = rows.map((r, i) => r.map((c, j) => cell(i + (hasHead ? 1 : 0), j, c, false)));
      return { head, heads, cells };
    },
    render({ head, heads, cells }, t) {
      fadeIn(head, t, 0);
      heads.forEach((e, j) => fadeIn(e, t, by === 'col' ? S.rowAt[j] : 0.4 + j * 0.1));
      cells.forEach((r, i) => r.forEach((e, j) => fadeIn(e, t, by === 'col' ? S.rowAt[j] + i * 0.08 : S.rowAt[i] + j * 0.2)));
    },
  };
}

/** よくあるまちがい。bad の中の <span class="bad"> に線を引く。say は3つ（まちがい・理由・正しい文） */
export function mistakeScene({ id, toc, versions = FULL, heading: hd = 'よくあるまちがい', bad, good, badJp = '', goodJp = '', say }) {
  const S = script(say);
  return {
    id, toc, versions, duration: S.end + 1, narration: S.narration,
    setup(root) {
      const head = heading(root, hd);
      const line = (top, html, size) => { const e = h('div', 'sentence'); e.style.top = top + 'px'; e.style.fontSize = size + 'px'; e.innerHTML = `<span>${html}</span>`; root.appendChild(e); return e; };
      const mk = (top, html) => { let size = 80; let e = line(top, html, size); while (e.firstChild.getBoundingClientRect().width > 1400) { size -= 2; e.style.fontSize = size + 'px'; } return e; };
      const b = mk(300, bad), g = mk(580, good);
      const bj = line(420, badJp, 34), gj = line(700, goodJp, 34); bj.style.color = gj.style.color = 'var(--sub)';
      const sign = (cls, ch, line, top) => { const e = h('div', `mark ${cls}`, ch); e.style.fontSize = '120px'; e.style.left = line.firstChild.getBoundingClientRect().left - 160 + 'px'; e.style.top = top + 'px'; root.appendChild(e); return e; };
      const ng = sign('ng', '✗', b, 260), ok = sign('ok', '✓', g, 540);
      const strikes = [...b.querySelectorAll('.bad')].map((e) => {
        const r = e.getBoundingClientRect(); const s = h('div');
        s.style.cssText = `position:absolute;height:10px;background:#e0483e;border-radius:5px;left:${r.left - 6}px;top:${r.top + r.height / 2}px;`; s._w = r.width + 12;
        root.appendChild(s); return s;
      });
      return { head, b, g, bj, gj, ng, ok, strikes };
    },
    render(st, t) {
      const [, t1, t2] = S.at;
      fadeIn(st.head, t, 0); fadeIn(st.b, t, 0.4, 0.5, 0); fadeIn(st.bj, t, 0.8);
      st.ng.style.opacity = seg(t, t1, t1 + 0.2); st.ng.style.transform = `scale(${easeOutBack(seg(t, t1, t1 + 0.5))})`;
      st.strikes.forEach((s) => { s.style.width = s._w * ease(seg(t, t1 + 0.7, t1 + 1.4)) + 'px'; });
      fadeIn(st.g, t, t2); fadeIn(st.gj, t, t2 + 0.4);
      st.ok.style.opacity = seg(t, t2 + 0.6, t2 + 0.8); st.ok.style.transform = `scale(${easeOutBack(seg(t, t2 + 0.6, t2 + 1.1))})`;
    },
  };
}

/** まとめ。items は HTML の配列、say は字幕 */
export function summaryScene({ id = 'summary', toc, versions = BOTH, heading: hd = 'まとめ', items, say }) {
  const S = script(say);
  return {
    id, toc, versions, duration: S.end + 2, narration: S.narration,
    setup(root) {
      const head = heading(root, hd);
      const gap = Math.min(145, 590 / items.length);
      const els = items.map((html, i) => {
        const el = h('div', 'box'); el.style.cssText += `left:160px;width:1600px;top:${236 + i * gap}px;height:${gap - 26}px;display:flex;align-items:center;padding:0 40px;font-weight:700;white-space:nowrap;font-size:42px`;
        el.innerHTML = `<span><span style="color:var(--accent);font-weight:900;margin-right:24px">${i + 1}</span>${html}</span>`;
        root.appendChild(el);
        let fs = 42; while (el.firstChild.getBoundingClientRect().width > 1510 && fs > 26) { fs -= 1; el.style.fontSize = fs + 'px'; }
        return el;
      });
      return { head, els };
    },
    render({ head, els }, t) {
      fadeIn(head, t, 0);
      const step = Math.min(2, (S.end - 2) / els.length);
      els.forEach((el, i) => fadeIn(el, t, 0.6 + i * step));
    },
  };
}

/** transformScene の時刻を字幕から決める。say は3つ（1行目／変化／完成文） */
export function change({ say, practice, ...o }) {
  if (practice) {
    const think = 7, a = readTime(say[1]), b = readTime(say[2]);
    return transformScene({ ...o, practice, think, versions: FULL,
      T: { show: 0, copy: 0.6, peek: 0.6, insert: 3, alt: 4.5, note: 5, mark: 99, end: 3 + Math.max(a, 3) + b + 1 },
      narration: [{ t: 0, text: say[0] }, { t: 11, text: say[1] }, { t: 11 + Math.max(a, 3), text: say[2] }] });
  }
  const i = Math.max(4, readTime(say[0])), c = i + Math.max(4, readTime(say[1]));
  return transformScene({ ...o, T: { show: 0, copy: 1.5, insert: i, alt: i + 1.6, note: i + 2, mark: 99, end: c + readTime(say[2]) + 1 },
    narration: [{ t: 0, text: say[0] }, { t: i, text: say[1] }, { t: c, text: say[2] }] });
}

/** 日本語 → 英語の語順。Lv1 と同じ並べ替え */
export function order({ toc, say, done, practiceNo, ...o }) {
  const n = o.chunks.length;
  if (practiceNo) {
    const T = practiceTimes(n, 10);
    return { ...anchorStory({ ...o, versions: FULL, T, practice: { no: practiceNo, think: 10 },
      narration: [{ t: 0, text: say }, { t: T.think0, text: '英語の順番に並べてみよう。止めて考えてもOK！' }, { t: T.answer, text: '答えを見てみよう。だれが → どうする → 何を → 修飾語。' }, { t: T.done, text: done }] }), toc };
  }
  const S = script(say), move = S.at[2], step = 1.1, flip = Math.max(move + n * step + 0.6, S.at[3] ?? 0), end = flip + n * 0.35 + 1;
  const T = { split: 1, glow: 2.6, color: S.at[1], anchors: S.at[1] + 2.4, move, step, flip, done: end, end: end + Math.max(4.5, readTime(done) + 1) };
  return { ...anchorStory({ ...o, T, narration: [...S.narration.slice(0, 3), { t: end, text: done }] }), toc };
}

/**
 * 日本語と英語で前後が逆になることを見せる。items: [{ a:{jp,en,role,label}, b:{...}, say:[日本語, 英語] }]
 * 日本語は a b の順、英語は b a の順。
 */
export function swapScene({ id, toc, versions = BOTH, heading: hd, intro, items, outro }) {
  const S = rowScript(intro, items, outro);
  const pitch = { 1: 300, 2: 280, 3: 200 }[items.length], s = { 1: 1, 2: 0.95, 3: 0.8 }[items.length];
  return {
    id, toc, versions, duration: S.end, narration: S.narration,
    setup(root) {
      const head = heading(root, hd);
      const gs = items.map((it, i) => {
        const y = (items.length === 1 ? 380 : 250) + i * pitch;
        const left = cardGroup(root, [it.a, it.b].map((c) => ({ ...c, label: c.jpLabel ?? c.label }))), right = cardGroup(root, [it.a, it.b]);
        const jt = left.row.w.jp[0] + 22 + left.row.w.jp[1];
        const et = right.a.total;
        const k = Math.min(s, 760 / jt, 860 / et);
        left.box.style.transform = `translate(${480 - jt * k / 2}px, ${y}px) scale(${k})`;
        right.box.style.transform = `translate(${1430 - et * k / 2}px, ${y}px) scale(${k})`;
        const ar = h('div', 'sentence', '→'); ar.style.cssText += `left:890px;right:auto;width:80px;top:${y + 20 * k}px;font-size:${70 * k}px;color:var(--sub)`; root.appendChild(ar);
        return { left, right, ar };
      });
      return { head, gs };
    },
    render({ head, gs }, t) {
      fadeIn(head, t, 0);
      gs.forEach(({ left, right, ar }, i) => {
        const a = S.rowAt[i], two = Array.isArray(items[i].say) && items[i].say.length > 1;
        const b = a + (two ? readTime(items[i].say[0]) : 1.4);
        const jw = left.row.w.jp, ew = right.row.w.en;
        const jx = [0, jw[0] + 22], ex = [ew[1] + 22, 0];
        const p = ease(seg(t, b + 0.3, b + 1.6)), fl = ease(seg(t, b + 1.4, b + 2.1));
        [0, 1].forEach((j) => {
          left.row.set(j, { x: jx[j], w: jw[j], colored: 1, label: 1, opacity: seg(t, a + 0.2 + j * 0.2, a + 0.6 + j * 0.2) });
          const w = mix(jw[j], ew[j], fl);
          right.row.set(j, { x: mix(jx[j], ex[j], p), w, colored: 1, label: 1, lang: fl, opacity: seg(t, b, b + 0.4), lift: (j ? -1 : 1) * 90 * Math.sin(Math.PI * p) });
        });
        ar.style.opacity = seg(t, b, b + 0.4);
      });
    },
  };
}

/**
 * 主節と従属節を、2つの大きなわくで見せる。swap を渡すと、途中で前後を入れかえる。
 * main / sub: { chunks, tag }、say: [最初, 主節, 従属節, (入れかえ), (まとめ)]、jp: [入れかえ前, 後]
 */
export function clauseScene({ id, toc, versions = BOTH, heading: hd, main, sub, say, jp, swap = false }) {
  const S = script(say);
  return {
    id, toc, versions, duration: S.end + 1, narration: S.narration,
    setup(root) {
      const head = heading(root, hd);
      const mk = (o, color, name) => {
        const frame = h('div'); frame.style.cssText = `position:absolute;left:0;top:0;height:270px;border-radius:34px;border:6px solid ${color};background:${color}14;`; root.appendChild(frame);
        const g = cardGroup(root, o.chunks);
        const tag = badge(root, name, 0, 0, color, 34);
        return { frame, g, tag };
      };
      const m = mk(main, C.s, main.tag ?? '主節（中心の文）'), s = mk(sub, C.x, sub.tag ?? '従属節（そえる文）');
      const k = Math.min(0.9, (1810 - 40 - 4 * 34) / (m.g.total + s.g.total));
      const mkj = (text) => { const e = h('div', 'sentence', text ? `「${text}」` : ''); e.style.top = '700px'; e.style.fontSize = '42px'; e.style.color = 'var(--sub)'; root.appendChild(e); return e; };
      return { head, m, s, k, j1: mkj(jp[0]), j2: mkj(jp[1] ?? '') };
    },
    render({ head, m, s, k, j1, j2 }, t) {
      fadeIn(head, t, 0);
      const p = swap ? ease(seg(t, S.at[3], S.at[3] + 1.8)) : 0;
      const alt = swap ? ease(seg(t, S.at[3] + 1.4, S.at[3] + 2)) : 0;
      const wOf = (g) => mix(g.a.total, g.b.total, alt) * k + 68;
      const wm = wOf(m.g), ws = wOf(s.g), X = (1920 - wm - ws - 40) / 2, Y = 380;
      const put = (o, chunks, x, w, lift, a, isSub) => {
        const op = seg(t, a, a + 0.5), y = Y - lift;
        o.frame.style.transform = `translate(${x}px, ${y}px)`; o.frame.style.width = w + 'px'; o.frame.style.opacity = isSub || true ? op : 1;
        o.g.box.style.transform = `translate(${x + 34}px, ${y + 135 - 85 * k}px) scale(${k})`;
        o.tag.style.left = x + w / 2 + 'px'; o.tag.style.top = y - 34 + 'px'; o.tag.style.transform = 'translateX(-50%)'; o.tag.style.opacity = op;
        chunks.forEach((_, j) => o.g.row.set(j, { x: mix(o.g.a.xs[j], o.g.b.xs[j], alt), w: mix(o.g.a.w[j], o.g.b.w[j], alt), lang: 1, colored: 1, label: 1, alt, opacity: seg(t, a + 0.1 + j * 0.12, a + 0.5 + j * 0.12) }));
      };
      const hop = Math.sin(Math.PI * p);
      put(m, main.chunks, mix(X, X + ws + 40, p), wm, -150 * hop, S.at[1], false);
      put(s, sub.chunks, mix(X + wm + 40, X, p), ws, 60 * hop, S.at[2], true);
      fadeIn(j1, t, S.at[2] + 1); if (swap) { j1.style.opacity = Math.min(+j1.style.opacity, 1 - seg(t, S.at[3], S.at[3] + 0.4)); fadeIn(j2, t, S.at[3] + 2); } else j2.style.opacity = 0;
    },
  };
}

/** 絵の一覧（3列）。items: [{ svg, word, jp }]、say は 'each' のように item.say に書く */
export function pictureScene({ id, toc, versions = BOTH, heading: hd, intro, items, outro }) {
  const S = rowScript(intro, items, outro);
  return {
    id, toc, versions, duration: S.end, narration: S.narration,
    setup(root) {
      const head = heading(root, hd);
      const els = items.map((it, i) => {
        const e = h('div', 'box'); e.style.cssText += `left:${180 + (i % 3) * 530}px;top:${236 + Math.floor(i / 3) * 302}px;width:500px;height:284px;`;
        e.innerHTML = `<svg viewBox="0 0 240 200" style="position:absolute;left:8px;top:22px;width:285px;height:237px">${it.svg}</svg>
          <div style="position:absolute;left:285px;right:8px;top:62px;text-align:center;font-size:${it.word.length > 8 ? 34 : it.word.length > 5 ? 43 : 54}px;line-height:1.3;font-weight:900;color:${C.x}">${it.word}</div>
          <div style="position:absolute;left:285px;right:8px;top:158px;text-align:center;font-size:26px;font-weight:700;color:var(--sub);line-height:1.35">${it.jp}</div>`;
        root.appendChild(e); return e;
      });
      return { head, els };
    },
    render({ head, els }, t) { fadeIn(head, t, 0); els.forEach((e, i) => fadeIn(e, t, S.rowAt[i])); },
  };
}

/** 文のまとまりを何行か見せる。rows: [{ tag, color, html, jp, say }]。.chg は say のあと光る */
export function textScene({ id, toc, versions = BOTH, heading: hd, intro, rows, outro }) {
  const S = rowScript(intro, rows, outro);
  const pitch = Math.min(150, 590 / rows.length);
  return {
    id, toc, versions, duration: S.end, narration: S.narration,
    setup(root) {
      const head = heading(root, hd);
      const els = rows.map((r, i) => {
        const e = h('div', 'box'); e.style.cssText += `left:110px;width:1700px;top:${236 + i * pitch}px;height:${pitch - 24}px;`;
        const tag = r.tag ? `<div class="badge" style="left:24px;top:50%;transform:translateY(-50%);background:${r.color ?? 'var(--sub)'};font-size:30px">${r.tag}</div>` : '';
        e.innerHTML = `${tag}<div class="tx" style="position:absolute;left:${r.tag ? 250 : 44}px;top:${r.jp ? 8 : 0}px;${r.jp ? '' : 'bottom:0;'}display:flex;align-items:center;font-size:48px;line-height:1.2;font-weight:900;white-space:pre"><span>${r.html}</span></div>
          <div style="position:absolute;left:${r.tag ? 252 : 46}px;bottom:6px;font-size:28px;font-weight:700;color:var(--sub)">${r.jp ? `「${r.jp}」` : ''}</div>`;
        root.appendChild(e);
        const tx = e.querySelector('.tx'); let fs = 48; while (fs > 28 && tx.firstChild.getBoundingClientRect().right > 1780) { fs -= 1; tx.style.fontSize = fs + 'px'; }
        return e;
      });
      return { head, els, hl: els.map((e) => [...e.querySelectorAll('.chg')]) };
    },
    render({ head, els, hl }, t) {
      fadeIn(head, t, 0);
      els.forEach((e, i) => {
        fadeIn(e, t, S.rowAt[i]);
        const p = ease(seg(t, S.rowAt[i] + 0.9, S.rowAt[i] + 1.4));
        hl[i].forEach((c) => { c.style.background = `rgba(242,157,18,${p})`; c.style.color = p > 0.5 ? '#fff' : 'var(--ink)'; });
      });
    },
  };
}

const LINK = {
  add: '<path d="M50 22V78M22 50H78"/>',
  turn: '<path d="M22 36H74L60 22M78 64H26L40 78"/>',
  next: '<path d="M18 50H80L58 28M80 50L58 72"/>',
  back: '<path d="M82 50H20L42 28M20 50L42 72"/>',
  fork: '<path d="M18 50H42L76 24M42 50L76 76"/>',
};
/** 2つの文を、つなぐ言葉でつなぐ。rows: [{ a, w, icon, b, jp, mean, say }] */
export function linkScene({ id, toc, versions = BOTH, heading: hd, intro, rows, outro }) {
  const S = rowScript(intro, rows, outro);
  const pitch = Math.min(200, 600 / rows.length);
  return {
    id, toc, versions, duration: S.end, narration: S.narration,
    setup(root) {
      const head = heading(root, hd);
      const y0 = 238 + (600 - pitch * rows.length) / 2;
      const els = rows.map((r, i) => {
        const y = y0 + i * pitch;
        const box = (x, html) => { const e = h('div', 'box'); e.style.cssText += `left:${x}px;top:${y}px;width:690px;height:84px;display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:900;white-space:nowrap`; e.innerHTML = `<span>${html}</span>`; root.appendChild(e); let fs = 40; while (e.firstChild.getBoundingClientRect().width > 650) { fs -= 1; e.style.fontSize = fs + 'px'; } return e; };
        const a = box(70, r.a), b = box(1160, r.b);
        const c = h('div'); c.style.cssText = `position:absolute;left:780px;top:${y - 2}px;width:360px;height:92px;border-radius:46px;background:${C.x};color:#fff;font-weight:900;font-size:${r.w.length > 7 ? 38 : 46}px;display:flex;align-items:center;justify-content:center;gap:14px;`;
        c.innerHTML = `<svg viewBox="0 0 100 100" width="62" height="62" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round">${LINK[r.icon]}</svg><span>${r.w}</span>`; root.appendChild(c);
        const j = h('div', 'sentence'); j.style.cssText += `top:${y + 98}px;font-size:28px;color:var(--sub);font-weight:700`; j.innerHTML = `${r.mean ? `<span style="color:${C.x};font-weight:900">${r.mean}</span>　` : ''}「${r.jp}」`; root.appendChild(j);
        return { a, b, c, j };
      });
      return { head, els };
    },
    render({ head, els }, t) {
      fadeIn(head, t, 0);
      els.forEach(({ a, b, c, j }, i) => {
        const s = S.rowAt[i];
        fadeIn(a, t, s); fadeIn(b, t, s + 0.4);
        c.style.opacity = seg(t, s + 1, s + 1.2); c.style.transform = `scale(${easeOutBack(seg(t, s + 1, s + 1.6))})`;
        fadeIn(j, t, s + 1.4);
      });
    },
  };
}
