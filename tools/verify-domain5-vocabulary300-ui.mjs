import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadVocabularyData } from '../js/core/vocabulary-loader.js';
import { renderVocabularyScreen } from '../js/ui/screen-vocabulary.js';
import { createVocabularyDOM, change, input, check } from './fixtures/vocabulary-dom.mjs';

const report = JSON.parse(fs.readFileSync('docs/reviews/domain5-vocabulary300-coverage.json', 'utf8'));
await loadVocabularyData('all');
const data = await loadVocabularyData(5);
const dom = createVocabularyDOM();
const root = dom.container;
const find = s => { const n = root.querySelector(s); assert.ok(n, s); return n; };
const ids = () => root.querySelectorAll('.vocab-dict-card').map(c => c.getAttribute('data-card-id'));
const count = () => Number(find('.vocab-count-indicator').querySelectorAll('strong')[0].textContent);

try {
  await renderVocabularyScreen(root, () => {});
  assert.equal(count(), 972);
  assert.equal(ids().length, 972);

  // Every single one of the 300 source terms must match its target card via search
  for (const r of report.coverage) {
    input(find('#vocab-search-input'), r.term);
    assert.ok(ids().includes(r.target), `${r.source_id}: ${r.term} -> expected ${r.target}`);
    find('#btn-clear-search').click();
  }

  // Domain 5 filter shows all 250 Domain 5 entries in order
  change(find('#vocab-domain-select'), '5');
  assert.equal(count(), 250);
  assert.deepEqual(ids(), data.entries.map(e => e.id));

  // All 6 Domain 5 objective filters exist and work
  for (const objective of ['5.1', '5.2', '5.3', '5.4', '5.5', 'exam_strategy']) {
    assert.ok(find(`[data-obj-check="${objective}"]`), `Missing objective filter ${objective}`);
  }
  check(find('[data-obj-check="5.3"]'), true);
  assert.deepEqual(ids(), data.entries.filter(e => e.objective === '5.3').map(e => e.id));
  find('#btn-clear-objectives').click();

  check(find('[data-cat-check="acronym"]'), true);
  assert.deepEqual(ids(), data.entries.filter(e => e.category === 'acronym').map(e => e.id));
  find('#btn-clear-categories').click();

  // Open every newly added Domain 5 modal (215 cards) and confirm complete bilingual fields
  const addedIds = report.coverage.filter(r => r.action === 'add').map(r => r.target);
  for (const id of addedIds) {
    const e = data.entries.find(x => x.id === id);
    find(`[data-card-id="${id}"]`).click();
    const body = find('#vocab-modal-body').textContent;
    for (const field of ['thai_meaning', 'definition_en', 'explanation_th', 'example_en', 'example_th', 'exam_relevance', 'exam_relevance_th']) {
      assert.ok(body.includes(e[field]), `${id} missing ${field} in modal`);
    }
    find('#btn-vocab-modal-close').click();
  }

  // Thai search & empty search
  const sample = data.entries.find(e => e.term === 'Chain of custody');
  input(find('#vocab-search-input'), sample.thai_meaning);
  assert.ok(ids().includes(sample.id));
  find('#btn-clear-search').click();

  input(find('#vocab-search-input'), 'no-such-d5-vocab300-sentinel');
  assert.equal(count(), 0);
  find('#btn-clear-search').click();

  // Flashcards walkthrough across all 250 Domain 5 entries: flip, shuffle, reset
  find('#tab-flashcards').click();
  const seen = [];
  for (let i = 0; i < data.entries.length; i++) {
    const c = find('#flashcard-card');
    seen.push(c.querySelector('[data-open-detail]').getAttribute('data-open-detail'));
    assert.ok(c.textContent.includes(data.entries[i].term));
    find('#btn-card-flip').click();
    assert.ok(c.classList.contains('is-flipped'));
    if (i < data.entries.length - 1) find('#btn-card-next').click();
  }
  assert.deepEqual(seen, data.entries.map(e => e.id));

  find('#btn-card-shuffle').click();
  const shuffled = [];
  for (let i = 0; i < data.entries.length; i++) {
    shuffled.push(find('#flashcard-card').querySelector('[data-open-detail]').getAttribute('data-open-detail'));
    if (i < data.entries.length - 1) find('#btn-card-next').click();
  }
  assert.deepEqual([...shuffled].sort(), data.entries.map(e => e.id).sort());
  find('#btn-card-reset-order').click();
  assert.ok(find('#flashcard-card').textContent.includes(data.entries[0].term));

  console.log(`PASS: all 300 source terms searchable, 972/250 counts, 6 objective filters, ${addedIds.length} full bilingual modals, 250 flashcards, flip/shuffle/reset.`);
} finally {
  dom.restore();
}
