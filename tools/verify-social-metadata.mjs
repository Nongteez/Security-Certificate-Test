import { createHash } from 'node:crypto';
import { homeOverviewHtml } from '../js/ui/components/home-overview.js';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('../', import.meta.url)));
const SITE_URL = 'https://seccerttest.vercel.app/';
const OG_IMAGE_PATH = `assets/og-cover.${createHash('sha256').update(readFileSync(join(ROOT,'assets/og-cover.png'))).digest('hex').slice(0,12)}.png`;
const OG_IMAGE_URL = SITE_URL + OG_IMAGE_PATH;
const MAX_OG_BYTES = 300 * 1024; // Project payload budget, not a guaranteed limit for every platform.

let passed = 0;
let failed = 0;

function check(label, condition, detail = '') {
  if (condition) {
    passed++;
    console.log(`  PASS  ${label}`);
  } else {
    failed++;
    console.error(`  FAIL  ${label}${detail ? ` — ${detail}` : ''}`);
  }
}

function readPngDimensions(filePath) {
  const buf = readFileSync(filePath);
  const sig = buf.subarray(0, 8);
  const expectedSig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  if (!sig.equals(expectedSig)) return null;
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  return { width, height, bytes: buf.length };
}

function verifyHtml(htmlPath, labelPrefix) {
  check(`${labelPrefix} exists`, existsSync(htmlPath));
  if (!existsSync(htmlPath)) return;
  const html = readFileSync(htmlPath, 'utf8');

  const requiredPatterns = [
    ['<title> includes brand & subtitle', /<title>\s*SEC CERT TEST — Cybersecurity Certification Practice\s*<\/title>/],
    ['meta description', /<meta\s+name="description"\s+content="[^"]*Cybersecurity[^"]*ISC2 CC 2026[^"]*"\s*\/?>/],
    ['meta keywords', /<meta\s+name="keywords"\s+content="[^"]*ISC2 CC 2026[^"]*"\s*\/?>/],
    ['meta robots max-image-preview:large', /<meta\s+name="robots"\s+content="index,\s*follow,\s*max-image-preview:large[^"]*"\s*\/?>/],
    ['meta googlebot max-image-preview:large', /<meta\s+name="googlebot"\s+content="index,\s*follow,\s*max-image-preview:large[^"]*"\s*\/?>/],
    ['canonical link', /<link\s+rel="canonical"\s+href="https:\/\/seccerttest\.vercel\.app\/"\s*\/?>/],
    ['llms.txt alternate link', /<link\s+rel="alternate"\s+type="text\/plain"\s+title="LLMs\.txt"\s+href="https:\/\/seccerttest\.vercel\.app\/llms\.txt"\s*\/?>/],
    ['theme-color', /<meta\s+name="theme-color"\s+content="#3a86ff"\s*\/?>/],
    ['meta referrer', /<meta\s+name="referrer"\s+content="strict-origin-when-cross-origin"\s*\/?>/],
    ['rounded favicon.png link', /<link\s+rel="icon"\s+type="image\/png"\s+sizes="64x64"\s+href="\.\/assets\/logos\/favicon\.png"\s*\/?>/],
    ['apple-touch-icon', /<link\s+rel="apple-touch-icon"\s+sizes="180x180"\s+href="\.\/assets\/logos\/apple-touch-icon\.png"\s*\/?>/],
    ['external CSP-safe theme-init.js', /<script\s+src="\.\/js\/core\/theme-init\.js"><\/script>/],
    ['KaTeX CSS SRI hash', /katex\.min\.css"\s+integrity="sha384-[A-Za-z0-9+/=]+"/],
    ['KaTeX JS SRI hash', /katex\.min\.js"\s+integrity="sha384-[A-Za-z0-9+/=]+"/],
    ['CSP-safe async learning CSS (data-async-css)', /learning\.css"\s+media="print"\s+data-async-css/],
    ['web app manifest link', /<link\s+rel="manifest"\s+href="\.\/site\.webmanifest"\s*\/?>/],
    ['og:type', /<meta\s+property="og:type"\s+content="website"\s*\/?>/],
    ['og:url', /<meta\s+property="og:url"\s+content="https:\/\/seccerttest\.vercel\.app\/"\s*\/?>/],
    ['og:site_name', /<meta\s+property="og:site_name"\s+content="SEC CERT TEST"\s*\/?>/],
    ['og:locale', /<meta\s+property="og:locale"\s+content="th_TH"\s*\/?>/],
    ['og:locale:alternate', /<meta\s+property="og:locale:alternate"\s+content="en_US"\s*\/?>/],
    ['og:title', /<meta\s+property="og:title"\s+content="SEC CERT TEST — Cybersecurity Certification Practice"\s*\/?>/],
    ['og:description', /<meta\s+property="og:description"\s+content="[^"]*ISC2 CC 2026[^"]*"\s*\/?>/],
    ['og:image absolute HTTPS', /<meta\s+property="og:image"\s+content="https:\/\/seccerttest\.vercel\.app\/assets\/og-cover(?:\.[a-f0-9]{12})?\.png"\s*\/?>/],
    ['og:image:secure_url', /<meta\s+property="og:image:secure_url"\s+content="https:\/\/seccerttest\.vercel\.app\/assets\/og-cover(?:\.[a-f0-9]{12})?\.png"\s*\/?>/],
    ['og:image:type', /<meta\s+property="og:image:type"\s+content="image\/png"\s*\/?>/],
    ['og:image:width 1200', /<meta\s+property="og:image:width"\s+content="1200"\s*\/?>/],
    ['og:image:height 630', /<meta\s+property="og:image:height"\s+content="630"\s*\/?>/],
    ['og:image:alt', /<meta\s+property="og:image:alt"\s+content="[^"]*SEC CERT TEST[^"]*"\s*\/?>/],
    ['twitter:card summary_large_image', /<meta\s+name="twitter:card"\s+content="summary_large_image"\s*\/?>/],
    ['twitter:url', /<meta\s+name="twitter:url"\s+content="https:\/\/seccerttest\.vercel\.app\/"\s*\/?>/],
    ['twitter:title', /<meta\s+name="twitter:title"\s+content="SEC CERT TEST — Cybersecurity Certification Practice"\s*\/?>/],
    ['twitter:description', /<meta\s+name="twitter:description"\s+content="[^"]*ISC2 CC 2026[^"]*"\s*\/?>/],
    ['twitter:image absolute HTTPS', /<meta\s+name="twitter:image"\s+content="https:\/\/seccerttest\.vercel\.app\/assets\/og-cover(?:\.[a-f0-9]{12})?\.png"\s*\/?>/],
    ['twitter:image:alt', /<meta\s+name="twitter:image:alt"\s+content="[^"]*SEC CERT TEST[^"]*"\s*\/?>/],
  ];

  for (const [name, re] of requiredPatterns) {
    check(`${labelPrefix}: ${name}`, re.test(html));
  }

  const jsonLdMatch = html.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/);
  let jsonLdValid = false;
  if (jsonLdMatch) {
    try {
      const parsed = JSON.parse(jsonLdMatch[1]);
      const graph = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
      const hasWebsite = graph.some(n => n['@type'] === 'WebSite' && n.url === SITE_URL && n.name === 'SEC CERT TEST');
      const hasWebApp = graph.some(n => n['@type'] === 'WebApplication' && n.url === SITE_URL && n.isAccessibleForFree === true);
      const hasCourse = graph.some(n => n['@type'] === 'Course' && n.url === SITE_URL);
      jsonLdValid = hasWebsite && hasWebApp && hasCourse;
    } catch {
      jsonLdValid = false;
    }
  }
  check(`${labelPrefix}: valid JSON-LD @graph (WebSite + WebApplication + Course)`, jsonLdValid);
  check(`${labelPrefix}: visible home overview in initial HTML`, html.includes(homeOverviewHtml));
  check(`${labelPrefix}: <noscript> semantic SEO fallback`, /<noscript>[\s\S]*?<h1>SEC CERT TEST[\s\S]*?<\/noscript>/.test(html));
  const execInlineScripts = [...html.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>/gi)];
  check(`${labelPrefix}: zero executable inline <script> (strict CSP)`, execInlineScripts.length === 0, `${execInlineScripts.length} found`);
  const inlineHandlers = html.match(/\son[a-z]+\s*=/gi) || [];
  check(`${labelPrefix}: zero inline on*= event handlers (strict CSP)`, inlineHandlers.length === 0, inlineHandlers.join(', '));
  const ogImgMatch = html.match(/<meta\s+property="og:image"\s+content="(https:\/\/seccerttest\.vercel\.app\/(assets\/og-cover(?:\.[a-f0-9]{12})?\.png))"/);
  check(`${labelPrefix}: og:image references packaged cover asset`, Boolean(ogImgMatch && existsSync(join(htmlPath.includes('dist') ? join(ROOT, 'dist') : ROOT, ogImgMatch[2]))), ogImgMatch ? ogImgMatch[2] : 'missing');
}

function verifyAssetsIn(baseDir, labelPrefix) {
  const ogPath = join(baseDir, OG_IMAGE_PATH);
  check(`${labelPrefix}: assets/og-cover.png exists`, existsSync(ogPath));
  if (existsSync(ogPath)) {
    const info = readPngDimensions(ogPath);
    check(`${labelPrefix}: og-cover.png is valid 1200x630 PNG`, Boolean(info && info.width === 1200 && info.height === 630), info ? `${info.width}x${info.height}` : 'invalid PNG');
    check(`${labelPrefix}: og-cover.png size <= 300 KB`, Boolean(info && info.bytes <= MAX_OG_BYTES), info ? `${info.bytes} bytes` : 'unknown');
  }

  const touchPath = join(baseDir, 'assets/logos/apple-touch-icon.png');
  check(`${labelPrefix}: assets/logos/apple-touch-icon.png exists`, existsSync(touchPath));
  if (existsSync(touchPath)) {
    const info = readPngDimensions(touchPath);
    check(`${labelPrefix}: apple-touch-icon.png is valid 180x180 PNG`, Boolean(info && info.width === 180 && info.height === 180), info ? `${info.width}x${info.height}` : 'invalid PNG');
  }

  const faviconPath = join(baseDir, 'assets/logos/favicon.png');
  check(`${labelPrefix}: assets/logos/favicon.png exists`, existsSync(faviconPath));
  if (existsSync(faviconPath)) {
    const info = readPngDimensions(faviconPath);
    check(`${labelPrefix}: favicon.png is valid 64x64 PNG`, Boolean(info && info.width === 64 && info.height === 64), info ? `${info.width}x${info.height}` : 'invalid PNG');
  }

  const robotsPath = join(baseDir, 'robots.txt');
  check(`${labelPrefix}: robots.txt exists`, existsSync(robotsPath));
  if (existsSync(robotsPath)) {
    const robots = readFileSync(robotsPath, 'utf8');
    check(`${labelPrefix}: robots.txt allows all crawlers`, /User-agent:\s*\*/i.test(robots) && /Allow:\s*\//i.test(robots));
    check(`${labelPrefix}: robots.txt declares Sitemap URL`, /Sitemap:\s*https:\/\/seccerttest\.vercel\.app\/sitemap\.xml/i.test(robots));
    const requiredBots = [
      'Googlebot', 'Bingbot', 'OAI-SearchBot', 'GPTBot', 'ClaudeBot',
      'PerplexityBot', 'Google-Extended', 'Meta-ExternalAgent',
      'facebookexternalhit', 'Twitterbot', 'Discordbot', 'Linespider'
    ];
    const missingBots = requiredBots.filter(b => !new RegExp(`User-agent:\\s*${b}\\b`, 'i').test(robots));
    check(`${labelPrefix}: robots.txt explicitly configures Search/AI/Social bots`, missingBots.length === 0, missingBots.join(', '));
  }

  const llmsPath = join(baseDir, 'llms.txt');
  check(`${labelPrefix}: llms.txt exists`, existsSync(llmsPath));
  if (existsSync(llmsPath)) {
    const llms = readFileSync(llmsPath, 'utf8');
    check(
      `${labelPrefix}: llms.txt documents SEC CERT TEST & all 5 ISC2 CC 2026 domains`,
      llms.includes('# SEC CERT TEST') &&
        llms.includes('Domain 1 — Security Principles') &&
        llms.includes('Domain 2 — Security Governance') &&
        llms.includes('Domain 3 — Identity and Access Management (IAM) Concepts') &&
        llms.includes('Domain 4 — Networking and Cloud Security Concepts') &&
        llms.includes('Domain 5 — Security Operations and Incident Response')
    );
  }

  const sitemapPath = join(baseDir, 'sitemap.xml');
  check(`${labelPrefix}: sitemap.xml exists`, existsSync(sitemapPath));
  if (existsSync(sitemapPath)) {
    const sitemap = readFileSync(sitemapPath, 'utf8');
    check(`${labelPrefix}: sitemap.xml lists canonical root URL`, /<urlset[\s\S]*<loc>https:\/\/seccerttest\.vercel\.app\/<\/loc>[\s\S]*<\/urlset>/.test(sitemap));
  }

  const securityTxtPath = join(baseDir, '.well-known/security.txt');
  check(`${labelPrefix}: .well-known/security.txt exists`, existsSync(securityTxtPath));
  if (existsSync(securityTxtPath)) {
    const secTxt = readFileSync(securityTxtPath, 'utf8');
    check(`${labelPrefix}: security.txt has Contact, Expires, Canonical (RFC 9116)`, /Contact:\s*https:\/\//.test(secTxt) && /Expires:\s*\d{4}-\d{2}-\d{2}T/.test(secTxt) && /Canonical:\s*https:\/\/seccerttest\.vercel\.app\/\.well-known\/security\.txt/.test(secTxt));
  }

  const manifestPath = join(baseDir, 'site.webmanifest');
  check(`${labelPrefix}: site.webmanifest exists`, existsSync(manifestPath));
  if (existsSync(manifestPath)) {
    let manifestOk = false;
    try {
      const m = JSON.parse(readFileSync(manifestPath, 'utf8'));
      manifestOk = m.name === 'SEC CERT TEST' && m.short_name === 'SEC CERT' && Array.isArray(m.icons) && m.icons.length >= 1;
    } catch {
      manifestOk = false;
    }
    check(`${labelPrefix}: site.webmanifest is valid JSON`, manifestOk);
  }
}

console.log('Verifying source social share metadata & assets...');
verifyHtml(join(ROOT, 'index.html'), 'source index.html');
verifyAssetsIn(ROOT, 'source');

console.log('\nVerifying production dist/ social share metadata & assets...');
const distDir = join(ROOT, 'dist');
check('dist/ directory exists', existsSync(distDir) && statSync(distDir).isDirectory());
verifyHtml(join(distDir, 'index.html'), 'dist/index.html');
verifyAssetsIn(distDir, 'dist');

console.log('\nVerifying vercel.json security, CSP, UTF-8 & caching headers...');
const vercelConfig = JSON.parse(readFileSync(join(ROOT, 'vercel.json'), 'utf8'));
const headerRules = Array.isArray(vercelConfig.headers) ? vercelConfig.headers : [];
const globalHeaderObjs = headerRules.find(r => r.source === '/(.*)')?.headers || [];
const globalMap = new Map(globalHeaderObjs.map(h => [h.key.toLowerCase(), h.value]));

for (const key of [
  'content-security-policy',
  'strict-transport-security',
  'x-content-type-options',
  'x-frame-options',
  'referrer-policy',
  'permissions-policy',
  'cross-origin-opener-policy',
]) {
  check(`vercel.json global security header: ${key}`, globalMap.has(key));
}

const csp = globalMap.get('content-security-policy') || '';
const scriptSrc = (csp.match(/script-src\s+([^;]+)/i) || [])[1] || '';
check('CSP script-src has NO unsafe-inline and NO unsafe-eval', scriptSrc.length > 0 && !/unsafe-inline|unsafe-eval/i.test(scriptSrc), scriptSrc);
check('CSP blocks objects and clickjacking (object-src none, frame-ancestors none)', /object-src\s+'none'/i.test(csp) && /frame-ancestors\s+'none'/i.test(csp));
check('CSP sets base-uri, form-action, upgrade-insecure-requests', /base-uri\s+'self'/i.test(csp) && /form-action\s+'self'/i.test(csp) && /upgrade-insecure-requests/i.test(csp));
check('X-Frame-Options is DENY', globalMap.get('x-frame-options') === 'DENY');

for (const src of ['/.well-known/security.txt', '/llms.txt', '/robots.txt', '/sitemap.xml', '/site.webmanifest']) {
  const rule = headerRules.find(r => r.source === src);
  const hasUtf8 = Boolean(rule?.headers?.some(h => h.key.toLowerCase() === 'content-type' && h.value.includes('charset=utf-8')));
  check(`vercel.json UTF-8 Content-Type for ${src}`, hasUtf8);
}

console.log(`\nSummary: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
