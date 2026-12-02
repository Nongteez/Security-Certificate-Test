/**
 * Reproducible generator for SEC CERT TEST social share & icon assets:
 *  - assets/og-cover.png (1200x630 PNG, dark theme matching css/base.css)
 *  - assets/logos/apple-touch-icon.png (180x180 PNG)
 *
 * Uses local headless Chrome via CDP (zero external npm dependencies).
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('../', import.meta.url)));
const LOGO_PATH = join(ROOT, 'assets/logos/LOGO.png');
const OG_OUTPUT = join(ROOT, 'assets/og-cover.png');
const TOUCH_ICON_OUTPUT = join(ROOT, 'assets/logos/apple-touch-icon.png');
const FAVICON_OUTPUT = join(ROOT, 'assets/logos/favicon.png');

const CHROME_CANDIDATES = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
];

function findBrowser() {
  for (const p of CHROME_CANDIDATES) {
    if (existsSync(p)) return p;
  }
  throw new Error('Could not find Chrome or Edge executable to render social assets.');
}

function buildOgHtml(logoDataUri) {
  return `<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=Noto+Sans+Thai:wght@500;600;700&family=JetBrains+Mono:wght@500;600&display=swap" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 1200px;
      height: 630px;
      overflow: hidden;
      background: #0a0a0d;
      color: #f2f2f5;
      font-family: 'Space Grotesk', 'Noto Sans Thai', 'Segoe UI', sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    .canvas {
      position: relative;
      width: 1200px;
      height: 630px;
      background:
        radial-gradient(520px 420px at 18% 24%, rgba(58, 134, 255, 0.22) 0%, transparent 72%),
        radial-gradient(480px 380px at 88% 82%, rgba(37, 99, 235, 0.16) 0%, transparent 70%),
        #0a0a0d;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 46px 56px;
    }
    .grid-overlay {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px);
      background-size: 44px 44px;
      pointer-events: none;
    }
    .frame {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100%;
      border-radius: 28px;
      background: #12141c;
      border: 1px solid rgba(58, 134, 255, 0.3);
      box-shadow:
        0 18px 44px rgba(0, 0, 0, 0.5),
        inset 0 1px 0 rgba(255, 255, 255, 0.08);
      padding: 50px 58px 44px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .top-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 8px 16px;
      border-radius: 999px;
      background: rgba(58, 134, 255, 0.13);
      border: 1px solid rgba(58, 134, 255, 0.34);
      font-family: 'JetBrains Mono', monospace;
      font-size: 15px;
      font-weight: 600;
      letter-spacing: 0.08em;
      color: #7cb3ff;
      text-transform: uppercase;
    }
    .eyebrow-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #3a86ff;
      box-shadow: 0 0 12px #3a86ff;
    }
    .badge-isc2 {
      font-family: 'JetBrains Mono', monospace;
      font-size: 15px;
      font-weight: 600;
      color: #2ecc71;
      background: rgba(46, 204, 113, 0.12);
      border: 1px solid rgba(46, 204, 113, 0.34);
      padding: 8px 16px;
      border-radius: 999px;
      letter-spacing: 0.04em;
    }
    .hero {
      display: flex;
      align-items: center;
      gap: 48px;
      margin: 8px 0;
    }
    .logo-card {
      flex: 0 0 228px;
      width: 228px;
      height: 228px;
      border-radius: 32px;
      background: #ffffff;
      border: 2px solid rgba(58, 134, 255, 0.45);
      box-shadow:
        0 14px 30px rgba(0, 0, 0, 0.45),
        0 0 28px rgba(58, 134, 255, 0.22);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    .logo-card img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      filter: brightness(1.02) contrast(1.03);
    }
    .copy {
      flex: 1;
      min-width: 0;
    }
    .brand-title {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 72px;
      font-weight: 700;
      line-height: 1.02;
      letter-spacing: -0.025em;
      color: #ffffff;
      margin-bottom: 14px;
    }
    .brand-title .accent {
      color: #3a86ff;
    }
    .subtitle-en {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 28px;
      font-weight: 600;
      color: #d6deeb;
      letter-spacing: -0.01em;
      margin-bottom: 14px;
    }
    .subtitle-th {
      font-family: 'Noto Sans Thai', sans-serif;
      font-size: 22px;
      font-weight: 500;
      line-height: 1.5;
      color: #9ca3b8;
    }
    .footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: 22px;
      border-top: 1px solid rgba(255, 255, 255, 0.09);
    }
    .chips {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .chip {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 16px;
      font-weight: 600;
      color: #e2e8f0;
      background: rgba(255, 255, 255, 0.055);
      border: 1px solid rgba(255, 255, 255, 0.12);
      padding: 8px 16px;
      border-radius: 10px;
    }
    .domain {
      font-family: 'JetBrains Mono', monospace;
      font-size: 18px;
      font-weight: 600;
      color: #60a5fa;
      letter-spacing: 0.01em;
    }
  </style>
</head>
<body>
  <div class="canvas">
    <div class="grid-overlay"></div>
    <div class="frame">
      <div class="top-bar">
        <div class="eyebrow"><span class="eyebrow-dot"></span>CYBERSECURITY CERTIFICATION HUB</div>
        <div class="badge-isc2">ISC2 CC 2026 READY</div>
      </div>

      <div class="hero">
        <div class="logo-card">
          <img src="${logoDataUri}" alt="SEC CERT TEST Logo" />
        </div>
        <div class="copy">
          <h1 class="brand-title">SEC CERT <span class="accent">TEST</span></h1>
          <div class="subtitle-en">Cybersecurity Certification Practice</div>
          <div class="subtitle-th">ฝึกทำข้อสอบจำลอง • บทเรียน Reading &amp; Slides • คำศัพท์เฉพาะทาง</div>
        </div>
      </div>

      <div class="footer">
        <div class="chips">
          <span class="chip">Practice &amp; Exam</span>
          <span class="chip">Reading &amp; Slides</span>
          <span class="chip">Bilingual EN / TH</span>
        </div>
        <div class="domain">seccerttest.vercel.app</div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

function buildTouchIconHtml(logoDataUri) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 180px;
      height: 180px;
      overflow: hidden;
      background: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 12px;
    }
    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      filter: brightness(1.02) contrast(1.03);
    }
  </style>
</head>
<body>
  <img src="${logoDataUri}" alt="SEC CERT TEST" />
</body>
</html>`;
}

function buildFaviconHtml(logoDataUri) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 64px;
      height: 64px;
      overflow: hidden;
      background: transparent;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .badge {
      width: 60px;
      height: 60px;
      border-radius: 16px;
      background: #ffffff;
      border: 1.5px solid rgba(58, 134, 255, 0.35);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 4px;
      overflow: hidden;
    }
    img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      filter: brightness(1.02) contrast(1.04);
    }
  </style>
</head>
<body>
  <div class="badge"><img src="${logoDataUri}" alt="SEC CERT TEST" /></div>
</body>
</html>`;
}

async function waitForWsUrl(port, timeoutMs = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (res.ok) {
        const pages = await res.json();
        const page = pages.find(p => p.type === 'page' && p.webSocketDebuggerUrl);
        if (page) return page.webSocketDebuggerUrl;
      }
    } catch {
      // retry
    }
    await new Promise(r => setTimeout(r, 120));
  }
  throw new Error('Timed out waiting for Chrome DevTools Protocol.');
}

async function createCdpClient(wsUrl) {
  const ws = new WebSocket(wsUrl);
  await new Promise((resolveOpen, rejectOpen) => {
    ws.addEventListener('open', resolveOpen, { once: true });
    ws.addEventListener('error', rejectOpen, { once: true });
  });
  let nextId = 1;
  const pending = new Map();
  ws.addEventListener('message', (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { res, rej } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) rej(new Error(msg.error.message));
      else res(msg.result);
    }
  });
  return {
    send(method, params = {}) {
      const id = nextId++;
      return new Promise((res, rej) => {
        pending.set(id, { res, rej });
        ws.send(JSON.stringify({ id, method, params }));
      });
    },
    close() {
      ws.close();
    },
  };
}

async function renderHtmlToPng(cdp, html, width, height, outputPath, transparent = false) {
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: false,
  });

  if (transparent) {
    await cdp.send('Emulation.setDefaultBackgroundColorOverride', {
      color: { r: 0, g: 0, b: 0, a: 0 },
    });
  } else {
    await cdp.send('Emulation.setDefaultBackgroundColorOverride');
  }

  const dataUrl = `data:text/html;charset=utf-8,${encodeURIComponent(html)}`;
  await cdp.send('Page.navigate', { url: dataUrl });

  // Wait for load + web fonts + images
  await cdp.send('Runtime.evaluate', {
    awaitPromise: true,
    expression: `new Promise(async (resolve) => {
      if (document.readyState !== 'complete') {
        await new Promise(r => window.addEventListener('load', r, { once: true }));
      }
      try {
        await Promise.race([
          document.fonts.ready,
          new Promise(r => setTimeout(r, 3500))
        ]);
      } catch {}
      const imgs = Array.from(document.images);
      await Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(r => { img.onload = r; img.onerror = r; })));
      requestAnimationFrame(() => requestAnimationFrame(resolve));
    })`,
  });

  const { data } = await cdp.send('Page.captureScreenshot', {
    format: 'png',
    clip: { x: 0, y: 0, width, height, scale: 1 },
  });

  mkdirSync(dirname(outputPath), { recursive: true });
  const buf = Buffer.from(data, 'base64');
  writeFileSync(outputPath, buf);
  return buf.length;
}

async function main() {
  const browserPath = findBrowser();
  const logoBase64 = readFileSync(LOGO_PATH).toString('base64');
  const logoDataUri = `data:image/png;base64,${logoBase64}`;

  const port = 9347;
  const userDataDir = mkdtempSync(join(tmpdir(), 'sec-cert-og-'));
  const proc = spawn(browserPath, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--hide-scrollbars',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDataDir}`,
    'about:blank',
  ], { stdio: 'ignore' });

  let cdp;
  try {
    const wsUrl = await waitForWsUrl(port);
    cdp = await createCdpClient(wsUrl);
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');

    const ogBytes = await renderHtmlToPng(cdp, buildOgHtml(logoDataUri), 1200, 630, OG_OUTPUT);
    console.log(`Generated ${OG_OUTPUT} (1200x630, ${ogBytes} bytes)`);

    const touchBytes = await renderHtmlToPng(cdp, buildTouchIconHtml(logoDataUri), 180, 180, TOUCH_ICON_OUTPUT);
    console.log(`Generated ${TOUCH_ICON_OUTPUT} (180x180, ${touchBytes} bytes)`);

    const faviconBytes = await renderHtmlToPng(cdp, buildFaviconHtml(logoDataUri), 64, 64, FAVICON_OUTPUT, true);
    console.log(`Generated ${FAVICON_OUTPUT} (64x64, ${faviconBytes} bytes)`);
  } finally {
    if (cdp) cdp.close();
    proc.kill();
    await new Promise(r => setTimeout(r, 250));
    rmSync(userDataDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
