// Automated validator for the integrated 100-question / 500-pair ISC2 CC 2026 Matching Question Bank.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const BANK_PATH = path.join(ROOT, 'data/matching/isc2-cc-2026-samples.js');
const MATCHING_DIR = path.join(ROOT, 'content/isc2-cc-2026/matching');
const MANIFEST_PATH = path.join(MATCHING_DIR, 'production-manifest-100.json');

const { default: bank } = await import(pathToFileURL(BANK_PATH).href);
const matchingCore = await import(pathToFileURL(path.join(ROOT, 'js/core/matching.js')).href);
const matchingStorage = await import(pathToFileURL(path.join(ROOT, 'js/core/matching-storage.js')).href);

const VALID_OBJECTIVES = new Set([
  '1.1', '1.2', '1.3', '1.4', '1.5',
  '2.1', '2.2', '2.3', '2.4',
  '3.1', '3.2',
  '4.1', '4.2', '4.3',
  '5.1', '5.2', '5.3', '5.4', '5.5'
]);

const errors = [];
const check = (cond, msg) => { if (!cond) errors.push(msg); };
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// 1. Exact bank size
check(Array.isArray(bank), 'Production bank must export an array');
check(bank.length === 100, `Expected exactly 100 questions, got ${bank.length}`);
const totalPairs = bank.reduce((sum, q) => sum + (Array.isArray(q.pairs) ? q.pairs.length : 0), 0);
check(totalPairs === 500, `Expected exactly 500 matching pairs, got ${totalPairs}`);

// 2. Sequential IDs, uniqueness, schema, bilingual, leakage, sources, difficulty, domainScope
const qIds = new Set();
const termIds = new Set();
const targetIds = new Set();
const globalTerms = new Map();
const termSets = new Set();

const newDiffCounts = { easy: 0, 'easy-medium': 0, medium: 0, hard: 0 };
const existingDiffCounts = {};
const newScopeCounts = { 'single-domain': 0, 'cross-domain': 0, 'mixed-domains': 0 };
const allScopeCounts = { 'single-domain': 0, 'cross-domain': 0, 'mixed-domains': 0 };
const singleByDomain = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
const domainPairCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
const domainQuestionCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
const objectivePairCounts = {};
const objectiveQuestionCounts = {};
const newWordCounts = [];
const allWordCounts = [];

for (let i = 0; i < bank.length; i++) {
  const q = bank[i];
  const expectedId = `MATCH-CC26-${String(i + 1).padStart(3, '0')}`;
  const isNew = i >= 7;

  check(q.id === expectedId, `Question index ${i} expected ID ${expectedId}, got ${q.id}`);
  check(!qIds.has(q.id), `Duplicate question ID ${q.id}`);
  qIds.add(q.id);

  check(q.instruction?.en?.trim() && q.instruction?.th?.trim(), `${q.id}: missing bilingual instruction`);
  check(Array.isArray(q.pairs) && q.pairs.length === 5, `${q.id}: must have exactly 5 pairs`);
  if (q.examTip) {
    check(q.examTip.en?.trim() && q.examTip.th?.trim(), `${q.id}: incomplete bilingual examTip`);
  }

  const domains = [...new Set(q.pairs.map(p => p.domain))].sort((a, b) => a - b);
  const objectives = [...new Set(q.pairs.map(p => p.objective))].sort();
  const actualScope = domains.length === 1 ? 'single-domain' : (domains.length === 5 ? 'mixed-domains' : 'cross-domain');

  allScopeCounts[actualScope]++;
  for (const d of domains) domainQuestionCounts[d]++;
  for (const o of objectives) objectiveQuestionCounts[o] = (objectiveQuestionCounts[o] || 0) + 1;

  if (isNew) {
    check(q.difficulty in newDiffCounts, `${q.id}: invalid difficulty ${q.difficulty}`);
    if (q.difficulty in newDiffCounts) newDiffCounts[q.difficulty]++;
    check(q.domainScope === actualScope, `${q.id}: domainScope ${q.domainScope} !== actual ${actualScope}`);
    newScopeCounts[actualScope]++;
    if (actualScope === 'single-domain') singleByDomain[domains[0]]++;
    check(JSON.stringify(q.domains) === JSON.stringify(domains), `${q.id}: domains metadata mismatch`);
    check(JSON.stringify(q.objectives) === JSON.stringify(objectives), `${q.id}: objectives metadata mismatch`);
  } else {
    const dk = q.difficulty || 'unspecified-prototype';
    existingDiffCounts[dk] = (existingDiffCounts[dk] || 0) + 1;
  }

  const localTerms = new Set();
  for (const p of q.pairs) {
    check(p.termId && !termIds.has(p.termId), `${q.id}: duplicate/missing termId ${p.termId}`);
    termIds.add(p.termId);
    check(p.targetId && !targetIds.has(p.targetId), `${q.id}: duplicate/missing targetId ${p.targetId}`);
    targetIds.add(p.targetId);

    for (const f of ['term', 'description', 'explanation']) {
      check(p[f]?.en?.trim() && p[f]?.th?.trim(), `${q.id} ${p.termId}: missing ${f} EN/TH`);
    }
    check(p.description.en.trim() !== p.explanation.en.trim(), `${q.id} ${p.termId}: EN explanation parrots description`);
    check(p.description.th.trim() !== p.explanation.th.trim(), `${q.id} ${p.termId}: TH explanation parrots description`);

    const tKey = p.term.en.toLowerCase().trim();
    check(!localTerms.has(tKey), `${q.id}: duplicate term inside question: ${p.term.en}`);
    localTerms.add(tKey);
    check(!globalTerms.has(tKey), `Duplicate term "${p.term.en}" in ${globalTerms.get(tKey)} and ${q.id}`);
    globalTerms.set(tKey, q.id);

    check([1, 2, 3, 4, 5].includes(p.domain), `${q.id} ${p.termId}: invalid domain ${p.domain}`);
    domainPairCounts[p.domain]++;
    check(VALID_OBJECTIVES.has(p.objective), `${q.id} ${p.termId}: invalid objective ${p.objective}`);
    check(String(p.objective).startsWith(`${p.domain}.`), `${q.id} ${p.termId}: objective ${p.objective} mismatches domain ${p.domain}`);
    objectivePairCounts[p.objective] = (objectivePairCounts[p.objective] || 0) + 1;

    check(Array.isArray(p.sources) && p.sources.length > 0, `${q.id} ${p.termId}: missing sources`);
    for (const src of p.sources || []) {
      check(fs.existsSync(path.join(ROOT, src)), `${q.id} ${p.termId}: missing source file ${src}`);
    }

    const wc = p.description.en.trim().split(/\s+/).length;
    allWordCounts.push(wc);
    if (isNew) {
      newWordCounts.push(wc);
      check(wc >= 6 && wc <= 20, `${q.id} ${p.termId}: EN word count ${wc} outside 6..20`);
      // Term / acronym leakage checks
      const baseEn = p.term.en.replace(/\s*\([^)]*\)\s*/g, '').trim();
      const acr = (p.term.en.match(/\(([^)]+)\)/) || [])[1]?.trim();
      if (baseEn.length >= 3) {
        check(!new RegExp(`\\b${escapeRe(baseEn)}\\b`, 'i').test(p.description.en), `${q.id} ${p.termId}: EN base term leakage`);
      }
      if (acr && /^[A-Z0-9/&-]{2,}$/.test(acr) && acr !== 'IP') {
        check(!new RegExp(`\\b${escapeRe(acr)}\\b`).test(p.description.en), `${q.id} ${p.termId}: EN acronym leakage (${acr})`);
        check(!new RegExp(`\\b${escapeRe(acr)}\\b`).test(p.description.th), `${q.id} ${p.termId}: TH acronym leakage (${acr})`);
      }
      const baseTh = p.term.th.replace(/\s*\([^)]*\)\s*/g, '').trim();
      if (baseTh.length >= 4) {
        check(!p.description.th.includes(baseTh), `${q.id} ${p.termId}: TH base term leakage`);
      }
    }
  }

  const setKey = [...localTerms].sort().join('||');
  check(!termSets.has(setKey), `${q.id}: duplicate 5-term set`);
  termSets.add(setKey);
}

// 3. Exact required difficulty distribution for the 93 new questions
check(newDiffCounts.easy === 47, `Expected 47 new easy questions, got ${newDiffCounts.easy}`);
check(newDiffCounts['easy-medium'] === 28, `Expected 28 new easy-medium questions, got ${newDiffCounts['easy-medium']}`);
check(newDiffCounts.medium === 14, `Expected 14 new medium questions, got ${newDiffCounts.medium}`);
check(newDiffCounts.hard === 4, `Expected 4 new hard questions, got ${newDiffCounts.hard}`);

// 4. All 3 scopes present and all 5 single domains covered
check(newScopeCounts['single-domain'] > 0, 'Missing single-domain questions');
check(newScopeCounts['cross-domain'] > 0, 'Missing cross-domain questions');
check(newScopeCounts['mixed-domains'] > 0, 'Missing mixed-domains questions');
for (const d of [1, 2, 3, 4, 5]) {
  check(singleByDomain[d] >= 1, `Missing single-domain question for Domain ${d}`);
}
for (const obj of VALID_OBJECTIVES) {
  check((objectivePairCounts[obj] || 0) >= 10, `Objective ${obj} under-covered (${objectivePairCounts[obj] || 0} pairs)`);
}

// 5. Staging batch JSON files match production bank 100%
let stagedCount = 0;
for (let b = 2; b <= 11; b++) {
  const name = `batch-${String(b).padStart(2, '0')}.json`;
  const fp = path.join(MATCHING_DIR, name);
  check(fs.existsSync(fp), `Missing staging file ${name}`);
  const data = JSON.parse(fs.readFileSync(fp, 'utf8'));
  check(data.questionCount === data.questions.length, `${name}: questionCount mismatch`);
  check(data.pairCount === data.questions.length * 5, `${name}: pairCount mismatch`);
  for (const sq of data.questions) {
    const idx = Number(sq.id.replace('MATCH-CC26-', '')) - 1;
    check(JSON.stringify(bank[idx]) === JSON.stringify(sq), `${name} ${sq.id}: diverges from production bank`);
  }
  stagedCount += data.questions.length;
}
check(stagedCount === 93, `Expected 93 staged new questions across batch-02..11, got ${stagedCount}`);

// 6. Manifest parity check
check(fs.existsSync(MANIFEST_PATH), 'Missing production-manifest-100.json');
const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
check(manifest.totalQuestions === 100 && manifest.totalPairs === 500, 'Manifest counts mismatch');
check(manifest.questions.length === 100, 'Manifest entry count mismatch');

// 7. Live Matching Engine & Storage Compatibility Tests (Practice, Study, Presets 10/20/50/All/Custom, Random/Ordered, Scoring, Retry Wrong)
for (const count of [10, 20, 50, 100, 17]) {
  const orderedSlice = bank.slice(0, count);
  const ordered = matchingCore.createMatchingSession(orderedSlice, 'practice', false);
  assert.equal(ordered.questions.length, count, `Ordered count ${count} failed`);
  assert.equal(matchingCore.matchingStats(ordered).totalPairs, count * 5, `Total pairs for ${count} failed`);

  const randomSlice = matchingCore.shuffled(bank).slice(0, count);
  const random = matchingCore.createMatchingSession(randomSlice, 'practice', true);
  assert.equal(random.questions.length, count, `Random count ${count} failed`);
  assert.equal(new Set(random.questions.map(q => q.id)).size, count, `Random session duplicate IDs for ${count}`);
}

const studySession = matchingCore.createMatchingSession(bank, 'study', false);
assert.equal(studySession.questions.length, 100);
assert.equal(studySession.mode, 'study');

// Evaluate scoring, lock, partial-unsubmitted protection, wrong-answer retry, and storage round-trip
const practice = matchingCore.createMatchingSession(bank.slice(0, 10), 'practice', false);
const q0 = practice.questions[0];
for (const p of q0.pairs) assert.equal(matchingCore.placeTerm(q0, practice.responses[q0.id], p.termId, p.targetId), true);
assert.equal(matchingCore.submitMatching(q0, practice.responses[q0.id]), true);
assert.equal(matchingCore.pairScore(q0, practice.responses[q0.id]), 5);
// Locking check: cannot modify after submission
assert.equal(matchingCore.placeTerm(q0, practice.responses[q0.id], q0.pairs[0].termId, q0.pairs[1].targetId), false);

// Submit Q1 with 2 wrong (swap pair 0 and 1)
const q1 = practice.questions[1];
const r1 = practice.responses[q1.id];
matchingCore.placeTerm(q1, r1, q1.pairs[1].termId, q1.pairs[0].targetId);
matchingCore.placeTerm(q1, r1, q1.pairs[0].termId, q1.pairs[1].targetId);
for (let k = 2; k < 5; k++) matchingCore.placeTerm(q1, r1, q1.pairs[k].termId, q1.pairs[k].targetId);
assert.equal(matchingCore.submitMatching(q1, r1), true);
assert.equal(matchingCore.pairScore(q1, r1), 3);

// Leave Q2 partially placed & unsubmitted (must NOT count as answered or incorrect)
const q2 = practice.questions[2];
matchingCore.placeTerm(q2, practice.responses[q2.id], q2.pairs[0].termId, q2.pairs[0].targetId);
practice.index = 2;

const stats = matchingCore.matchingStats(practice);
assert.equal(stats.totalQuestions, 10);
assert.equal(stats.completedQuestions, 2, 'Unsubmitted Q2 must not count as answered');
assert.equal(stats.unansweredQuestions, 8);
assert.equal(stats.correctPairs, 8);
assert.equal(stats.incorrectPairs, 2);
assert.equal(stats.unansweredPairs, 40);
assert.equal(stats.wrongQuestions.length, 1);
assert.equal(stats.wrongQuestions[0].id, q1.id);

// Verify localStorage persistence works with 100-question bank
const store = new Map();
const mockStorage = {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: (k) => store.delete(k)
};
const snap = matchingStorage.buildMatchingSnapshot({ session: practice, view: 'practice', shuffle: false, language: 'both' });
assert.ok(snap, 'Snapshot build must succeed');
assert.equal(matchingStorage.saveMatchingSession(snap, mockStorage), true);
const rawStored = matchingStorage.loadMatchingSession(mockStorage);
const restored = matchingStorage.restoreMatchingSession(rawStored, bank);
assert.ok(restored, 'Restored session must not be null');
assert.equal(restored.session.questions.length, 10);
assert.equal(matchingCore.matchingStats(restored.session).correctPairs, 8);
assert.equal(matchingCore.matchingStats(restored.session).completedQuestions, 2);

// Stress-test full 100-question session snapshot fits cleanly inside localStorage limit (500 KB)
const fullPractice = matchingCore.createMatchingSession(bank, 'practice', true);
const fullSnap = matchingStorage.buildMatchingSnapshot({ session: fullPractice, view: 'practice', shuffle: true, language: 'both' });
assert.ok(fullSnap, '100-question snapshot must build');
const fullBytes = JSON.stringify(fullSnap).length;
assert.ok(fullBytes < 100000, `100-question snapshot should stay compact (<100KB), got ${fullBytes} bytes`);
assert.equal(matchingStorage.saveMatchingSession(fullSnap, mockStorage), true);
const fullRestored = matchingStorage.restoreMatchingSession(matchingStorage.loadMatchingSession(mockStorage), bank);
assert.equal(fullRestored.session.questions.length, 100);

if (errors.length > 0) {
  console.error(`VALIDATION FAILED (${errors.length} errors):`);
  for (const e of errors) console.error(' -', e);
  process.exit(1);
}

const avgNew = (newWordCounts.reduce((a, b) => a + b, 0) / newWordCounts.length).toFixed(2);
const avgAll = (allWordCounts.reduce((a, b) => a + b, 0) / allWordCounts.length).toFixed(2);

console.log('=== VALIDATION PASSED: ISC2 CC 2026 MATCHING BANK (100 QUESTIONS / 500 PAIRS) ===');
console.log(JSON.stringify({
  totalQuestions: bank.length,
  totalPairs,
  existingQuestions: 7,
  newQuestions: 93,
  newDifficulty: newDiffCounts,
  existingDifficulty: existingDiffCounts,
  newDomainScope: newScopeCounts,
  allDomainScope: allScopeCounts,
  newSingleDomainBreakdown: singleByDomain,
  domainPairCounts,
  domainQuestionCounts,
  objectivePairCounts: Object.fromEntries(Object.entries(objectivePairCounts).sort()),
  objectiveQuestionCounts: Object.fromEntries(Object.entries(objectiveQuestionCounts).sort()),
  newWordCount: { min: Math.min(...newWordCounts), max: Math.max(...newWordCounts), avg: Number(avgNew) },
  allWordCount: { min: Math.min(...allWordCounts), max: Math.max(...allWordCounts), avg: Number(avgAll) },
  engineAndStorageChecks: 'PASSED (10/20/50/100/17 presets, ordered+random, study, scoring, unsubmitted isolation, wrong-answer filter, localStorage round-trip)'
}, null, 2));
