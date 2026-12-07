// Agent 01 focused Chrome QA for Reading Note (Edit) Objective 4.1 (Domain 4 — network security).
// Agent-owned and read-only against the app: serves the repository (or dist with --dist), drives headless Chrome
// over CDP, and records geometry, SVG legibility, overflow, console errors, keyboard behaviour, quiz behaviour,
// simulator states (when mounted), reload/navigation, and screenshots.
// Usage: node tools/qa-domain-4-obj-4-1.mjs [--dist] [--screenshots=dir] [--topic=id] [--quick] [--before] [--port=5431]
//   --before   capture baseline screenshots only (no pass/fail on content checks)
//   --quick    1440 + 390 only
// Exit code: 0 pass, 1 failures (listed), 2 harness error.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const arg = name => process.argv.find(a => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const rootDir = path.resolve(__dirname, process.argv.includes('--dist') ? '../dist' : '..');
const screenshotDir = arg('screenshots');
const selected = arg('topic');
const quick = process.argv.includes('--quick');
const before = process.argv.includes('--before');
const PORT = Number(arg('port') || 5431);
if (screenshotDir) fs.mkdirSync(screenshotDir, { recursive: true });

const mime = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.json': 'application/json; charset=utf-8', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.md': 'text/markdown; charset=utf-8', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  const file = path.join(rootDir, p);
  if (!file.startsWith(rootDir) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end('Not found'); return; }
  res.writeHead(200, { 'Content-Type': mime[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(file).pipe(res);
});
await new Promise(r => server.listen(PORT, r));

const chromePath = ['C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  process.env.LOCALAPPDATA + '\\Google\\Chrome\\Application\\chrome.exe'].find(p => p && fs.existsSync(p));
if (!chromePath) { console.error('Chrome not found'); process.exit(2); }
const DEBUG_PORT = PORT + 4025;
const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'chrome-d4-41-qa-'));
const chrome = spawn(chromePath, [`--remote-debugging-port=${DEBUG_PORT}`, `--user-data-dir=${userDataDir}`, '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', 'about:blank']);
const sleep = ms => new Promise(r => setTimeout(r, ms));
for (let i = 0; i < 60; i++) { try { if ((await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/version`)).ok) break; } catch { await sleep(200); } }
const tab = await (await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/new`, { method: 'PUT' })).json();
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let msgId = 1; const callbacks = new Map(); const consoleErrors = []; const networkFailures = [];
ws.onmessage = ev => {
  const d = JSON.parse(ev.data);
  if (d.id && callbacks.has(d.id)) { const cb = callbacks.get(d.id); callbacks.delete(d.id); d.error ? cb.rej(d.error) : cb.res(d.result); }
  else if (d.method === 'Runtime.exceptionThrown') consoleErrors.push(JSON.stringify(d.params.exceptionDetails?.exception?.description || d.params.exceptionDetails?.text));
  else if (d.method === 'Console.messageAdded' && d.params?.message?.level === 'error') consoleErrors.push(d.params.message.text);
  else if (d.method === 'Network.loadingFailed' && !d.params.canceled) networkFailures.push(d.params.errorText);
};
const send = (method, params = {}) => new Promise((res, rej) => { const id = msgId++; callbacks.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params })); });
const evalJs = async expr => { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error('Eval: ' + JSON.stringify(r.exceptionDetails).slice(0, 600)); return r.result?.value; };
const waitFor = async (expr, tries = 150) => { for (let i = 0; i < tries; i++) { if (await evalJs(expr)) return; await sleep(100); } throw new Error('Timed out: ' + expr); };
const failures = []; const warnings = [];
const check = (ok, msg) => { if (!ok) failures.push(msg); };
for (const m of ['Page.enable', 'Runtime.enable', 'Console.enable', 'Network.enable']) await send(m);
const shot = async (file, clip) => {
  const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, ...(clip ? { clip } : {}) });
  fs.writeFileSync(path.join(screenshotDir, file), Buffer.from(data, 'base64'));
};
const press = async (key, code, vk, text) => { for (const type of ['rawKeyDown', 'char', 'keyUp']) { if (type === 'char' && !text) continue; await send('Input.dispatchKeyEvent', { type, key, code, windowsVirtualKeyCode: vk, ...(type === 'char' ? { text } : {}) }); } await sleep(120); };

// Authored answer keys (the shared component replaces the source markup once mounted).
const md = fs.readFileSync(path.join(rootDir, 'content/isc2-cc-2026/reading-edit/domain-4.md'), 'utf8');
const answerKeys = {};
// Split at each quiz start so a quiz with a different closing pattern cannot swallow the next one.
const quizStarts = [...md.matchAll(/<div data-reading-quiz="([^"]+)"/g)];
quizStarts.forEach((m, i) => {
  if (!m[1].startsWith('d4-41')) return;
  const chunk = md.slice(m.index, i + 1 < quizStarts.length ? quizStarts[i + 1].index : undefined);
  answerKeys[m[1]] = [...chunk.matchAll(/data-review-correct="([^"]+)"/g)].map(x => x[1]);
});
const ids = ['topic-4-1-fundamentals-topologies', 'topic-4-1-osi-model', 'topic-4-1-tcp-ip-mapping', 'topic-4-1-ipv4-cidr-nat', 'topic-4-1-ipv6-architecture', 'topic-4-1-tcp-vs-udp', 'topic-4-1-ports-multiplexing', 'topic-4-1-network-devices', 'topic-4-1-wireless-security', 'topic-4-1-network-threats-iot'];
const topics = ids.filter(id => !selected || id === selected);
const states = quick || before ? [[1440, false], [390, false]]
  : [[1920, false], [1440, false], [1440, true], [1280, false], [1024, false], [768, false], [640, false], [390, false]];
const results = [];
const open = async (hashRoute, q) => {
  await send('Page.navigate', { url: `http://localhost:${PORT}/?d4qa=${q}#/reading-edit/domain-4#${hashRoute}` });
  await waitFor(`!!document.querySelector('.reading-edit-content #${hashRoute}')`);
};
const setTheme = async (theme, collapsed) => evalJs(`(async () => {
  await document.fonts.ready;
  if (document.documentElement.dataset.theme !== '${theme}') document.querySelector('#reading-theme-toggle')?.click();
  const layout = document.querySelector('#reading-layout');
  if (innerWidth > 840 && layout && layout.classList.contains('sidebar-collapsed') !== ${collapsed}) document.querySelector('#btn-toggle-sidebar')?.click();
})()`);

for (const id of topics) {
  for (const theme of ['light', 'dark']) {
    if (before && theme === 'dark') continue;
    for (const [width, collapsed] of states) {
      await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 600 });
      await open(id, `${theme}-${width}-${collapsed}`);
      await setTheme(theme, collapsed);
      await sleep(400);
      await evalJs(`document.getElementById('${id}').scrollIntoView({behavior:'instant'})`);
      const r = await evalJs(`(() => {
        const ids = ${JSON.stringify(ids)};
        const start = document.getElementById('${id}');
        const sect = document.getElementById('obj-4-1');
        const next = document.getElementById(ids[ids.indexOf('${id}') + 1]);
        const inRange = el => (start.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) && (next ? (el.compareDocumentPosition(next) & Node.DOCUMENT_POSITION_FOLLOWING) : sect.contains(el));
        const svgs = [...document.querySelectorAll('.reading-edit-content svg[id]')].filter(inRange);
        const body = document.querySelector('.reading-edit-content p');
        const col = document.querySelector('.reading-edit-content');
        const svg = svgs.map(s => {
          const vb = s.viewBox.baseVal; const sr = s.getBoundingClientRect(); const scale = sr.width / vb.width;
          const texts = [...s.querySelectorAll('text')];
          const boxes = texts.map(t => { const b = t.getBoundingClientRect(); return { x: (b.left - sr.left) / scale, y: (b.top - sr.top) / scale, width: b.width / scale, height: b.height / scale }; });
          const overlaps = [];
          for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
            const a = boxes[i], b = boxes[j];
            const ox = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
            const oy = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
            if (ox > 2 && oy > Math.min(a.height, b.height) * 0.4) overlaps.push(texts[i].textContent + ' | ' + texts[j].textContent);
          }
          return { id: s.id, renderedWidth: Math.round(sr.width), visible: sr.width > 0,
            minFont: texts.length ? +(Math.min(...texts.map(t => parseFloat(getComputedStyle(t).fontSize))) * scale).toFixed(2) : null,
            clipped: boxes.map((b, i) => [b, i]).filter(([b]) => b.x < -1 || b.x + b.width > vb.width + 1 || b.y < -1 || b.y + b.height > vb.height + 1).map(([b, i]) => texts[i].textContent + ' @' + [b.x, b.y, b.width, b.height].map(Math.round).join(',')),
            overlaps, hasLabel: !!s.getAttribute('aria-label') && s.getAttribute('role') === 'img' };
        });
        const icons = [...document.querySelectorAll('.reading-edit-content svg.re-icon')].filter(inRange).map(ic => {
          const b = ic.getBoundingClientRect(); const sib = ic.nextElementSibling; let misalign = null;
          if (sib && b.width) { const tw = document.createTreeWalker(sib, NodeFilter.SHOW_TEXT, { acceptNode: n => n.textContent.trim() ? 1 : 3 }); const t = tw.nextNode();
            if (t) { const rg = document.createRange(); const k = t.textContent.search(/\\S/); rg.setStart(t, k); rg.setEnd(t, k + 1); const lr = rg.getClientRects()[0];
              if (lr) misalign = +Math.abs((b.top + b.height / 2) - (lr.top + lr.height / 2)).toFixed(1); } }
          return { name: ic.dataset.icon, size: Math.round(b.width), hidden: ic.getAttribute('aria-hidden') === 'true' && ic.getAttribute('focusable') === 'false', misalign };
        });
        const gaps = [...document.querySelectorAll('.reading-edit-content :is(h3, h4)')].filter(e => e === start || inRange(e)).map(hd => {
          let p = hd.previousElementSibling; while (p && !p.getClientRects().length) p = p.previousElementSibling;
          return { tag: hd.tagName, text: hd.textContent.trim().slice(0, 48), gapAbove: p ? Math.round(hd.getBoundingClientRect().top - p.getBoundingClientRect().bottom) : null };
        });
        const escaped = [...document.querySelectorAll('.reading-edit-content p, .reading-edit-content li, .reading-edit-content td')].filter(inRange)
          .filter(e => /&lt;|<\\/?(svg|g|text|path|rect|div|span|section|details)\\b/.test(e.textContent) || /\\*\\*/.test(e.textContent)).map(e => e.textContent.slice(0, 80));
        const tables = [...document.querySelectorAll('.reading-edit-content .reading-table-wrapper, .reading-edit-content [role=region]')].filter(inRange)
          .filter(w => w.scrollWidth > w.clientWidth + 2).map(w => ({ label: (w.getAttribute('aria-label') || w.textContent).slice(0, 50), over: w.scrollWidth - w.clientWidth }));
        const overflowEls = [...document.querySelectorAll('.reading-edit-content *')].filter(inRange).filter(e => { const b = e.getBoundingClientRect(); return b.width && b.right > innerWidth + 1 && !e.closest('[role=region]') && getComputedStyle(e).position !== 'fixed'; }).map(e => e.tagName + '.' + e.className).slice(0, 5);
        const smallText = [...document.querySelectorAll('.reading-edit-content p, .reading-edit-content li, .reading-edit-content td, .reading-edit-content span')].filter(inRange)
          .filter(e => e.getClientRects().length && e.textContent.trim() && parseFloat(getComputedStyle(e).fontSize) < 12).map(e => e.textContent.slice(0, 40)).slice(0, 5);
        const sectionBottom = next ? next.getBoundingClientRect().top : sect.getBoundingClientRect().bottom;
        return { id: '${id}', width: innerWidth, pageOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
          overflowEls, escaped, tables, smallText, columnWidth: Math.round(col.getBoundingClientRect().width), bodyFont: body && getComputedStyle(body).fontSize,
          top: start.getBoundingClientRect().top + scrollY, bottom: sectionBottom + scrollY, svg, icons, gaps };
      })()`);
      r.theme = theme; r.collapsed = collapsed;
      if (!before) {
        const tag = `${id} ${theme} ${width}${collapsed ? ' closed' : ''}`;
        check(!r.pageOverflow, `${tag}: page overflow ${JSON.stringify(r.overflowEls)}`);
        check(!r.overflowEls.length, `${tag}: element overflow ${JSON.stringify(r.overflowEls)}`);
        check(r.escaped.length === 0, `${tag}: escaped markup ${JSON.stringify(r.escaped)}`);
        check(!r.smallText.length, `${tag}: text below 12px ${JSON.stringify(r.smallText)}`);
        if (r.tables.length) warnings.push(`${tag}: horizontally scrollable region ${JSON.stringify(r.tables)}`);
        for (const s of r.svg) {
          if (!s.visible) continue;
          check(s.minFont >= 12, `${tag}: ${s.id} minFont ${s.minFont}`);
          check(!s.clipped.length, `${tag}: ${s.id} clipped ${JSON.stringify(s.clipped)}`);
          check(!s.overlaps.length, `${tag}: ${s.id} text overlap ${JSON.stringify(s.overlaps)}`);
          check(s.hasLabel, `${id}: ${s.id} missing role=img/aria-label`);
        }
        for (const ic of r.icons) {
          if (!ic.size) continue;
          check(ic.hidden, `${id}: icon ${ic.name} not aria-hidden/focusable=false`);
          check(ic.size >= 16, `${tag}: icon ${ic.name} rendered ${ic.size}px`);
          check(ic.misalign === null || ic.misalign <= 4, `${tag}: icon ${ic.name} misaligned ${ic.misalign}px`);
        }
      }
      results.push(r);
      if (screenshotDir) {
        const h = Math.min(16000, Math.max(200, r.bottom - r.top));
        const name = `${before ? 'before-' : ''}${id}-${theme}-${width}${collapsed ? '-closed' : ''}.png`;
        await shot(name, { x: 0, y: Math.max(0, r.top - 8), width, height: h, scale: 1 });
      }
    }
  }
}

const report = { generated: new Date().toISOString(), root: rootDir, mode: before ? 'before' : 'after', states: results.length };
if (!before) {
  // ---- Keyboard: every native disclosure in Objective 4.1 toggles with Enter and shows a visible focus indicator.
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await open('obj-4-1', 'keyboard');
  await sleep(500);
  const summaries = await evalJs(`document.querySelectorAll('#obj-4-1 details > summary').length`);
  const keyResults = [];
  for (let i = 0; i < summaries; i++) {
    await evalJs(`(() => { const s = document.querySelectorAll('#obj-4-1 details > summary')[${i}]; s.parentElement.open = false; s.scrollIntoView({block:'center'}); s.focus(); })()`);
    await press('Enter', 'Enter', 13, '\r');
    const opened = await evalJs(`document.querySelectorAll('#obj-4-1 details > summary')[${i}].parentElement.open`);
    const focus = await evalJs(`(() => { const s = document.activeElement; const cs = getComputedStyle(s); return { tag: s.tagName, outline: cs.outlineStyle + ' ' + cs.outlineWidth, box: cs.boxShadow }; })()`);
    await press('Enter', 'Enter', 13, '\r');
    const closed = !(await evalJs(`document.querySelectorAll('#obj-4-1 details > summary')[${i}].parentElement.open`));
    keyResults.push({ i, opened, closed, focus });
    check(opened && closed, `disclosure ${i} Enter toggle failed`);
    check(focus.tag === 'SUMMARY' && (!/none/.test(focus.outline) || focus.box !== 'none'), `disclosure ${i} focus not visible ${JSON.stringify(focus)}`);
  }
  report.keyboard = keyResults;

  // ---- Shared Educational Quiz: mount, translation, scoring, explanation, incorrect review, restart.
  const quizIds = await evalJs(`[...document.querySelectorAll('#obj-4-1 [data-reading-quiz]')].map(q => q.dataset.readingQuiz)`);
  const quizResults = [];
  for (const qid of quizIds) {
    const sel = `#obj-4-1 [data-reading-quiz="${qid}"]`;
    await evalJs(`document.querySelector('${sel}').scrollIntoView({block:'center'})`);
    const info = await evalJs(`(() => { const h = document.querySelector('${sel}'); return { mounted: !!h.querySelector('.rr-header'), title: h.querySelector('.rr-header h5')?.textContent, total: +(h.querySelector('.rr-meta span')?.textContent.match(/of (\\d+)/)?.[1] || 1) }; })()`);
    check(info.mounted, `quiz ${qid} not mounted by shared component`);
    // translation toggle shows Thai stem and options
    await evalJs(`document.querySelector('${sel} .rr-translate').click()`); await sleep(150);
    const thai = await evalJs(`(() => { const h = document.querySelector('${sel}'); const s = h.querySelector('.rr-stem-th'); return { stem: !!s && s.getClientRects().length > 0 && /[\\u0E00-\\u0E7F]/.test(s.textContent), options: [...h.querySelectorAll('.rr-option-th')].filter(o => o.getClientRects().length && /[\\u0E00-\\u0E7F]/.test(o.textContent)).length, pressed: h.querySelector('.rr-translate').getAttribute('aria-pressed') }; })()`);
    check(thai.stem && thai.options === 4 && thai.pressed === 'true', `quiz ${qid} translation toggle ${JSON.stringify(thai)}`);
    await evalJs(`document.querySelector('${sel} .rr-translate').click()`); await sleep(100);
    // Answer: first question wrong on purpose, the rest correct; then check score, review incorrect, restart.
    let wrongDone = false;
    check((answerKeys[qid] || []).length === info.total, `quiz ${qid}: ${info.total} rendered questions vs ${(answerKeys[qid] || []).length} authored`);
    await evalJs(`window.__d4qaAnswer = ${JSON.stringify(answerKeys)}`);
    for (let q = 0; q < info.total; q++) {
      const rowCount = await evalJs(`document.querySelectorAll('${sel} .rr-option').length`);
      check(rowCount === 4, `quiz ${qid} q${q}: ${rowCount} options`);
      const chooseWrong = !wrongDone;
      const res = await evalJs(`(() => {
        const h = document.querySelector('${sel}');
        const rows = [...h.querySelectorAll('.rr-option')];
        const key = (window.__d4qaAnswer && window.__d4qaAnswer['${qid}'] || [])[${q}];
        const target = ${chooseWrong} ? rows.find(r => r.dataset.option !== key) : rows.find(r => r.dataset.option === key);
        target.click();
        const fb = h.querySelector('.rr-feedback');
        return { state: fb?.dataset.state, verdict: fb?.querySelector('.rr-verdict')?.textContent, explanation: (fb?.textContent || '').length, chosen: target.dataset.option, key };
      })()`);
      check(res.key, `quiz ${qid} q${q} missing answer key`);
      check(res.verdict === (chooseWrong ? 'Incorrect' : 'Correct'), `quiz ${qid} q${q} verdict ${JSON.stringify(res)}`);
      check(res.explanation > 60, `quiz ${qid} q${q} explanation missing`);
      wrongDone = true;
      if (q < info.total - 1) { await evalJs(`document.querySelector('${sel} .rr-next')?.click()`); await sleep(80); }
    }
    const done = await evalJs(`(() => { const h = document.querySelector('${sel}'); const r = h.querySelector('.rr-results'); return { text: r?.textContent || h.textContent, review: [...h.querySelectorAll('button')].some(b => /Review incorrect/.test(b.textContent)) }; })()`);
    if (info.total > 1) {
      check(done.text.includes(`${info.total - 1} / ${info.total} correct`), `quiz ${qid} first-attempt score wrong: ${done.text.slice(0, 120)}`);
      check(done.review, `quiz ${qid} missing incorrect-answer review`);
      await evalJs(`[...document.querySelectorAll('${sel} button')].find(b => /Review incorrect/.test(b.textContent))?.click()`); await sleep(100);
      const reviewPos = await evalJs(`document.querySelector('${sel} .rr-meta span')?.textContent`);
      check(/Question 1 of/.test(reviewPos || ''), `quiz ${qid} incorrect review did not jump to missed question: ${reviewPos}`);
    }
    await evalJs(`document.querySelector('${sel} .rr-reset').click()`); await sleep(100);
    const reset = await evalJs(`(() => { const h = document.querySelector('${sel}'); return { answered: h.querySelector('.rr-meta span:last-child')?.textContent || '', selected: h.querySelectorAll('.rr-option[data-selected]').length }; })()`);
    check(reset.selected === 0 && (!reset.answered || reset.answered.startsWith('0/')), `quiz ${qid} restart failed ${JSON.stringify(reset)}`);
    quizResults.push({ qid, ...info, thai, done: done.text.slice(0, 80), reset });
  }
  report.quizzes = quizResults;

  // ---- Simulators: native fallback present; scripted checks only when a shared mount exists.
  const sims = await evalJs(`[...document.querySelectorAll('#obj-4-1 [data-re-interactive]')].map(h => ({ id: h.dataset.reInteractive, mounted: h.dataset.simMounted === 'true', text: h.textContent.length }))`);
  for (const s of sims) check(s.text > 200, `simulator ${s.id} has no meaningful content`);
  report.simulators = sims;

  // ---- Reload, direct links and objective navigation.
  const reloads = [];
  for (const id of ids) {
    await open(id, 'reload'); await sleep(1200);
    const b = await evalJs(`Math.round(document.getElementById('${id}').getBoundingClientRect().top)`);
    await send('Page.reload', {}); await waitFor(`!!document.getElementById('${id}')`); await sleep(1500);
    const a = await evalJs(`({ top: Math.round(document.getElementById('${id}').getBoundingClientRect().top), hash: location.hash, unique: ${JSON.stringify(ids)}.every(i => document.querySelectorAll('#' + i).length === 1) })`);
    reloads.push({ id, before: b, ...a });
    check(a.unique, `${id}: missing/duplicate topic anchors after reload`);
    check(Math.abs(a.top - b) <= 6, `${id}: reload did not restore position ${b} -> ${a.top}`);
  }
  report.reload = reloads;
  const nav = await evalJs(`(() => { const f = document.querySelector('[data-objective-footer="obj-4-1"]'); return { footer: !!f, prev: !!f?.querySelector('[data-objective-nav="prev"], [data-objective-nav="previous"]'), next: !!f?.querySelector('[data-objective-nav="next"]'), labels: f ? f.textContent.replace(/\\s+/g, ' ').trim().slice(0, 200) : '' }; })()`);
  check(nav.footer && nav.next, 'objective 4.1 footer navigation missing ' + JSON.stringify(nav));
  report.navigation = nav;
}

check(consoleErrors.length === 0, 'Console errors: ' + JSON.stringify(consoleErrors));
Object.assign(report, { consoleErrors, networkFailures, failures, warnings, results });
if (screenshotDir) fs.writeFileSync(path.join(screenshotDir, `qa-metrics${before ? '-before' : ''}${selected ? '-' + selected : ''}.json`), JSON.stringify(report, null, 2));
ws.close(); chrome.kill(); server.close();
if (before) { console.log(`BEFORE captured: ${results.length} states`); process.exit(0); }
if (warnings.length) console.log('WARN (' + warnings.length + ')\n' + warnings.slice(0, 40).join('\n'));
if (failures.length) { console.log('FAIL (' + failures.length + ')\n' + failures.join('\n')); process.exit(1); }
console.log(`PASS: ${results.length} Objective 4.1 topic/theme/width states, ${report.keyboard?.length} disclosures, ${report.quizzes?.length} quizzes, ${report.simulators?.length} simulators, reload ${report.reload?.length} topics`);
