import fs from 'node:fs';
import assert from 'node:assert/strict';
import prototype from '../../../data/matching/isc2-cc-2026-samples.js';
import {
  createMatchingSession,
  placeTerm,
  submitMatching,
  pairScore,
  matchingSummary
} from '../../../js/core/matching.js';

const batch = JSON.parse(fs.readFileSync('content/isc2-cc-2026/matching/batch-01.json', 'utf8'));
const validObjectives = new Set([
  '1.1', '1.2', '1.3', '1.4', '1.5',
  '2.1', '2.2', '2.3', '2.4',
  '3.1', '3.2',
  '4.1', '4.2', '4.3',
  '5.1', '5.2', '5.3', '5.4', '5.5'
]);

assert.equal(batch.questions.length, 5, 'Must have exactly 5 questions');
assert.equal(batch.questionCount, 5);
assert.equal(batch.pairCount, 25);

const originalPrototype = prototype.slice(0, 2);
const protoIds = new Set(originalPrototype.map(q => q.id));
const protoTerms = new Set(originalPrototype.flatMap(q => q.pairs.map(p => p.term.en.toLowerCase())));

const seenQIds = new Set();
const seenTermIds = new Set();
const seenTargetIds = new Set();
const seenGlobalTerms = new Set();
const domainCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
const objectivesCovered = new Set();
let verifiedSourceLinks = 0;

for (const q of batch.questions) {
  assert.ok(q.id && !seenQIds.has(q.id) && !protoIds.has(q.id), `Unique question ID: ${q.id}`);
  seenQIds.add(q.id);
  assert.ok(q.instruction?.en?.trim() && q.instruction?.th?.trim(), `Bilingual instruction required: ${q.id}`);
  assert.ok(['easy', 'moderate'].includes(q.difficulty), `Valid difficulty: ${q.id}`);
  if (q.examTip) {
    assert.ok(q.examTip.en?.trim() && q.examTip.th?.trim(), `Bilingual examTip: ${q.id}`);
  }
  assert.equal(q.pairs.length, 5, `Exactly 5 pairs per question: ${q.id}`);

  const localTerms = new Set();
  const localDomains = new Set();
  const localObjectives = new Set();

  for (const p of q.pairs) {
    assert.ok(p.termId && !seenTermIds.has(p.termId), `Unique termId: ${p.termId}`);
    assert.ok(p.targetId && !seenTargetIds.has(p.targetId), `Unique targetId: ${p.targetId}`);
    seenTermIds.add(p.termId);
    seenTargetIds.add(p.targetId);

    for (const field of ['term', 'description', 'explanation']) {
      assert.ok(typeof p[field]?.en === 'string' && p[field].en.trim().length > 0, `${q.id} missing ${field}.en`);
      assert.ok(typeof p[field]?.th === 'string' && p[field].th.trim().length > 0, `${q.id} missing ${field}.th`);
    }

    const normTerm = p.term.en.toLowerCase();
    assert.ok(!localTerms.has(normTerm), `Duplicate term in question: ${normTerm}`);
    assert.ok(!seenGlobalTerms.has(normTerm), `Duplicate term across batch: ${normTerm}`);
    assert.ok(!protoTerms.has(normTerm), `Overlap with prototype term: ${normTerm}`);
    localTerms.add(normTerm);
    seenGlobalTerms.add(normTerm);

    // Check EN description for direct term or acronym leakage
    const baseTerm = p.term.en.replace(/\s*\([^)]*\)/g, '').trim().toLowerCase();
    assert.ok(!p.description.en.toLowerCase().includes(baseTerm), `EN term leakage in description: ${p.term.en}`);
    const acronymMatch = p.term.en.match(/\(([^)]+)\)/);
    if (acronymMatch) {
      const escaped = acronymMatch[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      assert.ok(!new RegExp(`\\b${escaped}\\b`).test(p.description.en), `EN acronym leakage: ${acronymMatch[1]}`);
    }

    // Check TH description for direct Thai base term or acronym leakage
    const baseTermTh = p.term.th.replace(/\s*\([^)]*\)/g, '').trim();
    assert.ok(!p.description.th.includes(baseTermTh), `TH term leakage in description: ${p.term.th}`);
    if (acronymMatch) {
      const escaped = acronymMatch[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      assert.ok(!new RegExp(`\\b${escaped}\\b`).test(p.description.th), `TH acronym leakage: ${acronymMatch[1]}`);
    }

    assert.ok([1, 2, 3, 4, 5].includes(p.domain), `Valid domain: ${p.domain}`);
    assert.ok(
      validObjectives.has(p.objective) && p.objective.startsWith(`${p.domain}.`),
      `Valid objective matching domain: ${p.domain} -> ${p.objective}`
    );
    assert.ok(typeof p.topic === 'string' && p.topic.trim().length > 0, `Topic required: ${p.termId}`);
    assert.ok(Array.isArray(p.sources) && p.sources.length >= 1, `Sources required: ${p.termId}`);
    for (const src of p.sources) {
      assert.ok(fs.existsSync(src), `Cited source file must exist on disk: ${src}`);
      verifiedSourceLinks++;
    }

    domainCounts[p.domain]++;
    localDomains.add(p.domain);
    localObjectives.add(p.objective);
    objectivesCovered.add(p.objective);
  }

  assert.ok(localDomains.size >= 2, `Mixed-domain requirement: ${q.id}`);
  assert.deepEqual([...localDomains].sort((a, b) => a - b), q.domains, `Question domains metadata accurate: ${q.id}`);
  assert.deepEqual([...localObjectives].sort(), q.objectives, `Question objectives metadata accurate: ${q.id}`);
}

// Runtime compatibility test with js/core/matching.js (read-only import)
const perfectSession = createMatchingSession(batch.questions, 'practice', false);
for (const q of perfectSession.questions) {
  const resp = perfectSession.responses[q.id];
  for (const p of q.pairs) {
    assert.equal(placeTerm(q, resp, p.termId, p.targetId), true);
  }
  assert.equal(submitMatching(q, resp), true);
  assert.equal(pairScore(q, resp), 5);
}
assert.deepEqual(matchingSummary(perfectSession), {
  completed: 5,
  correct: 25,
  total: 25,
  percentage: 100
});

const wrongSession = createMatchingSession(batch.questions, 'practice', false);
for (const q of wrongSession.questions) {
  const resp = wrongSession.responses[q.id];
  q.pairs.forEach((p, i) => placeTerm(q, resp, q.pairs[(i + 1) % 5].termId, p.targetId));
  assert.equal(submitMatching(q, resp), true);
  assert.equal(pairScore(q, resp), 0);
}
assert.equal(matchingSummary(wrongSession).percentage, 0);

console.log('VALIDATION PASS:', JSON.stringify({
  questions: batch.questions.length,
  pairs: seenGlobalTerms.size,
  domainCounts,
  objectivesCovered: `${objectivesCovered.size}/19`,
  verifiedSourceLinks,
  prototypeOverlap: 0,
  enAndThLeakage: 0,
  engineCompatibility: 'PASS (perfect=25/25 100%, rotated=0/25 0%)'
}, null, 2));
