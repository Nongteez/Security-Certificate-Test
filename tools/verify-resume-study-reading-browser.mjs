import { spawn } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';

const root = path.resolve('.');
const out = path.join(root, 'artifacts/qa/resume-study-reading');
const port = 5289;
const debug = 9389;
fs.mkdirSync(out, { recursive: true });

const mime = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.md': 'text/markdown'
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
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'resume-study-reading-chrome-'));
const launchLog = fs.openSync(path.join(out, 'chrome-launch.txt'), 'w');
const chrome = spawn('C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', [
  '--headless=new',
  '--no-first-run',
  '--no-default-browser-check',
  '--disable-background-networking',
  `--remote-debugging-port=${debug}`,
  `--user-data-dir=${profile}`,
  'about:blank'
], { windowsHide: true, stdio: ['ignore', launchLog, launchLog] });

let ws;
let msgId = 0;
const pending = new Map();
const exceptions = [];
const consoleErrors = [];
const checks = [];
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const check = (name, result) => {
  checks.push({ name, passed: !!result });
  assert.ok(result, name);
};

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
    const message = JSON.parse(event.data);
    if (message.method === 'Runtime.exceptionThrown') exceptions.push(message.params);
    if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') {
      consoleErrors.push(message.params.args.map(a => a.value || a.description).join(' '));
    }
    if (message.id && pending.has(message.id)) {
      const p = pending.get(message.id);
      pending.delete(message.id);
      clearTimeout(p.timer);
      message.error ? p.reject(Error(message.error.message)) : p.resolve(message.result);
    }
  };

  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const next = ++msgId;
    const timer = setTimeout(() => reject(Error('CDP timeout: ' + method)), 20000);
    pending.set(next, { resolve, reject, timer });
    ws.send(JSON.stringify({ id: next, method, params }));
  });
  const evaluate = async expression => {
    const result = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result.value;
  };
  const waitFor = async expression => {
    for (let i = 0; i < 120; i++) {
      if (await evaluate(expression)) return;
      await sleep(50);
    }
    throw Error('Mount timeout: ' + expression);
  };
  const click = async selector => {
    await evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
  };
  const capture = async name => {
    const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
    fs.writeFileSync(path.join(out, name + '.png'), Buffer.from(shot.data, 'base64'));
  };

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: `http://127.0.0.1:${port}/` });
  await waitFor("!!document.querySelector('#app .cert-card')");

  // 1. Clean Home screen has 0 resume cards
  check('clean home renders zero resume cards', await evaluate(`document.querySelectorAll('.resume-session-card').length === 0`));

  // 2. Start a Quiz session and record 1 answer
  await evaluate(`(async()=>{
    const loader = await import('/js/core/question-loader.js');
    const engine = await import('/js/core/quiz-engine.js');
    const state = (await import('/js/core/state.js')).state;
    const certs = (await import('/data/certifications.js')).default;
    const bank = await loader.loadQuestionsForDomains({ vendorId: 'isc2', certId: 'cc', version: '2026', domainIds: [1] });
    state.selectedCertification = certs[0];
    state.selectedExamVersion = '2026';
    engine.startQuizSession({ mode: 'practice', questions: bank[1].slice(0, 4) });
    engine.recordAnswer({ questionIndex: 0, selectedIndex: bank[1][0].correct_idx });
    window.__quizStorageBefore = localStorage.getItem('sec_cert_active_session_v1');
    state.selectedExamVersion = 'next-bank';
    state.screen = 'cert-start';
    await (await import('/js/ui/renderer.js')).renderApp();
  })()`);
  await waitFor("!!document.querySelector('#btn-study-answers')");

  // 3. Configure Study Answers (Domain 1, 5 questions), navigate to Question 3, switch language to both
  await click('#btn-clear-all');
  await click('[data-domain-id="1"]');
  await evaluate(`const input=document.querySelector('#question-count-input'); input.value='5'; input.dispatchEvent(new Event('change'));`);
  await click('#btn-study-answers');
  await waitFor("!!document.querySelector('.study-answers')");
  await click('#study-next');
  await click('#study-next');
  await click('#study-lang-both');

  check('study answers saved to localStorage at Question 3 of 5 in both language without touching quiz storage', await evaluate(`(()=>{
    const raw = localStorage.getItem('sec_cert_study_answers_v1');
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return parsed.currentIndex === 2 &&
      parsed.questionCount === 5 &&
      parsed.language === 'both' &&
      parsed.version === 'next-bank' &&
      localStorage.getItem('sec_cert_active_session_v1') === window.__quizStorageBefore;
  })()`));

  // 4. Reload browser on #isc2-cc-next-bank-study -> seamlessly restores Question 3 of 5
  await send('Page.reload');
  await waitFor("!!document.querySelector('.study-answers')");
  check('reloading study-answers URL restores exact question and language', await evaluate(`
    document.querySelector('.study-navigation [role="status"]')?.textContent.includes('Question 3 of 5') &&
    document.querySelector('#study-lang-both')?.classList.contains('active')
  `));

  // Clicking Back from reloaded Study Answers safely returns to cert-start and shows Study Resume card
  await click('#study-back');
  await waitFor("!!document.querySelector('#resume-study-banner')");
  check('start screen shows Study Answers resume card for matching version', await evaluate(`
    !!document.querySelector('#resume-study-banner') &&
    document.querySelector('#resume-study-banner').textContent.includes('Question 3 of 5')
  `));

  // 5. Open Reading Notes and navigate to Domain 3
  await send('Page.navigate', { url: `http://127.0.0.1:${port}/#reading-notes-edit` });
  await waitFor("!!document.querySelector('.reading-article-markdown')");
  await click('[data-select-domain="3"]');
  await waitFor("document.querySelector('.reading-article-markdown') && JSON.parse(localStorage.getItem('sec_cert_reading_edit_progress_v1') || '{}').lastDomainId === 3");
  await sleep(200);
  check('reading notes persisted Domain 3 in localStorage', await evaluate(`JSON.parse(localStorage.getItem('sec_cert_reading_edit_progress_v1')).lastDomainId === 3`));

  // 6. Navigate to Home screen (simulating reopening website) and verify 3 stacked cards
  await send('Page.navigate', { url: `http://127.0.0.1:${port}/` });
  await waitFor("document.querySelectorAll('.resume-session-card').length === 3");

  const cardOrder = await evaluate(`[...document.querySelectorAll('.resume-session-card')].map(el => el.getAttribute('data-resume-type'))`);
  check('home displays all 3 resume cards stacked newest-first (reading -> study -> quiz)',
    JSON.stringify(cardOrder) === JSON.stringify(['reading-notes', 'study-answers', 'quiz']));

  // Visual / overflow verification across Desktop (1440x900) and Mobile (390x844), Light & Dark
  for (const [width, height, mobile] of [[1440, 900, false], [390, 844, true]]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
    for (const theme of ['dark', 'light']) {
      await evaluate(`document.documentElement.dataset.theme='${theme}'`);
      await sleep(150);
      const metrics = await evaluate(`({
        overflow: Math.max(0, document.documentElement.scrollWidth - innerWidth),
        cards: document.querySelectorAll('.resume-session-card').length
      })`);
      check(`home stacked cards ${width}x${height} ${theme} zero overflow`, metrics.overflow === 0 && metrics.cards === 3);
      await evaluate('scrollTo(0, 0)');
      await capture(`home-stacked-${width}x${height}-${theme}`);
    }
  }
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await evaluate(`document.documentElement.dataset.theme='dark'`);

  // 7. Resume Study Answers directly from Home
  await click('#btn-home-resume-study');
  await waitFor("!!document.querySelector('.study-answers')");
  check('home Resume Study restores exact Question 3 of 5', await evaluate(`
    document.querySelector('.study-navigation [role="status"]')?.textContent.includes('Question 3 of 5')
  `));

  // 8. Return Home and Resume Reading Notes directly to Domain 3
  await send('Page.navigate', { url: `http://127.0.0.1:${port}/` });
  await waitFor("!!document.querySelector('#btn-home-resume-reading')");
  await click('#btn-home-resume-reading');
  await waitFor("!!document.querySelector('.reading-article-markdown')");
  check('home Resume Reading opens Reading Notes on Domain 3', await evaluate(`
    document.querySelector('[data-select-domain="3"]')?.classList.contains('active') ||
    location.hash.includes('domain-3')
  `));

  // 9. Return Home and test individual Discard buttons
  await send('Page.navigate', { url: `http://127.0.0.1:${port}/` });
  await waitFor("document.querySelectorAll('.resume-session-card').length === 3");

  await click('#btn-home-discard-reading');
  check('discarding Reading removes only Reading card and storage key', await evaluate(`
    localStorage.getItem('sec_cert_reading_edit_progress_v1') === null &&
    document.querySelectorAll('.resume-session-card').length === 2 &&
    !!document.querySelector('#btn-home-resume-study') &&
    !!document.querySelector('#btn-home-resume')
  `));

  await click('#btn-home-discard-study');
  check('discarding Study removes only Study card and storage key', await evaluate(`
    localStorage.getItem('sec_cert_study_answers_v1') === null &&
    document.querySelectorAll('.resume-session-card').length === 1 &&
    !!document.querySelector('#btn-home-resume')
  `));

  await click('#btn-home-discard-quiz');
  check('discarding Quiz removes last card and resume section cleanly', await evaluate(`
    localStorage.getItem('sec_cert_active_session_v1') === null &&
    document.querySelectorAll('.resume-session-card').length === 0 &&
    document.querySelector('.resume-section') === null
  `));

  // 10. Cold direct navigation to #isc2-cc-next-bank-study when storage is empty safely redirects to cert-start
  await send('Page.navigate', { url: 'about:blank' });
  await sleep(100);
  await send('Page.navigate', { url: `http://127.0.0.1:${port}/#isc2-cc-next-bank-study` });
  await waitFor("!!document.querySelector('#btn-study-answers')");
  check('direct study URL with empty storage safely lands on cert-start', await evaluate(`
    !document.querySelector('.study-answers') && location.hash === '#isc2-cc-next-bank-config'
  `));

  check('zero uncaught exceptions and zero console errors', exceptions.length === 0 && consoleErrors.length === 0);

  fs.writeFileSync(path.join(out, 'browser-results.json'), JSON.stringify({
    browser: 'Chrome headless via CDP',
    checks,
    exceptions,
    consoleErrors
  }, null, 2));
  console.log(`PASS: ${checks.length}/${checks.length} browser checks passed; 0 console errors.`);
} catch (error) {
  fs.writeFileSync(path.join(out, 'browser-results.json'), JSON.stringify({
    checks,
    exceptions,
    consoleErrors,
    error: String(error.stack || error)
  }, null, 2));
  console.error(error);
  process.exitCode = 1;
} finally {
  if (ws) ws.close();
  chrome.kill();
  server.close();
}
