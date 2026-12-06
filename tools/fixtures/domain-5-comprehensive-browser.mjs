import fs from 'node:fs';
import path from 'node:path';
import { domain5Objectives, domain5Review } from '../../content/isc2-cc-2026/reading/domain-5.js';

const widths = [320, 390, 768, 1024, 1366, 1440, 1920];
const pages = [...domain5Objectives, domain5Review];

export async function verifyDomain5Comprehensive({ port, send, evalJs, waitFor, check, screenshotDir, baseline }) {
  const run = (fn, ...args) => evalJs(`(${fn})(${args.map(x => JSON.stringify(x)).join(',')})`);
  const frame = () => evalJs('new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))');
  const viewport = width => send('Emulation.setDeviceMetricsOverride', { width, height: 960, deviceScaleFactor: 1, mobile: false });
  const route = (id, label) => `http://localhost:${port}/?domain5=${label}#/reading-edit/domain-5#${id}`;
  const snapshots = [];
  const samples = [];
  const completeWalkthrough = process.argv.includes('--full-topics');

  async function picture(clip, name) {
    const { data } = await send('Page.captureScreenshot', clip ? { format: 'png', captureBeyondViewport: true, clip } : { format: 'png' });
    fs.writeFileSync(path.join(screenshotDir, name + '.png'), Buffer.from(data, 'base64'));
  }

  await send('Page.addScriptToEvaluateOnNewDocument', { source: `window.shifts = [];
    new PerformanceObserver(list => { for (const e of list.getEntries()) {
      shifts.push({ time: e.startTime, value: e.value, recent: e.hadRecentInput,
        nodes: e.sources.map(s => s.node?.id || s.node?.className?.baseVal || s.node?.className || s.node?.nodeName) });
    } }).observe({ type: 'layout-shift', buffered: true });` });

  for (const theme of ['light', 'dark']) {
    const seed = await send('Page.addScriptToEvaluateOnNewDocument', { source: `localStorage.setItem('sec_cert_test_theme','${theme}')` });
    for (const page of pages) {
      const ids = page.topics.map(topic => topic.id);
      const defaultWidth = theme === 'light' ? 1440 : 390;
      await viewport(defaultWidth);
      await send('Network.clearBrowserCache');
      await send('Page.navigate', { url: route(page.anchorId, `${theme}-${page.id}`) });
      await waitFor(`document.getElementById('${ids[0]}')`);
      await evalJs('document.fonts.ready');
      await evalJs('(async () => { await Promise.all([...document.querySelectorAll(".reading-edit-content img")].map(img => { img.loading="eager"; return img.decode().catch(() => {}); })); })()');
      await new Promise(resolve => setTimeout(resolve, 1500));
      const entries = await evalJs('window.shifts');
      let last = -Infinity, start = -Infinity, sum = 0, cls = 0;
      for (const entry of entries.filter(x => !x.recent)) {
        if (entry.time - last >= 1000 || entry.time - start >= 5000) { sum = 0; start = entry.time; }
        last = entry.time;
        sum += entry.value;
        cls = Math.max(cls, sum);
      }
      samples.push({ page: page.id, theme, width: defaultWidth, cls, entries });

      for (const [width, sidebarClosed] of [...widths.map(x => [x, false]), [1440, true]]) {
        await viewport(width);
        if (width > 840) await run(closed => {
          if (document.querySelector('#reading-layout').classList.contains('sidebar-collapsed') !== closed) {
            document.querySelector('#btn-toggle-sidebar').click();
          }
        }, sidebarClosed);
        await frame();
        const snapshot = await run((anchor, topicIds) => {
          const scope = document.getElementById(anchor);
          const root = document.querySelector('.reading-edit-content');
          const rect = el => { const b = el.getBoundingClientRect(); return { x: b.x, y: b.y + scrollY, width: b.width, height: b.height }; };
          const visible = el => rect(el).width > 0 && rect(el).height > 0;
          const headings = [...scope.querySelectorAll('h2,h3,h4,h5,h6')].filter(visible);
          return { theme: document.documentElement.dataset.theme, width: innerWidth, overflow: document.documentElement.scrollWidth > innerWidth,
            article: rect(root), headings: headings.map(h => [h.tagName, h.textContent]),
            tableCount: scope.querySelectorAll('table').length,
            simulators: [...scope.querySelectorAll('[data-re-interactive]')].map(el => ({ id: el.dataset.reInteractive, mounted: !!el.children.length })),
            quizCount: scope.querySelectorAll('[data-reading-quiz] .rr-option').length,
            topics: topicIds.map((id, i) => {
              const el = document.getElementById(id);
              const start = rect(el).y;
              const end = topicIds[i + 1] ? rect(document.getElementById(topicIds[i + 1])).y : rect(scope).y + rect(scope).height;
              return { id, start, end };
            }),
            figures: [...scope.querySelectorAll('svg[role="img"], svg[id]')].filter(visible).map((el,i) => {
              const size = rect(el);
              const bounds = el.viewBox.baseVal;
              const labels = [...el.querySelectorAll('text')].filter(visible);
              const font = labels.length ? Math.min(...labels.map(x => parseFloat(getComputedStyle(x).fontSize) * size.width / bounds.width)) : null;
              const clipped = labels.some(x => { const b = x.getBBox(); return b.x < bounds.x - .5 || b.y < bounds.y - .5 || b.x + b.width > bounds.x + bounds.width + .5 || b.y + b.height > bounds.y + bounds.height + .5; });
              const parent = el.parentElement;
              const parentClipped = getComputedStyle(parent).overflowX === 'hidden' && size.width > parent.clientWidth + 1;
              return { id: el.id || `figure-${i + 1}`, size, font, clipped, parentClipped, named: !!(el.getAttribute('aria-label') || el.getAttribute('aria-labelledby')) };
            }) };
        }, page.anchorId, ids);
        check(snapshot.width === width && snapshot.theme === theme, JSON.stringify({ page: page.id, theme, width, actual: snapshot.width }));
        snapshots.push({ page: page.id, sidebarClosed, ...snapshot });
        if (width === 1440 && !sidebarClosed) {
          for (const topic of snapshot.topics) {
            if (completeWalkthrough) {
              let part = 0;
              for (let y = topic.start; y < topic.end; y += 1400) {
                await picture({ x: Math.max(0, snapshot.article.x), y: Math.max(0, y), width: snapshot.article.width,
                  height: Math.min(1400, Math.max(1, topic.end - y)), scale: 1 }, `${topic.id}-${theme}-part-${String(++part).padStart(2, '0')}`);
              }
            }
            await picture({ x: Math.max(0, snapshot.article.x), y: Math.max(0, topic.start), width: snapshot.article.width,
              height: Math.min(2200, Math.max(50, topic.end - topic.start)), scale: 1 }, `${topic.id}-${theme}`);
          }
          for (const figure of snapshot.figures.filter(x => x.size.width > 20 && x.size.height > 20)) {
            await picture({ ...figure.size, x: Math.max(0, figure.size.x), y: Math.max(0, figure.size.y), scale: 1 }, `${page.id}-${figure.id}-${theme}`);
          }
        }
        if (width === 390 && theme === 'dark') {
          for (const id of ids) {
            await run(topic => document.getElementById(topic).scrollIntoView({ block: 'start', behavior: 'instant' }), id);
            await frame();
            await picture(null, `${id}-390-dark`);
          }
        }
      }
      console.log(`${baseline ? 'Baseline' : 'Refined'} ${page.id} ${theme}: ${ids.length} topic entries`);
    }
    await send('Page.removeScriptToEvaluateOnNewDocument', { identifier: seed.identifier });
  }
  fs.writeFileSync(path.join(screenshotDir, 'browser-metrics.json'), JSON.stringify({ snapshots, samples }, null, 2));
  if (!baseline) check(snapshots.every(x => !x.overflow && x.simulators.every(s => s.mounted)), 'Domain 5 overflow or unmounted simulator');
  console.log(`${snapshots.length} Chrome layout states and ${samples.length} direct-entry CLS trials recorded`);
}

const widgetChecks = {
  '5.1': [
    ['data-masking-sim', '[data-mask-mode][aria-pressed="false"]'],
    ['symmetric-key-calc', '[data-kc-preset][aria-pressed="false"]'],
    ['sha256-avalanche-sim', '[data-sha-sample][aria-pressed="false"]'],
  ],
  '5.2': [['soc-priority-matrix', '[data-soc-row="0"][data-soc-column="0"]']],
  '5.3': [
    ['ir-csirt-explorer', '[data-csirt-role][aria-pressed="false"]'],
    ['ir-lifecycle-explorer', '[data-life-phase][aria-pressed="false"]'],
    ['ir-containment-compare', '[data-contain-mode="long"]'],
    ['ir-ransomware-explorer', '[data-rsw-case="vpn"]'],
    ['ir-evidence-hash', '[data-evhash-preset="hello"]'],
    ['ir-chain-of-custody', '[data-coc-mode="gap"]'],
    ['ir-volatility-explorer', '[data-vol-rank][aria-pressed="false"]'],
  ],
  '5.4': [
    ['ap-alm-explorer', '[data-alm-stage][aria-pressed="false"]'],
    ['ap-legacy-protection', '[data-leg-all]'],
    ['ap-config-drift', '[data-drift-act="change"]'],
    ['ap-patch-lifecycle', '[data-plife-stage][aria-pressed="false"]'],
    ['ap-patch-priority', '[data-prio-mode="risk"]'],
    ['ap-patch-deploy', '[data-dep-scen="prodFail"]'],
    ['ap-rfc-cab', '[data-rfc-submit]'],
  ],
};

export async function verifyDomain5Learning({ port, send, evalJs, waitFor, check, screenshotDir }) {
  const run = (fn, ...args) => evalJs(`(${fn})(${args.map(x => JSON.stringify(x)).join(',')})`);
  const click = selector => run(x => document.querySelector(x).click(), selector);
  const quizCases = [];
  const widgetCases = [];
  await send('Page.bringToFront');
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 960, deviceScaleFactor: 1, mobile: false });
  const keyboard = async () => {
    await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
    await send('Input.dispatchKeyEvent', { type: 'char', key: 'Enter', text: '\r' });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
  };

  for (const page of pages) {
    await send('Page.navigate', { url: `http://localhost:${port}/?d5-learning=1#/reading-edit/domain-5#${page.anchorId}` });
    await waitFor(`document.getElementById('${page.topics[0].id}')`);
    if (page.id === '5.2') {
      const records = await evalJs(`(() => { const pre = document.querySelector('[data-teaching-focus="d52-firewall-log"] pre');
        return { text: pre.querySelector('code').textContent, nestedParagraphs: pre.querySelectorAll('p').length }; })()`);
      const expected = {
        text: '2026-11-05T10:15:00Z host=fw-01 event=connection src=192.0.2.24 dst=198.51.100.17 dport=443 proto=tcp action=deny\n' +
          '2026-11-05T10:15:01Z host=fw-01 event=connection src=192.0.2.24 dst=198.51.100.17 dport=22 proto=tcp action=deny',
        nestedParagraphs: 0,
      };
      check(JSON.stringify(records) === JSON.stringify(expected), 'Firewall record order or text changed');
    }
    for (const [id, trigger] of widgetChecks[page.id] ?? []) {
      const root = `[data-re-interactive="${id}"]`;
      await waitFor(`document.querySelector(${JSON.stringify(root + ' ' + trigger)})`);
      const before = await run(sel => document.querySelector(sel).innerHTML, root);
      await click(root + ' ' + trigger);
      await waitFor(`document.querySelector(${JSON.stringify(root)}).innerHTML !== ${JSON.stringify(before)}`);
      const reset = root + ' .re-sim-reset';
      const resets = await run(sel => !!document.querySelector(sel) && !document.querySelector(sel).disabled, reset);
      if (id === 'ap-legacy-protection') {
        check(await run(sel => {
          const host = document.querySelector(sel);
          return [...host.querySelectorAll('[data-leg-ctrl]')].every(x => x.getAttribute('aria-pressed') === 'true') &&
            host.querySelector('[data-leg-svg]').textContent.includes('Jump-path ACL') && host.querySelector('[data-leg-residual]').textContent.includes('remains');
        }, root), 'Legacy allowance, isolation or residual risk missing');
      }
      if (resets) await click(reset);
      widgetCases.push({ page: page.id, id, resetInvoked: resets });
    }

    const quizIds = await evalJs('[...document.querySelectorAll("[data-reading-quiz]")].map(el => el.dataset.readingQuiz)');
    for (const id of quizIds) {
      const root = `[data-reading-quiz="${id}"]`;
      await waitFor(`document.querySelector(${JSON.stringify(root + ' .rr-option')})`);
      const count = await run(sel => document.querySelectorAll(sel + ' .rr-step').length || 1, root);
      const bilingual = await run(sel => !document.querySelector(sel + ' .rr-translate').hidden, root);
      if (bilingual) await click(root + ' .rr-translate');
      for (let i = 1; i <= count; i++) {
        if (count > 1) await click(root + ` .rr-step:nth-child(${i})`);
        const facts = await run(sel => {
          const host = document.querySelector(sel);
          const stem = host.querySelector('.rr-stem-th');
          const options = [...host.querySelectorAll('.rr-option')];
          return { options: options.length, glosses: options.filter(o => o.querySelector('.rr-option-th')?.checkVisibility()).length,
            translatedStem: !!stem?.checkVisibility(), hiddenAnswer: host.querySelector('.rr-feedback').hidden };
        }, root);
        check(facts.options >= 2 && facts.hiddenAnswer && (!bilingual || (facts.translatedStem && facts.glosses === facts.options)), `${id} question ${i} ${JSON.stringify(facts)}`);
        await click(root + ' .rr-option:first-child');
        await click(root + ' .rr-option:nth-child(2)');
        check(await run(sel => document.querySelector(sel + ' .rr-option:first-child').hasAttribute('data-selected') && !document.querySelector(sel + ' .rr-feedback').hidden, root), `Answer changed after submission in ${id} question ${i}`);
        quizCases.push({ page: page.id, id, question: i, bilingual, ...facts });
      }
      await click(root + ' .rr-reset');
      check(await run(sel => document.querySelector(sel + ' .rr-feedback').hidden, root), `Reset failed in ${id}`);
    }
  }

  const disclosures = await evalJs(`(() => {
    return [...document.querySelectorAll('#domain-5-review details')].map(el => ({
      closed: !el.open, question: el.querySelector('summary').textContent, body: el.querySelector(':scope > p, :scope > ul, :scope > .d5-comparison-parts')?.textContent,
    }));
  })()`);
  check(disclosures.length === 30 && disclosures.every(item => item.closed && item.body), 'Review coverage or active recall was lost');
  const summary = '#domain-5-review [data-d5-review="traps"] [data-items] details:nth-child(5) summary';
  await run(sel => { const el = document.querySelector(sel); el.scrollIntoView({ block: 'center' }); el.focus(); }, summary);
  await keyboard();
  check(await run(sel => document.querySelector(sel).parentElement.open && document.querySelector(sel).matches(':focus-visible'), summary), 'Review reveal and focus do not work via keyboard');
  const { data } = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(screenshotDir, 'review-cab-keyboard.png'), Buffer.from(data, 'base64'));
  fs.writeFileSync(path.join(screenshotDir, 'learning-checks.json'), JSON.stringify({ quizCases, widgetCases, disclosures }, null, 2));
  console.log(`${widgetCases.length} widgets, ${quizCases.length} questions and ${disclosures.length} review disclosures verified in Chrome.`);
}
