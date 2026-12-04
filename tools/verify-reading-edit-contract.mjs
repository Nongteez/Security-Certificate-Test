import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { loadDomainReadingEdit } from '../js/core/reading-edit-loader.js';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root));
const plan = 'docs/superpowers/plans/2026-12-03-reading-note-edit';
const { domains } = JSON.parse(read(`${plan}/source-inventory.json`));
const selection = process.argv.find(arg => arg.startsWith('--domain='))?.slice(9);
if (selection) assert.ok(domains.some(d => String(d.id) === selection), `Unknown domain ${selection}`);

for (const domain of domains.filter(d => !selection || String(d.id) === selection)) {
  for (const source of domain.sources) {
    assert.equal(createHash('sha256').update(read(source.path)).digest('hex'), source.sha256, source.path);
  }
  const { renderedHtml } = await loadDomainReadingEdit(domain.id);
  const expected = [
    ...domain.objectives.map(o => o.anchorId), ...domain.topics.map(t => t.id),
    ...(domain.review ? [domain.review.anchorId, ...domain.review.topics.map(t => t.id)] : [])
  ];
  const ids = [...renderedHtml.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  for (const id of expected) assert.equal(ids.filter(x => x === id).length, 1, id);
  if (domain.id === 1) {
    const coverage = String(read('docs/plans/isc2-cc-2026/reading-edit/domain-1-coverage.md'));
    for (const topic of domain.topics) assert.ok(coverage.includes(`| \`${topic.id}\` |`), topic.id);
    const log = renderedHtml.match(/class="re-raw-log"[\s\S]*?<\/div>/)?.[0];
    assert.match(log, /<pre[^>]*><code[^>]*>[\s\S]*SUCCESS[\s\S]*DENIED_UNAUTHORIZED[\s\S]*<\/code><\/pre>/);
    assert.doesNotMatch(log, /<p>/);
  }
  console.log(`Domain ${domain.id}: ${expected.length} unique navigation anchors and original source hashes verified`);
}
