import assert from 'node:assert/strict';
import { test } from 'node:test';
import fs from 'node:fs';
import bank from '../data/matching/isc2-cc-2026-samples.js';
import { state } from '../js/core/state.js';
import { renderMatchingScreen } from '../js/ui/screen-matching.js';
import { clearMatchingSession } from '../js/core/matching-storage.js';

function createFixture() {
  const controls = new Map();
  const node = (dataset = {}) => ({
    dataset,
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

test('Matching Practice: top chevron, dynamic single primary button, explanation styling, and dynamic bank count', () => {
  clearMatchingSession();
  assert.ok(bank.length >= 2, 'Expected expanded or prototype bank with at least 2 questions');
  state.setup.language = 'both';
  const f = createFixture();
  const place = (term, target) => { f.click('#' + term.termId); f.click('#' + target.targetId); };
  const scores = () => [...f.html.matchAll(/class="score-val">(\d+)/g)].map(m => Number(m[1]));

  renderMatchingScreen(f, () => {});
  f.click('#matching-practice');

  // Dynamic bank total reflected in counter
  assert.ok(f.html.includes(`Question 1 / ${bank.length}`));
  // Top chevron sits inside quiz-finish-actions directly after Finish Practice and starts disabled
  assert.match(f.html, /id="matching-finish"[^>]*>Finish Practice<\/button>\s*<button[^>]*class="btn btn-secondary btn-quiz-next-header" id="matching-next-header"[^>]*disabled/);
  // Single bottom primary button labeled Submit Answer and disabled until all 5 placed
  assert.equal((f.html.match(/class="btn btn-primary" id="matching-next"/g) || []).length, 1);
  assert.match(f.html, /id="matching-next"[^>]*disabled[^>]*>Submit Answer/);
  assert.match(f.html, /id="matching-prev"[^>]*disabled/);

  // Place 3 correct + 2 swapped on Q1
  const q1 = bank[0];
  q1.pairs.forEach((p, i) => place(p, q1.pairs[i < 2 ? 1 - i : i]));
  assert.match(f.html, /id="matching-next"[^>]*>Submit Answer/);
  assert.doesNotMatch(f.html, /id="matching-next"[^>]*disabled/);
  assert.match(f.html, /id="matching-next-header"[^>]*disabled/, 'Top chevron stays disabled before submission');
  assert.doesNotMatch(f.html, /id="matching-feedback"/);

  // Submit Answer evaluates, locks, stays on Q1, updates score, enables top chevron, changes bottom button to Next Question
  const submitHandler = f.controls.get('#matching-next').handlers.click;
  const resetHandler = f.controls.get('#matching-reset').handlers.click;
  submitHandler();
  // Stale duplicate submit or reset must not duplicate scoring or unlock
  submitHandler();
  resetHandler();

  assert.ok(f.html.includes(`Question 1 / ${bank.length}`), 'Must remain on Q1 after Submit Answer');
  assert.deepEqual(scores(), [3, 2]);
  assert.doesNotMatch(f.html, /id="matching-next-header"[^>]*disabled/, 'Top chevron enabled after submission when next question exists');
  assert.match(f.html, /id="matching-next"[^>]*>Next Question →/);
  assert.match(f.html, /id="matching-reset"[^>]*disabled/);
  assert.doesNotMatch(f.html, /data-remove=|draggable="true"|data-target=/);

  // Explanation rendered outside & below question card, with lightbulb, dynamic score, 5 compact markers, Your answer for wrong only
  assert.ok(f.html.indexOf('</article>') < f.html.indexOf('id="matching-feedback"'));
  assert.ok(f.html.indexOf('id="matching-feedback"') < f.html.indexOf('id="matching-next"'));
  assert.match(f.html, /class="explanation-header"[^>]*>\s*<span>💡/);
  assert.match(f.html, /3 \/ 5 <span lang="en">Correct/);
  assert.equal((f.html.match(/exp-letter-tag exp-status-correct/g) || []).length, 3);
  assert.equal((f.html.match(/exp-letter-tag exp-status-incorrect/g) || []).length, 2);
  assert.equal((f.html.match(/class="pair-answer"/g) || []).length, 5);
  assert.equal((f.html.match(/class="pair-mistake"/g) || []).length, 2);
  assert.doesNotMatch(f.html, /Why Other Options|Correct Answer:/);

  // Numbered markers are compact numerals 1..5 (no trailing period inside badge)
  for (let i = 1; i <= 5; i++) {
    assert.ok(f.html.includes(`>${i}</span>`), `Missing compact numbered marker ${i}`);
  }

  // Bilingual explanation check in EN, TH, EN+TH
  const submittedSnapshot = f.html;
  for (const lang of ['en', 'th', 'both']) {
    state.setup.language = lang;
    renderMatchingScreen(f, () => {});
    assert.deepEqual(scores(), [3, 2]);
    for (const p of q1.pairs) {
      assert.equal(f.html.includes(p.explanation.en), lang !== 'th');
      assert.equal(f.html.includes(p.explanation.th), lang !== 'en');
    }
  }
  assert.equal(f.html, submittedSnapshot);

  // Advance via top chevron -> Q2, verify previous Q1 state preserved when going Back
  f.click('#matching-next-header');
  assert.ok(f.html.includes(`Question 2 / ${bank.length}`));
  assert.match(f.html, /id="matching-next-header"[^>]*disabled/);
  assert.match(f.html, /id="matching-next"[^>]*disabled[^>]*>Submit Answer/);
  f.click('#matching-prev');
  assert.equal(f.html, submittedSnapshot, 'Returning to previous question preserves exact submitted state');

  // Walk through remaining questions to final question
  f.click('#matching-next');
  for (let idx = 1; idx < bank.length; idx++) {
    const q = bank[idx];
    assert.ok(f.html.includes(`Question ${idx + 1} / ${bank.length}`));
    q.pairs.forEach(p => place(p, p));
    assert.match(f.html, /id="matching-next"[^>]*>Submit Answer/);
    f.click('#matching-next');
    if (idx < bank.length - 1) {
      assert.doesNotMatch(f.html, /id="matching-next-header"[^>]*disabled/);
      assert.match(f.html, /id="matching-next"[^>]*>Next Question →/);
      f.click('#matching-next-header');
    } else {
      // Final question: top chevron disabled, bottom button becomes Finish Practice
      assert.match(f.html, /id="matching-next-header"[^>]*disabled/, 'Top chevron must stay disabled on final question');
      assert.match(f.html, /id="matching-next"[^>]*>Finish Practice/);
      f.click('#matching-next');
      assert.match(f.html, /Practice Complete|ทำแบบฝึกเสร็จแล้ว/);
    }
  }
  f.click('#matching-config');
  clearMatchingSession();
});

test('CSS removes horizontal separators between Matching Practice explanations and styles compact green/red markers', () => {
  const css = fs.readFileSync('css/matching.css', 'utf8');
  assert.match(css, /\.matching-practice \.matching-explanation \+ \.matching-explanation\s*\{[^}]*border-top:\s*0/);
  assert.match(css, /\.matching-practice \.exp-letter-tag\s*\{[^}]*width:\s*28px[^}]*border-radius:\s*6px/);
  assert.match(css, /\.matching-practice \.exp-letter-tag\.exp-status-correct\s*\{[^}]*background:\s*var\(--green\)/);
  assert.match(css, /\.matching-practice \.exp-letter-tag\.exp-status-incorrect\s*\{[^}]*background:\s*var\(--red\)/);
  assert.match(css, /\.matching-practice \.btn-quiz-next-header:disabled\s*\{[^}]*cursor:\s*not-allowed/);
});

test('Circular Reset icon button accessibility, localized tooltips, reset action, and typography/spacing CSS targets', () => {
  clearMatchingSession();
  const f = createFixture();
  const expectedTooltips = {
    en: 'Reset Answers',
    th: 'รีเซ็ตคำตอบ',
    both: 'Reset Answers · รีเซ็ตคำตอบ'
  };

  state.setup.language = 'en';
  renderMatchingScreen(f, () => {});
  f.click('#matching-practice');

  for (const lang of ['en', 'th', 'both']) {
    state.setup.language = lang;
    renderMatchingScreen(f, () => {});
    const resetMatch = f.html.match(/<button[^>]*id="matching-reset"[^>]*>[\s\S]*?<\/button>/);
    assert.ok(resetMatch, `Reset button missing in ${lang}`);
    const resetHtml = resetMatch[0];
    assert.ok(resetHtml.includes('matching-reset-btn'));
    assert.ok(resetHtml.includes('aria-label="Reset Answers"'));
    assert.ok(resetHtml.includes(`title="${expectedTooltips[lang]}"`), `Expected localized tooltip for ${lang}`);
    assert.ok(resetHtml.includes('<svg') && resetHtml.includes('M3 12a9 9 0 1 0 9-9'), 'Rotate CCW SVG expected');
    assert.doesNotMatch(resetHtml, />Reset<|>เริ่มใหม่</, 'Reset button must be icon-only without visible text');
  }

  // Place a pair and click circular reset button -> restores all 5 terms to bank
  const q1 = bank[0];
  f.click('#' + q1.pairs[0].termId);
  f.click('#' + q1.pairs[0].targetId);
  assert.ok(f.html.includes(`data-remove="${q1.pairs[0].termId}"`));
  f.click('#matching-reset');
  assert.equal(f.html.includes(`data-remove="${q1.pairs[0].termId}"`), false);

  // After submission, reset button is disabled and ignores clicks
  q1.pairs.forEach(p => { f.click('#' + p.termId); f.click('#' + p.targetId); });
  f.click('#matching-next');
  assert.match(f.html, /id="matching-reset"[^>]*disabled/);
  f.click('#matching-back');
  clearMatchingSession();

  // Verify typography, spacing, separation, and circular reset CSS targets
  const css = fs.readFileSync('css/matching.css', 'utf8');
  assert.match(css, /\.matching-practice \.question-card\s*\{\s*gap:\s*24px;/);
  assert.match(css, /\.matching-practice \.question-en\s*\{[^}]*font-size:\s*20px;/);
  assert.match(css, /\.matching-practice \.matching-rows\s*\{\s*gap:\s*18px;/);
  assert.match(css, /\.matching-practice \.matching-row\s*\{[^}]*font-size:\s*16\.5px;[^}]*line-height:\s*1\.65;/);
  assert.match(css, /\.matching-practice \.matching-zone\s*\{[^}]*min-height:\s*50px;/);
  assert.match(css, /\.matching-practice \.matching-terms\s*\{\s*margin:\s*8px 0 0;\s*gap:\s*12px;/);
  assert.match(css, /\.matching-practice \.matching-term\s*\{[^}]*padding:\s*10px 16px;[^}]*font-size:\s*15\.5px;/);
  assert.match(css, /\.matching-practice \.matching-reset-btn\s*\{[^}]*width:\s*38px;[^}]*height:\s*38px;[^}]*border-radius:\s*50%;/);
});
