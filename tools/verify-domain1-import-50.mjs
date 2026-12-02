import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import questions from '../data/certs/isc2/cc/versions/next-bank/questions/domain-1.js';
import config from '../data/certs/isc2/cc/versions/next-bank/exam.config.js';
import versions from '../data/exam-versions.js';
import { loadQuestionsForDomains } from '../js/core/question-loader.js';
import { createStudySelection } from '../js/core/study-answers.js';
import { createPracticeSession, createExamSession } from '../js/core/quiz-engine.js';
import certifications from '../data/certifications.js';
import { renderExplanation2026Content, escapeHtml } from '../js/ui/components/explanation-2026.js';

const sourcePath = 'ISC2 Update 2026/Domain 1/ISC2_CC_2026_Domain1_50_Practice_Questions.md';
const source = readFileSync(sourcePath, 'utf8');
const stems = [...source.matchAll(/^#### Q(\d+)\. (.+)\r?\n([\s\S]*?)(?=^#### |^### |^---)/gm)];
const keys = [...source.matchAll(/^\*\*Q(\d+): ([A-D]) — (.+)\*\*\r?\n\r?\n- เหตุผล: (.+)/gm)];
const added = questions.filter(q => q.id >= 1084 && q.id <= 1133).sort((a,b)=>a.id-b.id);
const bank = await loadQuestionsForDomains({ vendorId: 'isc2', certId: 'cc', version: 'next-bank', domainIds: [1, 2, 3, 4, 5] });

test('imports all 50 source questions with their original option order and answer keys', () => {
  assert.equal(stems.length, 50);
  assert.equal(keys.length, 50);
  assert.equal(added.length, 50);
  added.forEach((q, i) => {
    assert.equal(q.id, 1084 + i);
    assert.equal(q.dom, 1);
    assert.equal(q.question, stems[i][2]);
    assert.deepEqual(q.options, [...stems[i][3].matchAll(/^- [A-D]\. (.+)/gm)].map(m => m[1].trim()));
    assert.equal(q.correct_idx, 'ABCD'.indexOf(keys[i][2]));
    assert.equal(q.options[q.correct_idx], keys[i][3]);
    assert.equal(q.explanation_detail.correct.th, keys[i][4].trim());
  });
});

test('new content has complete bilingual translations and renders correct and incorrect reasoning in all modes', () => {
  assert.equal(added.length, 50);
  for (const q of added) {
    assert.match(q.question_th, /[ก-๙]/);
    assert.equal(q.options_th.length, 4);
    for (const field of ['question_th', 'explanation', 'explanation_th', 'short_explanation_en']) assert.ok(q[field].trim() && !/[�]/.test(q[field]));
    for (const option of q.options_th) assert.ok(option.trim());
    assert.equal(new Set(q.options_th).size, 4);
    const d = q.explanation_detail;
    assert.deepEqual(d.incorrect.map(r => r.letter), [...'ABCD'].filter((_, i) => i !== q.correct_idx));
    for (const lang of ['en', 'th', 'both']) {
      const html = renderExplanation2026Content(q, lang);
      for (const l of lang === 'both' ? ['en', 'th'] : [lang]) {
        for (const text of [d.correct[l], ...d.incorrect.map(r => r[`text_${l}`])]) {
          assert.ok(text.trim());
          assert.ok(html.includes(escapeHtml(text)), `Q${q.id} ${lang}`);
          assert.ok((l === 'en' ? q.explanation : q.explanation_th).includes(text));
        }
      }
    }
  }
});

test('all 200 existing question contents and metadata remain unchanged', () => {
  for (let dom = 1; dom <= 5; dom++) {
    const path = `data/certs/isc2/cc/versions/next-bank/questions/domain-${dom}.js`;
    const previousText = execFileSync('git', ['show', `HEAD:${path}`], { encoding: 'utf8' });
    const previous = JSON.parse(previousText.slice(previousText.indexOf('['), previousText.lastIndexOf(']') + 1));
    assert.deepEqual(bank[dom].filter(q => q.id < 1084).sort((a,b)=>a.id-b.id), previous.filter(q => q.id < 1084).sort((a,b)=>a.id-b.id));
  }
  const path = 'data/certs/isc2/cc/versions/next-bank/question-metadata.json';
  const previous = JSON.parse(execFileSync('git', ['show', `HEAD:${path}`], { encoding: 'utf8' }));
  const metadata = JSON.parse(readFileSync(path, 'utf8'));
  assert.deepEqual(metadata.filter(m => m.id < 1084), previous.filter(m => m.id < 1084));
  assert.equal(metadata.length, config.totalQuestions);
  for (const q of added) {
    const m = metadata.find(m => m.id === q.id);
    assert.equal(m.domain, 1);
    assert.equal(m.source.path, sourcePath);
    assert.equal(m.source_sha256, createHash('sha256').update(source).digest('hex'));
    assert.match(m.objective, /^1\.[1-5]$/);
    assert.ok(m.source_start > 0 && m.source_end >= m.source_start);
  }
});

test('loader, version card, Practice, Study Answers and Exam expose the expanded bank', async () => {
  assert.deepEqual(config.domains.map(d => d.questionCount), [120, 40, 31, 171, 40]);
  assert.equal(config.domains[0].questionThCount, 120);
  assert.equal(config.totalQuestions, 402);
  assert.equal(config.defaultQuestionCount, 402);
  assert.equal(versions.find(v => v.id === 'next-bank').questionCount, 402);
  const all = Object.values(bank).flat();
  assert.equal(new Set(all.map(q => q.id)).size, 402);
  const normalize = s => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  for (const field of ['question', 'question_th']) assert.equal(new Set(all.map(q => normalize(q[field]))).size, 402);
  const practice = createPracticeSession({ questionsByDomain: bank, selectedDomainIds: [1], order: 'all', questionCount: 999 });
  assert.deepEqual(practice, questions);
  const cert = certifications.find(c => c.id === 'isc2-cc');
  const study = await createStudySelection(cert, 'next-bank', { selectedDomains: new Set([1]), order: 'all', questionCount: 999 });
  assert.deepEqual(study, questions);
  const exam = createExamSession({ questionsByDomain: bank, examConfig: config });
  assert.equal(exam.length, 125);
  assert.equal(new Set(exam.map(q => q.id)).size, 125);
});
