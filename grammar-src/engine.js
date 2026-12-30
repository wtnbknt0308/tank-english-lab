/* ===== Worksheet engine: tabs / video player / drill / print ===== */
/* ---------- print helpers (used by app data) ---------- */
const PRINT = {
  head(title, sub) { return `<div class="ph"><div><div class="pt">${title}</div><div class="ps">${sub || ''}</div></div><div class="nm">月　日　名前<span></span></div></div>`; },
  chunk(a, n) { const r = []; for (let i = 0; i < a.length; i += n) r.push(a.slice(i, i + n)); return r; },
  // rows: [{q, a}] ; fmt: fold|key|ans
  half(a) { return Math.ceil(a.length / 2); }, // every step = exactly 2 A4 pages
  fold(title, ins, rows, fmt) {
    const per = PRINT.half(rows), pages = PRINT.chunk(rows, per);
    const rh = Math.min(13, 212 / per).toFixed(1); // spread rows to fill the page
    const body = (rs, off, showAns, keyMode) => `<table class="ft">${rs.map((r, i) => `<tr style="height:${rh}mm"><td class="no">${off + i + 1}</td><td class="q">${r.q}</td><td class="w">${fmt === 'ans' ? `<span style="color:#c0392b;font-weight:800">${r.a}</span>` : ''}</td>${keyMode ? '' : `<td class="fold">✂</td><td class="ak${showAns ? '' : ' hid'}">${r.a}</td>`}</tr>`).join('')}</table>`;
    let h = pages.map((rs, pi) => `<div class="page">${PRINT.head(title, ins.sub)}<div class="pins">${ins.text}${fmt === 'fold' ? '　✂ 点線で右の答えを後ろに折ってから始めよう。' : ''}</div>${body(rs, pi * per, fmt === 'fold', fmt !== 'fold')}<div class="score">○　　/ ${rs.length}</div></div>`).join('');
    if (fmt === 'key') h += pages.map((rs, pi) => `<div class="page">${PRINT.head(title + '【解答】', ins.sub)}${`<table class="ft">${rs.map((r, i) => `<tr><td class="no">${pi * per + i + 1}</td><td class="q">${r.q}</td><td class="w" style="color:#c0392b;font-weight:800">${r.a}</td></tr>`).join('')}</table>`}</div>`).join('');
    return h;
  },
  // cells: [{img, a, hint}]
  grid(title, ins, cells, fmt, cols = 3) {
    const per = PRINT.half(cells), pages = PRINT.chunk(cells, per);
    const g = (cs, off, ans) => `<div class="pg" style="grid-template-columns:repeat(${cols},1fr)">${cs.map((c, i) => `<div class="c"><div class="n">${off + i + 1}</div>${c.img}${c.hint ? `<div class="hn">${c.hint}</div>` : ''}<div class="ln">${ans ? c.a : ''}</div></div>`).join('')}</div>`;
    const strip = (cs, off) => `<div class="astrip"><b>✂ ここで折って答えをかくす　▼答え</b><br>${cs.map((c, i) => `${off + i + 1}. ${c.a}`).join('　')}</div>`;
    let h = pages.map((cs, pi) => `<div class="page">${PRINT.head(title, ins.sub)}<div class="pins">${ins.text}</div>${g(cs, pi * per, fmt === 'ans')}${fmt === 'fold' ? strip(cs, pi * per) : ''}<div class="score">○　　/ ${cs.length}</div></div>`).join('');
    if (fmt === 'key') h += pages.map((cs, pi) => `<div class="page">${PRINT.head(title + '【解答】', ins.sub)}${g(cs, pi * per, true)}</div>`).join('');
    return h;
  }
  ,
  // ---- video-linked workbook (問題集): each lesson = exactly 2 A4 pages ----
  seed(str) { let h = 7; for (const c of str) h = (h * 31 + c.charCodeAt(0)) >>> 0; return () => ((h = (h * 1103515245 + 12345) >>> 0) / 4294967296); },
  mix(a, key) { const r = PRINT.seed(key), b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; },
  bl(s, show) {
    return String(s).replace(/\{([^}]+)\}/g, (_, a) => { const w = [...a.replace(/<[^>]+>/g, '')].reduce((n, c) => n + (/[\x00-\x7f]/.test(c) ? .58 : 1.05), 0);
      return `<span class="bl${show ? '' : ' h'}" style="min-width:${(Math.max(2.6, w) + 1.4).toFixed(1)}em">${a}</span>`; });
  },
  vlink(sc) {
    const st = []; let t = 0; APP.scenes.forEach(s => { st.push(t); t += s.d; });
    const f = x => `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`, [a, b] = sc;
    return { range: a === b ? `場面 ${a + 1}` : `場面 ${a + 1}〜${b + 1}`, time: `${f(st[a])}〜${f(st[b] + APP.scenes[b].d)}`, names: APP.scenes.slice(a, b + 1).map((s, i) => `<span class="ch">${a + i + 1}</span>${s.t}`).join('　') };
  },
  block(b, show, n0) {
    const H = b.h ? `<h3>${b.h}</h3>` : '';
    const st = b.grow ? ' grow' : '';
    if (b.t === 'memo') return `<div class="sec${st}">${H}<ol class="memo">${b.lines.map(l => `<li>${PRINT.bl(l, show)}</li>`).join('')}</ol></div>`;
    if (b.t === 'pics') return `<div class="sec${st}">${H}<div class="pg wbp" style="grid-template-columns:repeat(${b.cols || 5},1fr)">${b.cells.map((c, i) => `<div class="c"><div class="n">${i + 1}</div>${c.img}${c.hint ? `<div class="hn">${c.hint}</div>` : ''}<div class="ln">${show ? c.a : ''}</div></div>`).join('')}</div></div>`;
    if (b.t === 'choice') return `<div class="sec${st}">${H}<div class="chs" style="grid-template-columns:repeat(${b.cols || 1},1fr)">${b.items.map((it, i) => `<div class="chq"><span class="no">${i + 1}</span><span>${it.q}　（ ${it.opts.map(o => `<span class="opt${show && o === it.a ? ' ok' : ''}">${o}</span>`).join(' ・ ')} ）${it.after ? `<span class="en">${it.after}</span>` : ''}</span></div>`).join('')}</div></div>`;
    if (b.t === 'write') return `<div class="sec${st}">${H}<div class="wq ${b.cls || ''}" style="grid-template-columns:repeat(${b.cols || 1},1fr)">${b.items.map((it, i) => `<div class="wr" style="${b.rh ? `min-height:${b.rh}mm` : ''}"><span class="no">${i + 1}</span><span class="q">${it.q}</span><span class="w">${show ? it.a : ''}</span></div>`).join('')}</div></div>`;
    if (b.t === 'record') return `<div class="sec${st}">${H}<table class="rec"><tr><th></th>${['1回目', '2回目', '3回目'].map(x => `<th>${x}<br><small>月/日・点数</small></th>`).join('')}<th>合格<br><small>90点〜</small></th></tr>${b.rows.map(r => `<tr><td class="l">${r}</td><td>／　　点</td><td>／　　点</td><td>／　　点</td><td class="ok">☆</td></tr>`).join('')}</table></div>`;
    if (b.t === 'copy') return `<div class="sec grow">${H}<div class="cpy">${b.lines.map(l => `<div>${l}</div>`).join('')}</div><div class="rule"></div></div>`;
    if (b.t === 'html') return `<div class="sec${st}">${H}${b.html}</div>`;
    return '';
  },
  count(bs) { return bs.reduce((n, b) => n + (b.t === 'pics' ? b.cells.length : ['choice', 'write'].includes(b.t) ? b.items.length : b.t === 'memo' ? (b.lines.join('').match(/\{/g) || []).length : 0), 0); },
  wb(L, fmt) {
    const v = PRINT.vlink(L.sc), c = L.color || 'var(--ac)';
    const pg = (show, two) => {
      const bs = two ? L.p2 : L.p1, n = PRINT.count(bs);
      const band = `<div class="wbh"><span class="lno">Lesson ${L.no}</span><span class="tt">${L.title}${two ? '　<small>確認問題</small>' : '　<small>動画ノート</small>'}</span>${show ? '<span class="akey">解答</span>' : ''}</div>`;
      const vb = two ? `<div class="vbadge"><span>💡 <b>わからなかったら</b> 解説動画の <b>${v.range}</b>（${v.time}）をもう一度見よう。　自己採点：○＝すぐできた　△＝迷った　×＝できなかった</span></div>`
        : `<div class="vbadge"><b class="pl">▶</b><div><b>解説動画を見ながら書きこもう</b>　${v.range}（${v.time}）<br><span class="nm2">${v.names}</span></div><div class="cb">□ 1回目<br>□ 2回目</div></div>`;
      return `<div class="page wb" style="--wc:${c}">${PRINT.head(L.book, two ? '動画で学んだことを確認しよう' : '動画を見る → 書きこむ → 声に出す')}${band}${vb}${bs.map(b => PRINT.block(b, show)).join('')}<div class="wbf"><span>${two ? (L.tip || '×の問題は動画をもう一度見てから解き直そう。') : '書きこんだら、ノートを見ないで声に出して言ってみよう。'}</span><span class="sc2">○　　／ ${n}</span></div></div>`;
    };
    const pages = show => pg(show, false) + pg(show, true);
    return fmt === 'ans' ? pages(true) : fmt === 'key' ? pages(false) + pages(true) : pages(false);
  }
};

(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const strip = s => String(s).replace(/<[^>]+>/g, '');
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  };
  const params = new URLSearchParams(location.search);
  const REC = params.has('rec');
  document.documentElement.style.setProperty('--ac', APP.theme.ac);
  document.documentElement.style.setProperty('--ac2', APP.theme.ac2);

  /* ---------- speech ---------- */
  const TTS = {
    ok: 'speechSynthesis' in window,
    voice(lang) { const vs = speechSynthesis.getVoices(); return vs.find(v => v.lang.replace('_', '-').startsWith(lang)) || null; },
    en(text, rate = 0.9) {
      if (!TTS.ok || !text) return; speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(strip(text)); u.lang = 'en-US'; u.rate = rate; const v = TTS.voice('en'); if (v) u.voice = v; speechSynthesis.speak(u);
    },
    // Japanese narration with English runs read by an English voice
    narrate(text, onend) {
      if (!TTS.ok) { onend && onend(); return; }
      const t = strip(text).replace(/[「」『』]/g, ' ');
      const parts = t.match(/[A-Za-z][A-Za-z0-9 ',.?!~\-]*[A-Za-z0-9?!.]|[A-Za-z]|[^A-Za-z]+/g) || [t];
      const jv = TTS.voice('ja'), ev = TTS.voice('en');
      parts.forEach((p, i) => {
        if (!p.trim()) { if (i === parts.length - 1 && onend) setTimeout(onend, 0); return; }
        const isEn = /^[A-Za-z]/.test(p);
        const u = new SpeechSynthesisUtterance(p); u.lang = isEn ? 'en-US' : 'ja-JP'; u.rate = isEn ? 0.92 : 1.08;
        const v = isEn ? ev : jv; if (v) u.voice = v;
        if (i === parts.length - 1) { u.onend = onend; u.onerror = onend; }
        speechSynthesis.speak(u);
      });
    }
  };
  if (TTS.ok) speechSynthesis.onvoiceschanged = () => { };

  /* ---------- layout ---------- */
  const TABS = [['video', '🎬 解説動画'], ['list', '📖 一覧(意味・英語・イラスト)'], ['practice', '✏️ 練習'], ['print', '🖨 プリント']];
  document.body.innerHTML = `
  <header class="top"><div class="brand">TANK ENGLISH LAB</div><h1>${APP.title}</h1><div class="sub">${APP.sub}</div>
   <nav class="tabs">${TABS.map(([k, l]) => `<button data-tab="${k}">${l}</button>`).join('')}</nav></header>
  <main>
   <section class="tab" id="tab-video"><h2>🎬 解説動画 <span class="pill">文法・練習のしかた・チェックのしかた</span></h2>
     <div class="vwrap" id="vwrap"><div class="stage" id="stage"><div class="sc" id="sc"></div><div class="cap" id="cap"></div></div></div>
     <div class="vprog" id="vprog"><i></i></div>
     <div class="vctl"><button id="vplay">▶ 再生</button><button id="vprev">⏮</button><button id="vnext">⏭</button><button id="vre">↺ 最初から</button>
       <button id="vnar" title="ブラウザの音声で読み上げ">🔊 ナレーション</button><button id="vcap" class="on">字幕</button><button id="vfull">⛶ 全画面</button><span class="time" id="vtime"></span></div>
     <div class="chapters" id="chapters"></div>
     ${APP.workbook ? `<div class="wblinks"><b>📘 問題集との対応</b>（ボタンでその場面から再生 → 見終わったら問題集の Lesson を解こう）<div>${APP.workbook.map(L => `<button data-s="${L.sc[0]}">L${L.no} ${L.title}<small>場面${L.sc[0] + 1}${L.sc[1] > L.sc[0] ? '〜' + (L.sc[1] + 1) : ''}</small></button>`).join('')}</div></div>` : ''}
     <p class="note vnote">💡 <b>ナレーション</b>をONにすると、ブラウザの音声で字幕を読み上げます（日本語は日本語音声、英語は英語音声）。<br>
     ⌨ スペース：再生/一時停止 ・ ← →：前/次の場面。 同じ動画のMP4版は <b>videos/${APP.id}-explainer.mp4</b>（字幕入り・無音）にあります。</p>
   </section>
   <section class="tab" id="tab-list">${APP.renderList()}</section>
   <section class="tab" id="tab-practice"></section>
   <section class="tab" id="tab-print"></section>
  </main>`;
  const showTab = k => {
    document.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === k));
    document.querySelectorAll('section.tab').forEach(s => s.classList.toggle('on', s.id === 'tab-' + k));
    store.set('tel_' + APP.id + '_tab', k);
    if (k !== 'video') V.pause();
    fitStage();
  };
  document.querySelectorAll('.tabs button').forEach(b => b.onclick = () => showTab(b.dataset.tab));
  // list cards speak on click
  document.querySelectorAll('[data-say]').forEach(el => el.addEventListener('click', () => TTS.en(el.dataset.say)));

  /* ---------- video player ---------- */
  const stage = $('#stage'), sc = $('#sc'), capEl = $('#cap'), vwrap = $('#vwrap');
  function fitStage() {
    const w = REC ? 1280 : vwrap.clientWidth || 1280;
    const fs = document.fullscreenElement === vwrap;
    let s = w / 1280; if (fs) s = Math.min(innerWidth / 1280, innerHeight / 720);
    stage.style.transform = `scale(${s})`;
    if (fs) { stage.style.left = (innerWidth - 1280 * s) / 2 + 'px'; stage.style.top = (innerHeight - 720 * s) / 2 + 'px'; }
    else { stage.style.left = 0; stage.style.top = 0; }
    vwrap.style.height = fs ? '100vh' : (720 * s) + 'px';
  }
  addEventListener('resize', fitStage);
  document.addEventListener('fullscreenchange', fitStage);
  const SC = APP.scenes.map(s => ({ ...s, cap: typeof s.cap === 'string' ? [[0, s.cap]] : s.cap }));
  const total = SC.reduce((a, s) => a + s.d, 0);
  const startAt = SC.map((s, i) => SC.slice(0, i).reduce((a, x) => a + x.d, 0));
  const V = {
    i: 0, t: 0, playing: false, nar: false, hold: false, ci: -1, last: 0, ended: false,
    show(i) {
      V.i = Math.max(0, Math.min(SC.length - 1, i)); V.t = 0; V.ci = -1; V.hold = false; V.ended = false;
      if (TTS.ok) speechSynthesis.cancel();
      const s = SC[V.i];
      sc.innerHTML = (s.chip ? `<div class="chip">${s.chip}</div>` : '') + `<div class="logo">TANK ENGLISH LAB</div>` + s.html;
      sc.style.background = s.bg || '';
      V.caption(); V.ui();
    },
    caption() {
      const cs = SC[V.i].cap; let k = -1;
      cs.forEach((c, j) => { if (V.t >= c[0]) k = j; });
      if (k !== V.ci) {
        V.ci = k; capEl.innerHTML = k >= 0 ? `<span>${cs[k][1]}</span>` : '';
        if (V.nar && V.playing && k >= 0) { V.speaking = true; TTS.narrate(cs[k][1], () => { V.speaking = false; }); }
      }
    },
    tick(ts) {
      const dt = V.last ? Math.min(0.1, (ts - V.last) / 1000) : 0; V.last = ts;
      if (V.playing) {
        const cs = SC[V.i].cap, nextT = V.ci + 1 < cs.length ? cs[V.ci + 1][0] : SC[V.i].d;
        const wait = V.nar && V.speaking && V.t + dt >= nextT;
        stage.classList.toggle('paused', wait);
        if (!wait) {
          V.t += dt; V.caption();
          if (V.t >= SC[V.i].d) {
            if (V.i < SC.length - 1) V.show(V.i + 1);
            else { V.playing = false; V.ended = true; V.ui(); window.__videoDone = true; }
          }
        }
        V.ui(true);
      }
      requestAnimationFrame(V.tick);
    },
    play() { if (V.ended) V.show(0); V.playing = true; stage.classList.remove('paused'); V.ci = -1; V.caption(); V.ui(); },
    pause() { V.playing = false; stage.classList.add('paused'); if (TTS.ok) speechSynthesis.cancel(); V.speaking = false; V.ui(); },
    ui(light) {
      const el = startAt[V.i] + Math.min(V.t, SC[V.i].d);
      $('#vprog i').style.width = (el / total * 100) + '%';
      const f = x => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
      $('#vtime').textContent = `${f(el)} / ${f(total)}　場面 ${V.i + 1}/${SC.length}`;
      if (light) return;
      $('#vplay').textContent = V.playing ? '⏸ 一時停止' : '▶ 再生';
      document.querySelectorAll('#chapters button').forEach(b => b.classList.toggle('on', +b.dataset.i === chapterOf(V.i)));
    }
  };
  const chapterOf = i => { let c = 0; for (let j = 0; j <= i; j++) if (SC[j].t) c = j; return c; };
  $('#chapters').innerHTML = SC.map((s, i) => s.t ? `<button data-i="${i}">${f2(startAt[i])}　${s.t}</button>` : '').join('');
  function f2(x) { return `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`; }
  $('#vprog').innerHTML += SC.map((s, i) => s.t && i ? `<s style="left:${startAt[i] / total * 100}%"></s>` : '').join('');
  document.querySelectorAll('#chapters button').forEach(b => b.onclick = () => { V.show(+b.dataset.i); V.play(); });
  document.querySelectorAll('.wblinks button').forEach(b => b.onclick = () => { V.show(+b.dataset.s); V.play(); });
  $('#vprog').onclick = e => { const r = e.currentTarget.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width * total; let k = 0; startAt.forEach((s, i) => { if (x >= s) k = i; }); V.show(k); V.play(); };
  $('#vplay').onclick = () => V.playing ? V.pause() : V.play();
  $('#vprev').onclick = () => { V.show(V.i - 1); if (V.playing) V.play(); };
  $('#vnext').onclick = () => { V.show(V.i + 1); if (V.playing) V.play(); };
  $('#vre').onclick = () => { V.show(0); V.play(); };
  $('#vnar').onclick = e => { V.nar = !V.nar; e.currentTarget.classList.toggle('on', V.nar); if (!V.nar && TTS.ok) speechSynthesis.cancel(); else if (V.playing) { V.ci = -1; V.caption(); } };
  $('#vcap').onclick = e => { const on = stage.classList.toggle('nocap'); e.currentTarget.classList.toggle('on', !on); };
  $('#vfull').onclick = () => document.fullscreenElement ? document.exitFullscreen() : vwrap.requestFullscreen && vwrap.requestFullscreen();
  stage.onclick = () => V.playing ? V.pause() : V.play();
  document.addEventListener('keydown', e => {
    if (!$('#tab-video').classList.contains('on') || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.code === 'Space') { e.preventDefault(); V.playing ? V.pause() : V.play(); }
    if (e.key === 'ArrowRight') { V.show(V.i + 1); if (V.playing) V.play(); }
    if (e.key === 'ArrowLeft') { V.show(V.i - 1); if (V.playing) V.play(); }
  });
  V.show(0); // first scene animates as a poster; time advances only after ▶
  requestAnimationFrame(V.tick);

  /* ---------- practice ---------- */
  const PR = $('#tab-practice');
  const WK = 'tel_' + APP.id + '_weak';
  const weak = () => store.get(WK, {});
  const D = { mode: null, deck: [], i: 0, res: {}, shown: false, timer: null };
  const opt = store.get('tel_' + APP.id + '_opt', { n: '10', auto: '', order: 'shuffle', say: '1', weakOnly: '' });
  function renderModes() {
    const w = weak();
    PR.innerHTML = `<h2>✏️ 練習 <span class="pill">STEP順にやるのがおすすめ</span></h2>
    <div class="note">${APP.practiceGuide}</div>
    <h2>① 練習を選ぶ</h2>
    <div class="modes">${APP.modes.map(m => {
      const wn = m.cards().filter(c => w[c.id]).length;
      return `<button class="mode${D.mode === m.id ? ' on' : ''}" data-m="${m.id}"><span class="step">${m.step}</span>${wn ? `<span class="wk">苦手 ${wn}</span>` : ''}<span class="mi">${m.icon}</span><span class="ml">${m.label}</span>${m.desc}</button>`;
    }).join('')}</div>
    <div id="modeInfo"></div>`;
    PR.querySelectorAll('.mode').forEach(b => b.onclick = () => { D.mode = b.dataset.m; const m = APP.modes.find(x => x.id === D.mode); if (m.auto != null && !opt._touched) opt.auto = String(m.auto); renderModes(); $('#modeInfo').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    if (D.mode) renderOpts();
  }
  function renderOpts() {
    const m = APP.modes.find(x => x.id === D.mode); const all = m.cards(); const w = weak();
    const sel = (k, list) => `<select data-o="${k}">${list.map(([v, l]) => `<option value="${v}"${opt[k] === v ? ' selected' : ''}>${l}</option>`).join('')}</select>`;
    $('#modeInfo').innerHTML = `<h2>② ${m.icon} ${m.label} のやり方</h2>
     <div class="note"><ol class="howto">${m.howto.map(h => `<li>${h}</li>`).join('')}</ol></div>
     <div class="opts">
      <label>問題数 ${sel('n', [['10', '10問'], ['20', '20問'], ['all', `全部（${all.length}問）`]])}</label>
      <label>答えの自動表示 ${sel('auto', [['', 'しない（自分でめくる）'], ['2', '2秒（瞬間）'], ['3', '3秒'], ['5', '5秒']])}</label>
      <label>順番 ${sel('order', [['shuffle', 'ランダム'], ['seq', '一覧の順']])}</label>
      <label>英語の音声 ${sel('say', [['1', 'あり'], ['', 'なし']])}</label>
      <label><input type="checkbox" data-o="weakOnly" ${opt.weakOnly ? 'checked' : ''}> 苦手（△×）だけ（${all.filter(c => w[c.id]).length}問）</label>
     </div>
     <div class="row"><button class="btn" id="go">▶ スタート</button><button class="btn ghost" id="clrw">苦手の記録を消す</button></div>`;
    $('#modeInfo').querySelectorAll('[data-o]').forEach(el => el.onchange = () => { opt[el.dataset.o] = el.type === 'checkbox' ? (el.checked ? '1' : '') : el.value; if (el.dataset.o === 'auto') opt._touched = 1; store.set('tel_' + APP.id + '_opt', opt); });
    $('#go').onclick = () => start();
    $('#clrw').onclick = () => { const w = weak(); all.forEach(c => delete w[c.id]); store.set(WK, w); renderModes(); };
  }
  function start(list) {
    const m = APP.modes.find(x => x.id === D.mode);
    let deck = list || m.cards();
    if (!list && opt.weakOnly) { const w = weak(); const f = deck.filter(c => w[c.id]); if (f.length) deck = f; }
    if (opt.order === 'shuffle') deck = shuffle(deck);
    if (!list && opt.n !== 'all') deck = deck.slice(0, +opt.n);
    Object.assign(D, { deck, i: 0, res: {}, shown: false });
    PR.innerHTML = `<div class="drill" id="drill"></div><p class="kbd" style="margin-top:12px"><button class="btn ghost" id="quit">← 練習メニューにもどる</button></p>`;
    $('#quit').onclick = () => { clearTimeout(D.timer); renderModes(); };
    card();
  }
  function card() {
    const m = APP.modes.find(x => x.id === D.mode); const c = D.deck[D.i]; D.shown = false; clearTimeout(D.timer);
    const n = D.deck.length;
    $('#drill').innerHTML = `<div class="dbar"><span>${m.icon} ${m.label}</span><span>${D.i + 1} / ${n}</span></div>
     <div class="prog"><i style="width:${D.i / n * 100}%"></i></div>
     <div class="tbar" id="tbar"><i></i></div>
     <div class="qbox">${c.q}${c.qSay ? `<div><button class="say" data-s="${esc(c.qSay)}">🔊 問題を聞く</button></div>` : ''}</div>
     <div class="abox hide" id="abox">${c.a}${c.say ? `<div><button class="say" data-s="${esc(c.say)}">🔊 もう一度</button></div>` : ''}</div>
     <div id="gbox"><button class="btn blue reveal" id="rv">答えを見る（スペース）</button></div>
     <div class="kbd">⌨ スペース：答えを見る ／ 1：○ 2：△ 3：×</div>`;
    $('#drill').querySelectorAll('.say').forEach(b => b.onclick = () => TTS.en(b.dataset.s));
    $('#rv').onclick = reveal;
    if (c.qSay && opt.say) TTS.en(c.qSay);
    if (opt.auto) { const tb = $('#tbar'); tb.style.setProperty('--tt', opt.auto + 's'); tb.classList.add('run'); D.timer = setTimeout(reveal, +opt.auto * 1000); }
  }
  function reveal() {
    if (D.shown) return; D.shown = true; clearTimeout(D.timer); $('#tbar').classList.remove('run');
    const c = D.deck[D.i]; $('#abox').classList.remove('hide');
    if (c.say && opt.say) TTS.en(c.say);
    $('#gbox').innerHTML = `<div class="grade"><button class="g-o" data-g="o"><b>○</b>すぐ言えた</button><button class="g-d" data-g="d"><b>△</b>迷った・遅い</button><button class="g-x" data-g="x"><b>×</b>言えなかった</button></div>`;
    $('#gbox').querySelectorAll('button').forEach(b => b.onclick = () => grade(b.dataset.g));
  }
  function grade(g) {
    const c = D.deck[D.i]; D.res[c.id] = g;
    const w = weak(); w[c.id] = Math.max(0, (w[c.id] || 0) + (g === 'x' ? 2 : g === 'd' ? 1 : -1)); if (!w[c.id]) delete w[c.id]; store.set(WK, w);
    D.i++; if (D.i < D.deck.length) card(); else result();
  }
  function result() {
    const r = Object.values(D.res), o = r.filter(x => x === 'o').length, d = r.filter(x => x === 'd').length, x = r.filter(x => x === 'x').length;
    const pct = Math.round((o + d * 0.5) / r.length * 100);
    const msg = pct >= 90 ? '🎉 合格！次のSTEPへ進もう' : pct >= 70 ? '👍 あと少し！△×だけもう一度' : '💪 一覧で確認してから、△×をくり返そう';
    const miss = D.deck.filter(c => D.res[c.id] !== 'o');
    $('#drill').innerHTML = `<div class="result"><div>結果</div><div class="score">${pct}点</div>
     <div class="cnt"><span style="color:var(--ok)">○ ${o}</span><span style="color:var(--mid)">△ ${d}</span><span style="color:var(--ng)">× ${x}</span></div>
     <div style="font-weight:800">${msg}</div><div class="kbd">合格ライン：90点（○=1点・△=0.5点）</div>
     ${miss.length ? `<div class="miss">${miss.map(c => `<div><span>${D.res[c.id] === 'x' ? '×' : '△'} ${c.short || strip(c.q)}</span><span class="m">${c.ans || strip(c.a)}</span></div>`).join('')}</div>` : ''}
     <div class="row" style="justify-content:center;margin-top:12px">${miss.length ? `<button class="btn" id="again">△×だけもう一度（${miss.length}問）</button>` : ''}<button class="btn blue" id="re">同じ練習をもう一度</button><button class="btn ghost" id="menu">メニュー</button></div></div>`;
    if (miss.length) $('#again').onclick = () => start(miss);
    $('#re').onclick = () => start(); $('#menu').onclick = renderModes;
  }
  document.addEventListener('keydown', e => {
    if (!$('#tab-practice').classList.contains('on') || !$('#drill') || /INPUT|SELECT/.test(e.target.tagName)) return;
    if (e.code === 'Space' || e.key === 'Enter') { e.preventDefault(); if (!D.shown && D.i < D.deck.length) reveal(); }
    if (D.shown && ['1', '2', '3'].includes(e.key)) grade({ 1: 'o', 2: 'd', 3: 'x' }[e.key]);
  });
  renderModes();

  /* ---------- print ---------- */
  const PT = $('#tab-print');
  PT.innerHTML = `<h2>🖨 プリント（A4）</h2>
   <div class="pctl"><label>シート <select id="psel">${APP.prints.map(p => `<option value="${p.id}">${p.label}</option>`).join('')}</select></label>
   <label>形式 <select id="pfmt"><option value="fold">折って隠す式（答えは右・下に）</option><option value="key">問題のみ＋解答ページ</option><option value="ans">解答を書き込んだ版（先生用）</option></select></label>
   <button class="btn" id="pgo">🖨 印刷する</button></div>
   <p class="note" id="pdesc"></p><div class="pprev" id="pprev"></div>`;
  function renderPrint() {
    const p = APP.prints.find(x => x.id === $('#psel').value);
    $('#pdesc').innerHTML = p.desc + '<br>✂ <b>折って隠す式</b>：点線で答えを後ろに折り、書いたら開いて赤で丸つけ。<b>問題のみ＋解答ページ</b>：ペアやクラスでの確認用。';
    $('#pprev').innerHTML = p.render($('#pfmt').value);
  }
  $('#psel').onchange = $('#pfmt').onchange = renderPrint; $('#pgo').onclick = () => window.print();
  renderPrint();

  /* ---------- start ---------- */
  if (REC) {
    document.body.classList.add('rec'); showTab('video'); fitStage();
    setTimeout(() => { V.show(0); V.play(); }, 900);
  } else showTab(params.get('tab') || store.get('tel_' + APP.id + '_tab', 'video'));
  window.__V = V;
})();

