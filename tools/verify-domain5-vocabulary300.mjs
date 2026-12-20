import fs from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { parseSource, norm } from './domain5-vocabulary300-plan.mjs';
import { corrections } from './domain5-vocabulary300-corrections.mjs';
import { loadVocabularyData } from '../js/core/vocabulary-loader.js';
import versions from '../data/exam-versions.js';

const read = p => fs.readFileSync(p, 'utf8');
const sha = s => createHash('sha256').update(s).digest('hex');
const report = JSON.parse(read('docs/reviews/domain5-vocabulary300-coverage.json'));
const data = Object.fromEntries([1, 2, 3, 4, 5].map(d => [d, JSON.parse(read(`content/isc2-cc-2026/vocabulary/domain-${d}.json`))]));
const before = Object.fromEntries(
  [1, 2, 3, 4, 5].map(d => [d, JSON.parse(execFileSync('git', ['show', `HEAD:content/isc2-cc-2026/vocabulary/domain-${d}.json`], { encoding: 'utf8' }))])
);
const all = Object.values(data).flatMap(d => d.entries);
const byId = new Map(all.map(e => [e.id, e]));
const source = parseSource();
const added = report.coverage.filter(r => r.action === 'add').map(r => byId.get(r.target));

test('all 300 source items are resolved: 215 new cards and 85 reused equivalents, with zero duplicate terms or IDs', () => {
  assert.equal(source.records.length, 300);
  assert.equal(report.coverage.length, 300);
  assert.equal(report.added_count, 215);
  assert.equal(report.reused_count, 85);
  assert.equal(new Set(report.coverage.map(r => r.source_id)).size, 300);
  assert.equal(sha(source.text), report.source_sha256);

  for (const r of report.coverage) assert.ok(byId.has(r.target), r.source_id);

  // Key semantic deduplication & disambiguation checks
  assert.equal(report.coverage.find(r => r.source_id === 'V022').target, 'VOC-CC26-D5-003');
  assert.equal(report.coverage.find(r => r.source_id === 'V084').target, 'VOC-CC26-D5-034');
  assert.equal(report.coverage.find(r => r.source_id === 'V129').target, 'VOC-CC26-D5-017');
  assert.equal(report.coverage.find(r => r.source_id === 'V152').target, 'VOC-CC26-D5-022');
  assert.equal(report.coverage.find(r => r.source_id === 'V166').target, 'VOC-CC26-D5-025');
  // STRIDE Elevation of Privilege kept distinct from approved IAM Privilege Elevation (VOC-CC26-D3-120)
  assert.equal(report.coverage.find(r => r.source_id === 'V211').action, 'add');
  assert.notEqual(report.coverage.find(r => r.source_id === 'V211').target, 'VOC-CC26-D3-120');

  const existingKeys = new Set(
    Object.values(before)
      .flatMap(d => d.entries)
      .flatMap(e => [e.term, e.acronym, e.full_form, e.term.replace(/\s*\([^)]*\)/g, '')])
      .filter(Boolean)
      .map(norm)
  );
  for (const e of added) {
    assert.ok(e);
    assert.ok(!existingKeys.has(norm(e.term)), `Added term collides with existing term: ${e.term}`);
    existingKeys.add(norm(e.term));
  }
  assert.equal(new Set(all.map(e => e.id)).size, 972);
  assert.deepEqual(
    added.map(e => e.id),
    Array.from({ length: 215 }, (_, i) => `VOC-CC26-D5-${String(36 + i).padStart(3, '0')}`)
  );
});

test('existing IDs, order and unrelated content are preserved; only reviewed corrections and documented search aliases change', () => {
  for (let d = 1; d <= 5; d++) {
    assert.deepEqual(
      data[d].entries.slice(0, before[d].entries.length).map(e => e.id),
      before[d].entries.map(e => e.id)
    );
    for (const old of before[d].entries) {
      const current = byId.get(old.id);
      const patch = corrections[old.id] || {};
      for (const [key, value] of Object.entries(old)) {
        if (key in patch) {
          assert.deepEqual(current[key], patch[key], `${old.id} ${key}`);
          continue;
        }
        if (key === 'keywords') {
          assert.deepEqual(current.keywords.slice(0, value.length), value, `${old.id} original keywords`);
          const permitted = report.search_aliases.filter(r => r.id === old.id).map(r => r.alias);
          assert.deepEqual(current.keywords.slice(value.length), permitted, `${old.id} added aliases`);
          continue;
        }
        if (key === 'sources' && corrections[old.id]) {
          assert.deepEqual(current.sources.slice(0, value.length), value);
          assert.equal(current.sources.length, value.length + 1);
          continue;
        }
        if (key === 'review_status' && corrections[old.id]) {
          assert.equal(current.review_status, 'needs_human_review');
          continue;
        }
        assert.deepEqual(current[key], value, `${old.id} ${key}`);
      }
    }
  }
  assert.equal(report.corrected_existing_count, 11);
  assert.equal(report.corrections.length, 11);
});

test('new definitions, Thai explanations, examples, and search aliases are complete and honest', () => {
  const validObjectives = ['5.1', '5.2', '5.3', '5.4', '5.5', 'exam_strategy'];
  const validCategories = ['core_term', 'acronym', 'confusing_term', 'scenario_vocabulary', 'exam_language'];
  const supplement = read('content/isc2-cc-2026/vocabulary/supplemental-candidates.md');
  const sourceLines = source.text.split(/\r?\n/);

  for (const e of added) {
    for (const k of ['term', 'definition_en', 'exam_relevance', 'example_en']) {
      assert.ok(e[k]?.trim(), `${e.id} missing ${k}`);
      assert.doesNotMatch(e[k], /[ก-๙]/, `${e.id} ${k} should be English`);
    }
    for (const k of ['thai_meaning', 'explanation_th', 'exam_relevance_th', 'example_th', 'pronunciation_th']) {
      assert.match(e[k], /[ก-๙]/, `${e.id} ${k} should contain Thai`);
    }
    assert.doesNotMatch(JSON.stringify(e), /\uFFFD/);
    assert.equal(e.domain, 5);
    assert.ok(validObjectives.includes(e.objective), `${e.id} invalid objective ${e.objective}`);
    assert.ok(validCategories.includes(e.category), `${e.id} invalid category ${e.category}`);
    assert.equal(e.source_status, 'supplemental');
    assert.equal(e.review_status, 'needs_human_review');
    assert.equal(e.sources[0].path, report.source);
    assert.equal(e.sources[0].source_sha256, report.source_sha256);

    const row = report.coverage.find(r => r.target === e.id && r.action === 'add');
    const rec = source.records.find(r => r.source_id === row.source_id);
    assert.equal(e.thai_meaning, rec.thai_meaning);
    assert.equal(e.pronunciation_th, rec.pronunciation_th);
    assert.equal(e.sources[0].locator, rec.source_id);
    assert.ok(sourceLines[e.sources[0].line - 1].includes(`| ${rec.term} |`), `${e.id} source line mismatch`);
    if (e.category === 'acronym') {
      assert.ok(e.acronym && e.full_form, `${e.id} acronym missing acronym/full_form`);
    }
    assert.ok(supplement.includes(e.id), `${e.id} missing from supplemental-candidates.md`);
  }

  for (const r of report.coverage) {
    const e = byId.get(r.target);
    const fields = [e.term, e.acronym, e.full_form, e.thai_meaning, e.definition_en, e.explanation_th, ...(e.keywords || [])].filter(Boolean);
    assert.ok(fields.some(s => s.toLowerCase().includes(r.term.toLowerCase())), `Source term must be searchable: ${r.source_id} ${r.term}`);
  }
});

test('corrected reused entries preserve academic accuracy and remove overclaims', () => {
  assert.doesNotMatch(byId.get('VOC-CC26-D1-022').definition_en, /encrypting a hash/i);
  assert.match(byId.get('VOC-CC26-D1-022').exam_relevance, /not confidentiality/i);
  assert.doesNotMatch(byId.get('VOC-CC26-D1-082').exam_relevance, /air-gapped VLAN/i);
  assert.match(byId.get('VOC-CC26-D1-034').definition_en, /legal hold/i);
  assert.match(byId.get('VOC-CC26-D2-046').definition_en, /incident response/i);
  assert.match(byId.get('VOC-CC26-D4-205').definition_en, /STRIDE/i);
});

test('question banks, source file, quiz and vocabulary UI code remain byte-for-byte unchanged', () => {
  for (const [p, hash] of Object.entries(report.protected_hashes)) {
    assert.equal(sha(fs.readFileSync(p)), hash, `Protected file changed: ${p}`);
  }
});

test('real loader, categories and selector counts match the published 250 Domain 5 / 972 combined cards', async () => {
  assert.deepEqual(Object.values(data).map(d => d.entries.length), [150, 101, 205, 266, 250]);
  for (const d of Object.values(data)) {
    const counts = d.entries.reduce((r, e) => ((r[e.category] = (r[e.category] || 0) + 1), r), {});
    assert.equal(d.total_entries, d.entries.length);
    for (const key of new Set([...Object.keys(counts), ...Object.keys(d.categories_summary)])) {
      assert.equal(d.categories_summary[key] || 0, counts[key] || 0, `D${d.domain_id} category ${key}`);
    }
  }
  assert.equal((await loadVocabularyData(5)).total_entries, 250);
  assert.equal((await loadVocabularyData('all')).total_entries, 972);
  assert.equal(versions.find(v => v.id === 'isc2-cc-vocabulary').vocabularyCount, 972);
});
