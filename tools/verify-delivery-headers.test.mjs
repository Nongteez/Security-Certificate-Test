import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root));
const config = JSON.parse(read('vercel.json'));

// These sources use literal paths and Vercel's (.*) wildcard only.
function headersFor(path) {
  const result = new Map();
  for (const rule of config.headers) {
    const pattern = rule.source.split('(.*)').map(part => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('.*');
    if (new RegExp(`^${pattern}$`).test(path)) {
      for (const header of rule.headers) result.set(header.key.toLowerCase(), header.value);
    }
  }
  return result;
}

test('fixed-name runtime modules, styles and study content must revalidate between releases', () => {
  for (const path of ['/js/app.js', '/js/core/theme-init.js', '/css/base.css', '/data/certifications.js', '/data/certs/isc2/cc/versions/2026/exam.config.js', '/content/isc2-cc-2026/vocabulary/domain-1.json', '/content/isc2-cc-2026/reading/domain-1.md']) {
    const policy = headersFor(path).get('cache-control') || '';
    const directives = policy.toLowerCase().split(',').map(value => value.trim());
    assert.ok(directives.includes('no-cache') || (directives.includes('max-age=0') && directives.includes('must-revalidate')), `${path}: unsafe cache policy ${policy || '(missing)'}`);
    assert.ok(!directives.some(value => value.startsWith('stale-while-revalidate')), `${path}: stale code must not be served during revalidation`);
  }
});

test('the HTML filename permanently redirects to the canonical root', () => {
  const redirect = config.redirects?.find(rule => rule.source === '/index.html');
  assert.ok(redirect, 'missing /index.html redirect');
  assert.equal(redirect.destination, '/');
  assert.ok(redirect.permanent === true || redirect.statusCode === 308, 'canonical redirect must use HTTP 308');
});

test('crawler documents retain UTF-8 MIME types without overriding runtime resource types', () => {
  const types = {
    '/robots.txt': 'text/plain', '/llms.txt': 'text/plain',
    '/sitemap.xml': 'application/xml', '/site.webmanifest': 'application/manifest+json'
  };
  for (const [path, mime] of Object.entries(types)) {
    assert.equal(headersFor(path).get('content-type'), `${mime}; charset=utf-8`, path);
  }
  for (const path of ['/', '/index.html', '/js/app.js', '/css/base.css', '/data/certifications.js', '/content/isc2-cc-2026/vocabulary/domain-1.json', '/assets/og-cover.png']) {
    assert.equal(headersFor(path).get('content-type'), undefined, `${path}: let the static server select its actual MIME type`);
    assert.equal(headersFor(path).get('x-content-type-options'), 'nosniff', path);
  }
});

test('the existing social image cache policy is preserved', () => {
  assert.equal(headersFor('/assets/og-cover.png').get('cache-control'), 'public, max-age=604800, stale-while-revalidate=2592000');
});

test('manifest icon dimensions match the actual PNG files', () => {
  const manifest = JSON.parse(read('site.webmanifest'));
  assert.ok(manifest.icons.some(icon => icon.sizes === '180x180'), 'preserve the Apple touch icon');
  for (const icon of manifest.icons) {
    const bytes = read(icon.src);
    assert.ok(bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])), icon.src);
    assert.equal(bytes.toString('ascii', 12, 16), 'IHDR', icon.src);
    assert.equal(icon.sizes, `${bytes.readUInt32BE(16)}x${bytes.readUInt32BE(20)}`, icon.src);
    assert.equal(icon.type, 'image/png');
  }
});

test('robots keeps the public application crawlable and advertises the canonical sitemap', () => {
  const lines = read('robots.txt').toString('utf8').split(/\r?\n/).map(line => line.replace(/#.*/, '').trim()).filter(Boolean);
  assert.ok(lines.some(line => /^User-agent:\s*\*$/i.test(line)), 'missing default crawler group');
  assert.ok(lines.some(line => /^Allow:\s*\/$/i.test(line)), 'missing public root allowance');
  assert.ok(!lines.some(line => /^Disallow:\s*\S/i.test(line)), 'public pages and rendering resources must not be disallowed');
  assert.ok(lines.includes('Sitemap: https://seccerttest.vercel.app/sitemap.xml'));
});
