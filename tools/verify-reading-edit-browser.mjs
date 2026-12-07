import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { loadAuthoringCases } from './fixtures/reading-authoring-lab.mjs';
import { verifyReadingReview } from './fixtures/reading-review-browser.mjs';
import { auditDomain1 } from './fixtures/domain-1-final-audit.mjs';
import { verifyObjective52 } from './fixtures/objective-5-2-browser.mjs';
import { verifyDomain5Comprehensive, verifyDomain5Learning } from './fixtures/domain-5-comprehensive-browser.mjs';
import { verifyRemediation } from './fixtures/domain5-remediation.mjs';
import { verifyFeatureNaming } from './fixtures/feature-naming-browser.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, process.argv.includes('--dist') ? '../dist' : '..');
const screenshotDir = process.argv.find(arg => arg.startsWith('--screenshots='))?.slice('--screenshots='.length);
const educationalPilot = process.argv.includes('--educational-pilot');
const authoringLab = process.argv.includes('--authoring-lab');
const domain = Number(process.argv.find(arg => arg.startsWith('--domain='))?.slice('--domain='.length) ?? 1);
if (screenshotDir) fs.mkdirSync(screenshotDir, { recursive: true });

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.woff2': 'font/woff2',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};

const PORT = Number(process.argv.find(arg => arg.startsWith('--port='))?.split('=')[1] || 5237);
const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  if (reqPath === '/') reqPath = '/index.html';
  const filePath = path.join(rootDir, reqPath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  const cacheableAuditAsset = process.argv.includes('--audit-mode=cls') && ext !== '.html';
  res.writeHead(200, {
    'Content-Type': mimeTypes[ext] || 'application/octet-stream',
    'Cache-Control': cacheableAuditAsset ? 'public, max-age=300' : 'no-store'
  });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise(resolve => server.listen(PORT, resolve));

const chromePaths = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  process.env.LOCALAPPDATA + '\\Google\\Chrome\\Application\\chrome.exe'
];
const chromePath = chromePaths.find(p => p && fs.existsSync(p));

const DEBUG_PORT = PORT + 4025;
const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'chrome-interaction-qa-'));
const chromeProc = spawn(chromePath, [
  `--remote-debugging-port=${DEBUG_PORT}`,
  `--user-data-dir=${userDataDir}`,
  '--headless=new',
  '--disable-gpu',
  '--no-first-run',
  '--no-default-browser-check',
  'about:blank'
]);

const sleep = ms => new Promise(r => setTimeout(r, ms));
for (let i = 0; i < 30; i++) {
  try {
    const res = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/version`);
    if (res.ok) break;
  } catch {
    await sleep(200);
  }
}

const newTabRes = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/new`, { method: 'PUT' });
const tab = await newTabRes.json();
const ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

let msgId = 1;
const callbacks = new Map();
const consoleErrors = [];
const networkFailures = [];
const loadedFonts = new Set();

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  if (data.id && callbacks.has(data.id)) {
    const cb = callbacks.get(data.id);
    callbacks.delete(data.id);
    if (data.error) cb.rej(data.error);
    else cb.res(data.result);
  } else if (data.method === 'Console.messageAdded') {
    if (data.params?.message?.level === 'error') {
      consoleErrors.push(data.params.message.text);
    }
  } else if (data.method === 'Network.responseReceived') {
    const { url, status } = data.params.response;
    if (status === 200 && url.includes('/assets/fonts/reading-edit/')) loadedFonts.add(url.split('/').at(-1));
  } else if (data.method === 'Network.loadingFailed') {
    networkFailures.push(data.params);
  }
};

function send(method, params = {}) {
  return new Promise((res, rej) => {
    const id = msgId++;
    callbacks.set(id, { res, rej });
    ws.send(JSON.stringify({ id, method, params }));
  });
}

await send('Page.enable');
await send('DOM.enable');
await send('CSS.enable');
await send('Runtime.enable');
await send('Console.enable');
await send('Network.enable');
await send('Page.addScriptToEvaluateOnNewDocument', { source: `
  window.readingEditLayoutShift = 0;
  new PerformanceObserver(list => {
    for (const entry of list.getEntries()) {
      if (!entry.hadRecentInput) window.readingEditLayoutShift += entry.value;
    }
  }).observe({ type: 'layout-shift', buffered: true });
` });

async function evalJs(expr) {
  const result = await send('Runtime.evaluate', {
    expression: expr,
    returnByValue: true,
    awaitPromise: true
  });
  if (result.exceptionDetails) {
    throw new Error('Eval error: ' + JSON.stringify(result.exceptionDetails));
  }
  return result.result?.value;
}


async function waitFor(expr) {
  for (let i = 0; i < 100; i++) {
    if (await evalJs(expr)) return;
    await sleep(100);
  }
  throw new Error(`Timed out: ${expr}`);
}
function check(value, message) { if (!value) throw new Error(message); }

async function verifyObjectiveNavigation() {
  const route = objective => `#/reading-edit/domain-${objective.domainId}#${objective.anchorId}`;
  const footerSelector = objective => `[data-objective-footer="${objective.anchorId}"]`;
  const selector = (objective, direction) => `${footerSelector(objective)} [data-objective-nav="${direction}"]`;
  const navigate = async objective => {
    await send('Page.navigate', { url: `http://localhost:${PORT}/?objective-qa=${objective.domainId}${route(objective)}` });
    await atObjective(objective);
  };
  async function atObjective(objective) {
    const position = `(() => {
      const target = document.getElementById(${JSON.stringify(objective.anchorId)});
      const progress = JSON.parse(localStorage.getItem('sec_cert_reading_edit_progress_v1'));
      return { hash: location.hash, top: target?.getBoundingClientRect().top,
        content: target?.matches('.reading-edit-article[data-domain-id="${objective.domainId}"] .reading-objective-section') && !!target.querySelector('h2'),
        sidebar: document.querySelector('.reading-nav-group.active[data-domain-id="${objective.domainId}"] [aria-current="location"]')?.dataset.scrollTo,
        history: history.state?.readingNotesEdit?.anchorId, progressDomain: progress?.lastDomainId, progress: progress?.lastTopicId };
    })()`;
    try {
      await waitFor(`(() => {
        const view = ${position};
        return view.hash === ${JSON.stringify(route(objective))} && view.content && view.top >= -1 && view.top <= 80
          && view.sidebar === '${objective.anchorId}' && view.history === '${objective.anchorId}'
          && view.progressDomain === ${objective.domainId} && view.progress === '${objective.anchorId}';
      })()`);
    } catch (error) {
      throw new Error(`Expected ${objective.id} at its start, got ${JSON.stringify(await evalJs(position))}`, { cause: error });
    }
  }
  const viewport = (width, height) => send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  await viewport(1440, 900);
  await send('Page.navigate', { url: `http://localhost:${PORT}/#reading-notes-edit` });
  await waitFor("document.querySelector('.reading-edit-article h2')");
  const objectives = await evalJs(`(async () => {
    const { READING_DOMAINS } = await import('/js/ui/screen-reading-edit.js');
    return READING_DOMAINS.filter(domain => domain.published).flatMap(domain => [
      ...domain.objectives.filter(objective => objective.topics?.length)
        .map(objective => ({ ...objective, domainId: domain.id, isReview: false })),
      ...(domain.review ? [{
        ...domain.review,
        anchorId: domain.review.anchorId || domain.review.id,
        domainId: domain.id,
        isReview: true
      }] : [])
    ]);
  })()`);
  const first = objectives[0];
  const last = objectives.at(-1);
  check(new Set(objectives.map(objective => objective.domainId)).size === 5, 'Expected five available domains');
  await navigate(first);
  async function verifyFooter(current, previous, next) {
    const footerState = await evalJs(`(() => {
      const section = document.getElementById(${JSON.stringify(current.anchorId)});
      const footer = document.querySelector(${JSON.stringify(footerSelector(current))});
      const sections = [...document.querySelectorAll('.reading-edit-content .reading-objective-section[id]')];
      const boundary = sections[sections.indexOf(section) + 1];
      const column = section.closest('.reading-edit-content').getBoundingClientRect();
      const bounds = footer?.getBoundingClientRect();
      const expectedNavLabel = ${JSON.stringify(current.isReview ? `${current.title} navigation` : `Objective ${current.id} navigation`)};
      if (!footer || footer.tagName !== 'NAV' || footer.getAttribute('aria-label') !== expectedNavLabel) return null;
      const misplaced = ${JSON.stringify(current.topics.map(topic => topic.id))}.filter(id => {
        const topic = document.getElementById(id);
        return !topic || !(section.compareDocumentPosition(topic) & Node.DOCUMENT_POSITION_FOLLOWING)
          || !(topic.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING);
      });
      const links = [...footer.querySelectorAll('a')].map(link => ({
        direction: link.dataset.objectiveNav, href: link.getAttribute('href'),
        text: link.textContent.trim().replace(/\\s+/g, ' '), icon: !!link.querySelector('svg[aria-hidden=true]')
      }));
      return { links, misplaced, beforeBoundary: !boundary || !!(footer.compareDocumentPosition(boundary) & Node.DOCUMENT_POSITION_FOLLOWING),
        left: bounds.left - column.left, right: bounds.right - column.right };
    })()`);
    check(footerState && !footerState.misplaced.length && footerState.beforeBoundary
      && Math.abs(footerState.left) <= 1 && Math.abs(footerState.right) <= 1,
      `Wrong footer placement for ${current.id} (${JSON.stringify(footerState)})`);
    const { links } = footerState;
    const expected = [[previous, 'previous', 'Previous'], [next, 'next', 'Next']].filter(([destination]) => destination);
    check(links.length === expected.length, `Wrong link count for ${current.id}`);
    expected.forEach(([destination, direction, label], i) => {
      const prefix = destination.domainId === current.domainId ? label : `${label} Domain ${destination.domainId}`;
      check(links[i].direction === direction && links[i].href === route(destination)
        && links[i].text === `${prefix} ${destination.title}` && links[i].icon, `Wrong ${direction} link for ${current.id}`);
    });
  }
  let crossDomain = 0;
  async function verifyCrossDomainStyle(objective, direction) {
    for (const theme of ['light', 'dark']) {
      await evalJs(`if (document.documentElement.dataset.theme !== '${theme}') document.querySelector('#reading-theme-toggle').click()`);
      const linkSelector = selector(objective, direction);
      const { root } = await send('DOM.getDocument');
      const { nodeId } = await send('DOM.querySelector', { nodeId: root.nodeId, selector: linkSelector });
      for (const pseudo of [[], ['hover'], ['active'], ['focus-visible']]) {
        await send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: pseudo });
        const result = await evalJs(`(() => {
          const link = document.querySelector(${JSON.stringify(linkSelector)});
          const style = getComputedStyle(link);
          const colors = [style.color, getComputedStyle(link.querySelector('svg')).color, getComputedStyle(link.querySelector('.reading-objective-nav-label')).color];
          const rgb = value => value.match(/[\\d.]+/g).slice(0, 3).map(v => Number(v) * (value.startsWith('color(srgb') ? 255 : 1));
          const luminance = value => rgb(value).map(v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; })
            .reduce((sum, v, i) => sum + v * [.2126, .7152, .0722][i], 0);
          const background = style.backgroundColor;
          const contrast = (1.05) / (luminance(background) + .05);
          const bounds = link.getBoundingClientRect();
          link.removeAttribute('data-cross-domain');
          const ordinary = getComputedStyle(link);
          const plainBounds = link.getBoundingClientRect();
          const sameGeometry = bounds.width === plainBounds.width && bounds.height === plainBounds.height;
          link.setAttribute('data-cross-domain', 'true');
          return { colors, background, contrast, sameGeometry, outline: style.outlineWidth };
        })()`);
        check(result.colors.every(color => color === 'rgb(255, 255, 255)') && result.contrast >= 4.5 && result.sameGeometry,
          'Cross-domain style failed: ' + JSON.stringify({ objective: objective.id, theme, pseudo, ...result }));
        if (pseudo.includes('focus-visible')) check(parseFloat(result.outline) >= 2, 'Missing cross-domain focus ring');
      }
      await send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: [] });
      if (screenshotDir && direction === 'previous' && crossDomain === 4) {
        await evalJs(`document.querySelector(${JSON.stringify(linkSelector)}).scrollIntoView({ behavior: 'instant', block: 'center' })`);
        await sleep(300);
        const { data } = await send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(path.join(screenshotDir, `previous-domain-${theme}.png`), Buffer.from(data, 'base64'));
      }
    }
  }
  async function traverse(from, to, direction) {
    if (from.domainId !== to.domainId) await verifyCrossDomainStyle(from, direction);
    const link = selector(from, direction);
    const source = await evalJs(`(() => {
      const link = document.querySelector(${JSON.stringify(link)});
      link.scrollIntoView({ behavior: 'instant', block: 'center' });
      return link.getBoundingClientRect().top;
    })()`);
    const activatedRoute = await evalJs(`(() => {
      const element = document.querySelector(${JSON.stringify(link)});
      element.click();
      return { hash: location.hash, href: element.hash, owner: element.closest('.reading-objective-section')?.id };
    })()`);
    check(activatedRoute.hash === route(to), `${from.id} ${direction} activated ${JSON.stringify(activatedRoute)} instead of ${route(to)}`);
    await atObjective(to);
    const crossesDomain = from.domainId !== to.domainId;
    {
      if (crossesDomain) crossDomain++;
      await evalJs('history.back()');
      await waitFor(`Math.abs((document.querySelector(${JSON.stringify(link)})?.getBoundingClientRect().top ?? Infinity) - ${source}) <= 2
        && document.querySelector('.reading-nav-group.active[data-domain-id="${from.domainId}"]')`);
      await evalJs('history.forward()');
      await atObjective(to);
    }
  }
  for (const [i, objective] of objectives.entries()) {
    await verifyFooter(objective, objectives[i - 1], objectives[i + 1]);
    check(await evalJs(`(() => {
      const body = document.querySelector('.reading-edit-content');
      const allowedTopics = ${JSON.stringify(objective.topics.map(topic => topic.id))};
      const isReview = ${JSON.stringify(Boolean(objective.isReview))};
      const reviewAliasRe = new RegExp('^topic-' + ${JSON.stringify(objective.domainId)} + '(?:-\\\\d+)?-review(?:-[a-z0-9-]+)?$', 'i');
      return body.querySelectorAll('.reading-objective-section').length === 1
        && allowedTopics.every(id => body.querySelector('#' + id))
        && [...body.querySelectorAll('[id^="topic-"]')].every(el => allowedTopics.includes(el.id) || (isReview && reviewAliasRe.test(el.id)));
    })()`), 'Objective isolation failed for ' + objective.id);
    if (objectives[i + 1]) await traverse(objective, objectives[i + 1], 'next');
  }
  for (let i = objectives.length - 1; i > 0; i--) await traverse(objectives[i], objectives[i - 1], 'previous');
  check(crossDomain === 8, 'Expected four domain boundaries in both directions');

  for (const [i, objective] of objectives.entries()) {

    await navigate(objective);
    await send('Page.reload');
    await atObjective(objective);
  }

  const longest = objectives.slice(1).reduce((best, current, i) =>
    current.title.length > objectives[best].title.length ? i + 1 : best, 1);
  const sample = objectives[longest - 1];
  const boundary = objectives.find((objective, i) => objectives[i + 1]?.domainId > objective.domainId);
  for (const [name, objective, width, theme, expanded] of [
    ['start-light-open', first, 1440, 'light', true],
    ['long-title-dark-closed', sample, 1024, 'dark', false],
    ['cross-domain-dark-narrow', boundary, 360, 'dark', false],
    ['end-light-open', last, 1440, 'light', true]
  ]) {
    await viewport(width, 900);
    await navigate(objective);
    await evalJs(`if (document.documentElement.dataset.theme !== '${theme}') document.querySelector('#reading-theme-toggle').click();
      if (document.querySelector('#btn-toggle-sidebar').getAttribute('aria-expanded') !== '${expanded}') document.querySelector('#btn-toggle-sidebar').click();
      document.fonts.ready`);
    await waitFor(`document.documentElement.dataset.theme === '${theme}'
      && document.querySelector('#btn-toggle-sidebar').getAttribute('aria-expanded') === '${expanded}'
      && !document.getAnimations().some(animation => animation.transitionProperty === 'background-color'
        && animation.effect.target === document.body)`);
    const viewportCheck = await evalJs(`(() => {
      const nav = document.querySelector(${JSON.stringify(footerSelector(objective))});
      nav.scrollIntoView({ behavior: 'instant', block: 'center' });
      const bounds = nav.getBoundingClientRect();
      const column = nav.closest('.reading-edit-content').getBoundingClientRect();
      const links = [...nav.querySelectorAll('a')];
      return getComputedStyle(nav).position === 'static' && bounds.width <= 768
        && Math.abs(bounds.left - column.left) <= 1 && Math.abs(bounds.right - column.right) <= 1
        && bounds.left >= 0 && bounds.right <= innerWidth
        && document.documentElement.scrollWidth <= innerWidth
        && links.every(link => {
          const title = link.querySelector('.reading-objective-nav-title');
          return title.scrollWidth <= title.clientWidth + 1 && title.scrollHeight <= title.clientHeight + 1
            && link.getBoundingClientRect().height >= 44;
        })
        && (!nav.querySelector('[data-objective-nav="previous"]') ? links[0].getBoundingClientRect().right === bounds.right : true)
        && (!nav.querySelector('[data-objective-nav="next"]') ? links[0].getBoundingClientRect().left === bounds.left : true);
    })()`);
    check(viewportCheck, `Footer layout failed: ${name}`);
    if (screenshotDir) {
      const { data } = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(screenshotDir, `${name}.png`), Buffer.from(data, 'base64'));
    }
  }

  await navigate(first);
  await send('Page.reload');
  await atObjective(first);
  // Tab from the final focusable element before the footer onto the native link.
  await evalJs(`(() => {
    const link = document.querySelector(${JSON.stringify(selector(first, 'next'))});
    const section = document.getElementById(${JSON.stringify(first.anchorId)});
    const previous = [...section.querySelectorAll('a[href], button, summary, [tabindex="0"]')]
      .filter(el => el !== link && el.getClientRects().length && !el.closest('[hidden]')).at(-1);
    if (previous) previous.focus();
    else {
      section.setAttribute('tabindex', '-1');
      section.focus();
    }
  })()`);
  await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  check(await evalJs(`document.activeElement.matches(${JSON.stringify(selector(first, 'next'))})
    && document.activeElement.matches(':focus-visible') && parseFloat(getComputedStyle(document.activeElement).outlineWidth) >= 2`), 'Tab did not reveal the link focus indicator');
  await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
  await atObjective(objectives[1]);
  check(await evalJs(`document.activeElement === document.querySelector('#${objectives[1].anchorId} h2')`), 'Keyboard navigation did not focus the destination heading');
  await evalJs(`document.querySelector('.reading-nav-objective-link[data-scroll-to="${first.anchorId}"]').click()`);
  await atObjective(first);
  const topic = first.topics[1];
  await evalJs(`document.querySelector('.reading-nav-topic-link[data-scroll-to="${topic.id}"]').click()`);
  await waitFor(`location.hash.endsWith('#${topic.id}')
    && document.querySelector('.reading-nav-topic-link[aria-current="location"]')?.dataset.scrollTo === '${topic.id}'`);
  const other = objectives.filter(item => !item.isReview).at(-1);
  const otherTopic = other.topics.at(-1);
  await evalJs(`document.querySelector('.reading-nav-topic-link[data-scroll-to="${otherTopic.id}"]').click()`);
  await waitFor(`document.querySelector('.reading-edit-content #${otherTopic.id}')
    && !document.querySelector('.reading-edit-content #${first.anchorId}')
    && location.hash.endsWith('#${otherTopic.id}')`);
  const reviews = await evalJs(`(async () => {
    const { READING_DOMAINS } = await import('/js/ui/screen-reading-edit.js');
    return READING_DOMAINS.filter(domain => domain.review).map(domain => ({
      domainId: domain.id,
      anchorId: domain.review.anchorId || domain.review.id,
      firstTopicId: domain.review.topics?.[0]?.id || null
    }));
  })()`);
  for (const review of reviews) {
    await evalJs(`document.querySelector('.reading-nav-review-link[data-scroll-to="${review.anchorId}"]').click()`);
    await waitFor(`(() => {
      const activeLinks = [...document.querySelectorAll('.reading-nav-topic-link.active, .reading-nav-objective-link.active')];
      return location.hash.endsWith('#${review.anchorId}')
        && Boolean(document.querySelector('.reading-edit-content #${review.anchorId}'))
        && document.querySelectorAll('.reading-edit-content .reading-objective-section').length === 1
        && Boolean(document.querySelector('.reading-objective-nav[data-objective-footer="${review.anchorId}"]'))
        && activeLinks.length === 1
        && activeLinks[0].dataset.scrollTo === '${review.anchorId}'
        && activeLinks[0].getAttribute('aria-current') === 'location';
    })()`);
  }
  await send('Page.navigate', { url: `http://localhost:${PORT}/#/reading-edit/domain-2#topic-2-review-scenarios` });
  await waitFor(`Boolean(document.querySelector('.reading-edit-content #domain-2-review'))
    && Boolean(document.querySelector('.reading-edit-content #topic-2-review-scenarios'))
    && document.querySelectorAll('.reading-nav-topic-link.active, .reading-nav-objective-link.active').length === 1
    && document.querySelector('.reading-nav-review-link.active')?.dataset.scrollTo === 'domain-2-review'`);
  await navigate(objectives[1]);
  await evalJs("window.scrollTo({ top: 0, behavior: 'instant' })");
  await waitFor(`history.state?.readingNotesEdit?.anchorId === '${objectives[1].anchorId}' && window.scrollY === 0`);
  await sleep(350);
  await send('Page.reload');
  await waitFor(`document.querySelector('.reading-edit-content #${objectives[1].anchorId}') && window.scrollY === 0`);
  const legacySeed = await evalJs(`(() => {
    const key = 'sec_cert_reading_edit_progress_v1';
    const progress = JSON.parse(localStorage.getItem(key));
    progress.domains[${other.domainId}] = { domainId: ${other.domainId}, lastTopicId: '${otherTopic.id}', lastObjectiveId: '${other.id}', lastScrollY: 900000, updatedAt: new Date().toISOString() };
    progress.lastDomainId = ${other.domainId}; progress.lastTopicId = '${otherTopic.id}'; progress.lastScrollY = 900000;
    return JSON.stringify(progress);
  })()`);
  const legacyScript = await send('Page.addScriptToEvaluateOnNewDocument', { source: `localStorage.setItem('sec_cert_reading_edit_progress_v1', ${JSON.stringify(legacySeed)})` });
  await send('Page.navigate', { url: `http://localhost:${PORT}/?legacy-progress=1#/reading-edit/domain-${other.domainId}` });
  await waitFor(`document.querySelector('.reading-edit-content #${otherTopic.id}')?.getBoundingClientRect().top <= 80
    && document.querySelector('.reading-edit-content #${otherTopic.id}')?.getBoundingClientRect().top >= -1`);
  await send('Page.removeScriptToEvaluateOnNewDocument', { identifier: legacyScript.identifier });
  await navigate(objectives[1]);
  if (screenshotDir) {
    const { data } = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(screenshotDir, 'objective-start.png'), Buffer.from(data, 'base64'));
  }
  await send('Page.navigate', { url: `http://localhost:${PORT}/#/reading/domain-${first.domainId}#${first.anchorId}` });
  await waitFor("document.querySelector('.reading-article:not(.reading-edit-article) h2')");
  check(await evalJs("!document.querySelector('.reading-objective-nav')"), 'Objective footer leaked into original Reading Notes');
  check(consoleErrors.length === 0, JSON.stringify(consoleErrors));
  console.log(`PASS: ${objectives.length} isolated objectives / ${objectives.flatMap(objective => objective.topics).length} topics / ${2 * (objectives.length - 1)} transitions with history, ${crossDomain} directional boundaries, all objective direct links/reloads, ${reviews.length} reviews, cross-objective sidebar topics, keyboard, progress, original reader isolation and four layout states`);
}

async function runAuthoringLab() {
  const selected = process.argv.includes('--semantic-transformation')
    ? ['authorization-accounting', 'bc-dr-editorial', 'artifact-formats']
    : undefined;
  const cases = loadAuthoringCases(new URL('../', import.meta.url), selected);
  const runtimeChecks = [];
  let activeDomain = null;
  for (const lesson of cases) {
    if (activeDomain !== lesson.domain) {
      await send('Page.navigate', { url: `http://localhost:${PORT}/?authoring-lab=${lesson.domain}#/reading-edit/domain-${lesson.domain}` });
      await waitFor(`document.querySelector('.reading-edit-article[data-domain-id="${lesson.domain}"] .reading-edit-content h2')`);
      activeDomain = lesson.domain;
    }
    for (const variant of ['before', 'after']) {
      if (!lesson[variant]) continue;
      await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
      await evalJs(`(async () => {
        const { parseMarkdown } = await import('/js/core/markdown-parser.js');
        document.querySelector('.reading-edit-content').innerHTML = parseMarkdown(${JSON.stringify(lesson[variant])});
        if (document.documentElement.dataset.theme !== 'light') document.querySelector('#reading-theme-toggle').click();
        if (document.querySelector('#reading-layout').classList.contains('sidebar-collapsed')) document.querySelector('#btn-toggle-sidebar').click();
        await document.fonts.ready;
        const start = document.querySelector('.reading-edit-content h3') || document.querySelector('.reading-edit-content');
        start.scrollIntoView({ block: 'start', behavior: 'instant' });
      })()`);
      await sleep(140);
      const metrics = await evalJs(`(() => {
        const article = document.querySelector('.reading-edit-article').getBoundingClientRect();
        const pane = document.querySelector('#reading-content-pane').getBoundingClientRect();
        const body = document.querySelector('.reading-edit-content');
        return { width: article.width, center: Math.abs((article.left + article.right - pane.left - pane.right) / 2),
          font: getComputedStyle(body).fontSize, overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          math: body.querySelectorAll('.katex,[role=math]').length, pre: body.querySelectorAll('pre').length };
      })()`);
      check(metrics.width === 768 && metrics.center < 2 && metrics.font === '16px' && metrics.overflow <= 1,
        `${lesson.name} ${variant} ${JSON.stringify(metrics)}`);
      if (screenshotDir) {
        const { data } = await send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(path.join(screenshotDir, `${lesson.name}-${variant}.png`), Buffer.from(data, 'base64'));
        const detailHeading = lesson.name === 'bc-dr-editorial' ? /น้ำท่วมฉับพลัน|เมื่อธนาคารเจอน้ำท่วม/.source
          : lesson.name === 'artifact-formats' ? /HTTP\/1\.1 · แยกคำขอ/.source : null;
        if (detailHeading) {
          await evalJs(`(() => {
            const heading = [...document.querySelectorAll('.reading-edit-content h4')]
              .find(item => new RegExp(${JSON.stringify(detailHeading)}).test(item.textContent));
            if (!heading) throw new Error('Missing comparison detail heading');
            heading.scrollIntoView({ block: 'start', behavior: 'instant' });
          })()`);
          const detail = await send('Page.captureScreenshot', { format: 'png' });
          fs.writeFileSync(path.join(screenshotDir, `${lesson.name}-${variant}-section.png`), Buffer.from(detail.data, 'base64'));
        }
        if (variant === 'after' && await evalJs(`!!document.querySelector('#lab-change')`)) {
          await evalJs(`document.querySelector('#lab-change').scrollIntoView({block:'center'})`);
          await sleep(120);
          const focus = await send('Page.captureScreenshot', { format: 'png' });
          fs.writeFileSync(path.join(screenshotDir, `${lesson.name}-detail.png`), Buffer.from(focus.data, 'base64'));
        }
      }
      if (lesson.name === 'quantitative-risk') check(metrics.math >= 2, 'Missing worked math');
      if (lesson.name === 'dmz-boundary' && variant === 'after') {
        const labelCheck = await evalJs(`(() => {
          const svg = document.querySelector('.re-figure svg[role="img"]');
          const view = svg.viewBox.baseVal;
          return [...svg.querySelectorAll('text')].every(label => {
            const b = label.getBBox();
            return b.x >= view.x && b.y >= view.y && b.x+b.width <= view.x+view.width && b.y+b.height <= view.y+view.height;
          });
        })()`);
        check(labelCheck, 'Compact DMZ labels leave the viewBox');
      }
      if (lesson.name === 'bc-dr-editorial' && variant === 'after') {
        const measure = () => evalJs(`(() => {
          const svg = document.querySelector('.re-figure svg');
          const view = svg.viewBox.baseVal;
          const labels = [...svg.querySelectorAll('text')];
          return {
            labels: labels.map(label => label.textContent.trim()),
            sizes: labels.map(label => parseFloat(getComputedStyle(label).fontSize) * label.getScreenCTM().a),
            inside: labels.every(label => {
              const b = label.getBBox();
              return b.x >= view.x && b.y >= view.y && b.x+b.width <= view.x+view.width && b.y+b.height <= view.y+view.height;
            }),
            overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth
          };
        })()`);
        const desktop = await measure();
        check(desktop.labels.join('|') === 'DR|กู้คืน IT|BC|ธุรกิจเดินต่อ|สนับสนุน' && desktop.inside,
          'BC/DR labels unexpectedly changed or overflowed');
        await evalJs(`document.querySelector('#reading-theme-toggle').click()`);
        await send('Emulation.setDeviceMetricsOverride', { width: 512, height: 720, deviceScaleFactor: 1, mobile: false });
        await sleep(160);
        const narrow = await measure();
        check(narrow.inside && narrow.overflow <= 1 && Math.min(...narrow.sizes) >= 12,
          'BC/DR labels are under 12px, clipped or overflowing in reflow: ' + JSON.stringify(narrow));
        if (screenshotDir) {
          await evalJs(`document.querySelector('.re-figure').scrollIntoView({block:'center'})`);
          await sleep(100);
          const { data } = await send('Page.captureScreenshot', { format: 'png' });
          fs.writeFileSync(path.join(screenshotDir, 'bc-dr-editorial-dark-512.png'), Buffer.from(data, 'base64'));
        }
        metrics.visual = { desktop, narrow };
      }
      runtimeChecks.push({ case: lesson.name, domain: activeDomain, variant, ...metrics });
    }
  }
  const artifactChecks = await evalJs(String.raw`(() => {
    const regions = [...document.querySelectorAll('.reading-edit-content .re-raw-log')];
    const texts = regions.map(r => r.querySelector('pre code')?.textContent);
    return { sizes: regions.map(r => getComputedStyle(r.querySelector('code')).fontSize),
      parsed: JSON.parse(texts[0]).event_id === 'demo-27', terminal: texts[1].includes('Get-Location'),
      request: texts[2].endsWith('Host: example.test\n\n'), response: texts[3].endsWith('Content-Length: 2\n\nOK') };
  })()`);
  check(artifactChecks.sizes.length === 4 && artifactChecks.sizes.every(size => size === '14px') &&
    artifactChecks.parsed && artifactChecks.terminal && artifactChecks.request && artifactChecks.response,
  'Artifact syntax or typography: ' + JSON.stringify(artifactChecks));
  await evalJs(`document.querySelector('.reading-edit-content .re-raw-log').focus()`);
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  check(await evalJs(`document.activeElement === document.querySelectorAll('.re-raw-log')[1]`), 'Tab did not move between artifact regions');
  await send('Accessibility.enable');
  const { nodes } = await send('Accessibility.getFullAXTree');
  check(nodes.some(node => node.role?.value === 'region' && node.name?.value?.includes('PowerShell')), 'Missing named artifact in accessibility tree');
  await evalJs(`document.querySelector('#reading-theme-toggle').click(); document.querySelector('#btn-toggle-sidebar').click();`);
  if (domain === 1) {
    await evalJs(`document.querySelector('.reading-nav-objective-link[data-scroll-to="obj-1-1"]').click()`);
    await waitFor(`document.querySelector('.re-log-summary')`);
  }
  await send('Emulation.setDeviceMetricsOverride', { width: 1024, height: 800, deviceScaleFactor: 1, mobile: false });
  await sleep(200);
  check(await evalJs(`document.documentElement.scrollWidth === document.documentElement.clientWidth`), 'Narrow dark page overflow');
  if (screenshotDir) {
    await evalJs(`document.querySelector('.reading-edit-content').scrollIntoView()`);
    const { data } = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(screenshotDir, 'artifact-formats-dark-1024.png'), Buffer.from(data, 'base64'));
    fs.writeFileSync(path.join(screenshotDir, 'metrics.json'), JSON.stringify(runtimeChecks, null, 2) + '\n');
  }
  check(consoleErrors.length === 0 && networkFailures.length === 0,
    JSON.stringify({ consoleErrors, networkFailures }));
  console.log(`PASS: ${runtimeChecks.length} isolated Chrome variants, named AX region, keyboard traversal and narrow dark artifact view`);
}
async function verifyObjectiveTeaching() {
  const selected = process.argv.find(arg => arg.startsWith('--topic='))?.split('=')[1];
  const objectiveId = process.argv.find(arg => arg.startsWith('--teaching-objective='))?.split('=')[1] || '1.1';
  const objectiveDomain = Number(objectiveId.split('.')[0]);
  const inventory = await import(`../content/isc2-cc-2026/reading/domain-${objectiveDomain}.js`);
  const objective = inventory[`domain${objectiveDomain}Objectives`]?.find(item => item.id === objectiveId);
  check(objective?.topics.some(topic => !selected || topic.id === selected), 'Unknown objective or topic');
  const baseline = process.argv.includes('--teaching-baseline');
  const checks = [];
  for (const topic of objective.topics.filter(topic => !selected || topic.id === selected)) {
    for (const theme of ['light', 'dark']) {
      const variants = objectiveId === '5.2'
        ? (baseline ? [[1440, false]] : [[1920, false], [1440, false], [1440, true], [1366, false], [1024, false], [768, false], [390, true], [320, true]])
        : [[1440, false], [1440, true], [1024, false], [512, true]];
      for (const [width, collapsed] of variants) {
        await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
        await send('Page.navigate', { url: `http://localhost:${PORT}/?teaching=${theme}-${width}#/reading-edit/domain-${objectiveDomain}#${topic.id}` });
        await waitFor(`document.querySelector('.reading-edit-content #${topic.id}')`);
        await evalJs(`(async () => {
          await document.fonts.ready;
          await Promise.all([...document.querySelectorAll('.reading-edit-content img')].map(image => { image.loading = 'eager'; return image.decode().catch(() => {}); }));
          if (document.documentElement.dataset.theme !== '${theme}') document.querySelector('#reading-theme-toggle').click();
          if (innerWidth > 840 && document.querySelector('#reading-layout').classList.contains('sidebar-collapsed') !== ${collapsed}) document.querySelector('#btn-toggle-sidebar').click();
        })()`);
        await sleep(400);
        await evalJs(`document.getElementById('${topic.id}').scrollIntoView({behavior:'instant'})`);
        const result = await evalJs(`(() => {
          const start = document.getElementById('${topic.id}');
          const ids = ${JSON.stringify(objective.topics.map(topic => topic.id))};
          const next = document.getElementById(ids[ids.indexOf(start.id) + 1]) || document.querySelector('.reading-objective-nav');
          const range = document.createRange(); range.setStartBefore(start); range.setEndBefore(next);
          const content = range.cloneContents();
          const svgs = [...content.querySelectorAll('svg[id]')].map(svg => document.getElementById(svg.id))
            .filter(svg => svg.getBoundingClientRect().width > 0);
          return { overflow: document.documentElement.scrollWidth > innerWidth, topic: start.id, width: innerWidth,
            text: content.textContent.length, top: start.getBoundingClientRect().top + scrollY,
            bottom: next.getBoundingClientRect().top + scrollY,
            svg: svgs.map(svg => ({ id: svg.id, minFont: Math.min(...[...svg.querySelectorAll('text')].map(text => parseFloat(getComputedStyle(text).fontSize) * svg.getBoundingClientRect().width / svg.viewBox.baseVal.width)),
              clipped: [...svg.querySelectorAll('text')].some(text => { const box = text.getBBox(); return box.x < 0 || box.x + box.width > svg.viewBox.baseVal.width || box.y < 0 || box.y + box.height > svg.viewBox.baseVal.height; }),
              parentClipped: '${objectiveId}' === '5.2' && svg.getBoundingClientRect().width > svg.parentElement.clientWidth + 1 })) };
        })()`);
        check(!result.overflow && result.text > 100, JSON.stringify(result));
        if (!baseline) for (const svg of result.svg) check(svg.minFont >= 12 && !svg.clipped && !svg.parentClipped, JSON.stringify(svg));
        checks.push(result);
        if (screenshotDir) {
          const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true,
            clip: { x: 0, y: Math.max(0, result.top), width, height: Math.min(16000, result.bottom - result.top), scale: 1 } });
          fs.writeFileSync(path.join(screenshotDir, `${topic.id}-${theme}-${width}${collapsed && width === 1440 ? '-closed' : ''}.png`), Buffer.from(data, 'base64'));
          if (width === 1440 && !collapsed) {
            const clips = await evalJs(`(() => {
              const ids = ${JSON.stringify(objective.topics.map(topic => topic.id))};
              const start = document.getElementById('${topic.id}');
              const next = document.getElementById(ids[ids.indexOf(start.id) + 1]) || document.querySelector('.reading-objective-nav');
              return [...document.querySelectorAll('.reading-edit-content svg[id], .reading-edit-content .re-raw-log, .reading-edit-content [data-teaching-focus]')]
                .filter(element => (start.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING) && (element.compareDocumentPosition(next) & Node.DOCUMENT_POSITION_FOLLOWING))
                .map((element, i) => { const box = element.getBoundingClientRect(); return { name: element.id || element.dataset.teachingFocus || 'artifact-' + i, x: box.x, y: box.y + scrollY, width: box.width, height: box.height, scale: 1 }; });
            })()`);
            for (const { name, ...clip } of clips) {
              const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip });
              fs.writeFileSync(path.join(screenshotDir, `${name}-${theme}-detail.png`), Buffer.from(data, 'base64'));
            }
          }
        }
      }
    }
  }
  if (objectiveId === '1.2' && !baseline) {
    const matrix = await evalJs(`[...document.querySelectorAll('[data-teaching-focus="risk-matrix"] tbody tr')].map(row => [...row.cells].slice(1).map(cell => cell.textContent.trim()))`);
    const expected = Array.from({ length: 5 }, (_, row) => Array.from({ length: 5 }, (_, column) => {
      const score = (row + 1) * (column + 1);
      return score + ' ' + (score < 5 ? 'L' : score < 12 ? 'M' : score < 20 ? 'H' : 'C');
    }));
    check(JSON.stringify(matrix) === JSON.stringify(expected), 'Incorrect risk matrix values or bands');
    const bars = await evalJs(`[...document.querySelectorAll('#d1-ale-safeguard-roi rect')].map(bar => [bar.x.baseVal.value, bar.width.baseVal.value])`);
    check(bars.length === 3 && bars[0][0] === bars[1][0] && bars[2][0] === bars[1][0] + bars[1][1] &&
      bars[1][1] * 8 === bars[0][1] && bars[2][1] * 4 === bars[0][1], 'Financial bars have inconsistent origins or proportions');
    check(await evalJs(`document.querySelectorAll('[data-teaching-focus="ale-pipeline"] :is(.katex,[role=math])').length >= 6
      && document.querySelector('[data-teaching-focus="sle-example"]').textContent.includes('5,000')`), 'Missing rendered formulas');
  }
  if (objectiveId === '1.3' && !baseline) {
    const controls = [['laws-regulations', 'applicability-explorer', 3]];
    const enter = async () => {
      await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
      await send('Input.dispatchKeyEvent', { type: 'char', key: 'Enter', text: '\r', unmodifiedText: '\r' });
      await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
    };
    await send('Page.bringToFront');
    for (const [slug, name, count] of controls) {
      const topicId = 'topic-1-3-' + slug;
      if (selected && selected !== topicId) continue;
      await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
      await send('Page.navigate', { url: `http://localhost:${PORT}/?teaching=interaction#/reading-edit/domain-1#${topicId}` });
      const group = `[data-teaching-focus="${name}"]`;
      await waitFor(`document.querySelector('${group} details')`);
      check(await evalJs(`document.querySelectorAll('${group} details').length === ${count} &&
        [...document.querySelectorAll('${group} details')].every(item => !item.open)`), name + ' feedback must initially be hidden');
      for (let index = 0; index < count; index++) {
        const details = `document.querySelectorAll('${group} details')[${index}]`;
        await evalJs(`${details}.querySelector('summary').focus()`);
        await enter();
        await waitFor(`${details}.open && ${details}.querySelector('p').getBoundingClientRect().height > 0 && document.activeElement === ${details}.querySelector('summary')`);
        if (screenshotDir && index === 0) {
          const clip = await evalJs(`(() => {
            const bounds = document.querySelector('${group}').getBoundingClientRect();
            return { x: bounds.x, y: bounds.y + scrollY, width: bounds.width, height: bounds.height, scale: 1 };
          })()`);
          const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip });
          fs.writeFileSync(path.join(screenshotDir, `${name}-revealed.png`), Buffer.from(data, 'base64'));
        }
        await enter();
        await waitFor(`!${details}.open`);
      }
    }
    await evalJs("document.querySelector('#btn-domain-info').click()");
    await waitFor("!document.querySelector('.reading-domain-info-popover').hidden");
    await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
    await waitFor("document.querySelector('.reading-domain-info-popover').hidden && document.activeElement.id === 'btn-domain-info'");
  }
  const summaryExists = !['1.3', '5.2'].includes(objectiveId) && await evalJs("!!document.querySelector('.re-self-check summary')");
  if (summaryExists) {
    await send('Page.bringToFront');
    await evalJs(`(() => { const summary = document.querySelector('.re-self-check summary'); summary.scrollIntoView({behavior:'instant',block:'center'}); summary.focus(); return { active: document.activeElement.outerHTML, details: summary.parentElement.outerHTML }; })()`);
    await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
    await send('Input.dispatchKeyEvent', { type: 'char', key: 'Enter', text: '\r', unmodifiedText: '\r' });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
    await waitFor("document.querySelector('.re-self-check').open");
    await send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
    await send('Input.dispatchKeyEvent', { type: 'char', key: 'Enter', text: '\r', unmodifiedText: '\r' });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 });
    await waitFor("!document.querySelector('.re-self-check').open");
  }
  if (screenshotDir) fs.writeFileSync(path.join(screenshotDir, `teaching-metrics-${selected || 'all'}.json`), JSON.stringify(checks, null, 2));
  check(consoleErrors.length === 0, JSON.stringify(consoleErrors));
  console.log('PASS objective teaching ' + checks.length + ' topic/theme/width states');
}

try {
  if (process.argv.includes('--feature-naming')) {
    await verifyFeatureNaming({port:PORT,send,evalJs,waitFor,check,screenshotDir});
    check(consoleErrors.length === 0, JSON.stringify(consoleErrors));
  }
  else if (process.argv.includes('--objective-teaching')) await verifyObjectiveTeaching();
  else if (process.argv.includes('--domain5-remediation')) {
    await verifyRemediation({port:PORT,send,evalJs,waitFor,check,screenshotDir});
    check(consoleErrors.length === 0, JSON.stringify(consoleErrors));
  }
  else if (process.argv.includes('--domain5-comprehensive')) {
    await verifyDomain5Comprehensive({ port: PORT, send, evalJs, waitFor, check, screenshotDir, baseline: process.argv.includes('--teaching-baseline') });
    check(consoleErrors.length === 0, JSON.stringify(consoleErrors));
  }
  else if (process.argv.includes('--domain5-learning')) {
    await verifyDomain5Learning({ port: PORT, send, evalJs, waitFor, check, screenshotDir });
    check(consoleErrors.length === 0, JSON.stringify(consoleErrors));
  }
  else if (process.argv.includes('--objective-5-2-interactions')) {
    await verifyObjective52({ port: PORT, send, evalJs, waitFor, check, screenshotDir });
    check(consoleErrors.length === 0, JSON.stringify(consoleErrors));
  }
  else if (process.argv.includes('--objective-navigation')) await verifyObjectiveNavigation();
  else if (process.argv.includes('--domain1-final-audit')) {
    await auditDomain1({ port: PORT, send, evalJs, waitFor, check, screenshotDir });
    check(consoleErrors.length === 0 && networkFailures.length === 0, JSON.stringify({ consoleErrors, networkFailures }));
  }
  else if (process.argv.includes('--domain1-quiz')) {
    await verifyReadingReview({ port: PORT, send, evalJs, waitFor, check, screenshotDir });
    check(consoleErrors.length === 0 && networkFailures.length === 0, JSON.stringify({ consoleErrors, networkFailures }));
  }
  else if (authoringLab) await runAuthoringLab();
  else {
  await send('Page.navigate', {url: `http://localhost:${PORT}/#reading-notes-edit`});
  await waitFor(`document.querySelector('.reading-app-badge')?.textContent.includes('Reading Note (Edit)') && document.querySelector('.reading-article h2')`);
  check(await evalJs(`!document.getElementById('reading-edit-styles').disabled`), 'Edit stylesheet must be enabled');
  await evalJs(`document.querySelector('[data-select-domain="' + ${domain} + '"]').click()`);
  await waitFor(`document.querySelector('.reading-edit-article[data-domain-id="' + ${domain} + '"] h2')`);
  await evalJs('document.fonts.ready');
  const startupShift = await evalJs('window.readingEditLayoutShift');
  check(startupShift < 0.1, 'Cold-start layout shift sum: ' + startupShift);
  console.log('Cold-start layout shift sum: ' + startupShift);
  const scopeBefore = await evalJs(`['.reading-top-bar button', '.reading-sidebar .reading-nav-domain-name'].map(selector =>
    getComputedStyle(document.querySelector(selector) || document.querySelector('.reading-sidebar')).fontFamily)`);
  for (const [width, height] of [[1280, 800], [1440, 900], [1920, 1080]]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    for (const theme of ['light', 'dark']) {
      await evalJs(`if (document.documentElement.dataset.theme !== '${theme}') document.querySelector('#reading-theme-toggle').click()`);
      await waitFor(`document.documentElement.dataset.theme === '${theme}'`);
      for (const collapsed of [false, true]) {
        await evalJs(`if (document.querySelector('#reading-layout').classList.contains('sidebar-collapsed') !== ${collapsed}) document.querySelector('#btn-toggle-sidebar').click()`);
        await sleep(320);
        const metrics = await evalJs(`(() => {
          const article = document.querySelector('.reading-edit-article').getBoundingClientRect();
          const pane = document.querySelector('#reading-content-pane').getBoundingClientRect();
          return { article: article.width, offset: (article.left + article.right - pane.left - pane.right) / 2,
            pageOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
            font: parseFloat(getComputedStyle(document.querySelector('.reading-edit-content p')).fontSize) };
        })()`);
        check(metrics.article <= 768.5 && metrics.article >= 767,
          JSON.stringify({width, theme, collapsed, ...metrics}));
        check(Math.abs(metrics.offset) <= 2 && metrics.pageOverflow <= 1 && metrics.font === 16,
          JSON.stringify({width, theme, collapsed, ...metrics}));
        console.log(JSON.stringify({ width, height, theme, collapsed, ...metrics }));
        if (screenshotDir && domain === 1) {
          const sections = width === 1440 && theme === 'light' && !collapsed
            ? ['core-concepts', 'cia-triad', 'authorization-accounting', 'quantitative-risk', 'overlapping-controls']
            : ['cia-triad'];
          for (const section of sections) {
            const objective = { 'quantitative-risk': 2, 'overlapping-controls': 4 }[section] ?? 1;
            const topic = `topic-1-${objective}-`;
            await evalJs(`document.querySelector('[data-scroll-to="${topic}${section}"]').click()`);
            await waitFor(`document.getElementById('${topic}${section}')`);
            await sleep(120);
            const { data } = await send('Page.captureScreenshot', { format: 'png' });
            fs.writeFileSync(path.join(screenshotDir, `d1-${section}-${width}-${theme}-${collapsed ? 'closed' : 'open'}.png`), Buffer.from(data, 'base64'));
          }
        }
      }
    }
  }
  if (domain === 1) {
    await evalJs(`document.querySelector('.reading-nav-objective-link[data-scroll-to="obj-1-1"]').click()`);
    await waitFor(`document.querySelector('.re-log-summary')`);
  }
  await send('Emulation.setDeviceMetricsOverride', { width: 1024, height: 800, deviceScaleFactor: 1, mobile: false });
  check(await evalJs(`document.documentElement.scrollWidth <= innerWidth + 1`), '1024px page overflow');
  await send('Emulation.setDeviceMetricsOverride', { width: 512, height: 400, deviceScaleFactor: 2, mobile: false });
  check(await evalJs(`document.documentElement.scrollWidth <= innerWidth + 1`), '512 CSS px reflow overflow');
  await send('Emulation.clearDeviceMetricsOverride');
  if (screenshotDir && domain === 1) {
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    await evalJs(`document.querySelector('#reading-theme-toggle').click(); document.querySelector('.re-log-summary').scrollIntoView({block:'center'})`);
    await sleep(350);
    const { data } = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(screenshotDir, 'd1-log-detail.png'), Buffer.from(data, 'base64'));
    await send('Emulation.clearDeviceMetricsOverride');
  }
  if (domain === 1) {
    if (educationalPilot) {
      const flow = await evalJs(`(() => {
        const figure = document.querySelector('#d1-authorization-decision');
        if (!figure) return null;
        const bounds = figure.getBoundingClientRect();
        return { enclosed: bounds.left >= 0 && bounds.right <= innerWidth,
          titled: !!figure.getAttribute('aria-label'), role: figure.getAttribute('role'),
          outcomes: figure.textContent.includes('403 Forbidden') && figure.textContent.includes('Read Permitted') };
      })()`);
      check(flow?.enclosed && flow.titled && flow.role === 'img' && flow.outcomes,
        'Authorization decision geometry or semantics: ' + JSON.stringify(flow));
      if (screenshotDir) {
        await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
        await evalJs(`document.querySelector('#d1-authorization-decision').scrollIntoView({block:'center'})`);
        await sleep(200);
        const { data } = await send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(path.join(screenshotDir, 'd1-auth-flow.png'), Buffer.from(data, 'base64'));
        await send('Emulation.clearDeviceMetricsOverride');
      }
    }
    check(await evalJs(`document.querySelector('.re-raw-log pre code').textContent.includes('DENIED_UNAUTHORIZED')`), 'Raw log absent');
    const selectors = {
      h1: '.reading-edit-article h1', h2: '.reading-edit-content h2', h3: '.reading-edit-content h3',
      h4: '.re-example h4', paragraph: '.reading-edit-content .reading-structured-objective > p',
      strong: '.reading-edit-content p strong', list: '.re-rows li',
      th: '.reading-edit-content th', td: '.reading-edit-content td',
      log: '.re-raw-log code', caption: '.re-figure figcaption'
    };
    const computed = await evalJs(`Object.fromEntries(Object.entries(${JSON.stringify(selectors)}).map(([key, selector]) => {
      const {fontFamily, fontSize, fontWeight, lineHeight} = getComputedStyle(document.querySelector(selector));
      return [key, [fontFamily, parseFloat(fontSize), Number(fontWeight), parseFloat(lineHeight)]];
    }))`);
    for (const [key, expected] of Object.entries({
      h1: [28, 700, 37.8], h2: [22, 600, 31.9], h3: [18, 600, 27], h4: [16, 600, 24],
      paragraph: [16, 400, 28.8], strong: [16, 600, 28.8], list: [16, 400, 28.8],
      th: [15, 600, 24], td: [15, 400, 25.5], log: [14, 400, 23.1], caption: [13, 400, 20.8]
    })) {
      const [family, ...actual] = computed[key];
      check(family.includes(key === 'log' ? 'Reading Edit JetBrains Mono' : 'Reading Edit Inter')
        && actual.every((value, index) => Math.abs(value - expected[index]) < 0.02),
        JSON.stringify({ key, family, actual, expected }));
    }
    const { root } = await send('DOM.getDocument');
    const fontsFor = async selector => {
      const { nodeId } = await send('DOM.querySelector', { nodeId: root.nodeId, selector });
      return (await send('CSS.getPlatformFontsForNode', { nodeId })).fonts;
    };
    const mixedFonts = await fontsFor('.reading-edit-content h3 + p');
    const logFonts = await fontsFor(selectors.log);
    for (const [fonts, expected] of [[mixedFonts, 'Inter'], [mixedFonts, 'Noto Sans Thai'], [logFonts, 'JetBrains Mono']]) {
      check(fonts.some(font => font.isCustomFont && font.familyName.includes(expected) && font.glyphCount > 0),
        JSON.stringify({ expected, fonts }));
    }
    for (const name of ['inter-latin.woff2', 'noto-sans-thai.woff2', 'jetbrains-mono-latin.woff2']) {
      check(loadedFonts.has(name), 'Missing local response for ' + name);
    }
    console.log(JSON.stringify({ computed, mixedFonts, logFonts, localFiles: [...loadedFonts] }));
    await evalJs(`document.querySelector('.reading-nav-objective-link[data-scroll-to="obj-1-2"]').click()`);
    await waitFor(`document.querySelector('.reading-formula-equation')`);
    check(await evalJs(`document.querySelectorAll('.reading-formula-equation :is([role=math], .katex)').length >= 2`), 'SLE/ALE math absent');
  }
  await evalJs(`document.querySelector('[data-select-domain="2"]').click()`);
  await waitFor(`location.hash.startsWith('#/reading-edit/domain-2') && document.querySelector('.reading-article')?.textContent.includes('Governance')`);
  await send('Page.reload');
  await waitFor(`document.querySelector('.reading-app-badge')?.textContent.includes('Reading Note (Edit)') && document.querySelector('.reading-article')?.textContent.includes('Governance')`);
  await evalJs(`document.querySelector('#btn-reading-back').click()`);
  await waitFor(`document.querySelectorAll('.btn-select-version').length === 6`);
  await evalJs(`document.querySelector('[data-version-id="isc2-cc-reading-notes"]').click()`);
  await waitFor(`document.querySelector('.reading-app-badge')?.textContent.trim() === 'ISC2 CC 2026 — Reading Notes'`);
  check(await evalJs(`document.getElementById('reading-edit-styles').disabled`), 'Edit stylesheet must be disabled on original');
  check(scopeBefore.every(font => !font.includes('Reading Edit')), 'Edit fonts leaked into navigation');
  check(await evalJs(`!getComputedStyle(document.querySelector('.reading-article p')).fontFamily.includes('Reading Edit')`),
    'Edit fonts leaked into the original reader');
  check(consoleErrors.length === 0, JSON.stringify(consoleErrors));
  check(networkFailures.length === 0, JSON.stringify(networkFailures));
  if (domain === 1) {
    for (const id of [1, 2, 3, 4, 5]) {
      await send('Page.navigate', {url: `http://localhost:${PORT}/?typography-domain=${id}#/reading-edit/domain-${id}`});
      await waitFor(`document.querySelector('.reading-edit-article[data-domain-id="${id}"] .reading-edit-content h2')`);
      check(await evalJs(`getComputedStyle(document.querySelector('.reading-edit-content p')).fontSize === '16px'`),
        'Shared typography missing from Domain ' + id);
    }
    await send('Network.setBlockedURLs', {urls: ['*fonts.googleapis.com*', '*fonts.gstatic.com*', '*cdn.jsdelivr.net*']});
    await send('Network.setCacheDisabled', {cacheDisabled: true});
    loadedFonts.clear();
    await send('Page.navigate', {url: `http://localhost:${PORT}/?font-check=local#/reading-edit/domain-1`});
    await waitFor(`location.search.includes('font-check=local') && document.querySelector('.reading-edit-article .re-raw-log')`);
    await evalJs('document.fonts.ready');
    check(loadedFonts.size === 3, 'All three local font responses must succeed with external services blocked');
    check(await evalJs(`[...document.fonts].filter(face => face.family.includes('Reading Edit')).every(face => face.status === 'loaded')`),
      'A local font failed with external services blocked');
    await evalJs(`document.querySelector('.reading-nav-objective-link[data-scroll-to="obj-1-2"]').click()`);
    await waitFor(`document.querySelector('.reading-formula-equation')`);
    check(await evalJs(`document.querySelectorAll('.reading-formula-equation [role=math]').length >= 2`),
      'Built-in formula rendering must work with the CDN blocked');
    console.log('PASS: shared typography in all 5 domains and local fonts/math with external services blocked');
  }
  console.log('PASS: Edit cold entry, domain switch, reload, back, original entry, stylesheet isolation, no browser errors');
  }
} finally {
  ws.close(); chromeProc.kill(); server.close();
}
