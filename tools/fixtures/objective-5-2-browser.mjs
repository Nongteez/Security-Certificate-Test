import fs from 'node:fs';
import path from 'node:path';

const groups = {
  logs: ['Authentication', 'Operating System', 'Application', 'Network and Firewall', 'Endpoint', 'Cloud Audit'],
  ntp: ['Unsynchronized', 'Synchronized'],
  correlation: ['Isolated', 'Correlated'],
  edr: ['explorer.exe', 'WINWORD.EXE', 'powershell.exe', 'Outbound'],
  isolation: ['Connected', 'Isolated'],
  dlp: ['USB', 'อีเมล', 'Public'],
  snmp: ['Polling', 'SNMP Trap'],
  confusion: ['True Positive', 'False Positive', 'False Negative', 'True Negative'],
  'use-cases': ['Multiple Failed', 'Impossible', 'Privilege', 'Exfiltration', 'PowerShell', 'Outbreak'],
  ioc: ['IP Address', 'Domain Name', 'URL', 'File Hash', 'Registry'],
  pyramid: ['Hash Values', 'IP Addresses', 'Domain Names', 'Artifacts', 'Tools', 'Procedures'],
  attack: ['Initial Access', 'Execution', 'Lateral Movement'],
};

export async function verifyObjective52({ port, send, evalJs, waitFor, check, screenshotDir }) {
  const route = (anchor, sample) => `http://localhost:${port}/?objective52=${sample}#/reading-edit/domain-5#${anchor}`;
  const run = (fn, ...args) => evalJs(`(${fn})(${args.map(x => JSON.stringify(x)).join(',')})`);
  const click = selector => run(sel => document.querySelector(sel).click(), selector);
  const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
  const viewport = width => send('Emulation.setDeviceMetricsOverride', { width, height: 970, deviceScaleFactor: 1, mobile: false });
  const quiz = '[data-reading-quiz="d52-security-operations-review"]';
  const current = '#obj-5-2';

  async function capture(selector, name) {
    const clip = await run(async sel => {
      const el = document.querySelector(sel);
      el.scrollIntoView({ block: 'start', behavior: 'instant' });
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const b = el.getBoundingClientRect();
      return innerWidth <= 520 ? null : { x: Math.max(0, b.x), y: Math.max(0, b.y + scrollY), width: b.width, height: b.height, scale: 1 };
    }, selector);
    const { data } = await send('Page.captureScreenshot', clip
      ? { format: 'png', captureBeyondViewport: true, clip }
      : { format: 'png' });
    fs.writeFileSync(path.join(screenshotDir, name + '.png'), Buffer.from(data, 'base64'));
  }

  async function enter() {
    await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
    await send('Input.dispatchKeyEvent', { type: 'char', key: 'Enter', text: '\r' });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
  }

  await send('Page.bringToFront');
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `
    window.socShifts = [];
    new PerformanceObserver(list => {
      socShifts.push(...list.getEntries().map(e => ({ start: e.startTime, value: e.value, recent: e.hadRecentInput,
        sources: e.sources.map(s => s.node?.id || s.node?.className || s.node?.nodeName) })));
    }).observe({ type: 'layout-shift', buffered: true });
  ` });

  const states = [];
  const performanceCases = [];
  const narrowDiagrams = [];
  const accessibility = [];
  for (const [theme, width] of [['light', 1440], ['dark', 390]]) {
    const seed = await send('Page.addScriptToEvaluateOnNewDocument', { source: `localStorage.setItem('sec_cert_test_theme', '${theme}')` });
    await viewport(width);
    for (let trial = 1; trial <= 2; trial++) {
      await send('Network.clearBrowserCache');
      await send('Page.navigate', { url: route('obj-5-2', `${theme}-${trial}`) });
      await waitFor(`document.querySelector('${current} [data-soc-result]')`);
      await evalJs('document.fonts.ready');
      await pause(1800);
      await measure('direct', theme, width, trial);
      const navStart = await evalJs('performance.now()');
      await click('[data-objective-footer="obj-5-2"] [data-objective-nav="previous"]');
      await waitFor('document.querySelector("#obj-5-1")');
      check(await evalJs('document.querySelector("[data-re-interactive=symmetric-key-calc][data-sim-mounted=true]")'), 'Objective 5.1 simulator missing');
      await click('[data-objective-footer="obj-5-1"] [data-objective-nav="next"]');
      await waitFor('document.querySelector("#obj-5-2 [data-soc-result]")');
      await pause(1100);
      await measure('5.2 → 5.1 → 5.2', theme, width, trial, navStart);
      check(await evalJs('document.querySelector(".reading-nav-group.active [aria-current=location]")?.dataset.scrollTo === "obj-5-2"'), 'Objective sidebar mismatch');
    }

    for (const [group, expected] of Object.entries(groups)) {
      const selector = `[data-soc-explorer="${group}"]`;
      for (let i = 0; i < expected.length; i++) {
        await run((sel, index) => {
          const target = document.querySelectorAll(sel + ' summary')[index];
          if (!target.parentElement.open) target.click();
        }, selector, i);
        const opened = await run(sel => [...document.querySelectorAll(sel + ' details[open]')].map(el => ({ title: el.querySelector('summary').textContent, text: el.textContent })), selector);
        check(opened.length === 1 && opened[0].title.includes(expected[i]), `Invalid ${group} state ${i}`);
        states.push({ width, theme, group, ...opened[0] });
        if (i === 1) await capture(selector, `${group}-${theme}`);
      }
    }
    check(states.find(row => row.theme === theme && row.group === 'ntp' && row.title.startsWith('Un')).text.includes('10:00:01Endpoint'), 'Incorrect unsynchronized first event');
    check(states.find(row => row.theme === theme && row.group === 'ntp' && row.title.startsWith('Syn')).text.includes('10:00:00Firewall'), 'Incorrect synchronized first event');
    const polling = await evalJs('document.querySelector("#d52-snmp-polling-svg").getAttribute("aria-label")');
    const trap = await evalJs('document.querySelector("#d52-snmp-trap-svg").getAttribute("aria-label")');
    check(/Manager.+161.+อุปกรณ์/.test(polling) && /อุปกรณ์.+Manager.+162/.test(trap), 'SNMP direction roles');
    check(states.some(row => row.theme === theme && row.group === 'correlation' && row.text.includes('Potential Account Compromise')), 'Correlation hypothesis missing');

    for (let row = 0; row < 3; row++) for (let column = 0; column < 3; column++) {
      const cell = `[data-soc-row="${row}"][data-soc-column="${column}"]`;
      await click(cell);
      const value = await run(sel => ({
        active: document.querySelector(sel).getAttribute('aria-pressed'),
        impact: document.querySelector('[data-soc-impact]').value,
        urgency: document.querySelector('[data-soc-urgency]').value,
        result: document.querySelector('[data-soc-result]').textContent,
      }), cell);
      check(value.active === 'true' && value.urgency === String(row) && value.impact === String(column) && value.result.startsWith(`P${row + column + 1} `), JSON.stringify(value));
      states.push({ width, theme, group: 'priority', row, column, ...value });
    }
    check(await evalJs(`(() => {
      const select = document.querySelector('[data-soc-urgency]');
      select.value = '0'; select.dispatchEvent(new Event('change', {bubbles:true}));
      return document.querySelector('[data-soc-row="0"][data-soc-column="2"]').getAttribute('aria-pressed') === 'true';
    })()`), 'Dimension change did not synchronize cell');
    await click('[data-soc-reset]');
    check(await evalJs('document.querySelector("[data-soc-result]").textContent.startsWith("P3")'), 'Matrix failed to reset');
    await capture('[data-re-interactive="soc-priority-matrix"]', `priority-${theme}`);

    const keyboard = '[data-soc-explorer="ntp"] summary';
    await run(sel => document.querySelector(sel).focus(), keyboard);
    await enter();
    check(await run(sel => document.querySelector(sel).matches(':focus-visible') && document.querySelector(sel).parentElement.open, keyboard), 'Keyboard toggle failed');
    await run(sel => document.querySelector(sel).focus(), '[data-soc-row="0"][data-soc-column="0"]');
    await enter();
    check(await evalJs('document.querySelector("[data-soc-result]").textContent.startsWith("P1")'), 'Keyboard matrix activation failed');
    check(await evalJs('document.documentElement.scrollWidth <= innerWidth'), 'Page has horizontal overflow');
    const reader = await evalJs(`(() => {
      const scope = document.querySelector('#obj-5-2');
      const log = scope.querySelector('.re-raw-log code');
      return { logFont: getComputedStyle(log).fontFamily, escapedMarkdown: /\\*\\*(Network Time Protocol|Accountability)/.test(scope.textContent),
        scrollableTables: [...scope.querySelectorAll('.reading-table-wrapper')].filter(el => el.scrollWidth > el.clientWidth + 1)
          .map(el => ({ role: el.getAttribute('role'), tabIndex: el.tabIndex })) };
    })()`);
    check(reader.logFont.includes('JetBrains Mono') && !reader.escapedMarkdown && reader.scrollableTables.every(el => el.tabIndex === 0), JSON.stringify(reader));
    accessibility.push({ theme, width, ...reader });
    await viewport(320);
    for (const group of ['isolation', 'snmp']) {
      const selector = `[data-soc-explorer="${group}"]`;
      for (const index of [0, 1]) {
        const geometry = await run((sel, i) => {
          const details = document.querySelectorAll(sel + ' details')[i];
          if (!details.open) details.querySelector('summary').click();
          const svg = details.querySelector('svg');
          const rect = svg.getBoundingClientRect();
          const bounds = svg.viewBox.baseVal;
          const labels = [...svg.querySelectorAll('text')];
          return { diagram: svg.id, width: rect.width, parentWidth: svg.parentElement.clientWidth,
            font: Math.min(...labels.map(label => parseFloat(getComputedStyle(label).fontSize) * rect.width / bounds.width)),
            clipped: labels.some(label => { const b = label.getBBox(); return b.x < 0 || b.y < 0 || b.x + b.width > bounds.width || b.y + b.height > bounds.height; }) };
        }, selector, index);
        check(geometry.font >= 12 && geometry.width <= geometry.parentWidth + 1 && !geometry.clipped, JSON.stringify(geometry));
        narrowDiagrams.push({ theme, ...geometry });
      }
      await capture(selector, `${group}-320-${theme}`);
    }
    await viewport(width);
    await send('Page.removeScriptToEvaluateOnNewDocument', { identifier: seed.identifier });
  }

  const quizResults = [];
  check(await run(sel => document.querySelector(sel + ' .rr-translate').getAttribute('aria-pressed') === 'false', quiz), 'Quiz must start in English');
  await click(quiz + ' .rr-translate');
  await capture(quiz, 'quiz-translation-dark');
  const answers = [2, 3, 4, 1, 2, 3, 4, 1, 2, 3, 4, 1];
  for (const [i, answer] of answers.entries()) {
    await click(`${quiz} .rr-step:nth-child(${i + 1})`);
    const translation = await run(sel => {
      const el = document.querySelector(sel);
      return { question: el.querySelector('.rr-stem-th').checkVisibility(), options: [...el.querySelectorAll('.rr-option-th')].map(x => x.textContent), feedbackHidden: el.querySelector('.rr-feedback').hidden };
    }, quiz);
    check(translation.question && translation.feedbackHidden && translation.options.length === 4 && translation.options.every(Boolean), `Translation missing in Q${i + 1}`);
    const submitted = i === 0 ? 1 : answer;
    await click(`${quiz} .rr-option:nth-child(${submitted})`);
    await click(`${quiz} .rr-option:nth-child(${submitted % 4 + 1})`);
    const result = await run(sel => ({
      option: document.querySelector(sel + ' [data-selected]').dataset.option,
      state: document.querySelector(sel + ' .rr-feedback').dataset.state,
    }), quiz);
    check(result.option === 'choice-' + submitted && result.state === (submitted === answer ? 'correct' : 'incorrect'), `Answer lock or feedback failed on Q${i + 1}`);
    if (i === 0) {
      await click(quiz + ' .rr-translate');
      check(await run(sel => !document.querySelector(sel + ' .rr-stem-th').checkVisibility() && document.querySelector(sel + ' [data-selected]').dataset.option === 'choice-1', quiz), 'Translation toggle changed the locked answer');
      await click(quiz + ' .rr-translate');
    }
    quizResults.push({ question: i + 1, ...result, ...translation });
  }
  check(await run(sel => document.querySelector(sel + ' .rr-results').textContent.includes('11 / 12 correct'), quiz), 'Quiz score differs from first attempt');
  await capture(quiz, 'quiz-complete-dark');
  await click(quiz + ' .rr-result-actions button');
  check(await run(sel => document.querySelectorAll(sel + ' .rr-step').length === 1, quiz), 'Missed-answer review does not isolate Q1');
  await click(quiz + ' .rr-reset');
  check(await run(sel => document.querySelector(sel + ' .rr-feedback').hidden, quiz), 'Review reset did not clear feedback');

  const previousHash = await evalJs('location.hash');
  await click('[data-objective-footer="obj-5-2"] [data-objective-nav="next"]');
  await waitFor('location.hash.endsWith("#obj-5-3") && document.querySelector("#obj-5-3")');
  await evalJs('history.back()');
  await waitFor(`location.hash === ${JSON.stringify(previousHash)} && document.querySelector("#obj-5-2")`);
  await evalJs('history.forward()');
  await waitFor('location.hash.endsWith("#obj-5-3") && document.querySelector("#obj-5-3")');
  await send('Page.reload');
  await waitFor('location.hash.endsWith("#obj-5-3") && document.querySelector("#obj-5-3")');
  await send('Page.navigate', { url: `http://localhost:${port}/?objective52=resume#reading-notes-edit` });
  await waitFor('document.querySelector("#obj-5-3")');

  fs.writeFileSync(path.join(screenshotDir, 'objective-5-2-interactions.json'), JSON.stringify({ states, narrowDiagrams, accessibility, quizResults, performanceCases, navigation: '5.1 → 5.2 → 5.3, Previous, Back, Forward, reload, resume and sidebar' }, null, 2));
  console.log(`PASS Objective 5.2 ${states.length} states, ${quizResults.length} bilingual questions, ${performanceCases.length} CLS samples (max ${Math.max(...performanceCases.map(x => x.cls)).toFixed(5)})`);

  async function measure(name, theme, width, trial, since = 0) {
    const entries = await run(start => window.socShifts.filter(event => event.start >= start), since);
    let session = [], worst = 0;
    for (const event of entries.filter(entry => !entry.recent)) {
      if (session.length && (event.start - session.at(-1).start >= 1000 || event.start - session[0].start >= 5000)) session = [];
      session.push(event);
      worst = Math.max(worst, session.reduce((sum, item) => sum + item.value, 0));
    }
    performanceCases.push({ name, theme, width, trial, cls: worst, entries });
    check(worst < 0.1, `${name} ${theme} ${width} CLS ${worst}`);
  }
}
