import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadDomainReading, getDomainReadingCached } from '../js/core/reading-loader.js';
import { loadDomainReadingEdit, getDomainReadingEditCached, clearReadingEditCache } from '../js/core/reading-edit-loader.js';
import { parseMarkdown, parseInline } from '../js/core/markdown-parser.js';

test('Edit has independent content and cache', async () => {
  const original = await loadDomainReading(1);
  const edit = await loadDomainReadingEdit('1');
  assert.notEqual(edit.rawMarkdown, original.rawMarkdown);
  assert.deepEqual(edit.objectives, original.objectives);
  assert.equal(getDomainReadingEditCached(1), edit);
  clearReadingEditCache();
  assert.equal(getDomainReadingEditCached(1), null);
  assert.equal(getDomainReadingCached(1), original);
  assert.equal((await loadDomainReadingEdit('1x')).published, false);
});

test('a failed browser fetch never falls back to original notes and can retry', async t => {
  clearReadingEditCache();
  globalThis.window = {};
  t.after(() => { delete globalThis.window; clearReadingEditCache(); });
  const fetch = t.mock.method(globalThis, 'fetch', async url => {
    assert.match(url.href, /reading-edit\/domain-1\.md$/);
    return new Response('', { status: 404 });
  });
  await assert.rejects(loadDomainReadingEdit(1), /404/);
  assert.equal(getDomainReadingEditCached(1), null);
  fetch.mock.mockImplementation(async () => new Response('## Retry'));
  assert.match((await loadDomainReadingEdit(1)).renderedHtml, /Retry/);
});

test('markdown parser allows clean <details>/<summary> and escapes inline event handlers without hanging', () => {
  const safe = parseMarkdown('<details class="re-self-check">\n<summary>Question?</summary>\n<p>Answer</p>\n</details>');
  assert.match(safe, /<details class="re-self-check">[\s\S]*<summary>Question\?<\/summary>/);
  for (const payload of [
    '<details open ontoggle="alert(1)"><summary>x</summary></details>',
    '<details open class="x"ontoggle="alert(1)"><summary>x</summary></details>',
    '<details class="x"/ontoggle="alert(1)"><summary>x</summary></details>',
    '<svg class="x"onload="alert(1)"></svg>'
  ]) {
    const outBlock = parseMarkdown(payload);
    assert.ok(!/<(?:details|svg)[^>]*on[a-z]+\s*=/i.test(outBlock), `Block payload escaped: ${outBlock}`);
    const outInline = parseInline(payload);
    assert.ok(!/<(?:details|svg)[^>]*on[a-z]+\s*=/i.test(outInline), `Inline payload escaped: ${outInline}`);
  }
});
