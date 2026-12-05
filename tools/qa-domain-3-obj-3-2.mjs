// Agent 03 focused Chrome QA for Reading Note (Edit) Objective 3.2 (Domain 3).
// Agent-owned, read-only against the app: it serves the repository (or dist with --dist),
// opens each Objective 3.2 topic in headless Chrome and records geometry, SVG legibility,
// overflow, console errors, keyboard disclosure behaviour and screenshots.
// Usage: node tools/qa-domain-3-obj-3-2.mjs [--dist] [--screenshots=dir] [--topic=id] [--quick] [--wide] [--port=5292] [--forced]
// --wide adds 1920 and 1280 desktop widths to the matrix.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, process.argv.includes('--dist') ? '../dist' : '..');
const screenshotDir = process.argv.find(a => a.startsWith('--screenshots='))?.slice(14);
const selected = process.argv.find(a => a.startsWith('--topic='))?.slice(8);
const quick = process.argv.includes('--quick');
const PORT = Number(process.argv.find(a => a.startsWith('--port='))?.slice(7) || 5292);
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
const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'chrome-d3-qa-'));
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
const waitFor = async expr => { for (let i = 0; i < 150; i++) { if (await evalJs(expr)) return; await sleep(100); } throw new Error('Timed out: ' + expr); };
const failures = [];
const check = (ok, msg) => { if (!ok) failures.push(msg); };
for (const m of ['Page.enable', 'Runtime.enable', 'Console.enable', 'Network.enable']) await send(m);

const meta = await import('../content/isc2-cc-2026/reading/domain-3.js');
const objective = (meta.domain3Objectives || meta.default?.objectives || Object.values(meta).find(v => Array.isArray(v)))[1];
const ids = objective.topics.map(t => t.id);
const topics = ids.filter(id => !selected || id === selected);
const wide = process.argv.includes('--wide');
const states = (quick ? [[1440, false], [390, false]] : [[1440, false], [1440, true], [1024, false], [768, false], [640, false], [390, false]])
  .concat(wide ? [[1920, false], [1280, false]] : []);
const results = [];

for (const id of topics) {
  for (const theme of ['light', 'dark']) {
    for (const [width, collapsed] of states) {
      await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 600 });
      await send('Page.navigate', { url: `http://localhost:${PORT}/?d3qa=${theme}-${width}-${collapsed}#/reading-edit/domain-3#${id}` });
      await waitFor(`!!document.querySelector('.reading-edit-content #${id}')`);
      await evalJs(`(async () => {
        await document.fonts.ready;
        await Promise.all([...document.querySelectorAll('.reading-edit-content img')].map(i => { i.loading = 'eager'; return i.decode().catch(() => {}); }));
        if (document.documentElement.dataset.theme !== '${theme}') document.querySelector('#reading-theme-toggle')?.click();
        const layout = document.querySelector('#reading-layout');
        if (innerWidth > 840 && layout && layout.classList.contains('sidebar-collapsed') !== ${collapsed}) document.querySelector('#btn-toggle-sidebar')?.click();
      })()`);
      await sleep(350);
      await evalJs(`document.getElementById('${id}').scrollIntoView({behavior:'instant'})`);
      const r = await evalJs(`(() => {
        const ids = ${JSON.stringify(ids)};
        const start = document.getElementById('${id}');
        const next = document.getElementById(ids[ids.indexOf('${id}') + 1]) || document.querySelector('#domain-3-review') || document.querySelector('.reading-objective-nav');
        const inRange = el => (start.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) && (el.compareDocumentPosition(next) & Node.DOCUMENT_POSITION_FOLLOWING);
        const svgs = [...document.querySelectorAll('.reading-edit-content svg[id]')].filter(inRange);
        const body = document.querySelector('.reading-edit-content p');
        const col = document.querySelector('.reading-edit-content');
        const svg = svgs.map(s => {
          const scale = s.getBoundingClientRect().width / s.viewBox.baseVal.width;
          const texts = [...s.querySelectorAll('text')];
          const sr = s.getBoundingClientRect();
          // Client rectangles respect transforms (rotated labels); convert back to viewBox units.
          const boxes = texts.map(t => { const r = t.getBoundingClientRect(); return { x: (r.left - sr.left) / scale, y: (r.top - sr.top) / scale, width: r.width / scale, height: r.height / scale }; });
          let overlaps = [];
          for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
            const a = boxes[i], b = boxes[j];
            const ox = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
            const oy = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
            // Glyph boxes include font ascent/descent padding; flag only substantial intersections.
            if (ox > 2 && oy > Math.min(a.height, b.height) * 0.4) overlaps.push(texts[i].textContent + ' | ' + texts[j].textContent);
          }
          return { id: s.id, renderedWidth: Math.round(s.getBoundingClientRect().width),
            minFont: +(Math.min(...texts.map(t => parseFloat(getComputedStyle(t).fontSize))) * scale).toFixed(2),
            clipped: boxes.filter(b => b.x < -1 || b.x + b.width > s.viewBox.baseVal.width + 1 || b.y < -1 || b.y + b.height > s.viewBox.baseVal.height + 1).length,
            overlaps, hasLabel: !!s.getAttribute('aria-label') && s.getAttribute('role') === 'img' };
        });
        const escaped = [...document.querySelectorAll('.reading-edit-content p, .reading-edit-content li')].filter(inRange).filter(e => /&lt;|<\\/?(svg|g|text|path|rect|div|span|section)/.test(e.textContent)).map(e => e.textContent.slice(0, 80));
        const overflowEls = [...document.querySelectorAll('.reading-edit-content *')].filter(inRange).filter(e => { const b = e.getBoundingClientRect(); return b.right > innerWidth + 1 && getComputedStyle(e).position !== 'fixed'; }).map(e => e.tagName + '.' + e.className).slice(0, 5);
        // Inline icons: hidden from assistive tech, legible size, and vertically aligned with their label's first line.
        const icons = [...document.querySelectorAll('.reading-edit-content svg.re-icon')].filter(inRange).map(ic => {
          const b = ic.getBoundingClientRect();
          const range = document.createRange(); range.selectNodeContents(ic.parentElement);
          const line = [...range.getClientRects()].find(r => r.width > 2 && r.left >= b.right - 1 && Math.abs((r.top + r.bottom) / 2 - (b.top + b.bottom) / 2) < 40);
          const center = (b.top + b.bottom) / 2;
          return { icon: ic.dataset.icon, size: Math.round(b.width), hidden: ic.getAttribute('aria-hidden') === 'true' && ic.getAttribute('focusable') === 'false',
            aligned: !line || (center >= line.top - 2 && center <= line.bottom + 2), offset: line ? Math.round(center - (line.top + line.bottom) / 2) : null };
        });
        // Semantic spacing: distance from the previous rendered block to each heading.
        const prevBlock = el => { let p = el.previousElementSibling; while (p && (p.getBoundingClientRect().height === 0 || p.classList.contains('reading-topic-anchor'))) p = p.previousElementSibling; return p; };
        const gaps = [...document.querySelectorAll('.reading-edit-content h3, .reading-edit-content h4')].filter(h => h === start || inRange(h)).map(h => {
          const p = prevBlock(h); if (!p) return null;
          return { first: h.id === ids[0], tag: h.tagName, text: h.textContent.trim().slice(0, 40), gap: Math.round(h.getBoundingClientRect().top - p.getBoundingClientRect().bottom) };
        }).filter(Boolean);
        const tables = [...document.querySelectorAll('.reading-edit-content .reading-table-wrapper')].filter(inRange).map(w => ({ label: (w.getAttribute('aria-label') || '').slice(0, 40), scrolls: w.scrollWidth > w.clientWidth + 1, focusable: w.tabIndex >= 0 }));
        return { icons, gaps, tables, id: '${id}', width: innerWidth, pageOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
          overflowEls, escaped, columnWidth: Math.round(col.getBoundingClientRect().width), bodyFont: body && getComputedStyle(body).fontSize,
          top: start.getBoundingClientRect().top + scrollY, bottom: next.getBoundingClientRect().top + scrollY, svg };
      })()`);
      r.theme = theme; r.collapsed = collapsed;
      check(!r.pageOverflow, `${id} ${theme} ${width}: page overflow ${JSON.stringify(r.overflowEls)}`);
      check(r.escaped.length === 0, `${id} ${theme} ${width}: escaped markup ${JSON.stringify(r.escaped)}`);
      for (const s of r.svg) {
        check(s.minFont >= 12, `${id} ${theme} ${width}: ${s.id} minFont ${s.minFont}`);
        check(!s.clipped, `${id} ${theme} ${width}: ${s.id} clipped ${s.clipped}`);
        check(!s.overlaps.length, `${id} ${theme} ${width}: ${s.id} text overlap ${JSON.stringify(s.overlaps)}`);
        check(s.hasLabel, `${id}: ${s.id} missing role=img/aria-label`);
      }
      for (const ic of r.icons) {
        check(ic.hidden, `${id} ${theme} ${width}: icon ${ic.icon} not aria-hidden/focusable=false`);
        check(ic.size >= 16, `${id} ${theme} ${width}: icon ${ic.icon} renders ${ic.size}px`);
        check(ic.aligned, `${id} ${theme} ${width}: icon ${ic.icon} misaligned by ${ic.offset}px`);
      }
      for (const g of r.gaps) check(g.gap >= (g.tag === 'H3' && !g.first ? 40 : 24), `${id} ${theme} ${width}: ${g.tag} "${g.text}" only ${g.gap}px after previous block`);
      for (const t of r.tables) check(t.focusable || !t.scrolls, `${id} ${theme} ${width}: scrolling table "${t.label}" is not keyboard focusable`);
      results.push(r);
      if (screenshotDir) {
        const h = Math.min(16000, Math.max(200, r.bottom - r.top));
        const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: Math.max(0, r.top - 8), width, height: h, scale: 1 } });
        fs.writeFileSync(path.join(screenshotDir, `${id}-${theme}-${width}${collapsed ? '-closed' : ''}.png`), Buffer.from(data, 'base64'));
        if ((width === 1440 && !collapsed) || width === 390) {
          const clips = await evalJs(`(() => {
            const ids = ${JSON.stringify(ids)}; const start = document.getElementById('${id}');
            const next = document.getElementById(ids[ids.indexOf('${id}') + 1]) || document.querySelector('#domain-3-review') || document.querySelector('.reading-objective-nav');
            return [...document.querySelectorAll('.reading-edit-content figure.re-figure, .reading-edit-content .re-raw-log')]
              .filter(e => (start.compareDocumentPosition(e) & 4) && (e.compareDocumentPosition(next) & 4))
              .map((e, i) => { const b = e.getBoundingClientRect(); return { name: (e.querySelector('svg[id]')?.id) || '${id}-artifact-' + i, x: Math.max(0, b.x - 4), y: b.y + scrollY - 4, width: b.width + 8, height: b.height + 8, scale: 1 }; });
          })()`);
          for (const { name, ...clip } of clips) {
            const { data: d2 } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip });
            fs.writeFileSync(path.join(screenshotDir, `${name}-${theme}-${width}-detail.png`), Buffer.from(d2, 'base64'));
          }
        }
      }
    }
  }
}

// Keyboard: every native disclosure in Objective 3.2 opens and closes with Enter and shows a visible focus indicator.
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: `http://localhost:${PORT}/?d3qa=keyboard#/reading-edit/domain-3#obj-3-2` });
await waitFor(`!!document.querySelector('#obj-3-2 h2')`);
await sleep(400);
const summaries = await evalJs(`[...document.querySelectorAll('#obj-3-2 details > summary')].length`);
const keyResults = [];
for (let i = 0; i < summaries; i++) {
  await evalJs(`(() => { const s = document.querySelectorAll('#obj-3-2 details > summary')[${i}]; s.parentElement.open = false; s.scrollIntoView({block:'center'}); s.focus(); })()`);
  const press = async () => { for (const type of ['rawKeyDown', 'char', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, ...(type === 'char' ? { text: '\r' } : {}) }); await sleep(120); };
  await press();
  const opened = await evalJs(`document.querySelectorAll('#obj-3-2 details > summary')[${i}].parentElement.open`);
  const focus = await evalJs(`(() => { const s = document.activeElement; const cs = getComputedStyle(s); return { tag: s.tagName, outline: cs.outlineStyle + ' ' + cs.outlineWidth, box: cs.boxShadow }; })()`);
  await press();
  const closed = !(await evalJs(`document.querySelectorAll('#obj-3-2 details > summary')[${i}].parentElement.open`));
  keyResults.push({ i, opened, closed, focus });
  check(opened && closed, `disclosure ${i} Enter toggle failed`);
  check(focus.tag === 'SUMMARY' && (!/none/.test(focus.outline) || focus.box !== 'none'), `disclosure ${i} focus not visible ${JSON.stringify(focus)}`);
}

// Exclusive disclosure groups (details[name]): opening one option closes the others in the same group.
const ALL = "[...document.querySelectorAll('#obj-3-2 details')]";
const groups = await evalJs("(() => { const g = {}; " + ALL + ".forEach((d, i) => { if (d.name) (g[d.name] ||= []).push(i); }); return g; })()");
const groupResults = [];
for (const [name, idx] of Object.entries(groups)) {
  if (idx.length < 2) continue;
  await evalJs(ALL + ".forEach(d => d.open = false)");
  await evalJs("(() => { const s = " + ALL + "[" + idx[0] + "].querySelector('summary'); s.scrollIntoView({block:'center'}); s.click(); })()");
  await sleep(120);
  await evalJs(ALL + "[" + idx[1] + "].querySelector('summary').click()");
  await sleep(150);
  const state = await evalJs("[" + idx.join(',') + "].map(i => " + ALL + "[i].open)");
  const ok = state[1] === true && state.filter(Boolean).length === 1;
  groupResults.push({ name, options: idx.length, state, ok });
  check(ok, 'exclusive group ' + name + ' did not keep a single option open ' + JSON.stringify(state));
  await evalJs(ALL + ".forEach(d => d.open = false)");
}

// ABAC evaluator consistency: re-evaluate each displayed request against the published pseudocode
// independently of the authoring tool, and compare with the rendered conditions and outcome.
const abac = await evalJs(String.raw`(() => {
  const code = [...document.querySelectorAll('#obj-3-2 .re-raw-log code')].map(c => c.textContent).find(t => t.startsWith('ALLOW IF')) || '';
  const conds = code.split('\n').map(l => l.trim().replace(/^AND /, '')).filter(l => /==|>=|<=/.test(l));
  const evalCond = (c, r) => { const m = c.match(/^(\S+) (==|>=|<=) (.+)$/); const field = { 'subject.department': r.dept, 'resource.type': r.type, 'device.managed': r.managed, 'device.encrypted': r.encrypted, 'environment.time': r.time, 'action': r.action }[m[1]];
    const v = JSON.parse(m[3]); return m[2] === '==' ? field === v : m[2] === '>=' ? field >= v : field <= v; };
  return [...document.querySelectorAll('#obj-3-2 details[data-abac-request]')].map(d => {
    const r = JSON.parse(d.dataset.abacRequest); const results = conds.map(c => evalCond(c, r)); const permit = results.every(Boolean);
    const shown = d.textContent; const shownPermit = /PERMIT · อนุญาต/.test(shown) && !/DENY · ปฏิเสธ/.test(shown);
    const passMarks = [...d.querySelectorAll('li .re-status')].map(s => s.classList.contains('is-allowed'));
    return { conds: conds.length, expected: permit, shownPermit, rowsMatch: JSON.stringify(passMarks) === JSON.stringify(results) };
  });
})()`);
for (const [i, a] of abac.entries()) check(a.conds === 7 && a.expected === a.shownPermit && a.rowsMatch, 'ABAC request ' + (i + 1) + ' inconsistent with policy ' + JSON.stringify(a));

// Forced colors and 200% zoom (640 CSS px at device scale 2 = a 1280px window at 200%).
const forced = [];
if (process.argv.includes('--forced') && screenshotDir) {
  for (const id of topics) for (const mode of ['forced', 'zoom200']) {
    await send('Emulation.setDeviceMetricsOverride', mode === 'forced' ? { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false } : { width: 640, height: 900, deviceScaleFactor: 2, mobile: false });
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: mode === 'forced' ? 'active' : 'none' }] });
    await send('Page.navigate', { url: 'http://localhost:' + PORT + '/?d3qa=' + mode + '#/reading-edit/domain-3#' + id });
    await waitFor("!!document.querySelector('.reading-edit-content #" + id + "')");
    await evalJs('document.fonts.ready.then(() => true)'); await sleep(400);
    await evalJs("document.getElementById('" + id + "').scrollIntoView({behavior:'instant'})");
    const box = await evalJs("(() => { const ids = " + JSON.stringify(ids) + "; const a = document.getElementById('" + id + "'); const n = document.getElementById(ids[ids.indexOf('" + id + "') + 1]) || document.querySelector('.reading-objective-nav'); return { top: a.getBoundingClientRect().top + scrollY, bottom: n.getBoundingClientRect().top + scrollY, w: innerWidth, overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth }; })()");
    check(!box.overflow, id + ' ' + mode + ': page overflow');
    forced.push({ id, mode, overflow: box.overflow });
    const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: Math.max(0, box.top - 8), width: box.w, height: Math.min(12000, box.bottom - box.top), scale: 1 } });
    fs.writeFileSync(path.join(screenshotDir, id + '-' + mode + '.png'), Buffer.from(data, 'base64'));
  }
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'none' }] });
}

// Reload and objective navigation: direct load of each topic anchor and objective route survive reload.
await send('Page.navigate', { url: `http://localhost:${PORT}/#/reading-edit/domain-3#topic-3-2-models-matrix` });
await waitFor(`!!document.getElementById('topic-3-2-models-matrix')`);
await sleep(1500);
const beforeReloadTop = await evalJs(`Math.round(document.getElementById('topic-3-2-models-matrix').getBoundingClientRect().top)`);
await send('Page.reload', {});
await waitFor(`!!document.getElementById('topic-3-2-models-matrix')`);
await sleep(1500);
const reload = await evalJs(`({ beforeReloadTop: ${beforeReloadTop}, hash: location.hash, top: Math.round(document.getElementById('topic-3-2-models-matrix').getBoundingClientRect().top), anchors: ${JSON.stringify(ids)}.every(i => document.querySelectorAll('#' + i).length === 1), nextObj: !!document.querySelector('[data-objective-footer="obj-3-2"] [data-objective-nav="next"]') })`);
check(reload.anchors, 'Missing/duplicate topic anchors after reload');
check(Math.abs(reload.top - reload.beforeReloadTop) <= 4, 'Reload did not restore topic position ' + JSON.stringify(reload));

check(consoleErrors.length === 0, 'Console errors: ' + JSON.stringify(consoleErrors));
const report = { generated: new Date().toISOString(), root: rootDir, states: results.length, keyboard: keyResults, groups: groupResults, abac, forced, reload, consoleErrors, networkFailures, failures, results };
if (screenshotDir) fs.writeFileSync(path.join(screenshotDir, `qa-metrics${selected ? '-' + selected : ''}.json`), JSON.stringify(report, null, 2));
ws.close(); chrome.kill(); server.close();
if (failures.length) { console.log('FAIL (' + failures.length + ')\n' + failures.join('\n')); process.exit(1); }
console.log(`PASS: ${results.length} Objective 3.2 topic/theme/width states, ${keyResults.length} keyboard disclosures, reload ${JSON.stringify(reload)}`);
