import { spawn } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';

const root = path.resolve('.');
const out = path.join(root, 'artifacts/qa/matching-storage');
const port = 5298;
const debug = 9398;
fs.mkdirSync(out, { recursive: true });

const mime = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg'
};

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const file = path.resolve(root, '.' + (url.pathname === '/' ? '/index.html' : decodeURIComponent(url.pathname)));
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.writeHead(404);
    res.end();
    return;
  }
  res.writeHead(200, { 'Content-Type': (mime[path.extname(file)] || 'application/octet-stream') + '; charset=utf-8' });
  fs.createReadStream(file).pipe(res);
});
await new Promise(resolve => server.listen(port, '127.0.0.1', resolve));

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'matching-storage-chrome-'));
const launchLog = fs.openSync(path.join(out, 'chrome-launch.txt'), 'w');
const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
  '--headless=new', '--no-first-run', '--no-default-browser-check', '--disable-background-networking',
  `--remote-debugging-port=${debug}`, `--user-data-dir=${profile}`, 'about:blank'
], { windowsHide: true, stdio: ['ignore', launchLog, launchLog] });

let ws;
let id = 0;
const pending = new Map();
const exceptions = [];
const consoleErrors = [];
const checks = [];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const check = (name, ok) => { checks.push({ name, passed: !!ok }); assert.ok(ok, name); };

try {
  let target;
  for (let i = 0; i < 60; i++) {
    try {
      target = (await (await fetch(`http://127.0.0.1:${debug}/json`)).json()).find(t => t.type === 'page');
    } catch {}
    if (target) break;
    await sleep(100);
  }
  assert.ok(target, 'Chrome debugging target');

  ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  ws.onmessage = event => {
    const msg = JSON.parse(event.data);
    if (msg.method === 'Runtime.exceptionThrown') exceptions.push(msg.params);
    if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
      consoleErrors.push(msg.params.args.map(a => a.value || a.description).join(' '));
    }
    if (msg.id && pending.has(msg.id)) {
      const p = pending.get(msg.id);
      pending.delete(msg.id);
      clearTimeout(p.timer);
      msg.error ? p.reject(Error(msg.error.message)) : p.resolve(msg.result);
    }
  };

  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const next = ++id;
    const timer = setTimeout(() => reject(Error('CDP timeout: ' + method)), 20000);
    pending.set(next, { resolve, reject, timer });
    ws.send(JSON.stringify({ id: next, method, params }));
  });
  const evaluate = async expression => {
    const res = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (res.exceptionDetails) throw Error(res.exceptionDetails.exception?.description || res.exceptionDetails.text);
    return res.result.value;
  };
  const waitFor = async expression => {
    for (let i = 0; i < 100; i++) {
      if (await evaluate(expression)) return;
      await sleep(50);
    }
    throw Error('Timeout waiting for: ' + expression);
  };
  const click = sel => evaluate(`document.querySelector(${JSON.stringify(sel)}).click()`);
  const capture = async name => {
    await evaluate('document.fonts.ready.then(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))');
    const size = await evaluate('({width:Math.max(innerWidth,document.documentElement.scrollWidth),height:Math.max(innerHeight,document.documentElement.scrollHeight)})');
    const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, ...size, scale: 1 } });
    fs.writeFileSync(path.join(out, name + '.png'), Buffer.from(shot.data, 'base64'));
  };

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

  // 1. Open Home -> ISC2 CC -> Matching Questions
  await send('Page.navigate', { url: `http://127.0.0.1:${port}/` });
  await waitFor("!!document.querySelector('.cert-card-available')");
  await evaluate('localStorage.clear()');
  await send('Page.reload');
  await waitFor("!!document.querySelector('.cert-card-available')");

  check('Home initially has no Matching resume card', await evaluate("!document.querySelector('[data-resume-type=\"matching\"]')"));

  await click('.btn-open-cert[data-cert-id="isc2-cc"]');
  await waitFor("!!document.querySelector('[data-version-id=\"isc2-cc-matching\"]')");
  await click('[data-version-id="isc2-cc-matching"]');
  await waitFor("!!document.querySelector('#matching-practice')");
  check('Matching Config initially has no resume banner', await evaluate("!document.querySelector('#resume-matching-banner')"));

  // 2. Start Matching Practice -> answer all 5 pairs on Q1 -> submit -> go to Q2 -> place 2 pairs -> switch to EN+TH
  await click('#matching-practice');
  await waitFor("!!document.querySelector('.matching-practice')");
  await evaluate(`(async () => {
    const bank = (await import('/data/matching/isc2-cc-2026-samples.js')).default;
    const q1 = bank[0];
    for (const p of q1.pairs) {
      document.querySelector('#' + p.termId).click();
      document.querySelector('#' + p.targetId).click();
    }
    document.querySelector('#matching-next').click();
  })()`);
  await waitFor("!!document.querySelector('#matching-feedback')");
  await click('#matching-next');
  await waitFor("document.querySelector('.quiz-question-counter')?.textContent.includes('2 /')");

  await evaluate(`(async () => {
    const bank = (await import('/data/matching/isc2-cc-2026-samples.js')).default;
    const q2 = bank[1];
    for (let i = 0; i < 2; i++) {
      document.querySelector('#' + q2.pairs[i].termId).click();
      document.querySelector('#' + q2.pairs[i].targetId).click();
    }
    document.querySelector('[data-lang="both"]').click();
  })()`);
  await sleep(100);

  const savedRaw = await evaluate("localStorage.getItem('sec_cert_matching_session_v1')");
  check('Practice autosaved into sec_cert_matching_session_v1', !!savedRaw && JSON.parse(savedRaw).index === 1 && JSON.parse(savedRaw).language === 'both');

  // 3. Full browser reload on #isc2-cc-matching -> Matching Config displays Resume card
  await send('Page.reload');
  await waitFor("!!document.querySelector('#resume-matching-banner')");
  check('Reload on #isc2-cc-matching shows Matching Resume banner on Config', await evaluate("document.querySelector('#resume-matching-banner').textContent.includes('MATCHING IN PROGRESS') && document.querySelector('#resume-matching-banner').textContent.includes('Question 2 of') && document.querySelector('#resume-matching-banner').textContent.includes('1 submitted')"));
  check('Desktop Config no horizontal overflow', await evaluate('document.documentElement.scrollWidth <= innerWidth'));
  await evaluate("document.documentElement.dataset.theme='light'");
  await capture('config-resume-1440-light');
  await evaluate("document.documentElement.dataset.theme='dark'");
  await capture('config-resume-1440-dark');

  // 4. Navigate to Home -> verify Matching Resume card renders on Home (Desktop Light & Mobile Dark)
  await send('Page.navigate', { url: `http://127.0.0.1:${port}/` });
  await waitFor("!!document.querySelector('[data-resume-type=\"matching\"]')");
  check('Home displays Matching Resume card', await evaluate("!!document.querySelector('#btn-home-resume-matching') && !!document.querySelector('#btn-home-discard-matching')"));
  await evaluate("document.documentElement.dataset.theme='light'");
  check('Home Desktop no overflow', await evaluate('document.documentElement.scrollWidth <= innerWidth'));
  await capture('home-resume-1440-light');

  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await evaluate("document.documentElement.dataset.theme='dark'");
  await sleep(100);
  check('Home Mobile no overflow', await evaluate('document.documentElement.scrollWidth <= innerWidth'));
  await capture('home-resume-390-dark');

  // 5. Click Resume Matching from Home -> restores Q2, 2 placed terms, 5 Correct score, EN+TH
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await evaluate("document.documentElement.dataset.theme='light'");
  await click('#btn-home-resume-matching');
  await waitFor("!!document.querySelector('.matching-practice')");
  check('Home Resume restores Q2 with 2 placed chips, 5 Correct score, and EN+TH', await evaluate(`(() => {
    const counter = document.querySelector('.quiz-question-counter')?.textContent || '';
    const removes = document.querySelectorAll('[data-remove]').length;
    const correctVal = document.querySelector('.score-segment-correct .score-val')?.textContent?.trim();
    const bothActive = document.querySelector('[data-lang="both"]')?.classList.contains('active');
    return counter.includes('2 /') && removes === 2 && correctVal === '5' && !!bothActive;
  })()`));
  await capture('practice-restored-1440-light');

  // 6. Finish Practice clears localStorage
  await click('#matching-finish');
  await waitFor("!!document.querySelector('#matching-config')");
  check('Finish Practice clears sec_cert_matching_session_v1', await evaluate("localStorage.getItem('sec_cert_matching_session_v1') === null"));

  // 7. Study Answers autosave across reload + Home Discard
  await click('#matching-config');
  await waitFor("!!document.querySelector('#matching-study')");
  await click('#matching-study');
  await waitFor("!!document.querySelector('#matching-next')");
  await click('#matching-next');
  await click('[data-lang="th"]');
  await sleep(80);
  check('Study mode persisted index 1 and TH language', await evaluate("(() => { const s = JSON.parse(localStorage.getItem('sec_cert_matching_session_v1') || 'null'); return s && s.mode === 'study' && s.index === 1 && s.language === 'th'; })()"));

  await send('Page.navigate', { url: `http://127.0.0.1:${port}/` });
  await waitFor("!!document.querySelector('[data-resume-type=\"matching\"]')");
  check('Home displays Matching Study resume card', await evaluate("document.querySelector('[data-resume-type=\"matching\"]').textContent.includes('MATCHING STUDY IN PROGRESS')"));
  await click('#btn-home-resume-matching');
  await waitFor("!!document.querySelector('.study-navigation')");
  check('Home Resume restores Study Q2 in TH', await evaluate("document.querySelector('.study-navigation').textContent.includes('2') && document.querySelector('[data-lang=\"th\"]')?.classList.contains('active')"));

  await send('Page.navigate', { url: `http://127.0.0.1:${port}/` });
  await waitFor("!!document.querySelector('#btn-home-discard-matching')");
  await click('#btn-home-discard-matching');
  await sleep(80);
  check('Discard Matching removes card and clears storage', await evaluate("!document.querySelector('[data-resume-type=\"matching\"]') && localStorage.getItem('sec_cert_matching_session_v1') === null"));

  check('Zero runtime exceptions or console errors', exceptions.length === 0 && consoleErrors.length === 0);
  fs.writeFileSync(path.join(out, 'browser-results.json'), JSON.stringify({ checks, exceptions, consoleErrors }, null, 2));
  console.log(`PASS: ${checks.length} Chrome E2E checks passed (0 errors, 0 overflow).`);
} catch (err) {
  fs.writeFileSync(path.join(out, 'browser-results.json'), JSON.stringify({ checks, exceptions, consoleErrors, error: String(err.stack) }, null, 2));
  console.error(err);
  process.exitCode = 1;
} finally {
  if (ws) ws.close();
  chrome.kill();
  server.close();
}
