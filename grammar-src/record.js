// Records the in-app explainer animation to MP4:  node grammar-src/record.js
// Needs playwright + chromium and ffmpeg (libx264).
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');
const ROOT = path.resolve(__dirname, '..');
const APPS = [['wh-question-master.html', 'wh-question'], ['preposition-master.html', 'preposition']];
(async () => {
  for (const [file, id] of APPS) {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'rec-'));
    const b = await chromium.launch();
    const ctx = await b.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir: tmp, size: { width: 1280, height: 720 } } });
    const p = await ctx.newPage();
    const t0 = Date.now();
    await p.goto('file://' + path.join(ROOT, file) + '?rec=1');
    await p.waitForFunction(() => window.__V && window.__V.playing, null, { timeout: 10000 });
    const lead = (Date.now() - t0) / 1000;
    await p.waitForFunction(() => window.__videoDone === true, null, { timeout: 15 * 60 * 1000, polling: 500 });
    await p.waitForTimeout(1500);
    const v = p.video(); await ctx.close(); await b.close();
    const webm = await v.path();
    const out = path.join(ROOT, 'videos', `${id}-explainer.mp4`);
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-ss', String(Math.max(0, lead - 0.2)), '-i', webm, '-vf', 'fps=30,format=yuv420p', '-c:v', 'libx264', '-crf', '23', '-preset', 'medium', '-movflags', '+faststart', out]);
    fs.rmSync(tmp, { recursive: true, force: true });
    console.log('wrote', out, (fs.statSync(out).size / 1e6).toFixed(1), 'MB');
  }
})();
