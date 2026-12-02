import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { loadQuestionsForDomains, loadExamConfig } from '../js/core/question-loader.js';
import versions from '../data/exam-versions.js';
import certifications from '../data/certifications.js';
import { createPracticeSession, createExamSession } from '../js/core/quiz-engine.js';
import { createStudySelection } from '../js/core/study-answers.js';
import { renderExplanation2026Content, renderStudyExplanation2026Content, escapeHtml } from '../js/ui/components/explanation-2026.js';

const reviewRoot = 'content/isc2-cc-2026/questions/domain4-v2-reviewed';
const reviews = ['001-045.json', '046-090.json', '091-130.json'].flatMap(part => JSON.parse(readFileSync(`${reviewRoot}/${part}`, 'utf8')));
const sourcePaths = ['ISC2 Update 2026/Domain 4/ISC2_CC_Domain4_V2_100.md', 'ISC2 Update 2026/Domain 4/ISC2_CC_Domain4_V2_Supplement_30.md'];
const sourceItems = sourcePaths.flatMap(path => {
  const source = readFileSync(path, 'utf8');
  return [...source.matchAll(/^## (D4-V2-\d{3})\r?\n([\s\S]*?)(?=^## |$(?![\s\S]))/gm)].map(match => ({
    sourceId: match[1], block: match[2], path, hash: createHash('sha256').update(source).digest('hex')
  }));
});
const bank = await loadQuestionsForDomains({ vendorId: 'isc2', certId: 'cc', version: 'next-bank', domainIds: [1, 2, 3, 4, 5] });
const added = bank[4].filter(q => q.id >= 1134 && q.id <= 1263).sort((a,b)=>a.id-b.id);
const metadata = JSON.parse(readFileSync('data/certs/isc2/cc/versions/next-bank/question-metadata.json', 'utf8'));
const field = (block, label) => block.match(new RegExp(`\\*\\*${label}:\\*\\* (.+)`))[1].trim();

test('130 source questions have reviewed records, correct keys, and traceable editorial changes', () => {
  assert.equal(sourceItems.length, 130);
  assert.equal(reviews.length, 130);
  assert.equal(added.length, 130);
  assert.deepEqual(added.map(q => q.id), Array.from({ length: 130 }, (_, i) => 1134 + i));
  added.forEach((q, i) => {
    const source = sourceItems[i], review = reviews[i], m = metadata.find(m => m.id === q.id);
    assert.deepEqual(q, review.question);
    assert.equal(review.source_id, source.sourceId);
    assert.equal(m.source.question, source.sourceId);
    assert.equal(m.source.path, source.path);
    assert.equal(m.source_sha256, source.hash);
    assert.ok(m.source_start > 0 && m.source_end >= m.source_start);
    assert.match(m.objective, /^4\.[123]$/);
    assert.equal(review.audit.source_key, field(source.block, 'Correct Answer'));
    assert.equal(review.audit.final_key, 'ABCD'[q.correct_idx]);
    assert.equal(review.audit.answer_verdict, review.audit.source_key === review.audit.final_key ? 'confirmed' : 'corrected');
    assert.ok(review.audit.sources.length > 0);
    for (const ref of review.audit.sources) assert.ok(/^https:\/\//.test(ref.url) && ref.title && ref.claim);
    assert.ok(Array.isArray(review.audit.changes) && review.audit.changes.length > 0);
    assert.deepEqual(m.review.sources, review.audit.sources);
    assert.deepEqual(m.review.changes, review.audit.changes);
    assert.equal(m.keywords, field(source.block, 'Keywords'));
    assert.equal(m.memory_tip_th, field(source.block, 'Memory Tip'));
    // Editorial improvements may change wording, but option ordering must remain traceable.
    assert.equal(q.options.length, 4);
    assert.equal(q.options_th.length, 4);
    assert.equal(new Set(q.options).size, 4);
    assert.equal(new Set(q.options_th).size, 4);
  });
});

test('all 130 bilingual explanations and teaching takeaways render in both actual explanation layouts', () => {
  assert.equal(added.length, 130);
  const normalize = text => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  for (const q of added) {
    const d = q.explanation_detail;
    assert.equal(q.dom, 4);
    assert.match(q.question_th, /[ก-๙]/);
    assert.doesNotMatch(q.question + q.explanation + q.options.join(' '), /[ก-๙�]/);
    assert.doesNotMatch(JSON.stringify(q), /\ufffd/);
    assert.equal(d.incorrect.length, 3);
    assert.deepEqual(d.incorrect.map(r => r.letter), [...'ABCD'].filter((_, i) => i !== q.correct_idx));
    assert.equal(q.short_explanation_en, d.correct.en);
    for (const lang of ['en', 'th']) {
      const reasons = [d.correct[lang], ...d.incorrect.map(r => r[`text_${lang}`])];
      assert.equal(new Set(reasons.map(normalize)).size, 4, `${q.id} repeated option rationale`);
      for (const reason of reasons) {
        assert.ok(reason.trim().length > 20);
        assert.ok((lang === 'en' ? q.explanation : q.explanation_th).includes(reason));
      }
      assert.ok(d.exam_tip[lang].trim().length > 20);
      if (lang === 'th') {
        for (const reason of reasons) {
          assert.match(reason, /[ก-๙]/);
          assert.doesNotMatch(reason, /ไม่ตอบประเด็นหลักของสถานการณ์/);
        }
      }
    }
    for (const mode of ['en', 'th', 'both']) for (const render of [renderExplanation2026Content, renderStudyExplanation2026Content]) {
      const html = render(q, mode);
      for (const lang of mode === 'both' ? ['en', 'th'] : [mode]) {
        for (const text of [d.correct[lang], ...d.incorrect.map(r => r[`text_${lang}`]), d.exam_tip[lang]]) {
          assert.ok(html.includes(escapeHtml(text)), `${q.id} ${mode}: missing explanation or takeaway`);
        }
      }
    }
  }
});

test('unrelated banks and metadata stay intact with unique IDs and question stems', () => {
  for (let dom = 1; dom <= 5; dom++) {
    const path = `data/certs/isc2/cc/versions/next-bank/questions/domain-${dom}.js`;
    const original = execFileSync('git', ['show', `HEAD:${path}`], { encoding: 'utf8' });
    const before = JSON.parse(original.slice(original.indexOf('['), original.lastIndexOf(']') + 1));
    assert.deepEqual(bank[dom].filter(q => q.id < 1134).sort((a,b)=>a.id-b.id), before.filter(q => q.id < 1134).sort((a,b)=>a.id-b.id));
    const legacy = `data/certs/isc2/cc/versions/2026/questions/domain-${dom}.js`;
    assert.equal(readFileSync(legacy, 'utf8'), execFileSync('git', ['show', `HEAD:${legacy}`], { encoding: 'utf8' }));
  }
  const path = 'data/certs/isc2/cc/versions/next-bank/question-metadata.json';
  assert.deepEqual(metadata.filter(m => m.id < 1134), JSON.parse(execFileSync('git', ['show', `HEAD:${path}`], { encoding: 'utf8' })).filter(m => m.id < 1134));
  const all = Object.values(bank).flat();
  assert.equal(all.length, 402);
  assert.equal(new Set(all.map(q => q.id)).size, 402);
  assert.equal(metadata.length, 402);
  assert.equal(new Set(metadata.map(m => m.id)).size, 402);
  for (const key of ['question', 'question_th']) {
    assert.equal(new Set(all.map(q => q[key].toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim())).size, 402);
  }
});

test('version card, loader, Practice, Study Answers and Exam include all 130 reviewed items', async () => {
  const config = await loadExamConfig('isc2', 'cc', 'next-bank');
  assert.deepEqual(config.domains.map(d => d.questionCount), [120, 40, 31, 171, 40]);
  assert.equal(config.domains[3].questionThCount, 171);
  assert.equal(config.totalQuestions, 402);
  assert.equal(config.defaultQuestionCount, 402);
  assert.equal(versions.find(v => v.id === 'next-bank').questionCount, 402);
  assert.deepEqual(createPracticeSession({ questionsByDomain: bank, selectedDomainIds: [4], order: 'all', questionCount: 999 }), bank[4]);
  const cert = certifications.find(c => c.id === 'isc2-cc');
  assert.deepEqual(await createStudySelection(cert, 'next-bank', { selectedDomains: new Set([4]), order: 'all', questionCount: 999 }), bank[4]);
  const exam = createExamSession({ questionsByDomain: bank, examConfig: config });
  assert.equal(exam.length, 125);
  assert.equal(new Set(exam.map(q => q.id)).size, 125);
  assert.equal(exam.filter(q => q.dom === 4).length, 27);
});
