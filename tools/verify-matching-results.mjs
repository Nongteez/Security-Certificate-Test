import assert from 'node:assert/strict';
import { test } from 'node:test';
import bank from '../data/matching/isc2-cc-2026-samples.js';
import { state } from '../js/core/state.js';
import {
  createMatchingSession,
  placeTerm,
  submitMatching,
  matchingStats,
  matchingWrongQuestions
} from '../js/core/matching.js';
import { renderMatchingScreen } from '../js/ui/screen-matching.js';
import { clearMatchingSession, hasMatchingSession } from '../js/core/matching-storage.js';

function createFixture() {
  const controls = new Map();
  const node = (dataset = {}) => ({
    dataset,
    style: { display: 'none' },
    handlers: {},
    classList: { add() {}, remove() {} },
    addEventListener(type, fn) { this.handlers[type] = fn; },
    closest() { return null; },
    focus() {},
    setAttribute() {}
  });
  return {
    html: '',
    controls,
    contains(el) { return [...controls.values()].includes(el); },
    set innerHTML(html) {
      this.html = html;
      controls.clear();
      let zone;
      for (const [tag] of html.matchAll(/<[a-z][^>]*>/g)) {
        const dataset = Object.fromEntries([...tag.matchAll(/data-([\w-]+)="([^"]*)"/g)].map(([, k, v]) => [k, v]));
        const el = node(dataset);
        if (dataset.zone) zone = el;
        if (tag.includes(' data-bank ')) zone = null;
        if (dataset.term) { const parent = zone; el.closest = () => parent; }
        const id = tag.match(/ id="([^"]+)"/)?.[1];
        if (id) controls.set('#' + id, el);
        for (const key of Object.keys(dataset)) controls.set(key + ':' + dataset[key], el);
        if (tag.includes(' data-bank ')) controls.set('bank', el);
      }
    },
    querySelector(key) { return controls.get(key); },
    querySelectorAll(selector) {
      if (selector.includes('[data-zone]')) {
        return [...controls.entries()].filter(([k]) => k.startsWith('zone:') || k === 'bank').map(([, el]) => el);
      }
      const key = selector.match(/^\[data-([\w-]+)\]$/)?.[1];
      return [...controls.entries()].filter(([k]) => k.startsWith(key + ':')).map(([, el]) => el);
    },
    click(key) { controls.get(key).handlers.click(); }
  };
}

test('matchingStats and matchingWrongQuestions: zero, partial, zero-score, and full-score cases', () => {
  const totalQ = bank.length;
  const totalP = bank.reduce((sum, q) => sum + q.pairs.length, 0);
  assert.ok(totalQ >= 2);

  // 1. Zero submitted (with partial unsubmitted placement -> zero credit, zero incorrect)
  const s0 = createMatchingSession(bank, 'practice', false);
  placeTerm(bank[0], s0.responses[bank[0].id], bank[0].pairs[0].termId, bank[0].pairs[0].targetId);
  const st0 = matchingStats(s0);
  assert.equal(st0.completedQuestions, 0);
  assert.equal(st0.unansweredQuestions, totalQ);
  assert.equal(st0.correctPairs, 0);
  assert.equal(st0.incorrectPairs, 0);
  assert.equal(st0.unansweredPairs, totalP);
  assert.equal(st0.percentage, 0);
  assert.deepEqual(st0.wrongQuestions, []);

  // 2. Partial completion: Q1 submitted with 3/5 correct; Q2 has 2 unsubmitted placements
  const s1 = createMatchingSession(bank, 'practice', false);
  const q1 = bank[0];
  q1.pairs.forEach((p, i) => placeTerm(q1, s1.responses[q1.id], p.termId, q1.pairs[i < 2 ? 1 - i : i].targetId));
  assert.equal(submitMatching(q1, s1.responses[q1.id]), true);
  placeTerm(bank[1], s1.responses[bank[1].id], bank[1].pairs[0].termId, bank[1].pairs[0].targetId);
  const st1 = matchingStats(s1);
  assert.equal(st1.completedQuestions, 1);
  assert.equal(st1.unansweredQuestions, totalQ - 1);
  assert.equal(st1.correctPairs, 3);
  assert.equal(st1.incorrectPairs, 2, 'Unanswered pairs must never count as submitted incorrect pairs');
  assert.equal(st1.unansweredPairs, totalP - q1.pairs.length);
  assert.equal(st1.percentage, Math.round((3 / totalP) * 100));
  assert.deepEqual(st1.wrongQuestions.map(q => q.id), [q1.id]);

  // 3. Full submission with 0% score (all pairs rotated wrong)
  const sZero = createMatchingSession(bank.slice(0, 2), 'practice', false);
  for (const q of sZero.questions) {
    q.pairs.forEach((p, i) => placeTerm(q, sZero.responses[q.id], q.pairs[(i + 1) % q.pairs.length].termId, p.targetId));
    submitMatching(q, sZero.responses[q.id]);
  }
  const stZero = matchingStats(sZero);
  assert.equal(stZero.completedQuestions, 2);
  assert.equal(stZero.unansweredQuestions, 0);
  assert.equal(stZero.correctPairs, 0);
  assert.equal(stZero.incorrectPairs, 10);
  assert.equal(stZero.percentage, 0);
  assert.equal(stZero.wrongQuestions.length, 2);

  // 4. Full submission with 100% score
  const sFull = createMatchingSession(bank.slice(0, 2), 'practice', false);
  for (const q of sFull.questions) {
    q.pairs.forEach(p => placeTerm(q, sFull.responses[q.id], p.termId, p.targetId));
    submitMatching(q, sFull.responses[q.id]);
  }
  const stFull = matchingStats(sFull);
  assert.equal(stFull.completedQuestions, 2);
  assert.equal(stFull.unansweredQuestions, 0);
  assert.equal(stFull.correctPairs, 10);
  assert.equal(stFull.incorrectPairs, 0);
  assert.equal(stFull.percentage, 100);
  assert.deepEqual(matchingWrongQuestions(sFull), []);
});

test('Finish modal with zero submitted questions, Continue preserves state, Confirm shows 0% Results with disabled wrong actions', () => {
  clearMatchingSession();
  state.setup.language = 'en';
  const f = createFixture();
  const totalQ = bank.length;
  const totalP = bank.reduce((sum, q) => sum + q.pairs.length, 0);

  renderMatchingScreen(f, () => {});
  f.click('#matching-practice');

  // Partially place 2 terms without submitting
  const q1 = bank[0];
  f.click('#' + q1.pairs[0].termId);
  f.click('#' + q1.pairs[0].targetId);
  f.click('#' + q1.pairs[1].termId);
  f.click('#' + q1.pairs[1].targetId);

  // Click Finish Practice -> opens confirmation modal with 0 / totalQ answered & totalQ unanswered
  f.click('#matching-finish');
  assert.equal(f.controls.get('#matching-finish-modal').style.display, 'flex');
  assert.ok(f.html.includes('Finish Practice?'));
  assert.ok(f.html.includes(`0 / ${totalQ}`));
  assert.ok(f.html.includes(`>${totalQ}</span>`));
  assert.ok(f.html.includes('Continue Practice'));
  assert.ok(f.html.includes('Finish / Submit'));

  // Continue Practice closes modal and preserves placements
  f.click('#matching-finish-cancel');
  assert.equal(f.controls.get('#matching-finish-modal').style.display, 'none');
  assert.ok(f.html.includes(`data-remove="${q1.pairs[0].termId}"`));
  assert.ok(f.html.includes(`data-remove="${q1.pairs[1].termId}"`));

  // Confirm Finish -> Results shows 0%, 0 Correct Pairs, 0 Incorrect Pairs, unanswered communicated, wrong buttons disabled
  f.click('#matching-finish');
  const confirm = f.controls.get('#matching-finish-confirm').handlers.click;
  confirm();
  confirm(); // duplicate finalization click is safely ignored

  assert.equal(hasMatchingSession(), false);
  assert.ok(f.html.includes('results-content-card'));
  assert.ok(f.html.includes('Practice Completed'));
  assert.ok(f.html.includes(`You matched 0 out of ${totalP} pairs correctly (0%).`));
  assert.ok(f.html.includes(`0 / ${totalQ} questions completed`));
  assert.ok(f.html.includes(`${totalQ} unanswered (${totalP} pairs)`));
  assert.ok(f.html.includes('Practice score only. Not an official ISC2 exam score.'));
  assert.doesNotMatch(f.html, />PASS<|>FAIL</, 'No arbitrary passing threshold');
  assert.match(f.html, /id="matching-review"[^>]*disabled/);
  assert.match(f.html, /id="matching-retry-wrong"[^>]*disabled/);

  // Header includes ISC2 CC, 2026 Exam Outline, MATCHING, Exit Quiz, lang & theme toggles without duplicate back buttons
  assert.ok(f.html.includes('ISC2 CC'));
  assert.ok(f.html.includes('2026 Exam Outline'));
  assert.ok(f.html.includes('MATCHING'));
  assert.equal((f.html.match(/id="matching-back"/g) || []).length, 1);

  // New Practice returns cleanly to configuration
  f.click('#matching-config');
  assert.ok(f.html.includes('id="matching-practice"'));
});

test('Partial completion Results, Review Wrong Answers (preserving submissions), Retry Wrong Answers, Retry, and EN/TH/EN+TH', () => {
  clearMatchingSession();
  state.setup.language = 'both';
  const f = createFixture();
  const place = (term, target) => { f.click('#' + term.termId); f.click('#' + target.targetId); };

  // Use custom 2-question session (dynamic count)
  renderMatchingScreen(f, () => {});
  f.controls.get('count:custom').handlers.change();
  f.controls.get('#matching-custom-count').handlers.input({ target: { value: '2', setAttribute() {} } });
  f.click('#matching-practice');

  // Q1: 3 correct, 2 swapped -> submit
  const [q1, q2] = bank;
  q1.pairs.forEach((p, i) => place(p, q1.pairs[i < 2 ? 1 - i : i]));
  f.click('#matching-next'); // submits Q1
  f.click('#matching-next'); // advances to Q2

  // Q2 left unsubmitted -> finish via modal
  f.click('#matching-finish');
  assert.equal(f.controls.get('#matching-finish-modal').style.display, 'flex');
  assert.ok(f.html.includes('1 / 2'));
  assert.ok(f.html.includes('>1</span>'));
  f.click('#matching-finish-confirm');

  // Verify Results stats: Correct Pairs = 3, Incorrect Pairs = 2 (unanswered 5 NOT counted as incorrect), Score = 30%
  assert.ok(f.html.includes('You matched 3 out of 10 pairs correctly (30%).'));
  assert.ok(f.html.includes('1 / 2 questions completed'));
  assert.ok(f.html.includes('1 unanswered (5 pairs)'));
  assert.match(f.html, /stat-card green[\s\S]*?<div class="val">3<\/div>/);
  assert.match(f.html, /stat-card red[\s\S]*?<div class="val">2<\/div>/);
  assert.match(f.html, /stat-card gold[\s\S]*?<div class="val">30%<\/div>/);
  assert.doesNotMatch(f.html, /id="matching-review"[^>]*disabled/);
  assert.doesNotMatch(f.html, /id="matching-retry-wrong"[^>]*disabled/);
  assert.ok(f.html.includes('(1)'));

  // Verify EN, TH, and EN+TH rendering on Results screen
  for (const lang of ['en', 'th', 'both']) {
    state.setup.language = lang;
    renderMatchingScreen(f, () => {});
    assert.equal(f.html.includes('Practice Completed'), lang !== 'th');
    assert.equal(f.html.includes('จบการฝึกฝนแล้ว'), lang !== 'en');
    assert.equal(f.html.includes('Practice score only. Not an official ISC2 exam score.'), lang !== 'th');
    assert.equal(f.html.includes('คะแนนสำหรับการฝึกฝนเท่านั้น ไม่ใช่คะแนนสอบอย่างเป็นทางการของ ISC2'), lang !== 'en');
  }
  state.setup.language = 'both';
  renderMatchingScreen(f, () => {});

  // Review Wrong Answers: read-only, preserves original submitted terms, shows explanations, returns to Results
  f.click('#matching-review');
  assert.ok(f.html.includes('Wrong Question 1 / 1'));
  assert.ok(f.html.includes('3 / 5'));
  assert.doesNotMatch(f.html, /data-remove=|draggable="true"|data-target=/);
  // Original swapped wrong answers preserved in rows 1 and 2
  const row1 = f.html.split('class="matching-row"')[1].split('</li>')[0];
  assert.ok(row1.includes(q1.pairs[1].term.en) && row1.includes('option-item wrong'));
  const row3 = f.html.split('class="matching-row"')[3].split('</li>')[0];
  assert.ok(row3.includes(q1.pairs[2].term.en) && row3.includes('option-item correct'));
  assert.ok(f.html.includes('id="matching-feedback"'));
  f.click('#matching-review-back');
  assert.ok(f.html.includes('results-content-card'));

  // Retry Wrong Answers: launches new Practice session with ONLY complete Q1 (5 pairs reset fresh)
  f.click('#matching-retry-wrong');
  assert.ok(f.html.includes('Question 1 / 1'));
  assert.equal((f.html.match(/class="matching-row"/g) || []).length, 5);
  assert.equal((f.html.match(/data-target=/g) || []).length, 5);
  assert.doesNotMatch(f.html, /id="matching-feedback"/);

  // Solve Q1 completely right -> Submit -> Finish Practice -> 100% score, both wrong buttons disabled!
  q1.pairs.forEach(p => place(p, p));
  f.click('#matching-next'); // Submit Answer
  assert.match(f.html, /id="matching-next"[^>]*>Finish Practice/);
  f.click('#matching-next'); // Finalize directly
  assert.ok(f.html.includes('You matched 5 out of 5 pairs correctly (100%).'));
  assert.match(f.html, /id="matching-review"[^>]*disabled/);
  assert.match(f.html, /id="matching-retry-wrong"[^>]*disabled/);

  // Retry resets session cleanly with same 1-question set
  f.click('#matching-retry');
  assert.ok(f.html.includes('Question 1 / 1'));
  assert.equal((f.html.match(/data-target=/g) || []).length, 5);
  assert.deepEqual([...f.html.matchAll(/class="score-val">(\d+)/g)].map(m => Number(m[1])), [0, 0]);

  f.click('#matching-back');
  clearMatchingSession();
});
