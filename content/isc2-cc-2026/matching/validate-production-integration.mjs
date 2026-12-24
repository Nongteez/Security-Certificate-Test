import fs from 'node:fs';
import assert from 'node:assert/strict';
import bank from '../../../data/matching/isc2-cc-2026-samples.js';
import {
  createMatchingSession,
  placeTerm,
  resetMatching,
  pairScore,
  submitMatching,
  matchingSummary
} from '../../../js/core/matching.js';
import { renderMatchingScreen } from '../../../js/ui/screen-matching.js';
import { state } from '../../../js/core/state.js';

const staged = JSON.parse(fs.readFileSync('content/isc2-cc-2026/matching/batch-01.json', 'utf8'));

// 1. Exact totals & ID sequence
assert.equal(bank.length, 7, 'Production bank must contain exactly 7 matching questions');
assert.equal(bank.reduce((sum, q) => sum + q.pairs.length, 0), 35, 'Production bank must contain exactly 35 pairs');
assert.deepEqual(
  bank.map(q => q.id),
  [
    'MATCH-CC26-001', 'MATCH-CC26-002',
    'MATCH-CC26-003', 'MATCH-CC26-004', 'MATCH-CC26-005', 'MATCH-CC26-006', 'MATCH-CC26-007'
  ],
  'Question IDs must run MATCH-CC26-001 through MATCH-CC26-007'
);

// 2. Original two prototype questions preserved intact (zero regression)
assert.deepEqual(
  bank[0].pairs.map(p => p.termId),
  [
    'MATCH-CC26-001-term-acl',
    'MATCH-CC26-001-term-stateful',
    'MATCH-CC26-001-term-spear',
    'MATCH-CC26-001-term-owner',
    'MATCH-CC26-001-term-rpo'
  ]
);
assert.deepEqual(
  bank[1].pairs.map(p => p.termId),
  [
    'MATCH-CC26-002-term-rbac',
    'MATCH-CC26-002-term-ips',
    'MATCH-CC26-002-term-whaling',
    'MATCH-CC26-002-term-hash',
    'MATCH-CC26-002-term-rto'
  ]
);

// 3. Staged Batch 01 matches integrated entries 1:1 (including Risk vs. Threat corrections & Exam Tips)
assert.deepEqual(bank.slice(2), staged.questions, 'Integrated Batch 01 entries must match staged dataset exactly');
const kriPair = bank[5].pairs.find(p => p.termId === 'MATCH-CC26-006-term-kri');
assert.ok(kriPair.description.en.includes('risk exposure'), 'KRI EN must reference risk exposure');
assert.ok(kriPair.description.th.includes('ความเสี่ยง'), 'KRI TH must reference ความเสี่ยง');
assert.ok(!kriPair.description.th.includes('ภัยคุกคาม'), 'KRI TH must not substitute ภัยคุกคาม for risk');

const regPair = bank[6].pairs.find(p => p.termId === 'MATCH-CC26-007-term-risk-register');
assert.ok(regPair.description.en.includes('organizational risks'), 'Risk Register EN must reference organizational risks');
assert.ok(regPair.description.th.includes('ความเสี่ยงขององค์กร'), 'Risk Register TH must reference ความเสี่ยงขององค์กร');
assert.ok(!regPair.description.th.includes('ภัยคุกคาม'), 'Risk Register TH must not substitute ภัยคุกคาม for risk');

// 4. Schema, uniqueness, bilingual completeness, mixed-domain & source verification across all 7 questions
const seenTermIds = new Set();
const seenTargetIds = new Set();
const seenTerms = new Set();
const domainCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

for (const q of bank) {
  assert.equal(q.pairs.length, 5, `${q.id} must have 5 pairs`);
  assert.ok(q.instruction?.en?.trim() && q.instruction?.th?.trim(), `${q.id} bilingual instruction`);
  if (q.examTip) assert.ok(q.examTip.en?.trim() && q.examTip.th?.trim(), `${q.id} bilingual examTip`);
  const qDomains = new Set();
  for (const p of q.pairs) {
    assert.ok(!seenTermIds.has(p.termId), `Unique termId: ${p.termId}`);
    assert.ok(!seenTargetIds.has(p.targetId), `Unique targetId: ${p.targetId}`);
    assert.ok(!seenTerms.has(p.term.en.toLowerCase()), `Unique term across bank: ${p.term.en}`);
    seenTermIds.add(p.termId);
    seenTargetIds.add(p.targetId);
    seenTerms.add(p.term.en.toLowerCase());
    for (const field of ['term', 'description', 'explanation']) {
      assert.ok(p[field]?.en?.trim() && p[field]?.th?.trim(), `${p.termId} missing bilingual ${field}`);
    }
    assert.ok([1, 2, 3, 4, 5].includes(p.domain), `Valid domain: ${p.domain}`);
    assert.ok(typeof p.objective === 'string' && p.objective.startsWith(`${p.domain}.`), `Valid objective: ${p.objective}`);
    assert.ok(Array.isArray(p.sources) && p.sources.length > 0, `Sources present: ${p.termId}`);
    for (const src of p.sources) assert.ok(fs.existsSync(src), `Source exists: ${src}`);
    domainCounts[p.domain]++;
    qDomains.add(p.domain);
  }
  assert.ok(qDomains.size >= 2, `${q.id} must be mixed-domain`);
}

// 5. Engine tests: sequential, random, scoring, reset, completion totals, Study mode
const seq = createMatchingSession(bank, 'practice', false);
assert.deepEqual(seq.questions.map(q => q.id), bank.map(q => q.id), 'Sequential order preserved');

const rnd = createMatchingSession(bank, 'practice', true, () => 0);
assert.equal(rnd.questions.length, 7);
assert.equal(new Set(rnd.questions.map(q => q.id)).size, 7);
assert.notDeepEqual(rnd.questions.map(q => q.id), bank.map(q => q.id), 'Random order shuffles questions');

for (const q of seq.questions) {
  const r = seq.responses[q.id];
  for (const p of q.pairs) assert.equal(placeTerm(q, r, p.termId, p.targetId), true);
  assert.equal(submitMatching(q, r), true);
  assert.equal(pairScore(q, r), 5);
}
assert.deepEqual(matchingSummary(seq), { completed: 7, correct: 35, total: 35, percentage: 100 });

// Partial score check (4 perfect questions = 20/35 = 57%)
const partial = createMatchingSession(bank, 'practice', false);
partial.questions.forEach((q, qi) => {
  const r = partial.responses[q.id];
  q.pairs.forEach((p, i) => placeTerm(q, r, qi < 4 ? p.termId : q.pairs[(i + 1) % 5].termId, p.targetId));
  assert.equal(submitMatching(q, r), true);
});
assert.deepEqual(matchingSummary(partial), { completed: 7, correct: 20, total: 35, percentage: 57 });

// Reset check
resetMatching(partial.responses[bank[0].id]);
assert.equal(partial.responses[bank[0].id].submitted, false);
assert.deepEqual(partial.responses[bank[0].id].placements, {});

// Study mode unassessed check
const study = createMatchingSession(bank, 'study', false);
assert.equal(study.questions.length, 7);
assert.deepEqual(matchingSummary(study), { completed: 0, correct: 0, total: 35, percentage: 0 });

// 6. Dynamic UI count & rendering checks (non-browser fixture against unmodified screen-matching.js)
function createFixture() {
  const controls = new Map();
  const makeNode = (dataset = {}, disabled = false) => ({
    dataset,
    disabled,
    value: '',
    hidden: false,
    textContent: '',
    handlers: {},
    attrs: {},
    classList: { add() {}, remove() {} },
    addEventListener(type, fn) { this.handlers[type] = fn; },
    setAttribute(k, v) { this.attrs[k] = v; },
    closest() { return null; },
    focus() {}
  });
  return {
    html: '',
    controls,
    set innerHTML(html) {
      this.html = html;
      controls.clear();
      for (const [tag] of html.matchAll(/<[a-z][^>]*>/g)) {
        const dataset = Object.fromEntries([...tag.matchAll(/data-(\w+)="([^"]*)"/g)].map(([, k, v]) => [k, v]));
        const disabled = /\bdisabled\b/.test(tag);
        const el = makeNode(dataset, disabled);
        const id = tag.match(/ id="([^"]+)"/)?.[1];
        if (id) controls.set('#' + id, el);
        for (const key of Object.keys(dataset)) controls.set(`${key}:${dataset[key]}`, el);
      }
    },
    get innerHTML() { return this.html; },
    querySelector(sel) { return controls.get(sel) || null; },
    querySelectorAll(sel) {
      const m = sel.match(/^\[data-(\w+)\]$/);
      if (m) return [...controls.entries()].filter(([k]) => k.startsWith(`${m[1]}:`)).map(([, el]) => el);
      return [];
    }
  };
}

const f = createFixture();
state.setup.language = 'both';
renderMatchingScreen(f, () => {});

// Config header & helper dynamically reflect 7 questions / 35 pairs
assert.ok(f.html.includes('7 Questions'), 'Config header must dynamically show 7 Questions');
assert.ok(f.html.includes('7 sample questions available · 35 matching pairs.'), 'Config help must show 7 / 35');

// Presets 10, 20, 50 exceed 7 and remain disabled
for (const preset of [10, 20, 50]) {
  assert.equal(f.controls.get(`#matching-count-${preset}`).disabled, true, `Preset ${preset} must remain disabled`);
}
assert.equal(f.controls.get('#matching-count-all').disabled, false, 'All option must be enabled');
assert.equal(f.controls.get('#matching-count-custom').disabled, false, 'Custom option must be enabled');

// All selects 7 questions in Practice Mode and Study Answers
f.controls.get('#matching-practice').handlers.click();
assert.ok(f.html.includes('Question 1 / 7'), 'Practice Mode with All must run 7 questions');
f.controls.get('#matching-back').handlers.click();

f.controls.get('#matching-study').handlers.click();
assert.ok(f.html.includes('Question 1 of 7'), 'Study Answers with All must run 7 questions');
f.controls.get('#matching-back').handlers.click();

// Custom selection accepts 1..7 and rejects 0 and 8
f.controls.get('#matching-count-custom').handlers.change();
assert.ok(f.html.includes('max="7"'), 'Custom input max must dynamically be 7');
const customInput = f.controls.get('#matching-custom-count');

customInput.handlers.input({ target: { value: '8', setAttribute() {} } });
assert.equal(f.controls.get('#matching-practice').disabled, true, 'Custom count 8 must be rejected');
assert.equal(f.controls.get('#matching-study').disabled, true, 'Custom count 8 must disable Study');

customInput.handlers.input({ target: { value: '0', setAttribute() {} } });
assert.equal(f.controls.get('#matching-practice').disabled, true, 'Custom count 0 must be rejected');

customInput.handlers.input({ target: { value: '7', setAttribute() {} } });
assert.equal(f.controls.get('#matching-practice').disabled, false, 'Custom count 7 must be accepted');

customInput.handlers.input({ target: { value: '4', setAttribute() {} } });
assert.equal(f.controls.get('#matching-practice').disabled, false, 'Custom count 4 must be accepted');
f.controls.get('#matching-practice').handlers.click();
assert.ok(f.html.includes('Question 1 / 4'), 'Custom count 4 must launch 4-question session');
f.controls.get('#matching-back').handlers.click();

// Reset custom back to All for clean language verification across en/th/both
f.controls.get('#matching-count-all').handlers.change();
for (const lang of ['en', 'th', 'both']) {
  state.setup.language = lang;
  renderMatchingScreen(f, () => {});
  f.controls.get('#matching-study').handlers.click();
  // Step through all 7 questions in Study Answers
  for (let i = 0; i < 7; i++) {
    assert.ok(f.html.includes(lang === 'th' ? `ข้อ ${i + 1} จาก 7` : `Question ${i + 1} of 7`), `Study Q${i + 1} (${lang})`);
    if (i < 6) f.controls.get('#matching-next').handlers.click();
  }
  f.controls.get('#matching-back').handlers.click();
}
state.setup.language = 'en';

console.log('INTEGRATION VALIDATION PASS:', JSON.stringify({
  productionQuestions: bank.length,
  productionPairs: 35,
  domainCounts,
  prototypePreserved: true,
  riskVsThreatVerified: true,
  dynamicCountsVerified: { header: '7 Questions', all: 7, customRange: '1..7', presetsDisabled: [10, 20, 50] },
  modesVerified: ['practice (sequential & random)', 'study (en, th, both)'],
  scoringVerified: '35/35 (100%), 20/35 (57%), 0/35 study'
}, null, 2));
