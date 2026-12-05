// Agent 03 focused Chrome QA for the Reading Note (Edit) Domain 3 Review (id="domain-3-review").
// Agent-owned and read-only against the app: it serves the repository (or dist with --dist), opens the
// Review in headless Chrome and records structure counts, answer leakage before reveal, semantic spacing,
// icon alignment, overflow, console errors, keyboard disclosure behaviour, reload and screenshots.
// Usage: node tools/qa-domain-3-review.mjs [--dist] [--screenshots=dir] [--baseline] [--quick] [--wide] [--port=5294] [--forced]
//   --baseline  only capture tiled screenshots + basic metrics (for the untransformed Review).
//   --wide      adds 1920 and 1280 desktop widths.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, process.argv.includes('--dist') ? '../dist' : '..');
const screenshotDir = process.argv.find(a => a.startsWith('--screenshots='))?.slice(14);
const baseline = process.argv.includes('--baseline');
const quick = process.argv.includes('--quick');
const wide = process.argv.includes('--wide');
const PORT = Number(process.argv.find(a => a.startsWith('--port='))?.slice(7) || 5294);
if (screenshotDir) fs.mkdirSync(screenshotDir, { recursive: true });

const mime = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.json': 'application/json; charset=utf-8', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.md': 'text/markdown; charset=utf-8', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p === '/') p = '/index.html';
  const file = path.join(rootDir, p);
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end('Not found'); return; }
  res.writeHead(200, { 'Content-Type': mime[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(file).pipe(res);
});
await new Promise(r => server.listen(PORT, r));

const chromePath = ['C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  process.env.LOCALAPPDATA + '\\Google\\Chrome\\Application\\chrome.exe'].find(p => p && fs.existsSync(p));
const DEBUG_PORT = PORT + 4025;
const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'chrome-d3-review-qa-'));
const chrome = spawn(chromePath, [`--remote-debugging-port=${DEBUG_PORT}`, `--user-data-dir=${userDataDir}`, '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', 'about:blank']);
const sleep = ms => new Promise(r => setTimeout(r, ms));
for (let i = 0; i < 50; i++) { try { if ((await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/version`)).ok) break; } catch { await sleep(200); } }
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
const evalJs = async expr => { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error('Eval: ' + JSON.stringify(r.exceptionDetails)); return r.result?.value; };
const waitFor = async expr => { for (let i = 0; i < 400; i++) { if (await evalJs(expr)) return; await sleep(100); } throw new Error('Timed out: ' + expr); };
const failures = [];
const check = (ok, msg) => { if (!ok) failures.push(msg); };
for (const m of ['Page.enable', 'Runtime.enable', 'Console.enable', 'Network.enable']) await send(m);

// Review parts in reading order (after transformation). The first is the inventory/sidebar anchor.
const PARTS = ['topic-3-review-scenarios', 'topic-3-review-distinctions', 'topic-3-review-traps', 'topic-3-review-quickref', 'topic-3-review-practice'];
// Terms that would reveal each scenario's answer if visible before the learner opens the answer.
const LEAK = {
  '01': /Define Roles|Roles and Responsibilities/i, '02': /Provisioning/i, '03': /Privilege Creep|Privilege Accumulation/i,
  '04': /Segregation|Separation of Duties|\bSoD\b/i, '05': /Least Privilege|\bPoLP\b/i, '06': /\bDAC\b|Discretionary/i,
  '07': /\bMAC\b|Mandatory/i, '08': /\bRBAC\b|Role-Based/i, '09': /\bABAC\b|Attribute-Based/i, '10': /Deprovisioning/i,
  '11': /Orphaned|Periodic Access Review/i, '12': /Identity Proofing|800-63A/i
};
// Icons that may appear in a scenario before reveal: neutral framing only, never concept-specific.
const NEUTRAL_ICONS = ['clipboard-list', 'help-circle', 'eye'];

const states = baseline
  ? [[1440, false], [390, false]]
  : (quick ? [[1440, false], [390, false]] : [[1440, false], [1440, true], [1024, false], [768, false], [640, false], [390, false]]).concat(wide ? [[1920, false], [1280, false]] : []);
const results = [];

for (const theme of ['light', 'dark']) {
  for (const [width, collapsed] of states) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 600 });
    await send('Page.navigate', { url: `http://localhost:${PORT}/?d3review=${theme}-${width}-${collapsed}#/reading-edit/domain-3#domain-3-review` });
    await waitFor(`!!document.querySelector('.reading-edit-content #domain-3-review')`);
    await evalJs(`(async () => {
      await document.fonts.ready;
      if (document.documentElement.dataset.theme !== '${theme}') document.querySelector('#reading-theme-toggle')?.click();
      const layout = document.querySelector('#reading-layout');
      if (innerWidth > 840 && layout && layout.classList.contains('sidebar-collapsed') !== ${collapsed}) document.querySelector('#btn-toggle-sidebar')?.click();
      document.querySelectorAll('#domain-3-review details').forEach(d => d.open = false);
    })()`);
    await sleep(400);
    const r = await evalJs(`(() => {
      const root = document.getElementById('domain-3-review');
      const col = document.querySelector('.reading-edit-content');
      const body = root.querySelector('p');
      const visibleText = el => { const c = el.cloneNode(true); c.querySelectorAll('details:not([open])').forEach(d => [...d.children].forEach(k => { if (k.tagName !== 'SUMMARY') k.remove(); })); c.querySelectorAll('svg').forEach(s => s.remove()); return c.textContent.replace(/\\s+/g, ' ').trim(); };
      const counts = { pairs: root.querySelectorAll('[data-review-pair]').length, traps: root.querySelectorAll('[data-review-trap]').length,
        trapGroups: root.querySelectorAll('[data-trap-group]').length, concepts: root.querySelectorAll('[data-review-concept]').length,
        scenarios: root.querySelectorAll('[data-review-scenario]').length, legacyScenarioCards: root.querySelectorAll('.reading-scenario-card, .reading-scenario-answer').length,
        h3: root.querySelectorAll('h3').length, details: root.querySelectorAll('details').length };
      const scenarios = [...root.querySelectorAll('[data-review-scenario]')].map(s => {
        const answer = s.querySelector('details');
        const pre = s.cloneNode(true); pre.querySelectorAll('details').forEach(d => d.remove());
        return { n: s.dataset.reviewScenario, title: (s.querySelector('h4')?.textContent || '').trim(), preText: visibleText(pre), summary: answer?.querySelector('summary')?.textContent.trim() || '',
          iconsBefore: [...pre.querySelectorAll('svg.re-icon')].map(i => i.dataset.icon), answerText: answer ? answer.textContent.replace(/\\s+/g, ' ').trim() : '' };
      });
      const overflowEls = [...root.querySelectorAll('*')].filter(e => { const b = e.getBoundingClientRect(); return b.width && b.right > innerWidth + 1 && getComputedStyle(e).position !== 'fixed' && !e.closest('.reading-table-wrapper'); }).map(e => e.tagName + '.' + e.className).slice(0, 5);
      const escaped = [...root.querySelectorAll('p, li, td')].filter(e => /&lt;|<\\/?(svg|g|text|path|rect|div|span|section|details|summary)\\b/.test(e.textContent)).map(e => e.textContent.slice(0, 80));
      const icons = [...root.querySelectorAll('svg.re-icon')].filter(ic => ic.getBoundingClientRect().width).map(ic => {
        const b = ic.getBoundingClientRect();
        const range = document.createRange(); range.selectNodeContents(ic.parentElement);
        const line = [...range.getClientRects()].find(r => r.width > 2 && r.left >= b.right - 1 && Math.abs((r.top + r.bottom) / 2 - (b.top + b.bottom) / 2) < 40);
        const center = (b.top + b.bottom) / 2;
        return { icon: ic.dataset.icon, size: Math.round(b.width), hidden: ic.getAttribute('aria-hidden') === 'true' && ic.getAttribute('focusable') === 'false',
          gapToText: line ? Math.round(line.left - b.right) : null, inHeading: !!ic.closest('h3, h4, h5'),
          aligned: !line || (center >= line.top - 2 && center <= line.bottom + 2), offset: line ? Math.round(center - (line.top + line.bottom) / 2) : null };
      });
      const prevBlock = el => { let p = el.previousElementSibling; while (p && (p.getBoundingClientRect().height === 0 || p.classList.contains('reading-topic-anchor'))) p = p.previousElementSibling; return p; };
      const gapBefore = el => { const p = prevBlock(el); return p ? Math.round(el.getBoundingClientRect().top - p.getBoundingClientRect().bottom) : null; };
      const spacing = {
        h3: [...root.querySelectorAll('h3')].map(h => ({ id: h.id, gap: gapBefore(h) })),
        pairs: [...root.querySelectorAll('[data-review-pair]')].map(p => ({ id: p.dataset.reviewPair, gap: gapBefore(p) })),
        trapGroups: [...root.querySelectorAll('[data-trap-group]')].map(g => ({ id: g.dataset.trapGroup, gap: gapBefore(g) })),
        scenarios: [...root.querySelectorAll('[data-review-scenario]')].map(s => ({ id: s.dataset.reviewScenario, gap: gapBefore(s) })),
        paragraphs: [...root.querySelectorAll('p + p')].filter(p => !p.closest('details:not([open])') && p.getBoundingClientRect().height).slice(0, 40).map(p => Math.round(p.getBoundingClientRect().top - p.previousElementSibling.getBoundingClientRect().bottom))
      };
      const tables = [...root.querySelectorAll('.reading-table-wrapper')].map(w => ({ scrolls: w.scrollWidth > w.clientWidth + 1, focusable: w.tabIndex >= 0 }));
      const fonts = { body: body && getComputedStyle(body).fontSize, lineHeight: body && (parseFloat(getComputedStyle(body).lineHeight) / parseFloat(getComputedStyle(body).fontSize)).toFixed(2),
        family: body && getComputedStyle(body).fontFamily.slice(0, 60), minText: Math.min(...[...root.querySelectorAll('p, li, td, th, summary, span')].filter(e => e.getBoundingClientRect().height && e.textContent.trim()).map(e => parseFloat(getComputedStyle(e).fontSize))) };
      const svgs = [...root.querySelectorAll('svg[id]')].map(s => {
        const scale = s.getBoundingClientRect().width / s.viewBox.baseVal.width; const sr = s.getBoundingClientRect();
        const texts = [...s.querySelectorAll('text')];
        const boxes = texts.map(t => { const q = t.getBoundingClientRect(); return { x: (q.left - sr.left) / scale, y: (q.top - sr.top) / scale, width: q.width / scale, height: q.height / scale }; });
        const overlaps = [];
        for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) { const a = boxes[i], b = boxes[j];
          const ox = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x), oy = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
          if (ox > 2 && oy > Math.min(a.height, b.height) * 0.4) overlaps.push(texts[i].textContent + ' | ' + texts[j].textContent); }
        return { id: s.id, minFont: texts.length ? +(Math.min(...texts.map(t => parseFloat(getComputedStyle(t).fontSize))) * scale).toFixed(2) : null,
          clipped: boxes.filter(b => b.x < -1 || b.x + b.width > s.viewBox.baseVal.width + 1 || b.y < -1 || b.y + b.height > s.viewBox.baseVal.height + 1).length,
          overlaps, hasLabel: !!s.getAttribute('aria-label') && s.getAttribute('role') === 'img' };
      });
      const top = root.getBoundingClientRect().top + scrollY;
      const foot = document.querySelector('.reading-objective-nav');
      const bottom = (foot ? foot.getBoundingClientRect().top : root.getBoundingClientRect().bottom) + scrollY;
      const parts = ${JSON.stringify(PARTS)}.map(id => { const e = document.getElementById(id); return e ? { id, top: e.getBoundingClientRect().top + scrollY } : null; }).filter(Boolean);
      return { width: innerWidth, columnWidth: Math.round(col.getBoundingClientRect().width), pageOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        overflowEls, escaped, counts, scenarios, icons, spacing, tables, fonts, svgs, top, bottom, parts };
    })()`);
    r.theme = theme; r.collapsed = collapsed;
    const tag = `${theme} ${width}${collapsed ? ' closed' : ''}`;
    check(!r.pageOverflow, `${tag}: page overflow ${JSON.stringify(r.overflowEls)}`);
    check(r.escaped.length === 0, `${tag}: escaped markup ${JSON.stringify(r.escaped)}`);
    if (!baseline) {
      check(r.counts.pairs === 10, `${tag}: distinction pairs ${r.counts.pairs} != 10`);
      check(r.counts.traps === 14, `${tag}: exam traps ${r.counts.traps} != 14`);
      check(r.counts.trapGroups === 4, `${tag}: trap groups ${r.counts.trapGroups} != 4`);
      check(r.counts.concepts === 10, `${tag}: matrix concepts ${r.counts.concepts} != 10`);
      check(r.counts.scenarios === 12, `${tag}: scenarios ${r.counts.scenarios} != 12`);
      check(r.counts.legacyScenarioCards === 0, `${tag}: legacy always-open scenario cards present`);
      check(PARTS.every(id => r.parts.some(p => p.id === id)), `${tag}: missing part anchors`);
      for (const s of r.scenarios) {
        check(!LEAK[s.n]?.test(s.preText), `${tag}: scenario ${s.n} leaks its answer before reveal: ${(s.preText.match(LEAK[s.n]) || [])[0]}`);
        check(!LEAK[s.n]?.test(s.summary), `${tag}: scenario ${s.n} summary leaks its answer`);
        check(s.iconsBefore.every(i => NEUTRAL_ICONS.includes(i)), `${tag}: scenario ${s.n} shows concept icon before reveal ${JSON.stringify(s.iconsBefore)}`);
        check(LEAK[s.n]?.test(s.answerText), `${tag}: scenario ${s.n} answer does not name its concept`);
      }
      for (const s of r.svgs) {
        check(s.minFont === null || s.minFont >= 14, `${tag}: ${s.id} minFont ${s.minFont}`);
        check(!s.clipped, `${tag}: ${s.id} clipped ${s.clipped}`);
        check(!s.overlaps.length, `${tag}: ${s.id} text overlap ${JSON.stringify(s.overlaps)}`);
        check(s.hasLabel, `${tag}: ${s.id} missing role=img/aria-label`);
      }
      for (const ic of r.icons) {
        check(ic.hidden, `${tag}: icon ${ic.icon} not aria-hidden/focusable=false`);
        check(ic.size >= 16, `${tag}: icon ${ic.icon} renders ${ic.size}px`);
        check(ic.aligned, `${tag}: icon ${ic.icon} misaligned by ${ic.offset}px`);
        if (ic.inHeading && ic.gapToText !== null) check(ic.gapToText >= 8 && ic.gapToText <= 12, `${tag}: heading icon ${ic.icon} gap ${ic.gapToText}px (8-12)`);
      }
      for (const h of r.spacing.h3.slice(1)) check(h.gap >= 44 && h.gap <= 72, `${tag}: section ${h.id} transition ${h.gap}px (48-64 target)`);
      for (const p of r.spacing.pairs.slice(1)) check(p.gap >= 30 && p.gap <= 44, `${tag}: pair ${p.id} gap ${p.gap}px (32-40)`);
      for (const g of r.spacing.trapGroups.slice(1)) check(g.gap >= 28 && g.gap <= 44, `${tag}: trap group ${g.id} gap ${g.gap}px (~32)`);
      for (const s of r.spacing.scenarios.slice(1)) check(s.gap >= 30 && s.gap <= 44, `${tag}: scenario ${s.id} gap ${s.gap}px (32-40)`);
      for (const t of r.tables) check(t.focusable || !t.scrolls, `${tag}: scrolling table not keyboard focusable`);
    }
    results.push(r);
    if (screenshotDir) {
      const name = `review-${theme}-${width}${collapsed ? '-closed' : ''}`;
      // Tile the long Review into parts (after) or fixed-height tiles (baseline).
      const cuts = !baseline && r.parts.length === PARTS.length ? [...r.parts.map(p => p.top), r.bottom] : null;
      const tiles = [];
      if (cuts) for (let i = 0; i < cuts.length - 1; i++) {
        const from = i === 0 ? r.top : cuts[i]; const to = cuts[i + 1];
        for (let y = from, k = 0; y < to; y += 7000, k++) tiles.push({ label: PARTS[i].replace('topic-3-review-', '') + (to - from > 7000 ? '-' + (k + 1) : ''), y, h: Math.min(7000, to - y) });
      } else for (let y = r.top, k = 1; y < r.bottom; y += 6000, k++) tiles.push({ label: 'tile' + k, y, h: Math.min(6000, r.bottom - y) });
      for (const t of tiles) {
        const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: Math.max(0, t.y - 8), width, height: t.h + 8, scale: 1 } });
        fs.writeFileSync(path.join(screenshotDir, `${name}-${t.label}.png`), Buffer.from(data, 'base64'));
      }
    }
  }
}

// Open-state captures: representative trap and scenario answers revealed, for visual inspection.
if (screenshotDir && !baseline) {
  for (const theme of ['light', 'dark']) for (const width of [1440, 390]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 600 });
    await send('Page.navigate', { url: `http://localhost:${PORT}/?d3open=${theme}-${width}#/reading-edit/domain-3#domain-3-review` });
    await waitFor(`!!document.querySelector('[data-review-scenario="09"]')`);
    await evalJs(`(async () => { await document.fonts.ready; if (document.documentElement.dataset.theme !== '${theme}') document.querySelector('#reading-theme-toggle')?.click(); })()`);
    await sleep(300);
    for (const sel of ['[data-trap-group="lifecycle"]', '[data-review-scenario="09"]', '[data-review-scenario="10"]', '[data-review-scenario="11"]']) {
      const clip = await evalJs(`(() => { const e = document.querySelector('${sel}'); e.querySelectorAll('details').forEach(d => d.open = true); const b = e.getBoundingClientRect(); return { x: Math.max(0, b.x - 8), y: b.y + scrollY - 8, width: Math.min(innerWidth, b.width + 16), height: b.height + 16, scale: 1 }; })()`);
      await sleep(100);
      const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip });
      fs.writeFileSync(path.join(screenshotDir, `open-${sel.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '')}-${theme}-${width}.png`), Buffer.from(data, 'base64'));
    }
  }
}

const keyResults = [], reveal = [];
let reload = null;
if (!baseline) {
  // Keyboard: every disclosure in the Review opens and closes with Enter and shows a visible focus indicator.
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: `http://localhost:${PORT}/?d3review=keyboard#/reading-edit/domain-3#domain-3-review` });
  await waitFor(`!!document.querySelector('#domain-3-review h2')`);
  await sleep(400);
  const SUM = `document.querySelectorAll('#domain-3-review details > summary')`;
  const summaries = await evalJs(`${SUM}.length`);
  for (let i = 0; i < summaries; i++) {
    await evalJs(`(() => { const s = ${SUM}[${i}]; s.parentElement.open = false; s.scrollIntoView({block:'center'}); s.focus(); })()`);
    const press = async () => { for (const type of ['rawKeyDown', 'char', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, ...(type === 'char' ? { text: '\r' } : {}) }); await sleep(100); };
    await press();
    const opened = await evalJs(`${SUM}[${i}].parentElement.open`);
    const focus = await evalJs(`(() => { const s = document.activeElement; const cs = getComputedStyle(s); return { tag: s.tagName, outline: cs.outlineStyle + ' ' + cs.outlineWidth, box: cs.boxShadow }; })()`);
    await press();
    const closed = !(await evalJs(`${SUM}[${i}].parentElement.open`));
    keyResults.push({ i, opened, closed, focus });
    check(opened && closed, `disclosure ${i} Enter toggle failed`);
    check(focus.tag === 'SUMMARY' && (!/none/.test(focus.outline) || focus.box !== 'none'), `disclosure ${i} focus not visible ${JSON.stringify(focus)}`);
  }
  // Reveal: each of the 12 scenario answers opens by click, shows its answer, explanation and key evidence.
  const n = await evalJs(`document.querySelectorAll('#domain-3-review [data-review-scenario]').length`);
  for (let i = 0; i < n; i++) {
    const st = await evalJs(`(() => { const s = document.querySelectorAll('#domain-3-review [data-review-scenario]')[${i}]; const d = s.querySelector('details'); d.open = false;
      const hiddenBefore = !!d.querySelector('[data-answer]') && !d.querySelector('[data-answer]').checkVisibility() && !d.querySelector('[data-evidence]').checkVisibility();
      d.querySelector('summary').click();
      const a = d.querySelector('[data-answer]'), e = d.querySelector('[data-explanation]'), k = d.querySelector('[data-evidence]');
      const res = { n: s.dataset.reviewScenario, hiddenBefore, open: d.open, answer: !!a && a.checkVisibility(), explanation: !!e && e.checkVisibility(), evidence: !!k && k.checkVisibility() };
      d.open = false; return res; })()`);
    reveal.push(st);
    check(st.hiddenBefore && st.open && st.answer && st.explanation && st.evidence, `scenario reveal ${i + 1} incomplete ${JSON.stringify(st)}`);
  }
  // Reload: the Review route survives reload, keeps its scroll position and renders a single copy of each anchor.
  await send('Page.navigate', { url: `http://localhost:${PORT}/#/reading-edit/domain-3#domain-3-review` });
  await waitFor(`!!document.getElementById('topic-3-review-practice')`);
  await sleep(1200);
  await evalJs(`document.getElementById('topic-3-review-practice').scrollIntoView({behavior:'instant'})`);
  await sleep(1500);
  const beforeTop = await evalJs(`Math.round(document.getElementById('topic-3-review-practice').getBoundingClientRect().top)`);
  await send('Page.reload', {});
  await waitFor(`!!document.getElementById('topic-3-review-practice')`);
  await sleep(1800);
  reload = await evalJs(`({ beforeTop: ${beforeTop}, hash: location.hash, top: Math.round(document.getElementById('topic-3-review-practice').getBoundingClientRect().top),
    anchors: ${JSON.stringify(['domain-3-review', ...PARTS])}.every(i => document.querySelectorAll('#' + i).length === 1),
    sidebarReview: !!document.querySelector('.reading-nav-review-link[data-scroll-to="domain-3-review"]') })`);
  check(reload.anchors, 'Missing/duplicate Review anchors after reload');
  check(Math.abs(reload.top - reload.beforeTop) <= 4, 'Reload did not restore Review position ' + JSON.stringify(reload));
}

// forced-colors MEDIA-FEATURE emulation (CDP) and a 640px viewport at device scale 2. Neither is a real Windows
// Contrast theme nor real browser zoom; screenshots from this block are layout evidence only.
const forced = [];
if (process.argv.includes('--forced') && screenshotDir) {
  for (const mode of ['forced', 'zoom200']) {
    await send('Emulation.setDeviceMetricsOverride', mode === 'forced' ? { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false } : { width: 640, height: 900, deviceScaleFactor: 2, mobile: false });
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: mode === 'forced' ? 'active' : 'none' }] });
    await send('Page.navigate', { url: `http://localhost:${PORT}/?d3review=${mode}#/reading-edit/domain-3#domain-3-review` });
    await waitFor(`!!document.querySelector('.reading-edit-content #domain-3-review')`);
    await evalJs('document.fonts.ready.then(() => true)'); await sleep(400);
    const box = await evalJs(`(() => { const a = document.getElementById('domain-3-review'); return { top: a.getBoundingClientRect().top + scrollY, h: a.getBoundingClientRect().height, w: innerWidth, overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth }; })()`);
    check(!box.overflow, mode + ': page overflow');
    forced.push({ mode, overflow: box.overflow });
    for (let y = box.top, k = 1; y < box.top + box.h; y += 7000, k++) {
      const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y, width: box.w, height: Math.min(7000, box.top + box.h - y), scale: 1 } });
      fs.writeFileSync(path.join(screenshotDir, `review-${mode}-${k}.png`), Buffer.from(data, 'base64'));
    }
  }
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'none' }] });
}

check(consoleErrors.length === 0, 'Console errors: ' + JSON.stringify(consoleErrors));
const report = { generated: new Date().toISOString(), root: rootDir, baseline, states: results.length, keyboard: keyResults, reveal, reload, forced, consoleErrors, networkFailures, failures, results };
if (screenshotDir) fs.writeFileSync(path.join(screenshotDir, 'qa-metrics.json'), JSON.stringify(report, null, 2));
ws.close(); chrome.kill(); server.close();
if (failures.length) { console.log('FAIL (' + failures.length + ')\n' + failures.slice(0, 60).join('\n')); process.exit(1); }
console.log(`PASS: ${results.length} Review theme/width states${baseline ? ' (baseline)' : `, ${keyResults.length} keyboard disclosures, ${reveal.length} scenario reveals, reload ${JSON.stringify(reload)}`}`);
