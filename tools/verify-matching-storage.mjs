import assert from 'node:assert/strict';
import { test } from 'node:test';
import bank from '../data/matching/isc2-cc-2026-samples.js';
import certifications from '../data/certifications.js';
import { state } from '../js/core/state.js';
import {
  createMatchingSession,
  placeTerm,
  submitMatching,
  resetMatching
} from '../js/core/matching.js';
import {
  MATCHING_STORAGE_KEY,
  MATCHING_SCHEMA_VERSION,
  validateMatchingSession,
  buildMatchingSnapshot,
  saveMatchingSession,
  loadMatchingSession,
  clearMatchingSession,
  hasMatchingSession,
  restoreMatchingSession,
  summarizeMatchingSession
} from '../js/core/matching-storage.js';
import {
  ACTIVE_SESSION_KEY,
  saveActiveQuizSession,
  clearActiveQuizSession
} from '../js/core/storage.js';
import {
  STUDY_ANSWERS_STORAGE_KEY,
  saveStudyAnswersSession,
  clearStudyAnswersSession
} from '../js/core/study-answers.js';
import {
  READING_PROGRESS_KEY,
  saveReadingLocation,
  clearReadingProgress
} from '../js/core/reading-edit-progress.js';
import { renderMatchingScreen, openSavedMatchingSession } from '../js/ui/screen-matching.js';
import { renderHomeScreen } from '../js/ui/screen-home.js';

function createMockStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: key => (map.has(key) ? map.get(key) : null),
    setItem: (key, val) => { map.set(key, String(val)); },
    removeItem: key => { map.delete(key); },
    clear: () => { map.clear(); },
    _map: map
  };
}

function createInteractiveFixture() {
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

test('Matching storage: empty state, snapshot build, save/load/restore, and summary calculation', () => {
  const mockStorage = createMockStorage();
  globalThis.localStorage = mockStorage;

  assert.equal(hasMatchingSession(), false);
  assert.equal(loadMatchingSession(), null);
  assert.equal(summarizeMatchingSession(null, bank), null);

  const session = createMatchingSession(bank, 'practice', false);
  const [q1, q2] = session.questions;
  const r1 = session.responses[q1.id];
  const r2 = session.responses[q2.id];
  q1.pairs.forEach(p => placeTerm(q1, r1, p.termId, p.targetId));
  assert.equal(submitMatching(q1, r1), true);
  session.index = 1;
  placeTerm(q2, r2, q2.pairs[0].termId, q2.pairs[0].targetId);

  const snap = buildMatchingSnapshot({ session, view: 'practice', shuffle: false, language: 'both' });
  assert.ok(snap);
  assert.equal(snap.schemaVersion, MATCHING_SCHEMA_VERSION);
  assert.equal(saveMatchingSession(snap), true);
  assert.equal(hasMatchingSession(), true);

  const loaded = loadMatchingSession();
  assert.deepEqual(loaded.questionIds, bank.map(q => q.id));
  assert.equal(loaded.index, 1);
  assert.equal(loaded.language, 'both');
  assert.equal(loaded.responses[q1.id].submitted, true);
  assert.equal(loaded.responses[q2.id].placements[q2.pairs[0].targetId], q2.pairs[0].termId);

  const hydrated = restoreMatchingSession(loaded, bank);
  assert.ok(hydrated);
  assert.equal(hydrated.view, 'practice');
  assert.equal(hydrated.session.index, 1);
  assert.equal(hydrated.session.responses[q1.id].submitted, true);
  assert.deepEqual(hydrated.session.responses[q1.id].order, r1.order);

  const summary = summarizeMatchingSession(loaded, bank);
  assert.equal(summary.mode, 'practice');
  assert.equal(summary.currentQuestion, 2);
  assert.equal(summary.totalQuestions, bank.length);
  assert.equal(summary.completedCount, 1);
  assert.equal(summary.placedCount, q1.pairs.length + 1);
  assert.equal(summary.correctPairs, q1.pairs.length);
  assert.equal(summary.totalPairs, bank.reduce((s, q) => s + q.pairs.length, 0));

  clearMatchingSession();
  assert.equal(hasMatchingSession(), false);
});

test('Matching storage: defensive validation rejects malformed/corrupted data without wiping raw storage', () => {
  const mockStorage = createMockStorage();
  globalThis.localStorage = mockStorage;

  mockStorage.setItem(MATCHING_STORAGE_KEY, '{invalid json');
  assert.equal(loadMatchingSession(), null);
  assert.equal(mockStorage.getItem(MATCHING_STORAGE_KEY), '{invalid json', 'Corrupted raw value must remain untouched');

  const baseSession = createMatchingSession(bank, 'practice', false);
  const valid = buildMatchingSnapshot({ session: baseSession, view: 'practice', shuffle: false, language: 'en' });
  assert.equal(validateMatchingSession(valid), true);

  // Invalid schema / mode / view / bounds / duplicate question IDs
  assert.equal(validateMatchingSession({ ...valid, schemaVersion: 99 }), false);
  assert.equal(validateMatchingSession({ ...valid, mode: 'exam' }), false);
  assert.equal(validateMatchingSession({ ...valid, mode: 'study', view: 'practice' }), false);
  assert.equal(validateMatchingSession({ ...valid, index: -1 }), false);
  assert.equal(validateMatchingSession({ ...valid, index: bank.length }), false);
  assert.equal(validateMatchingSession({ ...valid, questionIds: [] }), false);
  assert.equal(validateMatchingSession({ ...valid, questionIds: [bank[0].id, bank[0].id] }), false);
  assert.equal(validateMatchingSession({ ...valid, language: 'fr' }), false);

  // Bank hydration rejects unknown question IDs, duplicate placed terms, or incomplete submitted questions
  assert.equal(restoreMatchingSession({ ...valid, questionIds: ['missing-q'], index: 0, responses: { 'missing-q': { placements: {}, submitted: false, order: [] } } }, bank), null);

  const dupPlaced = structuredClone(valid);
  dupPlaced.responses[bank[0].id].placements = {
    [bank[0].pairs[0].targetId]: bank[0].pairs[0].termId,
    [bank[0].pairs[1].targetId]: bank[0].pairs[0].termId
  };
  assert.equal(restoreMatchingSession(dupPlaced, bank), null, 'Duplicate placed termId must be rejected');

  const partialSubmitted = structuredClone(valid);
  partialSubmitted.responses[bank[0].id].submitted = true;
  assert.equal(restoreMatchingSession(partialSubmitted, bank), null, 'Submitted question with missing placements must be rejected');

  // summary view is never persisted as an in-progress session
  assert.equal(buildMatchingSnapshot({ session: baseSession, view: 'summary', shuffle: false, language: 'en' }), null);
});

test('Matching UI autosave lifecycle: Practice placements, submit, reset, exit->resume, finish clears, and strict isolation', () => {
  const mockStorage = createMockStorage();
  globalThis.localStorage = mockStorage;
  state.setup.language = 'en';

  // Seed Quiz, Study Answers, and Reading Notes storage to verify zero cross-feature mutation
  saveActiveQuizSession({
    schemaVersion: 1,
    vendorId: 'isc2',
    certId: 'cc',
    certName: 'Certified in Cybersecurity',
    version: '2026',
    versionId: '2026',
    mode: 'practice',
    language: 'en',
    selectedDomains: [1],
    questionCount: 2,
    questionIds: [1, 2],
    currentIndex: 0,
    answers: [null, null],
    correct: 0,
    wrong: 0,
    startedAt: 1000,
    expiresAt: null,
    examDurationSeconds: null,
    updatedAt: 1000
  });
  saveStudyAnswersSession({
    schemaVersion: 1,
    vendorId: 'isc2',
    certId: 'cc',
    certificationId: 'isc2-cc',
    certName: 'Certified in Cybersecurity',
    version: 'next-bank',
    outlineTitle: 'ISC2 CC 2026 — Practice Exam',
    selectedDomains: [1],
    questionCount: 2,
    questionIds: [584, 585],
    currentIndex: 0,
    language: 'en',
    updatedAt: 2000
  });
  saveReadingLocation({
    domainId: 1,
    topicId: 'topic-1-1-cia',
    objectiveId: '1.1',
    scrollY: 120
  });

  const quizBefore = mockStorage.getItem(ACTIVE_SESSION_KEY);
  const studyBefore = mockStorage.getItem(STUDY_ANSWERS_STORAGE_KEY);
  const readingBefore = mockStorage.getItem(READING_PROGRESS_KEY);

  const f = createInteractiveFixture();
  renderMatchingScreen(f, () => {});
  assert.equal(f.html.includes('id="resume-matching-banner"'), false);

  // Start Practice Mode -> autosaves immediately
  f.click('#matching-practice');
  assert.equal(hasMatchingSession(), true);

  // Place first term -> autosaves placement
  const [q1, q2] = bank;
  f.click('#' + q1.pairs[0].termId);
  f.click('#' + q1.pairs[0].targetId);
  assert.equal(loadMatchingSession().responses[q1.id].placements[q1.pairs[0].targetId], q1.pairs[0].termId);

  // Reset -> autosaves cleared placements
  f.click('#matching-reset');
  assert.deepEqual(loadMatchingSession().responses[q1.id].placements, {});

  // Complete and submit Q1, navigate to Q2, place 2 terms, switch language to EN+TH
  q1.pairs.forEach(p => {
    f.click('#' + p.termId);
    f.click('#' + p.targetId);
  });
  f.click('#matching-next'); // submits Q1
  assert.equal(loadMatchingSession().responses[q1.id].submitted, true);

  f.click('#matching-next'); // moves to Q2
  assert.equal(loadMatchingSession().index, 1);

  f.click('#' + q2.pairs[0].termId);
  f.click('#' + q2.pairs[0].targetId);
  f.click('lang:both');
  assert.equal(loadMatchingSession().language, 'both');

  // Exit to Config -> session remains stored and Resume banner renders on Config
  const totalPairs = bank.reduce((s, q) => s + q.pairs.length, 0);
  f.click('#matching-back');
  assert.ok(f.html.includes('id="resume-matching-banner"'));
  assert.ok(f.html.includes(`Question 2 of ${bank.length}`));
  assert.ok(f.html.includes(`1 submitted · ${q1.pairs.length + 1}/${totalPairs} placed`));

  // Click Resume Matching on Config -> restores Q2, placed term, submitted Q1 score, and EN+TH
  state.setup.language = 'en';
  f.click('#btn-resume-matching');
  assert.equal(state.setup.language, 'both');
  assert.ok(f.html.includes(`Question 2 / ${bank.length}`));
  assert.ok(f.html.includes('aria-valuenow="1"'));
  assert.ok(f.html.includes('data-remove="' + q2.pairs[0].termId + '"'));

  // Finish Practice opens confirmation modal; Continue keeps storage, Confirm clears stored Matching session
  f.click('#matching-finish');
  assert.equal(f.controls.get('#matching-finish-modal').style.display, 'flex');
  assert.equal(hasMatchingSession(), true);
  f.click('#matching-finish-cancel');
  assert.equal(f.controls.get('#matching-finish-modal').style.display, 'none');
  assert.equal(hasMatchingSession(), true);
  f.click('#matching-finish');
  f.click('#matching-finish-confirm');
  assert.equal(hasMatchingSession(), false);
  f.click('#matching-config');
  assert.equal(f.html.includes('id="resume-matching-banner"'), false);

  // Study Answers mode autosaves on open & nav, persists on back, and clears on Discard
  f.click('#matching-study');
  f.click('#matching-next');
  assert.equal(loadMatchingSession().mode, 'study');
  assert.equal(loadMatchingSession().index, 1);
  f.click('#matching-back');
  assert.ok(f.html.includes('MATCHING STUDY IN PROGRESS'));
  assert.ok(f.html.includes(`Question 2 of ${bank.length}`));
  f.click('#btn-discard-matching');
  assert.equal(hasMatchingSession(), false);
  assert.equal(f.html.includes('id="resume-matching-banner"'), false);

  // Confirm zero impact on Quiz, Study Answers, and Reading Notes storage
  assert.equal(mockStorage.getItem(ACTIVE_SESSION_KEY), quizBefore);
  assert.equal(mockStorage.getItem(STUDY_ANSWERS_STORAGE_KEY), studyBefore);
  assert.equal(mockStorage.getItem(READING_PROGRESS_KEY), readingBefore);

  clearActiveQuizSession();
  clearStudyAnswersSession();
  clearReadingProgress();
});

test('Home screen stacks Matching Resume card with Quiz/Study/Reading ordered by recency and supports Resume & Discard', () => {
  const mockStorage = createMockStorage();
  globalThis.localStorage = mockStorage;

  const session = createMatchingSession(bank, 'practice', false);
  const q1 = session.questions[0];
  placeTerm(q1, session.responses[q1.id], q1.pairs[0].termId, q1.pairs[0].targetId);
  const snap = buildMatchingSnapshot({ session, view: 'practice', shuffle: false, language: 'th' });
  snap.updatedAt = 5000; // newest
  saveMatchingSession(snap);

  saveStudyAnswersSession({
    schemaVersion: 1,
    vendorId: 'isc2',
    certId: 'cc',
    certificationId: 'isc2-cc',
    certName: 'Certified in Cybersecurity',
    version: 'next-bank',
    outlineTitle: 'ISC2 CC 2026 — Practice Exam',
    selectedDomains: [1],
    questionCount: 2,
    questionIds: [584, 585],
    currentIndex: 0,
    language: 'en',
    updatedAt: 3000
  });

  const homeRoot = createInteractiveFixture();
  let resumedToMatching = false;
  renderHomeScreen(
    homeRoot,
    certifications,
    () => {},
    () => {},
    () => {},
    () => { resumedToMatching = true; }
  );

  const matchPos = homeRoot.html.indexOf('data-resume-type="matching"');
  const studyPos = homeRoot.html.indexOf('data-resume-type="study-answers"');
  assert.ok(matchPos > 0 && studyPos > 0, 'Both Matching and Study resume cards must render');
  assert.ok(matchPos < studyPos, 'Newest Matching card must appear above older Study card');
  assert.ok(homeRoot.html.includes('id="btn-home-resume-matching"'));
  assert.ok(homeRoot.html.includes('id="btn-home-discard-matching"'));

  // Resume from Home hydrates screen-matching state directly
  state.setup.language = 'en';
  homeRoot.click('#btn-home-resume-matching');
  assert.equal(resumedToMatching, true);
  assert.equal(state.setup.language, 'th');

  // Verify openSavedMatchingSession directly restores practice view
  const matchRoot = createInteractiveFixture();
  renderMatchingScreen(matchRoot, () => {});
  assert.ok(matchRoot.html.includes('data-remove="' + q1.pairs[0].termId + '"'));
  matchRoot.click('#matching-back');

  // Discard from Home removes Matching card while leaving Study card intact
  const homeRoot2 = createInteractiveFixture();
  renderHomeScreen(homeRoot2, certifications, () => {}, () => {}, () => {}, () => {});
  homeRoot2.click('#btn-home-discard-matching');
  assert.equal(hasMatchingSession(), false);
  assert.equal(homeRoot2.html.includes('data-resume-type="matching"'), false);
  assert.ok(homeRoot2.html.includes('data-resume-type="study-answers"'));

  clearStudyAnswersSession();
});
