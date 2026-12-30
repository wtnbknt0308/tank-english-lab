// Exports all print sheets to worksheets/*.pdf:  node grammar-src/export-pdf.js
const { chromium } = require('playwright');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const APPS = [['wh-question-master.html', '疑問詞句'], ['preposition-master.html', '前置詞']];
const FMTS = [['fold', '生徒用'], ['ans', '先生用_解答']];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  for (const [file, name] of APPS) {
    await p.goto('file://' + path.join(ROOT, file) + '?tab=print');
    await p.waitForTimeout(800);
    for (const [fmt, label] of FMTS) {
      const n = await p.evaluate(fmt => {
        document.querySelector('#pprev').innerHTML = APP.prints.filter(x => !x.id.startsWith('wb')).map(x => x.render(fmt)).join('');
        return document.querySelectorAll('#pprev .page').length;
      }, fmt);
      await p.emulateMedia({ media: 'print' });
      const out = path.join(ROOT, 'worksheets', `${name}ワークシート_${label}.pdf`);
      await p.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
      await p.emulateMedia({ media: 'screen' });
      console.log(out, n, 'pages');
    }
    // 問題集（解説動画とセット）: 生徒用 + 別冊解答
    for (const [fmt, label] of [['fold', '生徒用'], ['ans', '解答']]) {
      const n = await p.evaluate(fmt => { document.querySelector('#pprev').innerHTML = APP.prints.filter(x => x.id.startsWith('wb')).map(x => x.render(fmt)).join(''); return document.querySelectorAll('#pprev .page').length; }, fmt);
      await p.emulateMedia({ media: 'print' });
      const out = path.join(ROOT, 'workbooks', `${name}問題集_${label}.pdf`);
      await p.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
      await p.emulateMedia({ media: 'screen' });
      console.log(out, n, 'pages');
    }
  }
  await b.close();
})();
