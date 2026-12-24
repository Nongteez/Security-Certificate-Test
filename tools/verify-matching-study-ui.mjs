import assert from 'node:assert/strict';
import { test } from 'node:test';
import bank from '../data/matching/isc2-cc-2026-samples.js';
import { state } from '../js/core/state.js';
import { renderMatchingScreen } from '../js/ui/screen-matching.js';
import { clearMatchingSession, loadMatchingSession } from '../js/core/matching-storage.js';
import { ACTIVE_SESSION_KEY, saveActiveQuizSession, clearActiveQuizSession } from '../js/core/storage.js';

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
    set innerHTML(html) {
      this.html = html;
      controls.clear();
      for (const [tag] of html.matchAll(/<[a-z][^>]*>/g)) {
        const dataset = Object.fromEntries([...tag.matchAll(/data-([\w-]+)="([^"]*)"/g)].map(([, k, v]) => [k, v]));
        const el = node(dataset);
        const id = tag.match(/ id="([^"]+)"/)?.[1];
        if (id) controls.set('#' + id, el);
        for (const key of Object.keys(dataset)) controls.set(key + ':' + dataset[key], el);
      }
    },
    querySelector(key) { return controls.get(key); },
    querySelectorAll(selector) {
      const key = selector.match(/^\[data-([\w-]+)\]$/)?.[1];
      return key ? [...controls.entries()].filter(([k]) => k.startsWith(key + ':')).map(([, el]) => el) : [];
    },
    click(key) { controls.get(key).handlers.click(); }
  };
}

test('Matching Study Answers: Practice-aligned header, read-only rows, hanging numbers, explanations, boundaries, and EN/TH/EN+TH', () => {
  clearMatchingSession();
  assert.ok(bank.length >= 2);
  const f = createFixture();
  const total = bank.length;

  // Seed Quiz storage to confirm Study Answers never mutates assessment state
  const quizBefore = JSON.stringify({
    schemaVersion: 1, vendorId: 'isc2', certId: 'cc', certName: 'Certified in Cybersecurity',
    version: '2026', versionId: '2026', mode: 'practice', language: 'en',
    selectedDomains: [1], questionCount: 2, questionIds: [1, 2], currentIndex: 0,
    answers: [null, null], correct: 0, wrong: 0, startedAt: 1000, expiresAt: null, examDurationSeconds: null, updatedAt: 1000
  });
  saveActiveQuizSession(JSON.parse(quizBefore));
  const quizStateBefore = JSON.stringify(state.quiz);

  state.setup.language = 'both';
  renderMatchingScreen(f, () => {});
  f.click('#matching-study');

  // Shell reuses Matching Practice classes and adds matching-study
  assert.ok(f.html.includes('quiz-container quiz-minimal-2026 quiz-explanation-separated matching-screen matching-practice matching-study'));

  // Header & meta controls present
  assert.ok(f.html.includes('id="matching-back"') && f.html.includes('Exit Study'));
  assert.ok(f.html.includes('ISC2 CC'));
  assert.ok(f.html.includes('MATCHING'));
  assert.ok(f.html.includes('STUDY'));
  assert.ok(f.html.includes('Mixed Domains'));
  assert.ok(f.html.includes(`Question 1 / ${total}`));
  assert.ok(f.html.includes(`aria-valuemax="${total}" aria-valuenow="1"`));

  // First-question boundary: both top & bottom prev disabled, next enabled
  assert.match(f.html, /id="matching-prev-header"[^>]*disabled/);
  assert.match(f.html, /id="matching-prev"[^>]*disabled/);
  assert.doesNotMatch(f.html, /id="matching-next-header"[^>]*disabled/);
  assert.doesNotMatch(f.html, /id="matching-next"[^>]*disabled/);

  // Strictly read-only: no score, timer, finish, submit, reset, bank, drop zones, drag/remove controls
  assert.doesNotMatch(f.html, /quiz-score-segment|quiz-timer-badge|id="matching-finish"|id="matching-reset"|Submit Answer|data-bank|data-zone|data-target|data-term|data-remove|draggable=/);

  // Preserved heading, hanging-indent numbering, solid green feedback without "Correct:" text prefix
  assert.ok(f.html.includes('Review each correct matching pair.'));
  assert.ok(f.html.includes('ศึกษาแต่ละคู่คำตอบที่ถูกต้อง'));
  assert.equal((f.html.match(/class="pair-description"/g) || []).length, 5);
  assert.equal((f.html.match(/class="matching-zone option-item correct"/g) || []).length, 5);
  assert.equal((f.html.match(/class="quiz-feedback-mark"/g) || []).length, 5);
  assert.doesNotMatch(f.html, /Correct:|ถูกต้อง:/, 'Repeated Correct: prefix must be removed');

  // Explanation rendered outside & below article, with 5 green numbered markers and no score / wrong labels
  assert.ok(f.html.indexOf('</article>') < f.html.indexOf('id="matching-feedback"'));
  assert.ok(f.html.indexOf('id="matching-feedback"') < f.html.indexOf('id="matching-prev"'));
  assert.match(f.html, /class="explanation-header"[^>]*>\s*<span>💡/);
  assert.equal((f.html.match(/exp-letter-tag exp-status-correct/g) || []).length, 5);
  assert.equal((f.html.match(/exp-status-incorrect/g) || []).length, 0);
  assert.doesNotMatch(f.html, /\/ 5 <span|Your answer:|คำตอบของคุณ:|Correct Answer:|Why Other Options/);

  // Clicking disabled prev at Q1 stays on Q1
  f.click('#matching-prev');
  f.click('#matching-prev-header');
  assert.ok(f.html.includes(`Question 1 / ${total}`));

  // Walk through all questions dynamically (testing both top chevron & bottom next, correct mappings, order, Exam Tip, and persistence)
  for (let i = 0; i < total; i++) {
    const q = bank[i];
    assert.ok(f.html.includes(`Question ${i + 1} / ${total}`));
    assert.equal(loadMatchingSession().index, i);

    const rows = f.html.split('class="matching-row"').slice(1);
    assert.equal(rows.length, q.pairs.length);
    const entries = f.html.split('class="matching-explanation"').slice(1);
    assert.equal(entries.length, q.pairs.length);

    const escHtml = (s) => String(s)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');

    q.pairs.forEach((p, idx) => {
      const row = rows[idx].split('</li>')[0];
      assert.ok(row.includes(`<span>${idx + 1}.</span>`), `Hanging number ${idx + 1}. missing`);
      assert.ok(row.includes(escHtml(p.description.en)));
      assert.ok(row.includes(escHtml(p.term.en)));

      const entry = entries[idx].split('</li>')[0];
      assert.ok(entry.includes(`>${idx + 1}</span>`));
      assert.ok(entry.includes(escHtml(p.term.en)));
      assert.ok(entry.includes(escHtml(p.explanation.en)));
    });

    if (q.examTip?.en) {
      assert.ok(f.html.includes('Exam Tip'));
      assert.ok(f.html.includes(escHtml(q.examTip.en)));
    } else {
      assert.doesNotMatch(f.html, /Exam Tip/);
    }

    if (i < total - 1) {
      f.click(i % 2 === 0 ? '#matching-next-header' : '#matching-next');
    }
  }

  // Final-question boundary: both top & bottom next disabled, prev enabled
  assert.match(f.html, /id="matching-next-header"[^>]*disabled/);
  assert.match(f.html, /id="matching-next"[^>]*disabled/);
  assert.doesNotMatch(f.html, /id="matching-prev-header"[^>]*disabled/);
  assert.doesNotMatch(f.html, /id="matching-prev"[^>]*disabled/);
  f.click('#matching-next');
  f.click('#matching-next-header');
  assert.ok(f.html.includes(`Question ${total} / ${total}`));

  // Bilingual EN, TH, EN+TH isolation & parity check on final question
  const lastQ = bank[total - 1];
  const escHtml = (s) => String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
  for (const lang of ['en', 'th', 'both']) {
    state.setup.language = lang;
    renderMatchingScreen(f, () => {});
    assert.equal(f.html.includes('Review each correct matching pair.'), lang !== 'th');
    assert.equal(f.html.includes('ศึกษาแต่ละคู่คำตอบที่ถูกต้อง'), lang !== 'en');
    for (const p of lastQ.pairs) {
      assert.equal(f.html.includes(escHtml(p.explanation.en)), lang !== 'th');
      assert.equal(f.html.includes(escHtml(p.explanation.th)), lang !== 'en');
    }
  }

  // Navigate backward via top prev chevron and exit cleanly
  state.setup.language = 'both';
  renderMatchingScreen(f, () => {});
  f.click('#matching-prev-header');
  assert.ok(f.html.includes(`Question ${total - 1} / ${total}`));
  f.click('#matching-back');
  assert.ok(f.html.includes('id="matching-practice"'));

  // Confirm zero assessment state mutation
  assert.equal(JSON.stringify(state.quiz), quizStateBefore);
  clearActiveQuizSession();
  clearMatchingSession();
});
