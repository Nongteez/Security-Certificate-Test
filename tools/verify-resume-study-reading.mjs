import assert from 'node:assert/strict';
import { test } from 'node:test';
import { state } from '../js/core/state.js';
import certifications from '../data/certifications.js';
import { loadExamConfig, loadQuestionsForDomains } from '../js/core/question-loader.js';
import {
  ACTIVE_SESSION_KEY,
  saveActiveQuizSession,
  clearActiveQuizSession
} from '../js/core/storage.js';
import {
  STUDY_ANSWERS_STORAGE_KEY,
  STUDY_ANSWERS_SCHEMA_VERSION,
  canStudyAnswers,
  createStudySelection,
  validateStudyAnswersSession,
  saveStudyAnswersSession,
  loadStudyAnswersSession,
  clearStudyAnswersSession,
  hasStudyAnswersSession,
  openStudyAnswers,
  persistCurrentStudyAnswers,
  resumeStudyAnswersSession,
  studyAnswers
} from '../js/core/study-answers.js';
import {
  READING_PROGRESS_KEY,
  createReadingProgressStore,
  loadStoredReadingProgress,
  hasStoredReadingProgress,
  saveReadingLocation,
  clearReadingProgress
} from '../js/core/reading-edit-progress.js';
import { buildReadingResumeSummary } from '../js/core/reading-edit-summary.js';
import { renderHomeScreen } from '../js/ui/screen-home.js';
import { renderCertStartScreen } from '../js/ui/screen-start.js';

const cert = certifications.find(c => c.id === 'isc2-cc');

function createMockStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, val) => { map.set(key, String(val)); },
    removeItem: (key) => { map.delete(key); },
    clear: () => { map.clear(); },
    _map: map
  };
}

function createMockContainer() {
  return {
    innerHTML: '',
    querySelector: () => null,
    querySelectorAll: () => []
  };
}

test('Study Answers storage: empty storage returns null and createStudySelection stays pure', async () => {
  const mockStorage = createMockStorage();
  globalThis.localStorage = mockStorage;

  assert.equal(loadStudyAnswersSession(), null);
  assert.equal(hasStudyAnswersSession(), false);

  const questions = await createStudySelection(cert, 'next-bank', {
    selectedDomains: new Set([1]),
    order: 'all',
    questionCount: 3
  });
  assert.equal(questions.length, 3);
  assert.equal(mockStorage._map.size, 0, 'createStudySelection must remain pure and never write storage');
});

test('Study Answers storage: open, navigate persist, resume, and keep Quiz storage untouched', async () => {
  const mockStorage = createMockStorage();
  globalThis.localStorage = mockStorage;

  // Seed an active Quiz session to verify strict isolation
  const quizPayload = {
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
    currentIndex: 1,
    answers: [{ questionId: 1, selected: 0, correct: 0, isCorrect: true }, null],
    correct: 1,
    wrong: 0,
    startedAt: 1000,
    expiresAt: null,
    examDurationSeconds: null,
    updatedAt: 2000
  };
  assert.equal(saveActiveQuizSession(quizPayload), true);
  const quizBeforeRaw = mockStorage.getItem(ACTIVE_SESSION_KEY);
  const quizStateBefore = JSON.stringify(state.quiz);

  const examConfig = await loadExamConfig('isc2', 'cc', 'next-bank');
  const questions = await createStudySelection(cert, 'next-bank', {
    selectedDomains: new Set([1, 2]),
    order: 'all',
    questionCount: 4
  });

  state.selectedCertification = cert;
  state.selectedExamVersion = 'next-bank';
  state.setup.language = 'th';
  state.setup.practice.selectedDomains = new Set([1, 2]);

  assert.equal(openStudyAnswers(questions, examConfig.domains, state), true);
  assert.equal(hasStudyAnswersSession(), true);

  // Move to question index 2 and switch language to both
  studyAnswers.index = 2;
  state.setup.language = 'both';
  assert.equal(persistCurrentStudyAnswers(state), true);

  const saved = loadStudyAnswersSession();
  assert.ok(saved);
  assert.equal(saved.schemaVersion, STUDY_ANSWERS_SCHEMA_VERSION);
  assert.equal(saved.version, 'next-bank');
  assert.equal(saved.currentIndex, 2);
  assert.equal(saved.language, 'both');
  assert.deepEqual(saved.selectedDomains, [1, 2]);
  assert.deepEqual(saved.questionIds, questions.map(q => q.id));

  // Verify Quiz storage and state were completely untouched
  assert.equal(mockStorage.getItem(ACTIVE_SESSION_KEY), quizBeforeRaw);
  assert.equal(JSON.stringify(state.quiz), quizStateBefore);

  // Clear in-memory state and resume from localStorage
  studyAnswers.questions = [];
  studyAnswers.index = 0;
  studyAnswers.version = null;
  state.screen = 'home';
  state.setup.language = 'en';

  const res = await resumeStudyAnswersSession({ storedSession: saved, cert, state });
  assert.equal(res.success, true);
  assert.equal(state.screen, 'study-answers');
  assert.equal(state.selectedExamVersion, 'next-bank');
  assert.equal(state.setup.language, 'both');
  assert.equal(studyAnswers.index, 2);
  assert.deepEqual(studyAnswers.questions.map(q => q.id), questions.map(q => q.id));

  // Discard Study Answers leaves Quiz intact
  clearStudyAnswersSession();
  assert.equal(loadStudyAnswersSession(), null);
  assert.equal(mockStorage.getItem(ACTIVE_SESSION_KEY), quizBeforeRaw);
  clearActiveQuizSession();
});

test('Study Answers storage: supports Legacy 2026 version and safely rejects corrupted payloads', async () => {
  const mockStorage = createMockStorage();
  globalThis.localStorage = mockStorage;

  assert.equal(canStudyAnswers(cert, '2026'), true);
  const bank2026 = await loadQuestionsForDomains({
    vendorId: 'isc2', certId: 'cc', version: '2026', domainIds: [1]
  });
  const sample = bank2026[1].slice(0, 3);
  state.selectedCertification = cert;
  state.selectedExamVersion = '2026';
  state.setup.language = 'en';
  state.setup.practice.selectedDomains = new Set([1]);

  assert.equal(openStudyAnswers(sample, [{ id: 1, name: { en: 'Security Principles', th: '' } }], state), true);
  const loaded = loadStudyAnswersSession();
  assert.equal(loaded.version, '2026');
  assert.equal(loaded.questionCount, 3);

  // Corrupted JSON returns null without throwing or wiping raw value
  mockStorage.setItem(STUDY_ANSWERS_STORAGE_KEY, '{broken json');
  assert.equal(loadStudyAnswersSession(), null);
  assert.equal(mockStorage.getItem(STUDY_ANSWERS_STORAGE_KEY), '{broken json');

  // Invalid bounds / schema rejected
  assert.equal(validateStudyAnswersSession({ ...loaded, schemaVersion: 99 }), false);
  assert.equal(validateStudyAnswersSession({ ...loaded, currentIndex: 99 }), false);
  assert.equal(validateStudyAnswersSession({ ...loaded, questionIds: [] }), false);
  assert.equal(validateStudyAnswersSession({ ...loaded, version: 'unknown' }), false);
  assert.equal(saveStudyAnswersSession({ ...loaded, currentIndex: -1 }), false);
});

test('Reading Notes stored helper & summary: distinguishes empty vs saved progress and resolves Domain/Topic', () => {
  const mockStorage = createMockStorage();
  globalThis.localStorage = mockStorage;

  assert.equal(hasStoredReadingProgress(mockStorage), false);
  assert.equal(loadStoredReadingProgress(mockStorage), null);
  assert.equal(buildReadingResumeSummary(null), null);

  const store = createReadingProgressStore(mockStorage);
  store.saveLocation({
    domainId: 3,
    topicId: 'topic-3-2-access-control-models',
    objectiveId: '3.2',
    scrollY: 640
  });

  assert.equal(hasStoredReadingProgress(mockStorage), true);
  const stored = loadStoredReadingProgress(mockStorage);
  assert.ok(stored);
  assert.equal(stored.lastDomainId, 3);

  const summary = buildReadingResumeSummary(stored);
  assert.ok(summary);
  assert.equal(summary.domainId, 3);
  assert.equal(summary.domainShortTitle, 'Access Controls');
  assert.ok(summary.locationLabel.length > 0);
  assert.ok(summary.progressPercent >= 2 && summary.progressPercent <= 100);
  assert.ok(summary.updatedAtMs > 0);

  // Corrupted JSON returns null safely
  mockStorage.setItem(READING_PROGRESS_KEY, 'not-json');
  assert.equal(loadStoredReadingProgress(mockStorage), null);

  // Clearing removes key cleanly
  store.clearProgress();
  assert.equal(hasStoredReadingProgress(mockStorage), false);
});

test('Home screen renders stacked resume cards ordered by recency with Discard buttons and English UI', () => {
  const mockStorage = createMockStorage();
  globalThis.localStorage = mockStorage;
  clearReadingProgress();

  // Empty storage -> no resume section
  const emptyRoot = createMockContainer();
  renderHomeScreen(emptyRoot, certifications, () => {}, () => {}, () => {});
  assert.equal(emptyRoot.innerHTML.includes('resume-session-card'), false);

  // Populate all three with distinct timestamps: Study (newest 3000) > Reading (2000) > Quiz (1000)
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
    questionCount: 10,
    questionIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    currentIndex: 2,
    answers: [null, null, null, null, null, null, null, null, null, null],
    correct: 0,
    wrong: 0,
    startedAt: 900,
    expiresAt: null,
    examDurationSeconds: null,
    updatedAt: 1000
  });

  saveReadingLocation({
    domainId: 4,
    topicId: 'topic-4-1-network-models',
    objectiveId: '4.1',
    scrollY: 320
  });
  // Normalize reading timestamp to 2000ms for deterministic ordering check
  const readingRaw = JSON.parse(mockStorage.getItem(READING_PROGRESS_KEY));
  readingRaw.updatedAt = new Date(2000).toISOString();
  mockStorage.setItem(READING_PROGRESS_KEY, JSON.stringify(readingRaw));

  saveStudyAnswersSession({
    schemaVersion: 1,
    vendorId: 'isc2',
    certId: 'cc',
    certificationId: 'isc2-cc',
    certName: 'Certified in Cybersecurity',
    version: 'next-bank',
    outlineTitle: 'ISC2 CC 2026 — Practice Exam',
    selectedDomains: [1, 3],
    questionCount: 5,
    questionIds: [584, 585, 586, 587, 588],
    currentIndex: 3,
    language: 'en',
    updatedAt: 3000
  });

  const root = createMockContainer();
  renderHomeScreen(root, certifications, () => {}, () => {}, () => {});

  const studyPos = root.innerHTML.indexOf('data-resume-type="study-answers"');
  const readingPos = root.innerHTML.indexOf('data-resume-type="reading-notes"');
  const quizPos = root.innerHTML.indexOf('data-resume-type="quiz"');

  assert.ok(studyPos > 0 && readingPos > 0 && quizPos > 0, 'All three resume cards must render');
  assert.ok(studyPos < readingPos && readingPos < quizPos, 'Cards must be stacked newest-first (Study > Reading > Quiz)');
  assert.ok(root.innerHTML.includes('id="btn-home-resume-study"'));
  assert.ok(root.innerHTML.includes('id="btn-home-discard-study"'));
  assert.ok(root.innerHTML.includes('id="btn-home-resume-reading"'));
  assert.ok(root.innerHTML.includes('id="btn-home-discard-reading"'));
  assert.ok(root.innerHTML.includes('id="btn-home-resume"'));
  assert.ok(root.innerHTML.includes('id="btn-home-discard-quiz"'));
  assert.ok(root.innerHTML.includes('Domain 4: Network Security'));
  assert.ok(root.innerHTML.includes('Question 4 of 5'));
  assert.ok(root.innerHTML.includes('Domains 1, 3'));
});

test('Start screen renders Study Answers resume card only for matching exam version', async () => {
  const mockStorage = createMockStorage();
  globalThis.localStorage = mockStorage;

  saveStudyAnswersSession({
    schemaVersion: 1,
    vendorId: 'isc2',
    certId: 'cc',
    certificationId: 'isc2-cc',
    certName: 'Certified in Cybersecurity',
    version: 'next-bank',
    outlineTitle: 'ISC2 CC 2026 — Practice Exam',
    selectedDomains: [2],
    questionCount: 3,
    questionIds: [608, 609, 610],
    currentIndex: 1,
    language: 'en',
    updatedAt: Date.now()
  });

  const nextConfig = await loadExamConfig('isc2', 'cc', 'next-bank');
  const legacyConfig = await loadExamConfig('isc2', 'cc', '2026');

  const nextRoot = createMockContainer();
  renderCertStartScreen(nextRoot, cert, 'next-bank', () => {}, nextConfig, () => {});
  assert.ok(nextRoot.innerHTML.includes('id="resume-study-banner"'));
  assert.ok(nextRoot.innerHTML.includes('id="btn-resume-study-banner"'));
  assert.ok(nextRoot.innerHTML.includes('id="btn-discard-study-session"'));
  assert.ok(nextRoot.innerHTML.includes('Question 2 of 3'));
  assert.ok(nextRoot.innerHTML.includes('Domain 2'));

  const legacyRoot = createMockContainer();
  renderCertStartScreen(legacyRoot, cert, '2026', () => {}, legacyConfig, () => {});
  assert.equal(legacyRoot.innerHTML.includes('id="resume-study-banner"'), false);
});
