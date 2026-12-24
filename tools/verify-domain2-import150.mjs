import fs from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { batches, parseBatch } from './domain2-import150-source.mjs';
import {
  bankPath,
  metadataPath,
  coveragePath,
  oldHeader,
  newHeader,
  sha,
  buildQuestions,
  arrange,
} from './import-domain2-import150.mjs';
import { loadQuestionsForDomains, loadExamConfig } from '../js/core/question-loader.js';
import { createPracticeSession, createExamSession } from '../js/core/quiz-engine.js';
import { createStudySelection } from '../js/core/study-answers.js';
import certifications from '../data/certifications.js';
import versions from '../data/exam-versions.js';
import {
  renderExplanation2026Content,
  renderStudyExplanation2026Content,
  escapeHtml,
} from '../js/ui/components/explanation-2026.js';

const read = p => fs.readFileSync(p, 'utf8');
const report = JSON.parse(read(coveragePath));
const metadata = JSON.parse(read(metadataPath));
const source = batches.flatMap(b => parseBatch(b).records);
const isNew = q => q.id >= 1734 && q.id <= 1883;
const bank = await loadQuestionsForDomains({
  vendorId: 'isc2',
  certId: 'cc',
  version: 'next-bank',
  domainIds: [1, 2, 3, 4, 5],
});
const added = bank[2].filter(isNew).sort((a, b) => a.id - b.id);
const config = await loadExamConfig('isc2', 'cc', 'next-bank');
const text = read(bankPath);
const start = text.indexOf('[');
const end = text.lastIndexOf(']');
const raw = [...text.slice(start + 1, end).matchAll(/^  \{\r?\n[\s\S]*?^  \}(?=,?\r?$)/gm)]
  .map(m => ({ raw: m[0], q: JSON.parse(m[0]) }));

test('original 50 raw records and relative order reconstruct the exact baseline bank; prior 850 metadata preserved', () => {
  const old = raw.filter(r => !isNew(r.q));
  assert.equal(old.length, 50);
  const nl = text.includes('\r\n') ? '\r\n' : '\n';
  const restored = (text.slice(0, start + 1) + nl + old.map(r => r.raw).join(',' + nl) + nl + text.slice(end))
    .replace(newHeader.join(nl), oldHeader.join(nl));
  assert.equal(sha(restored), report.baseline_domain2_sha256);
  assert.equal(sha(JSON.stringify(metadata.slice(0, 850))), report.baseline_metadata_records_sha256);
});

test('all 150 source stems, choices, keys, Thai reasons, vocabulary, tips, and metadata preserved cleanly', () => {
  assert.equal(source.length, 150);
  assert.equal(added.length, 150);
  assert.equal(report.records.length, 150);
  for (const [i, q] of added.entries()) {
    const r = source[i];
    const review = report.records[i];
    assert.equal(q.id, r.id);
    assert.equal(q.dom, 2);
    assert.equal(q.question, r.question);
    assert.equal(q.question_th, r.question_th);
    assert.deepEqual(q.options, r.options);
    assert.deepEqual(q.options_th, r.options_th);
    assert.equal(q.correct_idx, r.correct_idx);
    for (let j = 0; j < 4; j++) {
      const thReason = j === q.correct_idx
        ? q.explanation_detail.correct.th
        : q.explanation_detail.incorrect.find(x => x.letter === 'ABCD'[j]).text_th;
      assert.equal(thReason, r.reasons_th[j]);
    }
    assert.deepEqual(q.vocabulary, r.vocabulary);
    assert.equal(q.explanation_detail.exam_tip.th, r.memory_tip);

    const m = metadata.find(x => x.id === q.id);
    const batch = report.sources.find(s => s.batch === r.batch);
    assert.equal(m.domain, 2);
    assert.match(m.objective, /^2\.[1-4]$/);
    assert.equal(m.source.path, r.source_path);
    assert.equal(m.source.line, r.source_line);
    assert.equal(m.source_start, r.source_line);
    assert.equal(m.source_end, r.source_end);
    assert.equal(m.source.heading, r.source_heading);
    assert.equal(read(r.source_path).split(/\r?\n/)[m.source_start - 1].trim(), r.source_heading);
    assert.equal(m.source_sha256, batch.sha256);
    assert.equal(m.source_difficulty, r.source_difficulty);
    assert.equal(review.source_key, 'ABCD'[q.correct_idx]);
    assert.equal(review.final_key, review.source_key);
    assert.equal(review.answer_verdict, 'confirmed');
    assert.deepEqual(m.review, { date: report.date, record: coveragePath, ...review });
  }
  assert.deepEqual(buildQuestions().added, added);
  assert.deepEqual(
    added.reduce((a, q) => ((a[q.difficulty] = (a[q.difficulty] || 0) + 1), a), {}),
    report.difficulty_counts
  );
  for (const b of batches) {
    assert.equal(report.records.filter(r => r.batch === b.key).length, b.count);
  }
});

test('even 3-new : 1-prior interleaving across all 200 items, 3-Easy opening, and round-robin batch mixing', () => {
  assert.equal(bank[2].length, 200);
  // First 4 slots: 3 Easy new (V2, V3, V4) then prior[0]
  assert.deepEqual(bank[2].slice(0, 3).map(q => q.difficulty), ['easy', 'easy', 'easy']);
  assert.deepEqual(bank[2].slice(0, 3).map(q => report.records.find(r => r.id === q.id).batch), ['v2-50', 'v3-50', 'v4-50']);
  assert.equal(isNew(bank[2][3]), false);

  // Every group of 4 questions has 3 new followed by 1 prior item
  for (let k = 0; k < 50; k++) {
    const slice = bank[2].slice(4 * k, 4 * k + 4);
    assert.deepEqual(slice.map(isNew), [true, true, true, false], `Cycle ${k} broke 3:1 interleaving`);
  }

  // Exact arrangement determinism
  const old = raw.filter(r => !isNew(r.q));
  const fresh = added.map(q => ({ q, batch: report.records.find(r => r.id === q.id).batch }));
  assert.deepEqual(arrange(old, fresh).map(r => r.q.id), bank[2].map(q => q.id));
  assert.equal(new Set(bank[2].map(q => q.id)).size, 200);
});

test('all 600 EN and 600 TH option reasons are complete, clean, and render in Practice & Study across EN / TH / EN+TH', () => {
  for (const q of added) {
    const d = q.explanation_detail;
    assert.equal(d.incorrect.length, 3);
    assert.equal(q.short_explanation_en, d.correct.en);
    assert.deepEqual(d.incorrect.map(r => r.letter), [...'ABCD'].filter((_, j) => j !== q.correct_idx));
    assert.equal(new Set([d.correct.en, ...d.incorrect.map(r => r.text_en)]).size, 4);
    assert.equal(new Set(q.options).size, 4);
    assert.equal(new Set(q.options_th).size, 4);
    assert.doesNotMatch(q.question + q.explanation + q.options.join(' ') + d.exam_tip.en, /[ก-๙\uFFFD]/);
    assert.doesNotMatch(JSON.stringify(q), /\uFFFD|undefined|\*\*/);
    for (const lang of ['en', 'th', 'both']) {
      for (const render of [renderExplanation2026Content, renderStudyExplanation2026Content]) {
        const html = render(q, lang);
        for (const code of lang === 'both' ? ['en', 'th'] : [lang]) {
          for (const t of [d.correct[code], ...d.incorrect.map(r => r[`text_${code}`]), d.exam_tip[code]]) {
            assert.ok(html.includes(escapeHtml(t)), `${q.id} ${lang} missing: ${t}`);
          }
        }
      }
    }
  }
});

test('all other Current/Legacy banks, Vocabulary, raw sources, and runtime engine files stay byte-for-byte unchanged', () => {
  for (const [p, hash] of Object.entries(report.protected_hashes)) {
    assert.equal(sha(fs.readFileSync(p)), hash, `Protected file modified: ${p}`);
  }
});

test('1000 Current questions / Domain 2 200 load in sequential Practice, Study, unchanged Random, and 125-item Exam', async () => {
  assert.deepEqual(config.domains.map(d => d.questionCount), [200, 200, 200, 200, 200]);
  assert.equal(config.totalQuestions, 1000);
  assert.equal(config.domains[1].questionThCount, 200);
  assert.equal(versions.find(v => v.id === 'next-bank').questionCount, 1000);

  const all = Object.values(bank).flat();
  assert.equal(all.length, 1000);
  assert.equal(metadata.length, 1000);
  assert.equal(new Set(all.map(q => q.id)).size, 1000);
  assert.equal(new Set(metadata.map(m => m.id)).size, 1000);
  for (const f of ['question', 'question_th']) {
    assert.equal(
      new Set(all.map(q => q[f].toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim())).size,
      1000
    );
  }

  assert.deepEqual(
    createPracticeSession({ questionsByDomain: bank, selectedDomainIds: [2], order: 'all', questionCount: 999 }),
    bank[2]
  );
  assert.deepEqual(
    await createStudySelection(
      certifications.find(c => c.id === 'isc2-cc'),
      'next-bank',
      { selectedDomains: new Set([2]), order: 'all', questionCount: 999 }
    ),
    bank[2]
  );

  const saved = Math.random;
  let random;
  try {
    Math.random = () => 0;
    random = createPracticeSession({ questionsByDomain: bank, selectedDomainIds: [2], order: 'random', questionCount: 999 });
  } finally {
    Math.random = saved;
  }
  assert.deepEqual(random, [...bank[2].slice(1), bank[2][0]]);

  const exam = createExamSession({ questionsByDomain: bank, examConfig: config });
  assert.equal(exam.length, 125);
  assert.equal(new Set(exam.map(q => q.id)).size, 125);
});
